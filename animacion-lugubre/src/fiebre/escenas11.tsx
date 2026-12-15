import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, Dedo, EddaCabeza, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { CabezaSimple } from "../lunes/secundarios";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { Ramo } from "../cita/escenas2";
import { OjosBrillo } from "../novio/escenas4";
import { Anciano, Remedios } from "../abuela/escenas8";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });

// ---------- Piezas ----------

// Cabeza de Edda colocada con su centro en (x,y)
const Cabeza: React.FC<{ x: number; y: number; s: number; id: string; cierre: number; mx?: number; rubor?: number; mueca?: number; brillo?: number; frame?: number; extra?: React.ReactNode }> = ({
  x, y, s, id, cierre, mx = 0, rubor = 0, mueca = 0, brillo = 0, frame = 0, extra,
}) => (
  <g transform={`translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`}>
    <EddaCabeza id={id} cierre={cierre} mx={mx} rubor={rubor} mueca={mueca} />
    <OjosBrillo k={brillo} frame={frame} />
    {extra}
  </g>
);

const Termometro: React.FC<{ valor: string; rojo: number }> = ({ valor, rojo }) => (
  <g>
    <rect x="-20" y="-260" width="40" height="260" rx="20" fill="#f2f0f4" stroke="#000" strokeWidth="5" />
    <rect x="-9" y={-240 + (1 - rojo) * 200} width="18" height={200 * rojo + 20} rx="9" fill="#d0142c" />
    <circle cx="0" cy="10" r="30" fill="#d0142c" stroke="#000" strokeWidth="5" />
    <g transform="translate(60 -200)">
      <rect x="-10" y="-56" width="180" height="80" rx="12" fill="#1b1424" stroke="#e9e4d4" strokeWidth="4" />
      <text x="80" y="6" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill={rojo > 0.6 ? "#ff5a6a" : "#9ad4a0"}>{valor}</text>
    </g>
  </g>
);

// Dormitorio con cama; la cabeza de Edda va sobre la almohada en (540,1180)
const Dormitorio: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <PapelPintado />
    <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
    <rect x="140" y="760" width="800" height="900" rx="30" fill="#3a2418" stroke="#000" strokeWidth="9" />
    <path d="M200,780 C300,690 780,690 880,780" fill="#2e1c12" stroke="#000" strokeWidth="7" />
    <ellipse cx="540" cy="1260" rx="300" ry="110" fill="#e9e4f0" stroke="#000" strokeWidth="6" />
    {children}
  </g>
);

