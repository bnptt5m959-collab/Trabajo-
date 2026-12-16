import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });

// ---------- Piezas ----------

const Bocadillo: React.FC<{ x: number; y: number; w: number; k: number; children: React.ReactNode; fs?: number }> = ({ x, y, w, k, children, fs = 36 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-60" width={w} height="110" rx="24" fill="#f4efe0" stroke="#000" strokeWidth="5" />
      <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill="#1b1424">{children}</text>
    </g>
  );

// Hugo (6) y Martina (8). Pies en (0,0)
const Hugo: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba" | "papel"; cierre?: number; extra?: React.ReactNode }> = ({ frame, boca = "linea", brazos = "abajo", cierre, extra }) => (
  <g transform="scale(0.5)">
    <Adulto id="hugo16" frame={frame} ropa="#3a8aca" pantalon="#2a3a5a" boca={boca} brazos={brazos} cierre={cierre}
      pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 L80,-70 L50,-40 L20,-80 L-10,-40 L-40,-80 L-70,-40 Z" fill="#c8a050" stroke="#000" strokeWidth="5" />}
      extra={extra} />
  </g>
);

const Martina: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba" | "papel"; cierre?: number; extra?: React.ReactNode; llora?: boolean }> = ({ frame, boca = "linea", brazos = "abajo", cierre, extra, llora = false }) => (
  <g transform="scale(0.56)">
    <Adulto id="martina16" frame={frame} ropa="#e8445a" pantalon="#f4efe0" boca={boca} brazos={brazos} cierre={cierre}
      pelo={
        <g>
          <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#6a3a22" stroke="#000" strokeWidth="5" />
          {[-1, 1].map((s) => <ellipse key={s} cx={s * 130} cy="-20" rx="34" ry="60" fill="#6a3a22" stroke="#000" strokeWidth="5" />)}
        </g>
      }
      extra={
        <g>
          {extra}
          {llora && [-40, 40].map((x, i) => <ellipse key={x} cx={x} cy={30 + ((frame * 4 + i * 20) % 90)} rx="8" ry="12" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}
        </g>
      } />
  </g>
);

const Vecina: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba" | "papel"; cierre?: number }> = ({ frame, boca = "sonrisa", brazos = "abajo", cierre }) => (
  <Adulto id="vecina16" frame={frame} ropa="#3aaa6a" pantalon="#2a2a30" boca={boca} brazos={brazos} cierre={cierre} piel="#f0cfb2"
    pelo={<g><path d="M-110,10 C-130,-150 130,-150 110,10 C80,-70 -80,-70 -110,10 Z" fill="#c86a3a" stroke="#000" strokeWidth="5" /><circle cx="0" cy="-130" r="40" fill="#c86a3a" stroke="#000" strokeWidth="5" /></g>} />
);

const Salon: React.FC<{ oscuro?: number }> = ({ oscuro = 0 }) => (
  <g>
    <rect width="1080" height="1920" fill="#e8dcc8" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 190} y="0" width="80" height="1650" fill="#ddd0b8" />)}
    <rect x="-20" y="1650" width="1120" height="300" fill="#b88a5a" />
    {oscuro > 0 && <rect width="1080" height="1920" fill="#0b0b14" opacity={oscuro} />}
  </g>
);

const Reloj: React.FC<{ x: number; y: number; giro: number }> = ({ x, y, giro }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="70" fill="#f4efe0" stroke="#000" strokeWidth="6" />
    <path d={`M0,0 L${Math.sin(giro) * 50},${-Math.cos(giro) * 50}`} stroke="#000" strokeWidth="6" strokeLinecap="round" />
    <path d={`M0,0 L${Math.sin(giro / 12) * 32},${-Math.cos(giro / 12) * 32}`} stroke="#000" strokeWidth="8" strokeLinecap="round" />
  </g>
);

