import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, Dedo, EddaCabeza, EddaCuerpo, Fermin, Mama, Polilla, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";

type Boca = "o" | "linea" | "sonrisa" | "nervios";
const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;
const PIEDRA = "#9a94a0";
const TINTA = "#2a2234";

// Gárgola sencilla (k = cara de abuela)
const Gargola: React.FC<{ abuela?: boolean }> = ({ abuela = false }) => (
  <g>
    <path d="M-30,20 L-40,-20 C-30,-50 30,-50 40,-20 L30,20 Z" fill={PIEDRA} stroke={TINTA} strokeWidth="4" />
    <path d="M-40,-20 L-70,-50 L-40,-40 Z M40,-20 L70,-50 L40,-40 Z" fill={PIEDRA} stroke={TINTA} strokeWidth="3" />
    <circle cx="-12" cy="-18" r="6" fill={TINTA} />
    <circle cx="12" cy="-18" r="6" fill={TINTA} />
    <path d="M-12,2 L12,2" stroke={TINTA} strokeWidth="4" />
    {abuela && <g><circle cx="0" cy="-58" r="16" fill="#e9e4ee" stroke={TINTA} strokeWidth="3" /><circle cx="-12" cy="-18" r="12" fill="none" stroke={TINTA} strokeWidth="3" /><circle cx="12" cy="-18" r="12" fill="none" stroke={TINTA} strokeWidth="3" /></g>}
  </g>
);

// La catedral gótica dibujada a lápiz (centro base en 0,0; ~700 x 1000)
export const Catedral: React.FC<{ progreso?: number; lunes?: boolean }> = ({ progreso = 1, lunes = false }) => (
  <g>
    {/* Torres */}
    {[-260, 260].map((x) => (
      <g key={x}>
        <rect x={x - 90} y="-760" width="180" height="760" fill="#d8d4dc" stroke={TINTA} strokeWidth="5" />
        <path d={`M${x - 90},-760 L${x},-1020 L${x + 90},-760 Z`} fill="#c8c4cc" stroke={TINTA} strokeWidth="5" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 30},${-200 - i * 140} L${x - 30},${-260 - i * 140} C${x - 30},${-300 - i * 140} ${x + 30},${-300 - i * 140} ${x + 30},${-260 - i * 140} L${x + 30},${-200 - i * 140} Z`} fill={i % 2 ? "#6a4a8a" : "#3a5a8a"} stroke={TINTA} strokeWidth="3" />)}
      </g>
    ))}
    {/* Cuerpo central */}
    <rect x="-170" y="-640" width="340" height="640" fill="#e0dce4" stroke={TINTA} strokeWidth="5" />
    <path d="M-170,-640 L0,-860 L170,-640 Z" fill="#d0ccd4" stroke={TINTA} strokeWidth="5" />
    {/* Rosetón */}
    <circle cx="0" cy="-520" r="90" fill="#8a3a5a" stroke={TINTA} strokeWidth="5" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0,0 L0,-88" transform={`translate(0 -520) rotate(${i * 30})`} stroke={TINTA} strokeWidth="3" />)}
    <circle cx="0" cy="-520" r="24" fill="#c9b04a" stroke={TINTA} strokeWidth="3" />
    {/* Portal */}
    <path d="M-110,0 L-110,-220 C-110,-330 110,-330 110,-220 L110,0 Z" fill="#5a3a22" stroke={TINTA} strokeWidth="5" />
    {[1, 2].map((k) => <path key={k} d={`M${-110 - k * 18},0 L${-110 - k * 18},-220 C${-110 - k * 18},${-330 - k * 22} ${110 + k * 18},${-330 - k * 22} ${110 + k * 18},-220 L${110 + k * 18},0`} fill="none" stroke={TINTA} strokeWidth="3" />)}
    {/* Cruz sobre el portal, en piedra */}
    <g transform="translate(0 -380)">
      <rect x="-8" y="-60" width="16" height="120" fill="#7a6a5a" stroke={TINTA} strokeWidth="3" />
      <rect x="-50" y="-36" width="100" height="14" fill="#7a6a5a" stroke={TINTA} strokeWidth="3" />
      <path d="M0,-38 L0,20 M-42,-30 L0,-20 L42,-30 M0,20 L-6,46 M0,20 L6,46" stroke="#e9e4ee" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="0" cy="-46" r="8" fill="#e9e4ee" />
      <path d="M-11,-50 L-7,-56 L-2,-52 L3,-57 L8,-51 L11,-55" stroke="#4a3a2a" strokeWidth="2.5" fill="none" />
    </g>
    {/* Gárgolas */}
    {[[-350, -760], [-170, -640], [170, -640], [350, -760], [-350, -480], [350, -480], [-350, -220], [350, -220]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${x < 0 ? -0.8 : 0.8} 0.8)`}><Gargola abuela={i === 1} /></g>
    ))}
    {lunes && <g transform="translate(-350 -150) scale(0.3)"><Polilla /></g>}
    {/* Máscara de progreso */}
    {progreso < 1 && <rect x="-400" y={-1050} width="800" height={1060 * (1 - progreso)} fill="#f4efe0" />}
  </g>
);

