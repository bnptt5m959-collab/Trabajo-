import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, Dedo, EddaCuerpo, Fermin, Mama, Polilla, cierreAuto } from "../lunes/personajes";
import { CabezaSimple } from "../lunes/secundarios";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });

// ---------- Piezas ----------

// Adulto genérico: pies en (0,0), cabeza en (0,-720)
export const Adulto: React.FC<{ id: string; frame: number; ropa: string; pelo: React.ReactNode; piel?: string; boca?: "o" | "linea" | "sonrisa" | "nervios"; cierre?: number; brazos?: "abajo" | "arriba" | "papel"; extra?: React.ReactNode; pantalon?: string }> = ({
  id, frame, ropa, pelo, piel = "#e6c7a8", boca = "linea", cierre, brazos = "abajo", extra, pantalon = "#3a3448",
}) => (
  <g>
    {[-34, 34].map((x) => (
      <g key={x}>
        <rect x={x - 13} y="-230" width="26" height="210" fill={pantalon} stroke="#000" strokeWidth="4" />
        <path d={`M${x - 18},-24 L${x + 24},-24 C${x + 34},-24 ${x + 38},-10 ${x + 38},0 L${x - 20},0 Z`} fill="#08070b" />
      </g>
    ))}
    <path d="M-90,-600 C-120,-450 -130,-300 -120,-210 L120,-210 C130,-300 120,-450 90,-600 C40,-630 -40,-630 -90,-600 Z" fill={ropa} stroke="#000" strokeWidth="5" />
    {brazos === "arriba" ? (
      <>
        <Dedo d="M-80,-580 C-140,-650 -160,-720 -150,-790" grosor={22} color={ropa} />
        <Dedo d="M80,-580 C140,-650 160,-720 150,-790" grosor={22} color={ropa} />
      </>
    ) : brazos === "papel" ? (
      <>
        <Dedo d="M-80,-580 C-110,-500 -80,-460 -40,-470" grosor={22} color={ropa} />
        <Dedo d="M80,-580 C110,-500 80,-460 40,-470" grosor={22} color={ropa} />
        <rect x="-70" y="-560" width="140" height="180" fill="#f4efe0" stroke="#000" strokeWidth="4" />
      </>
    ) : (
      <>
        <Dedo d="M-80,-580 C-120,-480 -130,-400 -120,-330" grosor={22} color={ropa} />
        <Dedo d="M80,-580 C120,-480 130,-400 120,-330" grosor={22} color={ropa} />
      </>
    )}
    <g transform="translate(0 -720)">
      <CabezaSimple id={id} piel={piel} cierre={cierre ?? cierreAuto(frame, 0.35, id.length)} boca={boca} pelo={pelo} extra={extra} />
    </g>
  </g>
);

const Aula: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#d8d0b8" />
    <rect x="120" y="300" width="840" height="520" fill="#2e4a3a" stroke="#6a4a30" strokeWidth="20" />
    <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
    <circle cx="960" cy="180" r="60" fill="#f4efe0" stroke="#000" strokeWidth="6" />
    <path d="M960,180 L960,140 M960,180 L990,190" stroke="#000" strokeWidth="5" />
  </g>
);

// Cartel de asignatura con nota
const Nota: React.FC<{ asignatura: string; nota: string; k: number; sello: number; rojo?: boolean; y?: number }> = ({ asignatura, nota, k, sello, rojo = false, y = 260 }) =>
  k <= 0 ? null : (
    <g transform={`translate(540 ${y}) scale(${k})`}>
      <rect x="-380" y="-90" width="760" height="180" rx="16" fill="#f4efe0" stroke="#000" strokeWidth="7" />
      <text x="-340" y="24" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#1b1424">{asignatura}</text>
      {sello > 0 && (
        <g transform={`translate(260 0) rotate(-10) scale(${2.2 - sello * 1.2})`} opacity={sello}>
          <circle r="76" fill="none" stroke={rojo ? "#d0142c" : "#2a8a3a"} strokeWidth="10" />
          <text y="30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill={rojo ? "#d0142c" : "#2a8a3a"}>{nota}</text>
        </g>
      )}
    </g>
  );