const Manta: React.FC = () => (
  <g>
    <path d="M150,1300 C300,1270 780,1270 930,1300 L930,1660 L150,1660 Z" fill={PALETA.ciruela} stroke="#000" strokeWidth="7" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M150,${1370 + i * 75} C400,${1350 + i * 75} 700,${1390 + i * 75} 930,${1370 + i * 75}`} stroke="#3a2a48" strokeWidth="10" fill="none" />
    ))}
    <path d="M150,1300 C300,1270 780,1270 930,1300 L930,1340 C780,1310 300,1310 150,1340 Z" fill="#e9e4f0" stroke="#000" strokeWidth="5" />
  </g>
);

// La doctora: bata blanca, moño y estetoscopio. Pies en (0,0)
const Doctora: React.FC<{ frame: number; susto?: number; estet?: "edda" | "ella" | "cuello" }> = ({ frame, susto = 0, estet = "cuello" }) => (
  <g>
    {[-34, 34].map((x) => (
      <g key={x}>
        <rect x={x - 13} y="-220" width="26" height="200" fill="#3a3448" stroke="#000" strokeWidth="4" />
        <path d={`M${x - 18},-24 L${x + 24},-24 C${x + 34},-24 ${x + 38},-10 ${x + 38},0 L${x - 20},0 Z`} fill="#08070b" />
      </g>
    ))}
    <path d="M-90,-600 L-140,-200 L140,-200 L90,-600 C40,-630 -40,-630 -90,-600 Z" fill="#f2f0f4" stroke="#000" strokeWidth="5" />
    <path d="M-40,-610 L0,-500 L40,-610" fill="#7ac6c0" stroke="#000" strokeWidth="4" />
    <rect x="40" y="-460" width="60" height="70" fill="none" stroke="#000" strokeWidth="3" />
    <path d="M60,-470 L60,-430 M80,-470 L80,-430" stroke="#3a6aa0" strokeWidth="5" />
    {estet === "cuello" && (
      <g>
        <path d="M-40,-600 C-70,-500 -40,-420 0,-420 C40,-420 70,-500 40,-600" stroke="#2a2a30" strokeWidth="8" fill="none" />
        <circle cx="0" cy="-410" r="18" fill="#b8bcc4" stroke="#000" strokeWidth="4" />
      </g>
    )}
    {estet === "ella" ? (
      <g>
        <Dedo d="M-80,-580 C-100,-500 -60,-470 -20,-480" grosor={22} color="#f2f0f4" />
        <path d="M-40,-600 C-70,-640 -60,-700 -50,-720 M40,-600 C70,-640 60,-700 50,-720" stroke="#2a2a30" strokeWidth="8" fill="none" />
        <circle cx="-14" cy="-482" r="18" fill="#b8bcc4" stroke="#000" strokeWidth="4" />
      </g>
    ) : (
      <Dedo d="M-80,-580 C-120,-480 -130,-400 -120,-330" grosor={22} color="#f2f0f4" />
    )}
    {estet === "edda" ? (
      <g>
        <Dedo d="M80,-580 C150,-540 220,-520 300,-520" grosor={22} color="#f2f0f4" />
        <path d="M-40,-600 C-60,-660 -40,-700 -50,-720 M40,-600 C120,-620 200,-560 300,-520" stroke="#2a2a30" strokeWidth="8" fill="none" />
        <circle cx="310" cy="-520" r="20" fill="#b8bcc4" stroke="#000" strokeWidth="4" />
      </g>
    ) : (
      <Dedo d="M80,-580 C120,-480 130,-400 120,-330" grosor={22} color="#f2f0f4" />
    )}
    <g transform={`translate(0 ${-720 - susto * 14})`}>
      <CabezaSimple id="doctora" piel={susto > 0 ? "#d8e4d0" : "#e6c7a8"} cierre={susto > 0 ? 0 : cierreAuto(frame, 0.35, 8)} boca={susto > 0 ? "o" : "linea"}
        pelo={
          <g>
            <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#2a1a14" stroke="#000" strokeWidth="5" />
            <circle cx="0" cy="-130" r="40" fill="#2a1a14" stroke="#000" strokeWidth="5" />
          </g>
        }
        extra={
          <g>
            <rect x="-78" y="-34" width="70" height="46" rx="8" fill="none" stroke="#000" strokeWidth="5" />
            <rect x="8" y="-34" width="70" height="46" rx="8" fill="none" stroke="#000" strokeWidth="5" />
            {susto > 0 && <path d={`M100,${-40 + (frame % 30) * 2} c-12,18 -12,30 0,30 c12,0 12,-12 0,-30 Z`} fill="#bfe3f2" stroke="#000" strokeWidth="3" />}
          </g>
        }
      />
    </g>
  </g>
);

const Consulta: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#c8dcd8" />
    <rect y="1100" width="1080" height="560" fill="#b4ccc6" />
    <rect x="-20" y="1650" width="1120" height="300" fill="#8aa09a" />
    <g transform="translate(820 500)">
      <rect x="-150" y="-180" width="300" height="360" fill="#f2f0f4" stroke="#000" strokeWidth="6" />
      {["E", "F P", "T O Z", "L P E D"].map((t, i) => (
        <text key={i} y={-110 + i * 80} textAnchor="middle" fontFamily="sans-serif" fontWeight="700" fontSize={70 - i * 14} fill="#1b1424">{t}</text>
      ))}
    </g>
    <path d="M140,300 L140,420 M80,360 L200,360" stroke="#c8302e" strokeWidth="30" />
  </g>
);

const Catalogo: React.FC<{ g: number; frame: number; abierto?: number }> = ({ g, frame, abierto = 1 }) => {
  const destaca = g >= 2118 && g < 2240;
  const grande = g >= 2240;
  const ATAUDES: [number, number, string, string][] = [
    [-200, -130, "#6a3a22", "#7a3a8a"], [200, -130, "#1b1826", "#8a1c2e"], [-200, 140, "#e9e4d4", "#a8c8e8"], [200, 140, "#3a2418", "#c9b04a"],
  ];
  return (
    <g>
      <rect x="-420" y="-320" width="840" height="620" rx="10" fill="#1b1826" stroke="#000" strokeWidth="8" />
      <rect x="-400" y="-300" width="390" height="580" fill="#f4efe0" />
      <rect x="10" y="-300" width="390" height="580" fill="#f4efe0" />
      <path d="M0,-300 L0,280" stroke="#000" strokeWidth="6" />
      {abierto > 0 &&
        ATAUDES.map(([x, y, madera, forro], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${i === 0 && destaca ? 1.1 + Math.sin(frame * 0.4) * 0.04 : i === 3 && grande ? 1.15 : 1})`}>
            <path d="M-60,-100 L60,-100 L80,-40 L60,100 L-60,100 L-80,-40 Z" fill={madera} stroke="#000" strokeWidth="5" />
            <path d="M-44,-84 L44,-84 L60,-40 L44,84 L-44,84 L-60,-40 Z" fill={forro} />
            <text y="125" textAnchor="middle" fontFamily={fuenteMano} fontSize="20" fill="#1b1424">{["Caoba", "Clásico", "Nube", "XL"][i]}</text>
            {i === 0 && destaca && (
              <path d="M-90,-120 L-70,-100 M90,-120 L70,-100 M0,-140 L0,-112" stroke="#f2c23a" strokeWidth="6" strokeLinecap="round" />
            )}
          </g>
        ))}
      <text x="-205" y="-250" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#1b1424">Funeraria Fermín</text>
      <text x="205" y="-250" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#1b1424">Temporada 2027</text>
    </g>
  );
};