const Hoja: React.FC<{ children: React.ReactNode; w?: number; h?: number }> = ({ children, w = 820, h = 1180 }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#f4efe0" stroke="#000" strokeWidth="6" />
    {children}
  </g>
);

const Alcalde: React.FC<{ frame: number; boca?: Boca; cierre?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "linea", cierre, brazos = "abajo" }) => (
  <Adulto id="alcalde26" frame={frame} ropa="#2a2a3a" boca={boca} cierre={cierre} brazos={brazos}
    pelo={<path d="M-105,-30 C-100,-90 -60,-110 -20,-100 M105,-30 C100,-90 60,-110 20,-100" stroke="#5a5a5a" strokeWidth="14" fill="none" />}
    extra={<path d="M-100,200 L100,380" stroke="#c8142c" strokeWidth="0" />} />
);

const Concejala: React.FC<{ frame: number; boca?: Boca; cierre?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "sonrisa", cierre, brazos = "abajo" }) => (
  <Adulto id="concejala26" frame={frame} ropa="#c8142c" boca={boca} cierre={cierre} brazos={brazos}
    pelo={<g><path d="M-110,-10 C-130,-160 130,-160 110,-10 C130,40 110,90 90,100 L80,20 C60,-60 -60,-60 -80,20 L-90,100 C-110,90 -130,40 -110,-10 Z" fill="#c8a050" stroke="#000" strokeWidth="5" /></g>} />
);

const Cura: React.FC<{ frame: number; boca?: Boca; cierre?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "linea", cierre, brazos = "abajo" }) => (
  <Adulto id="cura26" frame={frame} ropa="#141218" pantalon="#141218" boca={boca} cierre={cierre} brazos={brazos}
    pelo={<path d="M-105,-30 C-110,-130 110,-130 105,-30 C80,-70 -80,-70 -105,-30 Z" fill="#8a8a8a" stroke="#000" strokeWidth="5" />}
    extra={<rect x="-22" y="128" width="44" height="18" fill="#f4f4f4" stroke="#000" strokeWidth="3" />} />
);

const Nino: React.FC<{ frame: number; boca?: Boca }> = ({ frame, boca = "sonrisa" }) => (
  <g transform="scale(0.5)">
    <Adulto id="nino26" frame={frame} ropa="#3a8a3a" boca={boca}
      pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#c8542a" stroke="#000" strokeWidth="5" />} />
  </g>
);

const Mesa: React.FC = () => <rect x="-20" y="1450" width="1120" height="60" fill="#5a3a22" stroke="#000" strokeWidth="6" />;

const Salon: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#c8b89a" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${i * 160},120 Q${i * 160 + 80},200 ${i * 160 + 160},120`} stroke="#2a6a3a" strokeWidth="14" fill="none" />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={80 + i * 160} cy="190" r="14" fill={["#e8445a", "#f2c23a"][i % 2]} />)}
    <rect x="-20" y="1650" width="1120" height="300" fill="#7a5a3a" />
  </g>
);