// Cama con niño tumbado (cabeza a la izquierda)
const Cama: React.FC<{ x: number; y: number; children?: React.ReactNode }> = ({ x, y, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-260" y="-40" width="520" height="80" fill="#8a6a4a" stroke="#000" strokeWidth="5" />
    <rect x="-280" y="-150" width="30" height="230" fill="#6a4a30" stroke="#000" strokeWidth="5" />
    <rect x="250" y="-100" width="30" height="180" fill="#6a4a30" stroke="#000" strokeWidth="5" />
    <ellipse cx="-190" cy="-60" rx="60" ry="26" fill="#f4efe0" stroke="#000" strokeWidth="4" />
    {children}
  </g>
);

const Zs: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const t = ((frame + i * 20) % 60) / 60;
      return <text key={i} x={x + t * 60} y={y - t * 120} fontFamily={fuenteTitulo} fontWeight="700" fontSize={30 + t * 30} fill="#7ac6ff" opacity={1 - t}>Z</text>;
    })}
  </g>
);

// ---------- Escenas ----------

// 1. La vecina del quinto
export const Vecina16: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="vecina16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#c8c0b0" />
          <rect x="560" y="700" width="380" height="950" fill="#8a5a3a" stroke="#000" strokeWidth="8" />
          <circle cx="890" cy="1200" r="16" fill="#c9b04a" stroke="#000" strokeWidth="4" />
          <rect x="690" y="760" width="120" height="70" fill="#c9b04a" stroke="#000" strokeWidth="4" />
          <text x="750" y="812" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">5º</text>
          <rect x="-20" y="1650" width="1120" height="300" fill="#6a6a6a" />
          <g transform="translate(760 1700)"><Vecina frame={frame} brazos={g < 170 ? "papel" : "abajo"} /></g>
          <g transform="translate(250 1700)">
            <EddaCuerpo id="edVe16" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={30} />
          </g>
          {g >= 172 && g < 262 && (
            <g transform="translate(100 1700) scale(0.5)" opacity={aparece(g, 172)}>
              <Mama sonrisa={1} />
            </g>
          )}
          <Bocadillo x={600} y={500} w={520} k={g < 170 ? aparece(g, 50) : 0}>«¿Me cuidas a los niños?»</Bocadillo>
          {g >= 262 && <text x="540" y="520" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424" opacity={aparece(g, 262)}>(no conoce a nadie más)</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Hugo y Martina: "¿Eres un fantasma?" "Todavía no."
export const Ninos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const nombres = aparece(g, 356);
  const edades = aparece(g, 412);
  return (
    <AbsoluteFill>
      <Lienzo id="ninos16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [140, 540, 1050, 1.04], [150, 540, 1250, 1.3], [dur, 540, 1250, 1.35]])}>
          <Salon />
          <g transform="translate(250 1700)"><Hugo frame={frame} boca={g >= 565 && g < 640 ? "o" : "linea"} cierre={0} /></g>
          <g transform="translate(450 1700)"><Martina frame={frame} cierre={0} /></g>
          <g transform="translate(800 1700)">
            <EddaCuerpo id="edNi16" brazos="juntas" cierre={cierreAuto(frame, 0.5, 3)} mx={-30} />
          </g>
          {nombres > 0 && g < 494 && (
            <g opacity={nombres}>
              <text x="250" y="1250" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Hugo{edades > 0 ? ", 6" : ""}</text>
              <text x="450" y="1200" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Martina{edades > 0 ? ", 8" : ""}</text>
            </g>
          )}
          <Bocadillo x={330} y={1060} w={460} k={g >= 565 && g < 667 ? aparece(g, 565) : 0}>«¿Eres un fantasma?»</Bocadillo>
          <Bocadillo x={760} y={940} w={360} k={g >= 667 ? aparece(g, 667) : 0}>«Todavía no.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. El escondite: dos horas en el armario
export const Escondite: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const giro = interpolate(g, [880, 940], [0, Math.PI * 4], clamp);
  const abre = interpolate(g, [945, 960], [0, 1], clamp);
  const busca = g < 945;
  return (
    <AbsoluteFill>
      <Lienzo id="escondite16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [220, 540, 1050, 1.05], [226, 760, 1200, 1.35], [dur, 760, 1200, 1.4]])}>
          <Salon />
          <Reloj x={200} y={420} giro={giro} />
          {g >= 884 && g < 945 && <text x="200" y="560" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">2 horas</text>}
          {/* armario */}
          <g transform="translate(760 1650)">
            <rect x="-200" y="-900" width="400" height="900" fill="#6a4a30" stroke="#000" strokeWidth="8" />
            <rect x="-180" y="-880" width="360" height="870" fill="#0b0a10" />
            {abre > 0 && (
              <g transform="translate(0 70) scale(0.85)">
                <EddaCuerpo id="edEs16" brazos="juntas" cierre={0.2} mx={0} />
              </g>
            )}
            {[-1, 1].map((s) => (
              <rect key={s} x={s < 0 ? -200 : 200 - 200 * (1 - abre * 0.85)} y="-900" width={200 * (1 - abre * 0.85)} height="900" fill="#8a5a3a" stroke="#000" strokeWidth="6" transform={s < 0 ? "" : ""} />
            ))}
            {abre === 0 && [-30, 30].map((x) => <circle key={x} cx={x} cy="-440" r="8" fill="#c9b04a" stroke="#000" strokeWidth="3" />)}
          </g>
          {busca && (
            <>
              <g transform={`translate(${200 + Math.sin(frame * 0.05) * 120} 1700)`}><Hugo frame={frame} boca="o" brazos="arriba" /></g>
              <g transform={`translate(${380 - Math.sin(frame * 0.05) * 100} 1700)`}><Martina frame={frame} boca="o" /></g>
            </>
          )}
          {!busca && (
            <>
              <g transform="translate(300 1700)"><Hugo frame={frame} boca="o" cierre={0} /></g>
              <g transform="translate(450 1700)"><Martina frame={frame} boca="o" cierre={0} /></g>
            </>
          )}
          {g >= 1058 && (
            <text x="760" y="680" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#1b1424" opacity={aparece(g, 1058)}>¡qué divertido!</text>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. El documental de las hojas
export const Documental: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const hoja = interpolate(g, [1190, 1320], [0, 1], clamp);
  const fin = g >= 1395;
  return (
    <AbsoluteFill>
      <Lienzo id="docu16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Salon oscuro={0.5} />
          <g transform="translate(540 700)">
            <rect x="-380" y="-260" width="760" height="500" rx="20" fill="#1b1424" stroke="#000" strokeWidth="8" />
            <rect x="-350" y="-230" width="700" height="440" fill={fin ? "#050507" : "#d8c088"} />
            {!fin ? (
              <g>
                <path transform={`rotate(${hoja * 20})`} d="M0,-150 C120,-80 120,80 0,150 C-120,80 -120,-80 0,-150 Z" fill={`rgb(${200 - hoja * 120},${140 - hoja * 90},${40 - hoja * 20})`} stroke="#000" strokeWidth="5" opacity={1 - hoja * 0.6} />
                <path d="M0,-150 L0,150" stroke="#000" strokeWidth="4" opacity={1 - hoja * 0.6} />
                {hoja > 0.4 && Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={-100 + i * 40} cy={170 - (i % 2) * 20} r="8" fill="#6a4a2a" opacity={hoja} />)}
                <text x="0" y="200" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">La descomposición del otoño</text>
              </g>
            ) : (
              <text y="20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#e9e4d4">FIN</text>
            )}
          </g>
          {/* sofá */}
          <rect x="140" y="1440" width="800" height="210" rx="30" fill="#7a3a4a" stroke="#000" strokeWidth="6" />
          <g transform="translate(320 1600)"><Hugo frame={frame} cierre={0} boca="o" /></g>
          <g transform="translate(540 1600)"><Martina frame={frame} cierre={fin ? 0.3 : 0} boca={fin ? "nervios" : "o"} llora={fin} /></g>
          <g transform="translate(820 1700) scale(0.8)">
            <EddaCuerpo id="edDo16" brazos="juntas" cierre={0.5} mx={-30} my={-30} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Dormitorio: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#2a3048" />
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={(i * 173) % 1080} cy={200 + ((i * 97) % 600)} r="5" fill="#f2d04a" opacity="0.6" />)}
    <rect x="380" y="260" width="320" height="380" fill="#141a30" stroke="#000" strokeWidth="8" />
    <circle cx="600" cy="380" r="50" fill={PALETA.luna} />
    <rect x="-20" y="1650" width="1120" height="300" fill="#4a3a5a" />
  </g>
);

// Libro abierto con dibujo
const Libro: React.FC<{ titulo: string; children: React.ReactNode }> = ({ titulo, children }) => (
  <g>
    <path d="M-340,-220 L0,-190 L340,-220 L340,220 L0,250 L-340,220 Z" fill="#f4efe0" stroke="#000" strokeWidth="6" />
    <path d="M0,-190 L0,250" stroke="#000" strokeWidth="4" />
    <text x="-170" y="-140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#1b1424">{titulo}</text>
    {children}
  </g>
);

const Lobo: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-60,60 L-80,-60 L-40,-20 L0,-60 L40,-20 L80,-60 L60,60 C40,100 -40,100 -60,60 Z" fill="#2a2a34" />
    <circle cx="-26" cy="10" r="10" fill="#f2d04a" />
    <circle cx="26" cy="10" r="10" fill="#f2d04a" />
  </g>
);

// 5. Caperucita, la versión de verdad
export const Cuento: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const libro = aparece(g, 1530);
  const verdad = g >= 1578;
  return (
    <AbsoluteFill>
      <Lienzo id="cuento16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Dormitorio />
          <Cama x={360} y={1560}>
            <g transform="translate(-120 -90) rotate(-90) scale(0.5)"><Hugo frame={frame} cierre={0} boca={g >= 1730 && g < 1836 ? "o" : "linea"} /></g>
          </Cama>
          <g transform="translate(870 1700) scale(0.85)">
            <EddaCuerpo id="edCu16" brazos="libro" cierre={cierreAuto(frame, 0.5, 4)} mx={-20} my={20} />
          </g>
          <g transform="translate(160 1700) scale(0.9)"><Martina frame={frame} cierre={0} /></g>
          {libro > 0 && (
            <g transform={`translate(540 640) scale(${libro})`}>
              <Libro titulo="Caperucita">
                <g transform="translate(170 0)">
                  {verdad ? (
                    <g>
                      <Lobo s={1.4} />
                      <text y="160" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#7a1420">(sin cazador)</text>
                    </g>
                  ) : (
                    <path d="M-50,80 L0,-80 L50,80 Z" fill="#e8445a" stroke="#000" strokeWidth="5" />
                  )}
                </g>
                <text x="-170" y="0" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">{verdad ? "versión de verdad" : "érase una vez…"}</text>
              </Libro>
            </g>
          )}
          <Bocadillo x={420} y={1080} w={600} fs={30} k={g >= 1730 && g < 1836 ? aparece(g, 1730) : 0}>«¿Por qué no se arrepiente?»</Bocadillo>
          <Bocadillo x={600} y={1080} w={640} fs={30} k={g >= 1836 ? aparece(g, 1836) : 0}>«Los lobos no tienen abogado.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Los tres cerditos según el lobo
export const Cerditos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lobo = g >= 2140;
  const abogada = g >= 2230;
  return (
    <AbsoluteFill>
      <Lienzo id="cerditos16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Dormitorio />
          <g transform={`translate(540 600) scale(${aparece(g, 1990)})`}>
            <Libro titulo="3 cerditos">
              <g transform="translate(170 0)">
                <Lobo s={1.1} />
                <text y="150" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">según el lobo</text>
              </g>
              {[0, 1, 2].map((i) => <circle key={i} cx={-250 + i * 80} cy="60" r="26" fill="#f29ac4" stroke="#000" strokeWidth="4" />)}
            </Libro>
          </g>
          <g transform="translate(300 1700)">
            <Hugo frame={frame} boca={lobo ? "nervios" : "linea"} cierre={0}
              extra={lobo ? <g>{[-1, 1].map((s) => <path key={s} d={`M${s * 50},-110 L${s * 80},-190 L${s * 100},-100 Z`} fill="#2a2a34" stroke="#000" strokeWidth="4" />)}</g> : undefined} />
            {lobo && <text y="-470" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#e9e4d4">lobo de mayor</text>}
          </g>
          <g transform="translate(560 1700)">
            <Martina frame={frame} cierre={0.3} brazos={abogada ? "papel" : "abajo"}
              extra={abogada ? <g><circle cx="-40" cy="-10" r="34" fill="none" stroke="#000" strokeWidth="5" /><circle cx="40" cy="-10" r="34" fill="none" stroke="#000" strokeWidth="5" /></g> : undefined} />
            {abogada && <text y="-480" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#e9e4d4">abogada de lobos</text>}
          </g>
          <g transform="translate(870 1700) scale(0.85)">
            <EddaCuerpo id="edCe16" brazos="libro" cierre={cierreAuto(frame, 0.5, 5)} mx={-30} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. El truco para dormir
export const Truco: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tumba = interpolate(g, [2425, 2445], [0, 1], clamp);
  const imitan = g >= 2520;
  const duermen = g >= 2626;
  const salto = !imitan ? Math.abs(Math.sin(frame * 0.4)) * 80 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="truco16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1100, 1.1]])}>
          <Dormitorio />
          {!imitan ? (
            <>
              <g transform={`translate(260 ${1700 - salto})`}><Hugo frame={frame} boca="sonrisa" brazos="arriba" cierre={0} /></g>
              <g transform={`translate(460 ${1700 - Math.abs(Math.sin(frame * 0.4 + 1)) * 80})`}><Martina frame={frame} boca="sonrisa" brazos="arriba" cierre={0} /></g>
            </>
          ) : (
            <>
              <Cama x={330} y={1300}>
                <g transform="translate(140 -90) rotate(-90) scale(0.5)"><Hugo frame={frame} cierre={duermen ? 1 : 0.4} /></g>
              </Cama>
              <Cama x={330} y={1580}>
                <g transform="translate(140 -90) rotate(-90) scale(0.56)"><Martina frame={frame} cierre={duermen ? 1 : 0.4} /></g>
              </Cama>
              {duermen && <><Zs x={150} y={1150} frame={frame} /><Zs x={150} y={1430} frame={frame + 30} /></>}
            </>
          )}
          <g opacity={1 - tumba} transform="translate(830 1700)">
            <EddaCuerpo id="edTr16" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={-20} />
          </g>
          {tumba > 0 && (
            <g opacity={tumba} transform="translate(330 1790) rotate(90) scale(0.8)">
              <EddaCuerpo id="edTr16b" brazos="juntas" cierre={1} mx={0} />
            </g>
          )}
          {g >= 2440 && g < 2626 && (
            <g transform="translate(620 560)" opacity={aparece(g, 2440)}>
              <rect x="-260" y="-150" width="520" height="300" rx="20" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text x="-230" y="-80" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">1. Muy recta</text>
              <text x="-230" y="-10" fontFamily={fuenteMano} fontSize="30" fill="#1b1424" opacity={aparece(g, 2490)}>2. Manos al pecho</text>
              <text x="-230" y="60" fontFamily={fuenteMano} fontSize="30" fill="#1b1424" opacity={aparece(g, 2555)}>3. No pensar</text>
            </g>
          )}
          {duermen && (
            <g transform="translate(760 560)" opacity={aparece(g, 2626)}>
              <circle r="100" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <text y="20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#1b1424">3:00</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. La vecina vuelve: los niños muy quietos, con las manos cruzadas
export const Vuelve: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const luz = aparece(g, 2696, 8);
  const grito = g >= 2968 && g < 3030;
  const gritoPeq = g >= 3094 && g < 3140;
  const respiran = g >= 3036;
  const temblor = grito ? Math.sin(frame * 3) * 10 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="vuelve16">
        <g transform={`translate(${temblor} 0) ${camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1100, 1.08]])}`}>
          <Dormitorio />
          <rect x="0" y="0" width="1080" height="1920" fill="#f2d04a" opacity={luz * 0.12} />
          <Cama x={330} y={1300}>
            <g transform="translate(140 -90) rotate(-90) scale(0.5)"><Hugo frame={frame} cierre={1} /></g>
          </Cama>
          <Cama x={330} y={1580}>
            <g transform="translate(140 -90) rotate(-90) scale(0.56)"><Martina frame={frame} cierre={1} /></g>
          </Cama>
          {respiran && <><Zs x={150} y={1150} frame={frame} /><Zs x={150} y={1430} frame={frame + 30} /></>}
          <g transform="translate(840 1700)">
            <Vecina frame={frame} boca={grito || gritoPeq ? "o" : "linea"} brazos={grito ? "arriba" : "abajo"} cierre={grito ? 0 : undefined} />
          </g>
          {grito && <text x="760" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="130" fill="#d0142c">¡AAAH!</text>}
          {gritoPeq && <text x="760" y="640" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#d0142c">ah.</text>}
          <g transform="translate(600 1700) scale(0.75)">
            <EddaCuerpo id="edVu16" brazos="juntas" cierre={cierreAuto(frame, 0.5, 7)} mx={30} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Veinte euros y "no hace falta que vuelvas". El jueves vuelvo.
export const Pago: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const billete = aparece(g, 3150);
  const cartel = aparece(g, 3290);
  const calendario = aparece(g, 3410);
  return (
    <AbsoluteFill>
      <Lienzo id="pago16">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#c8c0b0" />
          <rect x="560" y="700" width="380" height="950" fill="#8a5a3a" stroke="#000" strokeWidth="8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#6a6a6a" />
          <g transform="translate(760 1700)"><Vecina frame={frame} boca="linea" brazos={g < 3200 ? "papel" : "abajo"} cierre={0.5} /></g>
          {cartel > 0 && (
            <>
              <g transform="translate(640 1700)"><Hugo frame={frame} cierre={0} brazos="arriba" /></g>
              <g transform="translate(880 1700)"><Martina frame={frame} cierre={0} brazos="arriba" /></g>
              <g transform={`translate(760 1180) scale(${cartel})`}>
                <rect x="-170" y="-60" width="340" height="110" fill="#f4efe0" stroke="#000" strokeWidth="5" />
                <text y="20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#e8445a">¡VUELVE!</text>
              </g>
            </>
          )}
          <g transform="translate(250 1700)">
            <EddaCuerpo id="edPa16" brazos="juntas" cierre={cierreAuto(frame, 0.5, 8)} mx={30} />
          </g>
          {billete > 0 && g < 3290 && (
            <g transform={`translate(400 600) rotate(-6) scale(${billete})`}>
              <rect x="-200" y="-100" width="400" height="200" rx="10" fill="#7aaaca" stroke="#000" strokeWidth="6" />
              <text y="30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#1b1424">20 €</text>
            </g>
          )}
          <Bocadillo x={600} y={420} w={640} fs={30} k={g >= 3200 && g < 3290 ? aparece(g, 3200) : 0}>«No hace falta que vuelvas.»</Bocadillo>
          {calendario > 0 && (
            <g transform={`translate(270 560) scale(${calendario})`}>
              <rect x="-170" y="-150" width="340" height="300" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <rect x="-170" y="-150" width="340" height="70" fill="#7a1420" />
              <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#1b1424">JUEVES</text>
              <ellipse cx="0" cy="22" rx="150" ry="70" fill="none" stroke="#d0142c" strokeWidth="8" opacity={aparece(g, 3434)} />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes se quedó en casa: demasiado ruido para estar tan vivos
export const LunesRuido: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ruido = g >= 3560 && g < 3680;
  const orejeras = aparece(g, 3620);
  return (
    <AbsoluteFill>
      <Lienzo id="lunes16">
        <g transform={camara(frame, [[0, 540, 1000, 1.5], [dur, 540, 1000, 1.65]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <PapelPintado />
          <g transform={`translate(${540 + (ruido ? Math.sin(frame * 3) * 4 : 0)} 1080) scale(1.1)`}>
            <CajaLunes abierta />
          </g>
          {orejeras > 0 && (
            <g transform="translate(540 900)" opacity={orejeras}>
              <path d="M-150,60 C-150,-80 150,-80 150,60" stroke="#1b1424" strokeWidth="14" fill="none" />
              {[-1, 1].map((s) => <ellipse key={s} cx={s * 150} cy="70" rx="40" ry="50" fill="#7a3a9a" stroke="#000" strokeWidth="5" />)}
            </g>
          )}
          {ruido && ["¡JA JA!", "¡OTRO!", "¡AAAH!"].map((t, i) => (
            <text key={t} x={260 + i * 280} y={700 + (i % 2) * 80} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#f2d04a" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame * 0.3 + i))}>{t}</text>
          ))}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