const PeloCorto: React.FC<{ color: string }> = ({ color }) => (
  <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={color} stroke="#000" strokeWidth="5" />
);

// ---------- Escenas ----------

// 1. Las notas del primer trimestre
export const Boletin: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sobre = aparece(g, 30);
  const menos = g >= 262;
  return (
    <AbsoluteFill>
      <Lienzo id="boletin13">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [250, 540, 1050, 1.06], [262, 540, 900, 1.35], [dur, 540, 900, 1.4]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          {sobre > 0 && (
            <g transform={`translate(540 700) rotate(-3) scale(${sobre})`}>
              <rect x="-300" y="-220" width="600" height="440" fill="#f4efe0" stroke="#000" strokeWidth="7" />
              <text y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#1b1424">BOLETÍN DE NOTAS</text>
              <text y="-100" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">1er trimestre · Edda</text>
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <path d={`M-250,${-40 + i * 50} L250,${-40 + i * 50}`} stroke="#c8c0a8" strokeWidth="3" />
                  {g >= 180 + i * 8 && i < 4 && <text x="200" y={-50 + i * 50} fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#2a8a3a">10</text>}
                  {i === 4 && menos && <text x="200" y={-50 + i * 50} fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#d0142c">?</text>}
                </g>
              ))}
            </g>
          )}
          <g transform="translate(540 1720)">
            <EddaCuerpo id="edBo13" brazos="libro" cierre={menos ? 0.6 : cierreAuto(frame, 0.45, 2)} mx={0} rubor={g >= 180 && !menos ? 0.5 : 0} />
          </g>
        </g>
        {menos && <rect width="1080" height="1920" fill="#000" opacity={interpolate(g, [262, 290], [0, 0.25], clamp)} />}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Lengua: la redacción-esquela
export const Lengua: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const esquela = aparece(g, 470);
  const huye = interpolate(g, [606, 640], [0, 1], { ...clamp, easing: (t) => t * t });
  const reloj = g >= 672;
  return (
    <AbsoluteFill>
      <Lienzo id="lengua13">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1020, 1.04]])}>
          <Aula />
          <Nota asignatura="Lengua" nota="10" k={aparece(g, 336)} sello={aparece(g, 366, 8)} />
          <g transform="translate(900 1650)">
            <rect x="-90" y="-500" width="180" height="500" fill="#8aa0b4" stroke="#000" strokeWidth="6" />
            <text y="-400" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">WC</text>
            <circle cx="60" cy="-250" r="10" fill="#c9b04a" />
          </g>
          {huye < 1 && (
            <g transform={`translate(${380 + huye * 520} ${1720 - Math.abs(Math.sin(frame * 0.8)) * (huye > 0 ? 30 : 0)}) scale(0.95)`}>
              <Adulto id="profeL" frame={frame} ropa="#8a5a9a" pelo={<g><PeloCorto color="#c86a3a" /><circle cx="0" cy="-125" r="38" fill="#c86a3a" stroke="#000" strokeWidth="5" /></g>}
                boca={g >= 560 ? "nervios" : "sonrisa"} brazos={huye > 0 ? "arriba" : "papel"} piel={g >= 600 ? "#d8e4d0" : "#e6c7a8"}
                extra={<g><circle cx="-40" cy="-10" r="38" fill="none" stroke="#000" strokeWidth="5" /><circle cx="40" cy="-10" r="38" fill="none" stroke="#000" strokeWidth="5" /></g>} />
            </g>
          )}
          {esquela > 0 && huye === 0 && (
            <g transform={`translate(400 760) rotate(-4) scale(${esquela})`}>
              <rect x="-230" y="-260" width="460" height="520" fill="#f8f6f0" stroke="#000" strokeWidth="5" />
              <rect x="-210" y="-240" width="420" height="480" fill="none" stroke="#000" strokeWidth="14" />
              <path d="M0,-200 L0,-120 M-28,-170 L28,-170" stroke="#000" strokeWidth="10" />
              <text y="-60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">MIS VACACIONES</text>
              <text y="-10" textAnchor="middle" fontFamily={fuenteMano} fontSize="24" fill="#1b1424">(1 julio – 31 agosto)</text>
              <text y="50" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">Descansen en paz.</text>
              <text y="100" textAnchor="middle" fontFamily={fuenteMano} fontSize="22" fill="#1b1424">Sus allegados no las olvidan.</text>
              <text y="190" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="30" fill="#2a8a3a">¡Muy bien escrito!</text>
            </g>
          )}
          {reloj && (
            <g transform="translate(900 1060)" opacity={aparece(g, 672)}>
              <circle r="60" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <path d={`M0,0 L${Math.sin(frame * 0.5) * 40},${-Math.cos(frame * 0.5) * 40}`} stroke="#000" strokeWidth="6" />
              <text y="100" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">un buen rato</text>
            </g>
          )}
          <g transform="translate(160 1720) scale(0.8)">
            <EddaCuerpo id="edLe13" brazos="juntas" cierre={cierreAuto(frame, 0.5, 3)} mx={huye > 0 ? 30 : 10} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Monigote: React.FC<{ x: number; o: number }> = ({ x, o }) => (
  <g transform={`translate(${x} 0)`} opacity={o} stroke="#f4efe0" strokeWidth="6" fill="none" strokeLinecap="round">
    <circle cy="-110" r="22" />
    <path d="M0,-88 L0,-30 M0,-70 L-26,-50 M0,-70 L26,-50 M0,-30 L-20,0 M0,-30 L20,0" />
  </g>
);