// 1. El concurso y su premio: el calendario municipal
export const Concurso: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cocinas = g >= 280;
  return (
    <AbsoluteFill>
      <Lienzo id="concurso26">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.05]])}>
          <Salon />
          {!cocinas ? (
            <g>
              <g transform="translate(540 760) rotate(-2)">
                <rect x="-380" y="-360" width="760" height="720" fill="#f4efe0" stroke="#000" strokeWidth="6" />
                <text y="-250" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#c8142c">CONCURSO</text>
                <text y="-180" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#1b1424">de dibujo navideño</text>
                <path d="M0,-120 L60,40 L-80,-60 L80,-60 L-60,40 Z" fill="#f2c23a" stroke="#000" strokeWidth="4" />
                {g >= 178 && (
                  <g transform={`translate(0 200) scale(${aparece(g, 178)})`}>
                    <text y="-30" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Premio:</text>
                    <rect x="-120" y="0" width="240" height="120" fill="#fff" stroke="#000" strokeWidth="5" />
                    <rect x="-120" y="0" width="240" height="34" fill="#c8142c" />
                    <text y="95" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">calendario</text>
                  </g>
                )}
              </g>
              <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edCo26" brazos="juntas" cierre={0.5} mx={-40} my={-15} /></g>
            </g>
          ) : (
            <g>
              {Array.from({ length: 6 }).map((_, i) => {
                const x = 200 + (i % 2) * 680 * 0.5 + (i % 2) * 340;
                const y = 400 + Math.floor(i / 2) * 420;
                return (
                  <g key={i} transform={`translate(${i % 2 ? 760 : 320} ${y}) scale(${aparece(g, 280 + i * 6)})`} opacity={x ? 1 : 1}>
                    <rect x="-190" y="-170" width="380" height="340" fill="#e8e0d0" stroke="#000" strokeWidth="5" />
                    <rect x="-150" y="40" width="300" height="80" fill="#8a6a4a" />
                    <rect x="-60" y="-130" width="120" height="140" fill="#fff" stroke="#000" strokeWidth="4" />
                    <rect x="-60" y="-130" width="120" height="30" fill="#c8142c" />
                    <g transform="translate(0 -20) scale(0.08)"><Catedral /></g>
                  </g>
                );
              })}
              <Cartel x={540} y={1560} w={560} k={1} texto="todas las cocinas" fs={46} />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Los dibujos de los demás
export const Demas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="demas26">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.05]])}>
          <Salon />
          <g transform={`translate(300 520) rotate(-4) scale(${aparece(g, 412)})`}>
            <Hoja w={420} h={340}>
              <ellipse cx="0" cy="40" rx="90" ry="50" fill="#a86a3a" stroke="#000" strokeWidth="4" />
              <circle cx="90" cy="-20" r="34" fill="#a86a3a" stroke="#000" strokeWidth="4" />
              <circle cx="110" cy="-20" r="10" fill="#e8445a" />
              <path d="M80,-50 L60,-110 M60,-90 L40,-110 M100,-50 L120,-110 M120,-90 L140,-110" stroke="#5a3a1a" strokeWidth="6" />
              {[-60, -20, 20, 60].map((x) => <path key={x} d={`M${x},80 L${x},140`} stroke="#5a3a1a" strokeWidth="8" />)}
            </Hoja>
          </g>
          <g transform={`translate(780 560) rotate(3) scale(${aparece(g, 469)})`}>
            <Hoja w={380} h={380}>
              <circle cx="0" cy="70" r="90" fill="#fff" stroke="#000" strokeWidth="4" />
              <circle cx="0" cy="-60" r="60" fill="#fff" stroke="#000" strokeWidth="4" />
              <circle cx="-20" cy="-70" r="6" /><circle cx="20" cy="-70" r="6" />
              <path d="M0,-55 L40,-50 L0,-45 Z" fill="#f27a2a" />
              <rect x="-50" y="-150" width="100" height="40" fill="#1b1424" />
            </Hoja>
          </g>
          <g transform={`translate(540 1150) rotate(-1) scale(${aparece(g, 526)})`}>
            <Hoja w={560} h={460}>
              <circle cx="-80" cy="-60" r="80" fill="#f6dcc8" stroke="#000" strokeWidth="4" />
              <path d="M-160,-60 C-160,40 0,60 0,-60 Z" fill="#fff" stroke="#000" strokeWidth="4" />
              <path d="M-160,-100 L-80,-200 L0,-100 Z" fill="#c8142c" stroke="#000" strokeWidth="4" />
              <circle cx="120" cy="60" r="44" fill="#f6dcc8" stroke="#000" strokeWidth="4" />
              {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={95 + i * 6} y={-40 + (i % 3) * 2} width="8" height="70" rx="4" fill="#f6dcc8" stroke="#000" strokeWidth="3" transform={`rotate(${-50 + i * 13} 120 60)`} />)}
              <text x="120" y="170" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#c8142c">¿9 dedos?</text>
            </Hoja>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Yo dibujé una catedral gótica
