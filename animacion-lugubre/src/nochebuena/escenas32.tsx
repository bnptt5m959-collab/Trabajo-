import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Remedios } from "../abuela/escenas8";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Notas, Senor, cabeza } from "../serie3/piezas3";

const luz = (frame: number, i = 0) => 0.85 + 0.15 * Math.sin(frame * 0.3 + i);

// Mesa del comedor vista de frente, con mantel (cubre de y=1280 a 1520)
const MesaCena: React.FC<{ frame: number; velas?: boolean; mantel?: string; children?: React.ReactNode }> = ({ frame, velas = true, mantel = "#9a1a24", children }) => (
  <g>
    <path d="M40,1290 L1040,1290 L1060,1520 L20,1520 Z" fill={mantel} stroke="#000" strokeWidth="6" />
    <path d="M40,1290 L1040,1290" stroke="#000" strokeWidth="8" />
    {[60, 1000].map((x) => <rect key={x} x={x} y="1520" width="26" height="140" fill="#3a2418" />)}
    {children}
    {velas && [300, 780].map((x, i) => (
      <g key={x} transform={`translate(${x} 1290)`}>
        <rect x="-16" y="-100" width="32" height="100" fill="#141218" stroke="#000" strokeWidth="3" />
        <path d="M0,-100 L0,-112" stroke="#000" strokeWidth="3" />
        <path d={`M0,-110 C-10,-124 -5,-142 ${Math.sin(frame * 0.4 + i) * 2},-152 C6,-142 10,-124 0,-110 Z`} fill="#f2c04a" stroke="#c8641a" strokeWidth="2" />
        <circle cx="0" cy="-130" r="50" fill="#f2c04a" opacity="0.12" />
      </g>
    ))}
  </g>
);

const Plato: React.FC<{ x: number; sopa?: boolean }> = ({ x, sopa = false }) => (
  <g transform={`translate(${x} 1300)`}>
    <ellipse cx="0" cy="0" rx="80" ry="22" fill="#efeae0" stroke="#000" strokeWidth="4" />
    {sopa && <ellipse cx="0" cy="-4" rx="58" ry="14" fill="#c8642a" />}
  </g>
);

const Gamba: React.FC<{ s?: number; frame: number }> = ({ s = 1, frame }) => (
  <g transform={`scale(${s})`}>
    <path d="M-60,0 C-60,-50 40,-60 60,-20 C70,10 30,30 -20,30 C-50,30 -60,20 -60,0 Z" fill="#f2845a" stroke="#000" strokeWidth="5" />
    {[0, 1, 2].map((i) => <path key={i} d={`M50,${-20 + i * 8} C120,${-90 + i * 20} 160,${-60 + i * 30} 200,${-100 + i * 40 + Math.sin(frame * 0.1 + i) * 6}`} stroke="#c8542a" strokeWidth="4" fill="none" />)}
    <circle cx="20" cy="-20" r="14" fill="#1b1424" />
    <circle cx="24" cy="-24" r="4" fill="#fff" />
  </g>
);

const Pavo: React.FC<{ cortado: number }> = ({ cortado }) => (
  <g>
    <ellipse cx="0" cy="0" rx="200" ry="40" fill="#c9b04a" stroke="#000" strokeWidth="5" />
    <path d="M-150,-10 C-160,-150 160,-150 150,-10 Z" fill="#b8742a" stroke="#000" strokeWidth="5" />
    {[-1, 1].map((d) => <g key={d}><path d={`M${d * 120},-50 L${d * 200},-110`} stroke="#b8742a" strokeWidth="34" strokeLinecap="round" /><circle cx={d * 205} cy="-115" r="16" fill="#efeae0" stroke="#000" strokeWidth="3" /></g>)}
    {Array.from({ length: Math.floor(cortado * 5) }).map((_, i) => <path key={i} d={`M${-90 + i * 45},-110 L${-80 + i * 45},-20`} stroke="#6a3a1a" strokeWidth="5" />)}
  </g>
);