// 3. Matemáticas: las restas
export const Mates: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const quedan = g < 866 ? 5 : Math.max(1, 5 - Math.floor((g - 866) / 18));
  return (
    <AbsoluteFill>
      <Lienzo id="mates13">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 940, 1.08]])}>
          <Aula />
          <Nota asignatura="Matemáticas" nota="10" k={aparece(g, 736)} sello={aparece(g, 774, 8)} y={180} />
          <g transform="translate(200 620)">
            {[0, 1, 2, 3, 4].map((i) => (
              <Monigote key={i} x={i * 90} o={i < quedan ? 1 : 0.15} />
            ))}
          </g>
          <text x="660" y="600" fontFamily={fuenteMano} fontSize="60" fill="#f4efe0">5 − {5 - quedan} = {quedan}</text>
          <text x="540" y="760" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#f4efe0" opacity={aparece(g, 930)}>(la familia)</text>
          <g transform="translate(540 1720)">
            <EddaCuerpo id="edMa13" brazos="alfiler" cierre={cierreAuto(frame, 0.5, 4)} mx={-10} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Ciencias: Lunes, ejemplo de conservación
export const Ciencias: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cartel = aparece(g, 1206);
  const premio = aparece(g, 1240);
  return (
    <AbsoluteFill>
      <Lienzo id="ciencias13">
        <g transform={camara(frame, [[0, 540, 1000, 1], [130, 540, 1000, 1.03], [142, 540, 1080, 1.3], [dur, 540, 1080, 1.35]])}>
          <rect width="1080" height="1920" fill="#c8d8e0" />
          <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#1b1424">FERIA DE CIENCIAS</text>
          <Nota asignatura="Ciencias" nota="10" k={aparece(g, 1016)} sello={aparece(g, 1066, 8)} y={260} />
          <rect x="140" y="1250" width="800" height="400" fill="#f4efe0" stroke="#000" strokeWidth="7" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a8e96" />
          {[[220, "#e8445a", "Volcán"], [860, "#3a8aca", "Patata-pila"]].map(([x, c, t], i) => (
            <g key={i} transform={`translate(${x} 1250)`}>
              <path d={i === 0 ? "M-80,0 L-20,-140 L20,-140 L80,0 Z" : "M-60,0 C-80,-80 80,-80 60,0 Z"} fill={c as string} stroke="#000" strokeWidth="5" />
              <text y="60" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">{t}</text>
            </g>
          ))}
          <g transform="translate(540 1250)">
            <rect x="-120" y="-300" width="240" height="300" rx="30" fill="#dfe8f0" opacity="0.6" stroke="#000" strokeWidth="6" />
            <rect x="-130" y="-330" width="260" height="40" rx="10" fill="#c9b04a" stroke="#000" strokeWidth="5" />
            <g transform="translate(0 -150) scale(0.7)">
              <Polilla />
            </g>
            {cartel > 0 && (
              <g transform={`translate(0 -400) scale(${cartel})`}>
                <rect x="-200" y="-40" width="400" height="80" fill="#1b1424" stroke="#000" strokeWidth="5" />
                <text y="14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e9e4d4">CONSERVACIÓN</text>
              </g>
            )}
            {premio > 0 && (
              <g transform={`translate(160 -120) scale(${premio})`}>
                <path d="M-20,30 L-30,90 L0,70 L30,90 L20,30" fill="#3a6aca" stroke="#000" strokeWidth="4" />
                <circle r="44" fill="#f2c23a" stroke="#000" strokeWidth="5" />
                <text y="14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="38" fill="#1b1424">1º</text>
              </g>
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Plástica: retrato en blanco y negro, ojeras de color
export const Plastica: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const dibujo = aparece(g, 1360);
  const lapiz = g >= 1490;
  const ojeras = interpolate(g, [1566, 1596], [0, 1], clamp);
  const lx = interpolate(g, [1566, 1596], [430, 690], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="plastica13">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 980, 1.06]])}>
          <Aula />
          <Nota asignatura="Plástica" nota="10" k={aparece(g, 1286)} sello={aparece(g, 1316, 8)} y={180} />
          {dibujo > 0 && (
            <g transform={`translate(540 980) rotate(-2) scale(${dibujo})`}>
              <rect x="-400" y="-380" width="800" height="680" fill="#f8f6f0" stroke="#6a4a30" strokeWidth="16" />
              <g style={{ filter: "grayscale(1)" }}>
              <g transform="translate(-220 240) scale(0.5)">
                <Mama />
              </g>
              <g transform="translate(0 240) scale(0.4)">
                <Fermin cierre={0.5} />
              </g>
              <g transform="translate(220 240) scale(0.55)">
                <EddaCuerpo id="edDib13" brazos="colgando" cierre={0.5} />
              </g>
              </g>
              {[[0, -166], [220, -88]].map(([x, y], i) => (
                <g key={i} opacity={ojeras}>
                  <ellipse cx={x - 14} cy={y} rx="16" ry="12" fill="#7a3a9a" />
                  <ellipse cx={x + 14} cy={y} rx="16" ry="12" fill="#7a3a9a" />
                </g>
              ))}
            </g>
          )}
          {lapiz && (
            <g transform={`translate(${lx} 900) rotate(30)`}>
              <rect x="-14" y="-160" width="28" height="160" fill="#7a3a9a" stroke="#000" strokeWidth="4" />
              <path d="M-14,0 L0,36 L14,0 Z" fill="#e8c88a" stroke="#000" strokeWidth="4" />
            </g>
          )}
          <g transform="translate(160 1720) scale(0.8)">
            <EddaCuerpo id="edPl13" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={20} rubor={ojeras * 0.5} />
          </g>
          <g transform="translate(900 1720) scale(0.9)">
            <Adulto id="profeP" frame={frame} ropa="#c87a3a" pelo={<path d="M-105,-20 C-120,-90 -90,-110 -70,-100 L-90,-20 Z M105,-20 C120,-90 90,-110 70,-100 L90,-20 Z" fill="#3a3a3a" stroke="#000" strokeWidth="4" />}
              boca="sonrisa" extra={<path d="M-40,40 C-30,90 30,90 40,40" fill="#3a3a3a" stroke="#000" strokeWidth="4" />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const ProfeGim: React.FC<{ frame: number; silba?: boolean; sentado?: boolean }> = ({ frame, silba = false }) => (
  <Adulto id="profeG" frame={frame} ropa="#2a6aca" pantalon="#2a6aca"
    pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-60 -70,-60 -105,-20 Z" fill="#6a4a2a" stroke="#000" strokeWidth="5" />}
    boca={silba ? "o" : "linea"}
    extra={
      <g>
        <path d="M-60,-110 L60,-110" stroke="#e8445a" strokeWidth="16" />
        <path d="M0,70 C-40,120 -50,180 -40,250" stroke="#e8445a" strokeWidth="4" fill="none" />
        {silba && <rect x="-14" y="58" width="44" height="22" rx="8" fill="#b8bcc4" stroke="#000" strokeWidth="3" />}
        {silba && Math.floor(frame / 4) % 2 === 0 && <path d="M50,60 l30,-10 M50,70 l34,0 M50,80 l30,10" stroke="#000" strokeWidth="4" />}
      </g>
    } />
);

// 6. Educación física: un 3
export const Fisica: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tres = aparece(g, 1686, 6);
  const tiembla = g >= 1686 && g < 1710 ? Math.sin(frame * 3) * 12 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="fisica13">
        <g transform={`translate(${tiembla} 0) ${camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.05]])}`}>
          <rect width="1080" height="1920" fill="#c8b890" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 180} y="300" width="20" height="1350" fill="#a89870" />)}
          <rect x="-20" y="1650" width="1120" height="300" fill="#b88a5a" />
          <g transform="translate(540 260)">
            <rect x="-420" y="-90" width="840" height="180" rx="16" fill="#f4efe0" stroke="#000" strokeWidth="7" />
            <text x="-380" y="24" fontFamily={fuenteTitulo} fontWeight="700" fontSize="58" fill="#1b1424">Educación física</text>
          </g>
          {tres > 0 && (
            <g transform={`translate(540 820) rotate(-8) scale(${3 - tres * 2})`} opacity={tres}>
              <circle r="230" fill="none" stroke="#d0142c" strokeWidth="22" />
              <text y="110" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="320" fill="#d0142c">3</text>
            </g>
          )}
          <g transform="translate(260 1720)">
            <ProfeGim frame={frame} silba={g >= 1760} />
          </g>
          <g transform="translate(780 1720)">
            <EddaCuerpo id="edFi13" brazos="juntas" cierre={0.55} mx={-20} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Correr es de cobardes