export const Dibujo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const progreso = interpolate(g, [612, 750], [0, 1], clamp);
  const semanas = g >= 683 ? Math.min(3, 1 + Math.floor((g - 683) / 20)) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="dibujo26">
        <g transform={camara(frame, [[0, 540, 960, 1], [125, 540, 960, 1], [150, 293, 1060, 1.8], [200, 293, 1060, 1.85], [215, 540, 900, 1.5], [262, 540, 900, 1.55], [280, 378, 852, 2.6], [dur, 378, 852, 2.8]])}>
          <Salon />
          <g transform="translate(540 960)">
            <Hoja>
              <g transform="translate(0 500) scale(0.95)"><Catedral progreso={progreso} /></g>
            </Hoja>
          </g>
        </g>
        {semanas > 0 && g < 750 && <Cartel x={800} y={300} w={300} k={1} texto={`semana ${semanas}`} fs={44} />}
        <Cartel x={540} y={300} w={460} k={entre(g, 750, 818) ? aparece(g, 750) : 0} texto="200 vidrieras" fs={50} />
        <Cartel x={540} y={300} w={460} k={entre(g, 818, 882) ? aparece(g, 818) : 0} texto="14 gárgolas" fs={50} />
        <Cartel x={540} y={300} w={560} k={aparece(g, 882)} texto="la abuela Remedios" fs={46} fondo="#1b1424" color="#e9e4d4" />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. En la fachada, un Cristo crucificado
export const Cruz: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="cruz26">
        <g transform={camara(frame, [[0, 540, 1000, 1.3], [120, 540, 1099, 3.0], [dur, 540, 1099, 4.0]])}>
          <Salon />
          <g transform="translate(540 960)">
            <Hoja>
              <g transform="translate(0 500) scale(0.95)"><Catedral /></g>
            </Hoja>
          </g>
        </g>
        <Cartel x={540} y={260} w={480} k={aparece(g, 1117)} texto="mucho detalle" fs={50} />
        <Nota x={540} y={1560} k={aparece(g, 1177)} fs={44}>hasta las espinas</Nota>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. El jurado en silencio. «La Navidad es felicidad, no tristeza.»
export const Jurado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="jurado26">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Salon />
          <g transform="translate(220 1500) scale(0.8)"><Concejala frame={frame} boca={g >= 1355 ? "sonrisa" : "linea"} brazos={g >= 1355 ? "papel" : "abajo"} /></g>
          <g transform="translate(540 1500) scale(0.8)"><Alcalde frame={frame} boca="linea" /></g>
          <g transform="translate(860 1500) scale(0.8)"><Cura frame={frame} /></g>
          <Mesa />
          <rect x="60" y="1510" width="960" height="140" fill="#3a2418" />
          <Cartel x={540} y={360} w={240} k={entre(g, 1301, 1355) ? 1 : 0} texto="…" fs={80} fondo="#1b1424" color="#e9e4d4" />
          <Bocadillo x={360} y={560} w={560} k={entre(g, 1355, 1565) ? aparece(g, 1355) : 0} fs={28}>«Bonita, la Navidad es felicidad…»</Bocadillo>
          <Bocadillo x={360} y={700} w={360} k={aparece(g, 1530)} fs={30}>«…no tristeza.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. La explicación de Edda