// ---------- Escenas ----------

// 1. El día más feliz: cuarenta de fiebre
export const Cama: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const termo = aparece(g, 140, 12);
  const brillo = aparece(g, 152);
  return (
    <AbsoluteFill>
      <Lienzo id="cama11">
        <g transform={camara(frame, [[0, 540, 1100, 1.05], [dur, 540, 1150, 1.25]])}>
          <Dormitorio>
            <Cabeza x={540} y={1110} s={0.5} id="edCa11" cierre={brillo > 0 ? 0.1 : cierreAuto(frame, 0.5, 2)} rubor={0.6 + brillo * 0.4} brillo={brillo} frame={frame} />
            <Manta />
          </Dormitorio>
          {termo > 0 && (
            <g transform={`translate(760 ${1020 + (1 - termo) * 80}) rotate(18)`} opacity={termo}>
              <Termometro valor="40,0" rojo={1} />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Mamá le toca la frente
export const Frente: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const toca = g >= 248;
  const vapor = g >= 318;
  return (
    <AbsoluteFill>
      <Lienzo id="frente11">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1080, 1.1]])}>
          <Dormitorio>
            <Cabeza x={540} y={1110} s={0.5} id="edFr11" cierre={g > 410 ? 0.2 : cierreAuto(frame, 0.55, 3)} mx={-20} rubor={g > 410 ? 1 : 0.6} />
            <Manta />
          </Dormitorio>
          <g transform="translate(200 1720) scale(1.05)">
            <Mama susto={vapor ? 0.4 : 0} />
          </g>
          {toca && <path d="M250,1110 C330,1020 420,990 500,990" stroke="#08070b" strokeWidth="24" fill="none" strokeLinecap="round" />}
          {vapor &&
            [0, 1, 2].map((i) => {
              const t = ((frame * 0.03 + i / 3) % 1);
              return <path key={i} d={`M${470 + i * 40},${1000 - t * 260} c-20,-30 20,-50 0,-80`} stroke="#e9e4f0" strokeWidth="10" fill="none" strokeLinecap="round" opacity={1 - t} />;
            })}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. La sala de espera