const Copa: React.FC<{ x: number; y: number; color?: string; etiqueta?: string; alza?: number }> = ({ x, y, color = "#e8d890", etiqueta, alza = 0 }) => (
  <g transform={`translate(${x} ${y - alza * 60})`}>
    <path d="M-30,-120 L30,-120 L18,-60 L-18,-60 Z" fill={color} stroke="#000" strokeWidth="4" />
    <path d="M0,-60 L0,-10 M-24,-6 L24,-6" stroke="#000" strokeWidth="5" />
    {etiqueta && <text x="0" y="-130" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="26" fill="#e9e4d4">{etiqueta}</text>}
  </g>
);

const Reloj: React.FC<{ x: number; y: number; texto: string; aguja: number; k?: number }> = ({ x, y, texto, aguja, k = 1 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r="80" fill="#efe8d8" stroke="#000" strokeWidth="6" />
      <path d="M0,0 L0,-60" stroke="#000" strokeWidth="6" transform={`rotate(${aguja})`} />
      <circle r="8" fill="#000" />
      <text y="140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="42" fill="#e9e4d4">{texto}</text>
    </g>
  );

const Comedor: React.FC = () => (
  <g>
    <Cuarto />
    <g transform="translate(540 520)">
      <rect x="-170" y="-110" width="340" height="220" fill="#2a2430" stroke="#5a3a22" strokeWidth="14" />
      <circle cx="0" cy="0" r="50" fill="#5a1a2a" stroke="#000" strokeWidth="4" />
    </g>
  </g>
);

const Lagrimas: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g>{[-30, 30].map((d, k) => <ellipse key={d} cx={x + d} cy={y + ((frame * 4 + k * 25) % 80)} rx="9" ry="13" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}</g>
);

// 1. Nochebuena. Mamá tres días cocinando; Fermín puliendo la cubertería de los velatorios importantes.
export const Preparativos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fermin = g >= 260;
  return (
    <AbsoluteFill>
      <Lienzo id="prep32">
        {!fermin ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [260 - desde, 540, 1050, 1.06]])}>
            <Cuarto />
            <rect x="560" y="1180" width="420" height="470" fill="#5a5a62" stroke="#000" strokeWidth="6" />
            <g transform="translate(770 1180)">
              <path d="M-110,0 L-100,-140 L100,-140 L110,0 Z" fill="#3a3a42" stroke="#000" strokeWidth="5" />
              {[0, 1, 2].map((i) => { const t = (frame * 0.02 + i / 3) % 1; return <path key={i} d={`M${-40 + i * 40},${-160 - t * 200} q20,-20 0,-40 q-20,-20 0,-40`} stroke="#e9e4d4" strokeWidth="6" fill="none" opacity={1 - t} />; })}
            </g>
            <g transform="translate(360 1740) scale(0.95)"><Mama /></g>
            <Cartel x={540} y={330} w={520} k={aparece(g, 67)} texto="NOCHEBUENA" fs={60} fondo="#1b1424" color="#c9b04a" />
            <Nota x={540} y={480} k={aparece(g, 191)} fs={44}>(3 días cocinando)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[260 - desde, 540, 1050, 1.0], [dur, 560, 1000, 1.1]])}>
            <Cuarto />
            <rect x="120" y="1300" width="840" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
            {Array.from({ length: 9 }).map((_, i) => (
              <g key={i} transform={`translate(${200 + i * 85} 1300)`}>
                <path d={i % 3 === 0 ? "M-8,0 L-8,-110 M-18,-110 L-18,-150 M0,-110 L0,-150 M8,-110 L8,-150" : i % 3 === 1 ? "M0,0 L0,-120 M-14,-120 C-14,-170 14,-170 14,-120 Z" : "M0,0 L0,-100 C-10,-140 14,-170 14,-100"} stroke="#d8dce8" strokeWidth="9" fill="#d8dce8" />
                {(frame + i * 7) % 30 < 4 && <path d="M10,-140 L18,-132 L26,-140 L18,-148 Z" fill="#fff" />}
              </g>
            ))}
            <g transform="translate(860 1800) scale(0.8)"><Fermin cierre={0.5} mx={-40} brazos="mesa" /></g>
            <Cartel x={540} y={360} w={640} k={aparece(g, 321)} texto="CUBERTERÍA DE PLATA" fs={44} fondo="#1b1424" color="#d8dce8" />
            <Nota x={540} y={500} k={aparece(g, 400)} fs={40}>(la de los velatorios importantes)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. La abuela Remedios llegó la primera: a su edad lo importante es llegar