export const Explica: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const paso = g < 1697 ? 0 : g < 1813 ? 1 : g < 1948 ? 2 : 3;
  return (
    <AbsoluteFill>
      <Lienzo id="explica26">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 540, 1000, 1.08]])}>
          <Salon />
          <g transform="translate(540 1720) scale(0.85)"><EddaCuerpo id="edEx26" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={0} /></g>
          {paso === 0 && (
            <g transform={`translate(540 600) scale(${aparece(g, 1645)})`}>
              <path d="M0,-150 L30,-40 L150,-40 L50,20 L90,140 L0,60 L-90,140 L-50,20 L-150,-40 L-30,-40 Z" fill="#f2c23a" stroke="#000" strokeWidth="5" />
              <text y="230" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#1b1424">un nacimiento</text>
            </g>
          )}
          {paso === 1 && <Cartel x={540} y={560} w={680} k={aparece(g, 1697)} texto="por pensar diferente" fs={52} fondo="#1b1424" color="#e9e4d4" />}
          {paso === 2 && (
            <g transform={`translate(540 600) scale(${aparece(g, 1813)})`}>
              <path d="M-200,40 L0,-110 L200,40 Z" fill="#8a6a4a" stroke="#000" strokeWidth="5" />
              <rect x="-170" y="40" width="340" height="140" fill="#a8845a" stroke="#000" strokeWidth="5" />
              <text y="270" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">sin la cruz…</text>
              <text y="330" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#5c1628">…se queda sin final</text>
            </g>
          )}
          {paso === 3 && <Cartel x={540} y={560} w={600} k={aparece(g, 1948)} texto="yo también" fs={64} fondo="#5c1628" color="#e9e4d4" />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. El alcalde piensa; el cura le da la razón
export const CuraEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const habla = g >= 2146;
  return (
    <AbsoluteFill>
      <Lienzo id="cura26">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [75, 540, 1050, 1.02], [90, 800, 1100, 1.4], [dur, 800, 1100, 1.45]])}>
          <Salon />
          <g transform="translate(220 1500) scale(0.8)"><Concejala frame={frame} boca={habla ? "o" : "linea"} cierre={habla ? 0 : undefined} /></g>
          <g transform="translate(540 1500) scale(0.8)"><Alcalde frame={frame} cierre={0.6} /></g>
          <g transform="translate(860 1500) scale(0.8)"><Cura frame={frame} boca={habla ? "sonrisa" : "linea"} brazos={entre(g, 2290, 2373) ? "arriba" : "abajo"} /></g>
          <Mesa />
          <rect x="60" y="1510" width="960" height="140" fill="#3a2418" />
          {!habla && [0, 1, 2].map((i) => <circle key={i} cx={600 + i * 40} cy={820 - i * 40} r={10 + i * 6} fill="#f4efe0" stroke="#000" strokeWidth="3" opacity={Math.floor(frame / 10) % 3 >= i ? 1 : 0} />)}
          <Bocadillo x={760} y={720} w={460} k={entre(g, 2290, 2373) ? aparece(g, 2290) : 0} fs={30}>«Tiene razón.»</Bocadillo>
          <Bocadillo x={720} y={720} w={540} k={entre(g, 2373, 2473) ? aparece(g, 2373) : 0} fs={28}>«¡Por fin una catedral!»</Bocadillo>
          <Bocadillo x={720} y={720} w={540} k={aparece(g, 2473)} fs={28}>«Siempre me dibujan renos.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Gané, por unanimidad