export const SalaEspera: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const huye = interpolate(g, [760, 790], [0, 1], { ...clamp, easing: sale });
  const tos = g >= 570 && g < 700 && Math.floor(frame / 14) % 3 === 0;
  return (
    <AbsoluteFill>
      <Lienzo id="espera11">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.05]])}>
          <Consulta />
          <rect x="380" y="200" width="320" height="110" fill="#f2f0f4" stroke="#000" strokeWidth="5" />
          <text x="540" y="272" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">ESPERA</text>
          <g transform="translate(540 1370) scale(0.75)">
            <EddaCuerpo id="edEs11" brazos="juntas" cierre={cierreAuto(frame, 0.5, 4)} mx={g >= 700 && g < 760 ? (Math.floor(frame / 20) % 2 ? 24 : -24) : 0} rubor={0.6} />
          </g>
          {/* Sillas */}
          {[120, 330, 540, 750, 960].map((x) => (
            <g key={x}>
              <rect x={x - 90} y="1320" width="180" height="40" fill="#4a6aa0" stroke="#000" strokeWidth="5" />
              <rect x={x - 90} y="1060" width="180" height="260" rx="20" fill="#5a7ab0" stroke="#000" strokeWidth="5" />
              <path d={`M${x - 70},1360 L${x - 70},1650 M${x + 70},1360 L${x + 70},1650`} stroke="#2a2a30" strokeWidth="10" />
            </g>
          ))}
          <g transform={`translate(${-huye * 210} 0)`}>
            <g transform="scale(1)">
              <Anciano id="nino11" x={330} y={1340} ropa="#e8a83a" palido={0} pelo="#6a3a22" />
            </g>
            {tos && <text x="250" y="1010" fontFamily={fuenteMano} fontSize="44" fill="#1b1424">¡cof!</text>}
          </g>
          <g transform={`translate(${huye * 210} 0)`}>
            <Anciano id="senor11" x={750} y={1340} ropa="#7a8a6a" palido={0} />
            <rect x="760" y="1330" width="200" height="60" rx="20" fill="#f2f0f4" stroke="#000" strokeWidth="5" transform="rotate(-8 760 1360)" />
            <path d="M740,1390 L740,1500 M930,1340 L960,1500" stroke="#8a8e96" strokeWidth="10" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. La doctora y el estetoscopio