export const Llega: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [455, 520], [1300, 620], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <Lienzo id="llega32">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 560, 1050, 1.06]])}>
          <Cuarto />
          <rect x="700" y="700" width="320" height="950" fill="#141218" stroke="#3a2418" strokeWidth="16" />
          <g transform={`translate(${x} 1740) scale(0.85)`}><Remedios cierre={cierreAuto(g, 0.5, 2)} mx={-10} /></g>
          <Cartel x={300} y={420} w={420} k={aparece(g, 494)} texto="LA PRIMERA" fs={48} fondo="#1b1424" color="#c9b04a" />
          <Bocadillo x={460} y={680} w={640} k={g >= 554 ? aparece(g, 554) : 0} fs={32}>«A mi edad, lo importante es llegar.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Mantel rojo y velas negras: elegante / velatorio / exacto
export const Mantel: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const velas = g >= 721;
  return (
    <AbsoluteFill>
      <Lienzo id="mantel32">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.04]])}>
          <Comedor />
          <g transform="translate(170 1700) scale(0.9)"><Mama niega={entre(g, 885, 1000) ? Math.sin(frame * 0.35) * 0.4 : 0} /></g>
          <g transform="translate(540 1540) scale(0.78)"><EddaCuerpo id="edMa32" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <g transform="translate(900 1790) scale(0.78)"><Fermin cierre={0.4} mx={-40} habla={entre(g, 790, 830) || entre(g, 1010, 1040) ? 1 : 0} /></g>
          <MesaCena frame={frame} velas={velas} mantel={g >= 652 ? "#9a1a24" : "#4a3a2a"} />
          <Bocadillo x={760} y={500} w={460} k={entre(g, 790, 880) ? aparece(g, 790) : 0} fs={32}>«Muy elegante.»</Bocadillo>
          <Bocadillo x={320} y={500} w={540} k={entre(g, 885, 1000) ? aparece(g, 885) : 0} fs={32}>«Parece un velatorio.»</Bocadillo>
          <Bocadillo x={760} y={500} w={380} k={g >= 1010 ? aparece(g, 1010) : 0} fs={40}>«Exacto.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Sopa de marisco: me tocó una cabeza de gamba; nos miramos; ganó ella