export const Cobardes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const huyen = interpolate(g, [1880, 1960], [0, 1], clamp);
  const bx = interpolate(g, [2030, 2070], [-120, 560], clamp);
  const by = 1450 - Math.abs(Math.sin(interpolate(g, [2030, 2070], [0, Math.PI * 3], clamp))) * 200;
  const frena = g >= 2070;
  return (
    <AbsoluteFill>
      <Lienzo id="cobardes13">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 620, 1100, 1.15]])}>
          <rect width="1080" height="1920" fill="#9ac8e8" />
          <rect y="1100" width="1080" height="860" fill="#6aaa4a" />
          <path d="M0,1100 L1080,1100" stroke="#f4efe0" strokeWidth="10" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${100 + i * 150 - huyen * 1200} ${1500 + (i % 2) * 80 - Math.abs(Math.sin(frame * 0.8 + i)) * 30}) scale(0.5)`}>
              <Adulto id={`nino13${i}`} frame={frame} ropa={["#e8445a", "#3a8aca", "#f2c23a", "#9a6aca"][i]} pelo={<PeloCorto color={["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i]} />} boca="o" brazos="arriba" cierre={0} />
            </g>
          ))}
          <g transform={`translate(${frena ? 560 : bx} ${frena ? 1450 : by})`}>
            <circle r="60" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            <path d="M-60,0 C-20,-30 20,30 60,0 M0,-60 C-30,-20 30,20 0,60" stroke="#000" strokeWidth="5" fill="none" />
            {frena && <path d="M-80,-80 l-20,-20 M80,-80 l20,-20 M0,-90 l0,-30" stroke="#000" strokeWidth="6" strokeLinecap="round" />}
          </g>
          <g transform="translate(800 1720)">
            <EddaCuerpo id="edCo13" brazos="juntas" cierre={0.55} mx={-30} cejas={g > 1960 ? -0.6 : 0} />
          </g>
          {g >= 1880 && g < 2030 && (
            <text x="540" y="600" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#1b1424" opacity={aparece(g, 1880)}>¡CORRED!</text>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. "No corre. Se arrastra." — tumbada en el césped
export const Comentario: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tumbada = g >= 2282;
  return (
    <AbsoluteFill>
      <Lienzo id="coment13">
        {!tumbada ? (
          <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.05]])}>
            <rect width="1080" height="1920" fill="#2a2234" />
            <g transform="translate(540 960) rotate(-3)">
              <rect x="-420" y="-300" width="840" height="600" fill="#f4efe0" stroke="#000" strokeWidth="7" />
              <text x="-380" y="-200" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">Observaciones:</text>
              <text x="-360" y="-90" fontFamily={fuenteMano} fontSize="56" fill="#d0142c" opacity={aparece(g, 2168)}>No corre.</text>
              <text x="-360" y="10" fontFamily={fuenteMano} fontSize="56" fill="#d0142c" opacity={aparece(g, 2215)}>Se arrastra.</text>
              <path d="M-360,60 L300,60" stroke="#d0142c" strokeWidth="4" opacity={aparece(g, 2240)} />
            </g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1100, 1.1], [dur, 540, 1100, 1.2]])}>
            <rect width="1080" height="1920" fill="#9ac8e8" />
            <rect y="900" width="1080" height="1060" fill="#6aaa4a" />
            {Array.from({ length: 30 }).map((_, i) => (
              <path key={i} d={`M${(i * 97) % 1080},${1000 + ((i * 53) % 800)} l-8,-24 m8,24 l8,-24`} stroke="#4a8a3a" strokeWidth="4" />
            ))}
            <g transform="translate(240 1240) rotate(90) scale(1.1)">
              <EddaCuerpo id="edTu13" brazos="juntas" cierre={1} mx={0} />
            </g>
            {g >= 2336 && (
              <g opacity={aparece(g, 2336)}>
                {[[300, 1080], [900, 1120]].map(([x, y], i) => (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <path d="M0,0 L0,-60" stroke="#3a6a2a" strokeWidth="6" />
                    <path d="M0,-60 c-30,-10 -30,-50 0,-60 c30,10 30,50 0,60" fill="#f4efe0" stroke="#000" strokeWidth="3" />
                  </g>
                ))}
              </g>
            )}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. La reunión de padres: Fermín en la silla diminuta
export const Reunion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const habla = g >= 2510 && g < 2760 ? Math.abs(Math.sin(frame * 0.5)) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="reunion13">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Aula />
          <text x="540" y="420" textAnchor="middle" fontFamily={fuenteMano} fontSize="56" fill="#f4efe0">Reunión de padres</text>
          <g transform="translate(330 2030)">
            <Fermin cierre={cierreAuto(frame, 0.45, 2)} mx={20} habla={habla} brazos="mesa" />
          </g>
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
          {/* silla diminuta */}
          <g transform="translate(330 1650)">
            <rect x="-80" y="-100" width="160" height="24" fill="#e8445a" stroke="#000" strokeWidth="5" />
            <rect x="-80" y="-230" width="24" height="130" fill="#e8445a" stroke="#000" strokeWidth="5" />
            <path d="M-70,-76 L-70,0 M70,-76 L70,0" stroke="#2a2a30" strokeWidth="10" />
          </g>
          <rect x="520" y="1420" width="320" height="40" fill="#8a6a4a" stroke="#000" strokeWidth="5" />
          <path d="M540,1460 L540,1650 M820,1460 L820,1650" stroke="#6a4a30" strokeWidth="14" />
          <g transform="translate(820 1720) scale(0.95)">
            <ProfeGim frame={frame} />
          </g>
          {g >= 2600 && (
            <g transform="translate(720 620)" opacity={aparece(g, 2600)}>
              <rect x="-220" y="-60" width="440" height="110" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="12" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">«Nadie corre.»</text>
            </g>
          )}
          {g >= 2726 && (
            <g transform="translate(700 760)" opacity={aparece(g, 2726)}>
              <rect x="-260" y="-60" width="520" height="110" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="12" textAnchor="middle" fontFamily={fuenteMano} fontSize="32" fill="#1b1424">«Aunque sea el último.»</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Doce lápidas, con descuento por volumen
export const Lapidas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const hoja = aparece(g, 2906);
  const desmayo = interpolate(g, [2984, 3000], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="lapidas13">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Aula />
          <g transform="translate(260 1720) scale(0.85)">
            <Fermin cierre={0.4} mx={20} brazos="mesa" />
          </g>
          <g transform={`translate(780 1720) rotate(${desmayo * -80} 0 0)`}>
            <Adulto id="profeP2" frame={frame} ropa="#c87a3a" pelo={<path d="M-105,-20 C-120,-90 -90,-110 -70,-100 L-90,-20 Z M105,-20 C120,-90 90,-110 70,-100 L90,-20 Z" fill="#3a3a3a" stroke="#000" strokeWidth="4" />}
              boca={hoja > 0 ? "o" : "sonrisa"} cierre={hoja > 0 ? 0 : undefined} brazos="papel"
              extra={<path d="M-40,40 C-30,90 30,90 40,40" fill="#3a3a3a" stroke="#000" strokeWidth="4" />} />
          </g>
          {hoja > 0 && (
            <g transform={`translate(540 620) rotate(-3) scale(${hoja})`}>
              <rect x="-330" y="-260" width="660" height="520" fill="#f4efe0" stroke="#000" strokeWidth="7" />
              <text y="-190" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#1b1424">HOJA DE PEDIDO</text>
              <text x="-280" y="-110" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">12 × lápida tallada</text>
              <text x="-280" y="-50" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">Cliente: Funeraria Fermín</text>
              {Array.from({ length: 12 }).map((_, i) => (
                <path key={i} transform={`translate(${-250 + (i % 6) * 100} ${50 + Math.floor(i / 6) * 90})`} d="M-30,30 L-30,-10 C-30,-40 30,-40 30,-10 L30,30 Z" fill="#9d9283" stroke="#000" strokeWidth="3" />
              ))}
              <text y="225" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#d0142c">-15% por volumen</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Mamá firma: "corre un poquito"... "si me persigue algo"
export const Firma: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const firma = interpolate(g, [3046, 3080], [0, 1], clamp);
  const orgullo = g >= 3134 && g < 3200;
  const algo = interpolate(g, [3330, 3350], [0, 1], { ...clamp, easing: sale });
  return (
    <AbsoluteFill>
      <Lienzo id="firma13">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          {/* puerta del fondo */}
          <rect x="740" y="620" width="300" height="1030" fill="#14122a" stroke="#000" strokeWidth="8" />
          {algo > 0 && (
            <g opacity={algo}>
              {[850, 930].map((x) => (
                <ellipse key={x} cx={x} cy="980" rx="22" ry={Math.floor(frame / 40) % 5 === 0 ? 3 : 14} fill="#f2d04a" />
              ))}
            </g>
          )}
          <g transform="translate(540 760) rotate(-2)">
            <rect x="-300" y="-200" width="600" height="400" fill="#f4efe0" stroke="#000" strokeWidth="7" />
            <text y="-130" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">BOLETÍN</text>
            <text x="-240" y="-40" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#2a8a3a">10 · 10 · 10 · 10</text>
            <text x="-240" y="20" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#d0142c">E. Física: 3</text>
            <text x="-240" y="130" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">Firma:</text>
            <path d={`M-120,120 c40,-40 60,30 100,-10 c30,-30 50,20 90,-5`} stroke="#1b1424" strokeWidth="5" fill="none" strokeDasharray="400" strokeDashoffset={400 * (1 - firma)} />
          </g>
          <g transform="translate(220 1720) scale(1.05)">
            <Mama sonrisa={1} />
            {orgullo &&
              [-18, 18].map((x) => (
                <path key={x} transform={`translate(${x} -706)`} d="M0,10 C-18,-4 -12,-18 0,-8 C12,-18 18,-4 0,10 Z" fill="#e8445a" stroke="#000" strokeWidth="2" />
              ))}
          </g>
          <g transform="translate(560 1720)">
            <EddaCuerpo id="edFm13" brazos="juntas" cierre={cierreAuto(frame, 0.5, 3)} mx={-20} rubor={orgullo ? 0.5 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Lunes: un diez en estarse quieto
export const LunesDiez: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const medalla = aparece(g, 3400);
  return (
    <AbsoluteFill>
      <Lienzo id="lunes13">
        <g transform={camara(frame, [[0, 540, 960, 1.9], [dur, 540, 960, 2.0]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <g transform="translate(540 1000) scale(1.2)">
            <CajaLunes abierta />
          </g>
          {medalla > 0 && (
            <g transform={`translate(700 880) rotate(10) scale(${medalla * 0.7})`}>
              <circle r="76" fill="none" stroke="#2a8a3a" strokeWidth="10" />
              <text y="30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#2a8a3a">10</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