export const Estetoscopio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 856 ? "cuello" : g < 1060 ? "edda" : "ella";
  const golpes = g >= 990 && g < 1060 && Math.floor(frame / 6) % 2 === 0;
  const susto = g >= 1090 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="estet11">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [240, 540, 1050, 1.06], [252, 400, 1000, 1.5], [dur, 400, 1000, 1.55]])}>
          <Consulta />
          <rect x="560" y="1300" width="480" height="80" rx="20" fill="#e9e4f0" stroke="#000" strokeWidth="6" />
          <path d="M600,1380 L600,1650 M1000,1380 L1000,1650" stroke="#8a8e96" strokeWidth="14" />
          <g transform="translate(330 1720)">
            <Doctora frame={frame} susto={susto} estet={fase as "edda" | "ella" | "cuello"} />
          </g>
          {golpes && <text x="600" y="1150" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">toc toc</text>}
          <g transform="translate(800 1720) scale(0.9)">
            <EddaCuerpo id="edEt11" brazos="colgando" cierre={cierreAuto(frame, 0.5, 2)} mx={-24} rubor={0.6} />
          </g>
          {susto > 0 && (
            <text x="330" y="830" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#1b1424" opacity={aparece(g, 1090)}>¿...?</text>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. "Solo es gripe" — segunda opinión
export const Diagnostico: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sello = aparece(g, 1228, 6);
  const segunda = g >= 1420;
  return (
    <AbsoluteFill>
      <Lienzo id="diag11">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Consulta />
          <rect x="40" y="1250" width="1000" height="60" fill="#8a6a4a" stroke="#000" strokeWidth="6" />
          <rect x="40" y="1310" width="1000" height="340" fill="#6a4a30" stroke="#000" strokeWidth="6" />
          <g transform="translate(300 1300) scale(0.85)">
            <Doctora frame={frame} susto={segunda ? 1 : 0} />
          </g>
          <rect x="40" y="1250" width="1000" height="60" fill="#8a6a4a" stroke="#000" strokeWidth="6" />
          {sello > 0 && (
            <g transform={`translate(540 400) rotate(-8) scale(${2 - sello})`} opacity={sello}>
              <rect x="-230" y="-80" width="460" height="150" fill="none" stroke="#c8302e" strokeWidth="12" />
              <text y="34" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="100" fill="#c8302e">GRIPE</text>
            </g>
          )}
          <g transform="translate(780 1720)">
            <EddaCuerpo id="edDi11" brazos={segunda ? "alfiler" : "juntas"} cierre={cierreAuto(frame, 0.5, 3)} mx={-30} mueca={g > 1340 ? -0.3 : 0} rubor={0.6} />
          </g>
          {segunda && (
            <g transform="translate(880 790)" opacity={aparece(g, 1420)}>
              <rect x="-120" y="-60" width="240" height="90" fill="#e9e4d4" stroke="#000" strokeWidth="5" />
              <text y="0" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">¿Segunda</text>
              <text y="22" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424" dy="4">opinión?</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Vaso: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <path d="M-50,-160 L50,-160 L40,0 L-40,0 Z" fill="#dfe8f0" opacity="0.6" stroke="#000" strokeWidth="5" />
    <path d="M-46,-120 L46,-120 L40,0 L-40,0 Z" fill={color} stroke="#000" strokeWidth="4" />
    <path d="M20,-200 L10,-110" stroke="#f2f0f4" strokeWidth="10" />
  </g>
);

// 6. Reposo, líquido... zumo de remolacha
export const Zumo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const receta = aparece(g, 1496);
  const naranja = aparece(g, 1592);
  const remolacha = aparece(g, 1676);
  return (
    <AbsoluteFill>
      <Lienzo id="zumo11">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 600, 1100, 1.12]])}>
          <Dormitorio>
            <Cabeza x={540} y={1110} s={0.5} id="edZu11" cierre={g > 1730 ? 0.2 : cierreAuto(frame, 0.5, 5)} mx={g > 1660 ? 24 : 0} rubor={0.7} />
            <Manta />
          </Dormitorio>
          <rect x="860" y="1260" width="220" height="40" fill="#5a3e2a" stroke="#000" strokeWidth="5" />
          <rect x="880" y="1300" width="180" height="350" fill="#4a3424" stroke="#000" strokeWidth="5" />
          {naranja > 0 && (
            <g transform={`translate(910 1260) scale(${naranja * 0.8})`}>
              <Vaso color="#f2a83a" />
            </g>
          )}
          {remolacha > 0 && (
            <g transform={`translate(1020 1260) scale(${remolacha * 0.8})`}>
              <Vaso color="#8a1030" />
            </g>
          )}
          {receta > 0 && (
            <g transform={`translate(300 480) rotate(-5) scale(${receta})`}>
              <rect x="-200" y="-140" width="400" height="280" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="-80" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">RECETA</text>
              <text x="-170" y="-10" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">- Reposo</text>
              <text x="-170" y="50" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">- Mucho líquido</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Fermín trae flores... y el catálogo
export const Visita: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [1800, 1850], [-400, 230], { ...clamp, easing: sale });
  const libro = aparece(g, 1936, 12);
  return (
    <AbsoluteFill>
      <Lienzo id="visita11">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [180, 540, 1050, 1.05], [192, 400, 950, 1.4], [dur, 400, 950, 1.45]])}>
          <Dormitorio>
            <Cabeza x={620} y={1110} s={0.5} id="edVi11" cierre={libro > 0 ? 0.1 : cierreAuto(frame, 0.5, 6)} mx={-20} rubor={0.6} brillo={libro} frame={frame} />
            <Manta />
          </Dormitorio>
          <g transform={`translate(${entra} 1720) scale(0.85)`}>
            <Fermin cierre={cierreAuto(frame, 0.45, 2)} mx={20} brazos="mesa" />
            {g < 1936 ? (
              <g transform="translate(60 -650) scale(0.9)">
                <Ramo marchito={1} />
              </g>
            ) : (
              <g transform={`translate(20 -640) scale(${0.3 + libro * 0.1})`}>
                <rect x="-260" y="-180" width="520" height="360" rx="10" fill="#1b1826" stroke="#000" strokeWidth="10" />
                <text y="-30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#c9b04a">CATÁLOGO</text>
                <text y="60" textAnchor="middle" fontFamily={fuenteMano} fontSize="48" fill="#e9e4d4">Funeraria Fermín</text>
              </g>
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Mirando el catálogo juntos
export const CatalogoEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const metro = interpolate(g, [2316, 2340], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="catal11">
        <g transform={camara(frame, [[0, 540, 900, 1.05], [250, 540, 900, 1.1], [262, 540, 1100, 1.02], [dur, 540, 1100, 1.05]])}>
          <Dormitorio>
            <Cabeza x={540} y={1110} s={0.5} id="edCt11" cierre={0.15} mx={0} rubor={0.8} />
            <Manta />
          </Dormitorio>
          <g transform="translate(540 760) scale(0.9)">
            <Catalogo g={g} frame={frame} />
          </g>
          {metro > 0 && (
            <g>
              <rect x="120" y="1100" width="50" height="50" rx="10" fill="#f2d04a" stroke="#000" strokeWidth="4" />
              <rect x="165" y="1118" width={780 * metro} height="16" fill="#f2d04a" stroke="#000" strokeWidth="3" />
              <text x="560" y="1090" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#e9e4d4" opacity={metro}>+ 20 cm, por si crece</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Mamá les pilla... y se lo devuelve
export const MamaPilla: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const quita = g >= 2430 && g < 2510;
  const mira = g >= 2550;
  const libroX = quita ? 240 : 560;
  return (
    <AbsoluteFill>
      <Lienzo id="pilla11">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [140, 540, 1050, 1.05], [150, 340, 1000, 1.4], [dur, 340, 1000, 1.45]])}>
          <Dormitorio>
            <Cabeza x={620} y={1110} s={0.5} id="edMp11" cierre={cierreAuto(frame, 0.5, 2)} mx={-20} rubor={0.6} />
            <Manta />
          </Dormitorio>
          <g transform="translate(240 1720) scale(1.05)">
            <Mama niega={quita ? Math.sin(frame * 0.5) : 0} sonrisa={mira ? 1 : 0} />
            {mira && (
              <g>
                {[-18, 18].map((x) => (
                  <path key={x} transform={`translate(${x} -706) scale(${0.9 + Math.sin(frame * 0.5) * 0.1})`} d="M0,10 C-18,-4 -12,-18 0,-8 C12,-18 18,-4 0,10 Z" fill="#e8445a" stroke="#000" strokeWidth="2" />
                ))}
              </g>
            )}
          </g>
          <g transform={`translate(${libroX} 1250) scale(0.4)`}>
            <Catalogo g={2000} frame={frame} />
          </g>
          {mira && (
            <g transform="translate(330 520)" opacity={aparece(g, 2550)}>
              <rect x="-190" y="-70" width="380" height="120" fill="#e9e4d4" stroke="#000" strokeWidth="5" />
              <text y="4" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">«Este, en blanco...»</text>
            </g>
          )}
          <g transform="translate(880 1720) scale(0.85)">
            <Fermin cierre={cierreAuto(frame, 0.45, 4)} mx={-20} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Telefono: React.FC = () => (
  <g>
    <path d="M-20,-60 C-50,-30 -50,30 -20,60" stroke="#08070b" strokeWidth="34" fill="none" strokeLinecap="round" />
    <rect x="-36" y="-82" width="40" height="34" rx="10" fill="#08070b" />
    <rect x="-36" y="48" width="40" height="34" rx="10" fill="#08070b" />
  </g>
);

// 10. La abuela: "yo tuve cuarenta y dos"
export const Abuela11: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cuarentaydos = aparece(g, 2880);
  const julian = aparece(g, 2972, 8);
  return (
    <AbsoluteFill>
      <Lienzo id="abuela11">
        <rect width="1080" height="960" fill="#b8a890" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 100} width="50" height="960" fill="#ae9e86" />)}
        <g transform="translate(300 930) scale(0.95)">
          <Remedios cierre={cierreAuto(frame, 0.5, 1)} mx={18} sonrisa={cuarentaydos * 0.6} />
          <g transform="translate(-110 -690) rotate(-10)">
            <Telefono />
          </g>
        </g>
        {cuarentaydos > 0 && (
          <g transform={`translate(560 380) rotate(14) scale(${cuarentaydos})`}>
            <Termometro valor="42,0" rojo={1} />
          </g>
        )}
        {julian > 0 && (
          <g transform={`translate(860 380) rotate(4) scale(${julian})`}>
            <rect x="-90" y="-110" width="180" height="220" fill="#4a3a2a" stroke="#000" strokeWidth="6" />
            <rect x="-72" y="-92" width="144" height="184" fill="#d8ccb0" />
            <circle cx="0" cy="-20" r="38" fill="#8a7a6a" />
            <path d="M-54,90 C-44,36 44,36 54,90 Z" fill="#8a7a6a" />
            <path d="M-24,-6 C-10,6 10,6 24,-6" stroke="#3a2a1a" strokeWidth="6" fill="none" />
            <path d="M54,-110 L86,-66 L64,-62 M86,-110 L54,-66 L74,-62" stroke="#000" strokeWidth="10" />
            <text x="0" y="146" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">Julián</text>
          </g>
        )}
        <rect y="955" width="1080" height="10" fill="#000" />
        <g transform="translate(0 960)">
          <rect width="1080" height="960" fill="#2a2234" />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 100} width="50" height="960" fill="#241d2e" />)}
          <ellipse cx="540" cy="760" rx="420" ry="110" fill="#e9e4f0" stroke="#000" strokeWidth="6" />
          <Cabeza x={540} y={560} s={0.75} id="edAb11" cierre={cierreAuto(frame, 0.5, 4)} mx={-20} rubor={0.7} />
          <g transform="translate(250 560) rotate(10) scale(1.2)">
            <Telefono />
          </g>
          <path d="M-20,800 C300,760 780,760 1100,800 L1100,980 L-20,980 Z" fill={PALETA.ciruela} stroke="#000" strokeWidth="7" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Baja la fiebre: 36,5. Normal.