export const GambaDuelo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const duelo = g >= 1216;
  const gano = g >= 1305;
  return (
    <AbsoluteFill>
      <Lienzo id="gamba32">
        {!duelo ? (
          <g transform={camara(frame, [[0, 540, 1200, 1.3], [dur, 540, 1250, 1.6]])}>
            <Comedor />
            <MesaCena frame={frame} />
            <Plato x={540} sopa />
            <g transform={`translate(540 ${1290 - aparece(g, 1155) * 40})`} opacity={aparece(g, 1155)}><Gamba s={0.5} frame={frame} /></g>
            <Cartel x={540} y={840} w={520} k={aparece(g, 1049)} texto="SOPA DE MARISCO" fs={40} fondo="#1b1424" color="#f2845a" />
          </g>
        ) : (
          <g transform={camara(frame, [[1216 - desde, 540, 960, 1.0], [dur, 540, 960, 1.1]])}>
            <rect width="1080" height="1920" fill="#2a1418" />
            <g transform={cabeza(320, 920, 1.25)}><EddaCabeza id="cabGa32" cierre={gano ? 0.95 : 0.4} mx={30} /></g>
            <g transform="translate(800 980) scale(1.8)"><Gamba frame={frame} /></g>
            <path d="M480,800 L700,900" stroke="#c8142c" strokeWidth="6" strokeDasharray="20 14" opacity={gano ? 0 : 0.7} />
            <Cartel x={540} y={330} w={460} k={gano ? aparece(g, 1305) : 0} texto="GANÓ ELLA" fs={56} fondo="#f2845a" color="#1b1424" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Pavo: Fermín trincha con precisión, en silencio, con guantes; alegría no
export const PavoEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corta = interpolate(g, [1418, 1590], [0, 1], clamp);
  const cuchillo = g >= 1418 && g < 1600 ? Math.sin(frame * 0.6) * 20 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="pavo32">
        <g transform={camara(frame, [[0, 540, 1150, 1.15], [1589 - desde, 560, 1100, 1.25], [1600 - desde, 540, 1100, 1.0], [dur, 540, 1100, 1.05]])}>
          <Comedor />
          {g >= 1589 && <g transform="translate(180 1700) scale(0.9)"><Mama /></g>}
          <g transform="translate(560 1780) scale(0.85)"><Fermin cierre={0.35} mx={0} brazos="mesa" habla={entre(g, 1716, 1890) ? 1 : 0} /></g>
          {[460, 660].map((x) => <circle key={x} cx={x} cy="1240" r="34" fill="#f4f4f4" stroke="#000" strokeWidth="4" />)}
          <MesaCena frame={frame} />
          <g transform="translate(540 1300) scale(0.9)"><Pavo cortado={corta} /></g>
          <g transform={`translate(${640 + cuchillo} 1150) rotate(30)`}><rect x="-8" y="-120" width="16" height="120" fill="#d8dce8" stroke="#000" strokeWidth="3" /><rect x="-10" y="0" width="20" height="50" fill="#1b1424" /></g>
          <Nota x={540} y={760} k={entre(g, 1501, 1550) ? aparece(g, 1501) : 0} fs={48}>(en silencio)</Nota>
          <Nota x={540} y={760} k={entre(g, 1556, 1600) ? aparece(g, 1556) : 0} fs={48}>(con guantes)</Nota>
          <Bocadillo x={320} y={560} w={580} k={entre(g, 1609, 1700) ? aparece(g, 1609) : 0} fs={32}>«Un poco de alegría, Fermín.»</Bocadillo>
          <Bocadillo x={600} y={520} w={760} k={entre(g, 1716, 1840) ? aparece(g, 1716) : 0} fs={32}>«Llevo veinte años sin alegría.»</Bocadillo>
          <Bocadillo x={600} y={520} w={760} k={g >= 1844 ? aparece(g, 1844) : 0} fs={32}>«No voy a empezar por un pavo.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. La abuela repasa a los que no han venido: 40 minutos; nombra a uno que sí había venido
export const Repaso: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lista = interpolate(g, [1957, 2060], [0, 1], clamp);
  const susto = g >= 2230;
  const nombres = ["tía Pura", "primo Andrés", "Encarna", "don Julián", "los de Teruel", "el Chato", "Paquita", "Tomás"];
  return (
    <AbsoluteFill>
      <Lienzo id="repaso32">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.05]])}>
          <Comedor />
          <g transform="translate(250 1560) scale(0.8)"><Remedios cierre={susto ? 0 : cierreAuto(g, 0.5, 3)} mx={20} brazo={1} /></g>
          <g transform={`translate(800 1750) scale(0.85) translate(0 ${susto && g < 2290 ? -20 : 0})`}><Senor id="tio32" frame={frame} ropa="#4a5a3a" pelo="#8a8a8a" bigote boca={susto ? "o" : "linea"} cierre={susto ? 0 : undefined} /></g>
          <MesaCena frame={frame} />
          {lista > 0 && (
            <g transform="translate(540 360)">
              <rect x="-150" y="0" width="300" height={40 + 500 * lista} fill="#efe8d8" stroke="#000" strokeWidth="4" />
              {nombres.slice(0, Math.ceil(lista * 8)).map((n, i) => <text key={n} x="-120" y={50 + i * 62} fontFamily={fuenteMano} fontSize="34" fill="#1b1424">{n}</text>)}
            </g>
          )}
          <Reloj x={830} y={420} texto="40 min" aguja={interpolate(g, [2066, 2130], [0, 240], clamp)} k={entre(g, 2066, 2142) ? aparece(g, 2066) : 0} />
          <path d="M560,860 C640,900 700,960 760,1000" stroke="#c8142c" strokeWidth="8" fill="none" markerEnd="" opacity={entre(g, 2164, 2230) ? 1 : 0} />
          <Bocadillo x={760} y={520} w={420} k={entre(g, 2164, 2230) ? aparece(g, 2164) : 0} fs={34}>«…y Tomás.»</Bocadillo>
          <Nota x={800} y={560} k={susto ? aparece(g, 2230) : 0} fs={46}>(susto)</Nota>
          <Nota x={300} y={460} k={g >= 2298 ? aparece(g, 2298) : 0} fs={44}>(él también)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Villancicos: el del tamborilero muy despacio; parecía una procesión; la abuela se emocionó