export const Gane: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const unanime = g >= 2576;
  const segundo = g >= 2634;
  return (
    <AbsoluteFill>
      <Lienzo id="gane26">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Salon />
          {[[220, 0], [540, 1], [860, 2]].map(([x, i]) => (
            <g key={i} transform={`translate(${x} 1150) scale(0.55)`}>
              {i === 0 && <Concejala frame={frame} brazos={unanime ? "arriba" : "abajo"} />}
              {i === 1 && <Alcalde frame={frame} brazos={unanime ? "arriba" : "abajo"} />}
              {i === 2 && <Cura frame={frame} brazos={unanime ? "arriba" : "abajo"} boca="sonrisa" />}
            </g>
          ))}
          <rect x="-20" y="1150" width="1120" height="40" fill="#5a3a22" />
          <g transform="translate(400 1720) scale(0.72)"><EddaCuerpo id="edGa26" brazos="juntas" cierre={0.5} mx={20} /></g>
          <g transform={`translate(400 1080) scale(${aparece(g, 2538)})`}>
            <circle r="60" fill="#f2c23a" stroke="#000" strokeWidth="6" />
            <text y="20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#1b1424">1º</text>
            <path d="M-30,-60 L-50,-120 M30,-60 L50,-120" stroke="#c8142c" strokeWidth="14" />
          </g>
          {segundo && (
            <g>
              <g transform="translate(800 1720)"><Nino frame={frame} boca={g >= 2755 ? "sonrisa" : "linea"} /></g>
              <g transform="translate(800 1240)"><circle r="44" fill="#c8c4cc" stroke="#000" strokeWidth="5" /><text y="16" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">2º</text></g>
            </g>
          )}
          <Cartel x={540} y={400} w={520} k={entre(g, 2576, 2755) ? aparece(g, 2576) : 0} texto="por unanimidad" fs={50} fondo="#1b1424" color="#c9b04a" />
          <Bocadillo x={700} y={500} w={620} k={aparece(g, 2755)} fs={28}>«¡Un belén con gárgolas!»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. El calendario: mamá compra veinte; Fermín lo cuelga en la funeraria
export const Calendario: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 2963 ? 0 : g < 3032 ? 1 : 2;
  const Cal: React.FC<{ s?: number }> = ({ s = 1 }) => (
    <g transform={`scale(${s})`}>
      <rect x="-260" y="-360" width="520" height="720" fill="#fff" stroke="#000" strokeWidth="6" />
      <rect x="-260" y="-360" width="520" height="90" fill="#c8142c" />
      <text y="-298" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#fff">DICIEMBRE</text>
      <g transform="translate(0 220) scale(0.45)"><Catedral lunes /></g>
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-230 + (i % 7) * 66} y={250 + Math.floor(i / 7) * 50} width="50" height="36" fill="#f4efe0" stroke="#000" strokeWidth="2" />)}
    </g>
  );
  return (
    <AbsoluteFill>
      <Lienzo id="calendario26">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 540, 1000, 1.06]])}>
          {fase < 2 ? <Cuarto /> : <rect width="1080" height="1920" fill="#2a2234" />}
          {fase === 0 && <g transform="translate(540 860)"><Cal /></g>}
          {fase === 1 && (
            <g>
              {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${720 + i * 6} ${1100 - i * 30}) rotate(${-4 + i * 2}) scale(0.5)`}><Cal /></g>)}
              <g transform="translate(260 1720)"><Mama sonrisa={1} /></g>
              <Cartel x={720} y={500} w={200} k={aparece(g, 2963)} texto="×20" fs={64} />
            </g>
          )}
          {fase === 2 && (
            <g>
              <g transform="translate(320 800) scale(0.55)"><Cal /></g>
              <g transform="translate(760 1720) scale(0.85)"><Fermin cierre={0.3} mx={-30} /></g>
              <rect x="-20" y="1650" width="1120" height="300" fill="#1b1424" />
              <Nota x={320} y={1120} k={aparece(g, 3129)} fs={40}>reconforta</Nota>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes, la firma escondida
export const Firma: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="firma26">
        <g transform={camara(frame, [[0, 540, 960, 1], [90, 540, 960, 1], [160, 208, 1300, 4.5], [dur, 208, 1300, 5]])}>
          <rect width="1080" height="1920" fill={PALETA.noche} />
          <g transform="translate(540 960)">
            <Hoja>
              <g transform="translate(0 500) scale(0.95)"><Catedral lunes /></g>
            </Hoja>
          </g>
        </g>
        <Cartel x={540} y={300} w={460} k={aparece(g, 3388)} texto="nadie lo ha visto" fs={46} />
        <Cartel x={540} y={1560} w={360} k={aparece(g, 3470)} texto="mi firma" fs={60} fondo="#1b1424" color="#c9b04a" />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { CajaLunes, Dedo, EddaCabeza, cabeza };