export const Baja: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const baja = interpolate(g, [3100, 3136], [1, 0.3], clamp);
  const valor = g < 3100 ? "40,0" : g < 3136 ? (40 - (g - 3100) / 36 * 3.5).toFixed(1).replace(".", ",") : "36,5";
  const decepcion = g >= 3170;
  return (
    <AbsoluteFill>
      <Lienzo id="baja11">
        <g transform={camara(frame, [[0, 540, 1050, 1.04], [dur, 540, 1100, 1.15]])}>
          <Dormitorio>
            <rect x="-200" y="-200" width="1480" height="2400" fill="#0b0a20" opacity="0.35" />
            <circle cx="900" cy="300" r="70" fill={PALETA.luna} opacity="0.8" />
            <Cabeza x={460} y={1110} s={0.5} id="edBa11" cierre={decepcion ? 0.6 : cierreAuto(frame, 0.5, 2)} mx={20} mueca={decepcion ? -0.5 : 0} rubor={baja * 0.7} />
            <Manta />
          </Dormitorio>
          <g transform="translate(720 1080) rotate(12)">
            <Termometro valor={valor} rojo={baja} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Vuelta al cole... y Lunes no se ha contagiado
export const Final11: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lunes = g >= 3440;
  return (
    <AbsoluteFill>
      <Lienzo id="final11">
        {!lunes ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.05]])}>
            <PapelPintado />
            <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
            <g transform="translate(540 1720)">
              <EddaCuerpo id="edFn11" brazos="colgando" cierre={0.6} mx={0} mueca={-0.4} />
              <rect x="-150" y="-520" width="50" height="230" rx="14" fill="#3a2a48" stroke="#000" strokeWidth="4" />
            </g>
            <g transform="translate(540 1720)">
              <rect x="-160" y="-560" width="320" height="40" fill="none" />
            </g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 960, 1.9], [dur, 540, 960, 2.0]])}>
            <rect x="-400" y="-400" width="1880" height="2720" fill="#2a1d1e" />
            <g transform="translate(540 1000) scale(1.2)">
              <CajaLunes abierta />
            </g>
            <g transform="translate(640 990) rotate(-30) scale(0.25)">
              <Termometro valor="--" rojo={0.05} />
            </g>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