export const Villancico: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const proc = g >= 2543;
  return (
    <AbsoluteFill>
      <Lienzo id="villancico32">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.1]])}>
          <rect width="1080" height="1920" fill="#141218" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(540 1780) scale(0.85)"><EddaCuerpo id="edVi32" brazos="juntas" cierre={0.55} /></g>
          <Notas frame={frame * 0.4} color="#b8a8d8" n={5} y={420} />
          <Cartel x={540} y={330} w={520} k={aparece(g, 2438)} texto="EL TAMBORILERO" fs={46} fondo="#1b1424" color="#c9b04a" />
          <Nota x={540} y={520} k={aparece(g, 2500)} fs={44}>(muy despacio)</Nota>
          {proc && [0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${(frame * 1.2 + i * 260) % 1400 - 200} 1700) scale(0.6)`} opacity={aparece(g, 2543, 15)}>
              <path d="M-60,0 L-50,-480 C-50,-560 50,-560 50,-480 L60,0 Z" fill="#3a3448" stroke="#000" strokeWidth="6" />
              <path d="M-50,-480 C-50,-560 50,-560 50,-480 L30,-400 L-30,-400 Z" fill="#2a2434" stroke="#000" strokeWidth="5" />
              <g transform="translate(70 -300) scale(0.8)"><Vela luz={luz(frame, i)} alto={160} /></g>
            </g>
          ))}
          {g >= 2615 && (
            <g transform="translate(860 1760) scale(0.6)">
              <Remedios cierre={0.7} />
              <Lagrimas x={20} y={-760} frame={frame} />
            </g>
          )}
          <Nota x={840} y={1160} k={g >= 2632 ? aparece(g, 2632) : 0} fs={36}>(se emocionó)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. A las doce brindamos; yo con mosto; discurso de dos minutos; Mamá lloró
export const Brindis: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const alza = interpolate(g, [2689, 2710], [0, 1], clamp) * (g < 2790 ? 1 : 0);
  const llora = g >= 2968;
  return (
    <AbsoluteFill>
      <Lienzo id="brindis32">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1080, 1.06]])}>
          <Comedor />
          <g transform="translate(170 1700) scale(0.88)"><Mama llora={llora ? (g - 2968) / 30 : -1} /></g>
          <g transform="translate(520 1540) scale(0.75)"><EddaCuerpo id="edBr32" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <g transform="translate(880 1790) scale(0.8)"><Fermin cierre={0.4} mx={-30} habla={entre(g, 2804, 2960) ? 1 : 0} /></g>
          <MesaCena frame={frame} />
          <Copa x={250} y={1290} alza={alza} />
          <Copa x={540} y={1290} color="#6a1a3a" etiqueta={g >= 2741 ? "MOSTO" : undefined} alza={alza} />
          <Copa x={840} y={1290} alza={alza} />
          <Reloj x={540} y={420} texto="00:00" aguja={0} k={entre(g, 2672, 2800) ? aparece(g, 2672) : 0} />
          <Reloj x={820} y={420} texto="2 min" aguja={interpolate(g, [2813, 2900], [0, 360], clamp)} k={entre(g, 2861, 2968) ? aparece(g, 2861) : 0} />
          <Nota x={300} y={480} k={llora ? aparece(g, 2968) : 0} fs={44}>(lloró)</Nota>
          <Nota x={540} y={620} k={g >= 3028 ? aparece(g, 3028) : 0} fs={40}>(en el trabajo también lloran)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Lunes cenó con nosotros, en su caja, al lado del turrón. No pidió repetir.
export const Turron: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="turron32">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [3163 - desde, 540, 1150, 1.4], [dur, 540, 1150, 1.6]])}>
          <Comedor />
          <MesaCena frame={frame} />
          <g transform="translate(440 1240) scale(0.7)"><CajaLunes abierta /></g>
          <g transform="translate(680 1300)">
            <rect x="-90" y="-60" width="180" height="60" fill="#e8d8a8" stroke="#000" strokeWidth="4" />
            {[-50, 0, 50].map((x) => <circle key={x} cx={x} cy="-30" r="10" fill="#b88a4a" />)}
            <text y="-75" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#e9e4d4">turrón</text>
          </g>
          <Nota x={540} y={920} k={aparece(g, 3262)} fs={36}>(no pidió repetir)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
