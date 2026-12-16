import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
const COLORES = ["#e8445a", "#f2c23a", "#3a8aca", "#3aaa6a", "#9a6aca", "#f27a2a"];

// ---------- Piezas ----------

const Bocadillo: React.FC<{ x: number; y: number; w: number; k: number; children: React.ReactNode; fs?: number }> = ({ x, y, w, k, children, fs = 36 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-60" width={w} height="110" rx="24" fill="#f4efe0" stroke="#000" strokeWidth="5" />
      <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill="#1b1424">{children}</text>
    </g>
  );

const Noche: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#141428" />
    {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 89) % 700} r="3" fill="#f4efe0" opacity="0.6" />)}
  </g>
);

const Bombillas: React.FC<{ y: number; frame: number }> = ({ y, frame }) => (
  <g>
    <path d={`M-20,${y} Q540,${y + 120} 1100,${y}`} stroke="#2a2a34" strokeWidth="4" fill="none" />
    {Array.from({ length: 14 }).map((_, i) => {
      const x = -20 + i * 86;
      const t = x / 1080;
      const yy = y + 4 * 120 * t * (1 - t) * 0.5 * 2;
      return <circle key={i} cx={x} cy={yy} r="12" fill={COLORES[(i + Math.floor(frame / 10)) % 6]} opacity="0.9" />;
    })}
  </g>
);

const Nino: React.FC<{ i: number; frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba"; llora?: boolean; cierre?: number }> = ({ i, frame, boca = "sonrisa", brazos = "abajo", llora = false, cierre }) => (
  <g transform="scale(0.5)">
    <Adulto id={`nino17${i}`} frame={frame} ropa={COLORES[i % 6]} boca={boca} brazos={brazos} cierre={cierre}
      pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i % 4]} stroke="#000" strokeWidth="5" />}
      extra={llora ? <g>{[-40, 40].map((x, k) => <ellipse key={x} cx={x} cy={30 + ((frame * 5 + k * 25) % 90)} rx="9" ry="13" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}</g> : undefined} />
  </g>
);

const Osito: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    {[-1, 1].map((k) => <circle key={k} cx={k * 50} cy="-150" r="28" fill="#f2c23a" stroke="#000" strokeWidth="5" />)}
    <ellipse cx="0" cy="0" rx="80" ry="90" fill="#f2c23a" stroke="#000" strokeWidth="5" />
    <circle cx="0" cy="-110" r="70" fill="#f2c23a" stroke="#000" strokeWidth="5" />
    <ellipse cx="0" cy="-90" rx="30" ry="22" fill="#f8e4a0" stroke="#000" strokeWidth="3" />
    <circle cx="0" cy="-98" r="8" fill="#000" />
    {[-1, 1].map((k) => <circle key={k} cx={k * 26} cy="-125" r="9" fill="#000" />)}
    <ellipse cx="0" cy="10" rx="40" ry="46" fill="#f8e4a0" />
  </g>
);

const CaballoRosa: React.FC = () => (
  <g>
    <path d="M-120,0 C-130,-60 -60,-90 40,-80 L90,-150 C110,-180 150,-170 150,-130 L140,-90 C130,-40 110,0 80,10 L-100,20 Z" fill="#f29ac4" stroke="#000" strokeWidth="6" />
    <path d="M90,-150 C70,-190 60,-200 40,-190 C60,-160 70,-140 80,-110" fill="#f27aa8" stroke="#000" strokeWidth="4" />
    <circle cx="125" cy="-135" r="8" fill="#000" />
    {[-80, -30, 30, 70].map((x) => <rect key={x} x={x - 10} y="10" width="20" height="90" fill="#f29ac4" stroke="#000" strokeWidth="4" />)}
    <rect x="-6" y="-700" width="12" height="620" fill="#c9b04a" stroke="#000" strokeWidth="3" />
  </g>
);

// ---------- Escenas ----------

// 1. Las fiestas del pueblo
export const Fiestas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="fiestas17">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1050, 1.06]])}>
          <Noche />
          <Bombillas y={300} frame={frame} />
          <g transform="translate(540 520)">
            <rect x="-400" y="-80" width="800" height="150" rx="20" fill="#e8445a" stroke="#000" strokeWidth="6" />
            <text y="24" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="74" fill="#fff">FIESTAS DEL PUEBLO</text>
          </g>
          <Bombillas y={700} frame={frame + 5} />
          <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
          <g transform="translate(300 1720) scale(1.05)"><Mama sonrisa={1} /></g>
          <g transform="translate(760 1720)">
            <EddaCuerpo id="edFi17" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={-20} />
          </g>
          <Bocadillo x={330} y={900} w={460} k={g >= 145 && g < 242 ? aparece(g, 145) : 0}>«¡Es para divertirse!»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. El tiovivo: el caballo que daba miedo era yo
export const Tiovivo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const vueltas = g >= 425 ? Math.min(20, Math.floor((g - 425) / 10) + 1) : 0;
  const bajan = interpolate(g, [593, 640], [0, 1], clamp);
  const cerca = g >= 784;
  return (
    <AbsoluteFill>
      <Lienzo id="tiovivo17">
        {!cerca ? (
          <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.05]])}>
            <Noche />
            {/* tiovivo */}
            <path d="M80,600 L540,320 L1000,600 Z" fill="#e8445a" stroke="#000" strokeWidth="8" />
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${80 + i * 115},600 l57,40 l58,-40`} fill={i % 2 ? "#fff" : "#e8445a"} stroke="#000" strokeWidth="4" />)}
            <rect x="80" y="1480" width="920" height="80" fill="#c9b04a" stroke="#000" strokeWidth="6" />
            <rect x="-20" y="1560" width="1120" height="400" fill="#3a3040" />
            {[0, 1, 2].map((i) => {
              const x = 230 + i * 310;
              const sube = Math.sin(frame * 0.12 + i * 2) * 30;
              return (
                <g key={i} transform={`translate(${x} ${1260 + sube})`}>
                  <g transform="scale(0.9)"><CaballoRosa /></g>
                  {i === 1 && (
                    <g transform="translate(-10 -40) scale(0.62)">
                      <EddaCuerpo id="edTi17" brazos="juntas" cierre={0.55} mx={0} />
                    </g>
                  )}
                  {i !== 1 && bajan < 1 && (
                    <g transform={`translate(${(i === 0 ? -1 : 1) * bajan * 300} ${-50 + bajan * 300})`} opacity={1 - bajan}>
                      <Nino i={i} frame={frame} boca={g >= 680 ? "o" : "sonrisa"} cierre={0} />
                    </g>
                  )}
                </g>
              );
            })}
            {vueltas > 0 && (
              <g transform="translate(860 230)">
                <circle r="80" fill="#fff" stroke="#000" strokeWidth="6" />
                <text y="24" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#e8445a">{vueltas}</text>
              </g>
            )}
            <Bocadillo x={540} y={820} w={600} fs={30} k={g >= 688 ? aparece(g, 688) : 0}>«¡Ese caballo da miedo!»</Bocadillo>
          </g>
        ) : (
          <g>
            <rect width="1080" height="1920" fill="#f29ac4" />
            <g transform={`translate(${540 - 960 * 1.5} ${900 - 430 * 1.5}) scale(1.5)`}>
              <EddaCabeza id="edTiCab17" cierre={0.3} mx={0} />
            </g>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Lapida: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30,30 L-30,-20 C-30,-50 30,-50 30,-20 L30,30 Z" fill="#9d9283" stroke="#000" strokeWidth="4" />
    <circle cx="-34" cy="30" r="10" fill={COLORES[Math.abs(Math.round(x)) % 6]} />
  </g>
);

// 3. La noria y el cementerio desde arriba
export const Noria: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const vista = g >= 900;
  const ang = frame * 0.01;
  return (
    <AbsoluteFill>
      <Lienzo id="noria17">
        {!vista ? (
          <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.05]])}>
            <Noche />
            <g transform="translate(540 900)">
              <circle r="420" fill="none" stroke="#c9b04a" strokeWidth="12" />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = ang + (i * Math.PI) / 4;
                return (
                  <g key={i}>
                    <path d={`M0,0 L${Math.cos(a) * 420},${Math.sin(a) * 420}`} stroke="#c9b04a" strokeWidth="6" />
                    <g transform={`translate(${Math.cos(a) * 420} ${Math.sin(a) * 420 + 50})`}>
                      <rect x="-60" y="-40" width="120" height="80" rx="14" fill={COLORES[i % 6]} stroke="#000" strokeWidth="5" />
                      {i === 6 && (
                        <g transform="translate(0 30) scale(0.18)">
                          <EddaCuerpo id="edNo17" brazos="juntas" cierre={0.5} />
                        </g>
                      )}
                    </g>
                  </g>
                );
              })}
              <circle r="40" fill="#c9b04a" stroke="#000" strokeWidth="6" />
              <path d="M-200,760 L0,0 L200,760" stroke="#6a6a74" strokeWidth="18" fill="none" />
            </g>
            <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 1100, 1.25]])}>
            <rect width="1080" height="1920" fill="#2a2a4a" />
            <path d="M0,700 L1080,700 L1080,1920 L0,1920 Z" fill="#2a3a2a" />
            {/* pueblo */}
            {Array.from({ length: 10 }).map((_, i) => (
              <g key={i} transform={`translate(${60 + i * 105} ${760 + (i % 3) * 40})`}>
                <rect x="-36" y="-50" width="72" height="60" fill="#c8b8a0" stroke="#000" strokeWidth="3" />
                <path d="M-44,-50 L0,-86 L44,-50 Z" fill="#a04a3a" stroke="#000" strokeWidth="3" />
                <rect x="-10" y="-34" width="18" height="18" fill="#f2d04a" />
              </g>
            ))}
            {/* cementerio cuidado */}
            <rect x="220" y="1120" width="640" height="420" rx="20" fill="#3a6a3a" stroke="#e9e4d4" strokeWidth="8" />
            {Array.from({ length: 12 }).map((_, i) => <Lapida key={i} x={300 + (i % 6) * 100} y={1230 + Math.floor(i / 6) * 160} s={0.9} />)}
            <path d="M540,1120 L540,1540" stroke="#c8b8a0" strokeWidth="20" />
            {g >= 1052 && <text x="540" y="1640" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#e9e4d4" opacity={aparece(g, 1052)}>qué bien cuidado</text>}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Fermín gana un osito: Martes
export const Peluche: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const osito = aparece(g, 1242);
  const regalo = interpolate(g, [1294, 1320], [0, 1], { ...clamp, easing: sale });
  const nombre = aparece(g, 1375);
  const lunes = aparece(g, 1422);
  const disparo = (g >= 1150 && g < 1230) && Math.floor(frame / 8) % 3 === 0;
  return (
    <AbsoluteFill>
      <Lienzo id="peluche17">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Noche />
          <rect x="60" y="420" width="960" height="1000" fill="#3a8aca" stroke="#000" strokeWidth="8" />
          <path d="M60,420 L1020,420 L960,320 L120,320 Z" fill="#e8445a" stroke="#000" strokeWidth="6" />
          <text x="540" y="400" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#fff">TIRO</text>
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={200 + i * 170} cy="620" r="50" fill="#fff" stroke="#e8445a" strokeWidth="14" />)}
          {osito > 0 && regalo === 0 && <g transform={`translate(540 ${1000}) scale(${osito * 0.8})`}><Osito /></g>}
          <rect x="60" y="1300" width="960" height="120" fill="#8a6a4a" stroke="#000" strokeWidth="6" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
          <g transform="translate(330 1720) scale(0.9)">
            <Fermin cierre={0.3} mx={20} brazos="mesa" />
          </g>
          {disparo && <text x="420" y="900" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#f2d04a">¡pum!</text>}
          <g transform="translate(780 1720)">
            <EddaCuerpo id="edPe17" brazos="juntas" cierre={cierreAuto(frame, 0.5, 3)} mx={-30} />
          </g>
          {regalo > 0 && (
            <g transform={`translate(${540 + regalo * 260} ${1000 + regalo * 280}) scale(${0.8 - regalo * 0.3})`}>
              <Osito />
            </g>
          )}
          {nombre > 0 && (
            <g transform="translate(800 980)" opacity={nombre}>
              <rect x="-130" y="-40" width="260" height="70" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">Martes</text>
            </g>
          )}
          {lunes > 0 && (
            <g transform={`translate(190 560) scale(${lunes})`}>
              <circle r="170" fill="#141428" stroke="#e9e4d4" strokeWidth="6" />
              <g transform="translate(0 40) scale(0.45)"><CajaLunes abierta /></g>
              <text y="-90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e9e4d4">…</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Algodón de azúcar gris
export const Algodon: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const gris = interpolate(g, [1610, 1665], [0, 1], clamp);
  const color = interpolateColors(gris, [0, 1], ["#f29ac4", "#8a8a94"]);
  return (
    <AbsoluteFill>
      <Lienzo id="algodon17">
        <g transform={camara(frame, [[0, 540, 1000, 1.05], [dur, 540, 950, 1.15]])}>
          <Noche />
          <Bombillas y={260} frame={frame} />
          <g transform="translate(540 820)">
            <rect x="-10" y="80" width="20" height="440" fill="#f4efe0" stroke="#000" strokeWidth="4" />
            {Array.from({ length: 9 }).map((_, i) => (
              <circle key={i} cx={Math.cos(i * 0.7) * 110} cy={Math.sin(i * 1.3) * 100 - 40} r="110" fill={color} stroke="#000" strokeWidth="5" />
            ))}
            {gris > 0.8 && <text y="-230" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={aparece(g, 1700)}>sabor: domingo por la tarde</text>}
          </g>
          <g transform="translate(540 1900) scale(0.9)">
            <EddaCuerpo id="edAl17" brazos="juntas" cierre={0.5} mx={0} my={-30} rubor={gris > 0.9 ? 0.4 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const FachadaBruja: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect x="40" y="480" width="1000" height="1170" fill="#2a1a3a" stroke="#000" strokeWidth="8" />
    <path d="M40,480 L200,300 L380,480 L540,260 L700,480 L880,300 L1040,480 Z" fill="#3a2a4a" stroke="#000" strokeWidth="6" />
    <text x="540" y="620" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#9adf5a">EL TREN DE LA BRUJA</text>
    <path d="M300,1650 L300,1050 C300,880 780,880 780,1050 L780,1650 Z" fill="#050507" stroke="#000" strokeWidth="8" />
    {[[180, 800], [900, 820]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="30" fill="#9adf5a" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame * 0.2 + i))} />)}
  </g>
);

const Vagon: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    {children}
    <path d="M-170,-120 L170,-120 L150,40 L-150,40 Z" fill="#7a1420" stroke="#000" strokeWidth="6" />
    {[-100, 100].map((x) => <circle key={x} cx={x} cy="50" r="30" fill="#2a2a30" stroke="#000" strokeWidth="5" />)}
  </g>
);

// 6. El tren de la bruja: muy poco profesional
export const TrenBruja: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const dentro = g >= 2010;
  const bruja = aparece(g, 2060);
  const esqueleto = aparece(g, 2132, 6);
  const sabana = aparece(g, 2198);
  const bote = Math.sin(frame * 0.6) * 30;
  return (
    <AbsoluteFill>
      <Lienzo id="tren17">
        {!dentro ? (
          <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.06]])}>
            <Noche />
            <FachadaBruja frame={frame} />
            <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
            <g transform="translate(540 1720)">
              <EddaCuerpo id="edTb17" brazos="juntas" cierre={g >= 1930 ? 0.35 : 0.5} mx={0} my={-30} rubor={g >= 1930 ? 0.5 : 0} />
            </g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.06]])}>
            <rect width="1080" height="1920" fill="#0b0814" />
            <path d="M0,1500 L1080,1500" stroke="#4a3a5a" strokeWidth="12" />
            {bruja > 0 && (
              <g transform={`translate(220 ${900 + (1 - bruja) * 300}) rotate(${Math.sin(frame * 0.3) * 4})`}>
                <rect x="-6" y="0" width="12" height="400" fill="#6a4a30" />
                <path d="M-90,-60 L0,-260 L90,-60 Z" fill="#1b1424" stroke="#9adf5a" strokeWidth="4" />
                <circle cy="-20" r="70" fill="#9adf5a" stroke="#000" strokeWidth="5" />
                <path d="M-140,-60 L140,-60" stroke="#1b1424" strokeWidth="16" />
                <path d="M-30,10 Q0,30 30,10" stroke="#000" strokeWidth="4" fill="none" />
                <text y="140" textAnchor="middle" fontFamily={fuenteMano} fontSize="24" fill="#c8b890">cartón</text>
              </g>
            )}
            {esqueleto > 0 && (
              <g transform={`translate(540 ${760 + bote}) scale(${esqueleto})`} stroke="#f4efe0" strokeWidth="10" fill="none" strokeLinecap="round">
                <circle r="50" fill="#f4efe0" stroke="#000" strokeWidth="4" />
                <path d="M0,50 L0,220 M-60,100 L60,100 M-50,140 L50,140 M-40,180 L40,180" />
                <path d="M0,-50 L0,-260" stroke="#b8bcc4" strokeDasharray="10 8" />
              </g>
            )}
            {sabana > 0 && (
              <g transform={`translate(860 ${820 + Math.sin(frame * 0.2) * 20})`} opacity={sabana}>
                <path d="M-90,120 L-90,-40 C-90,-140 90,-140 90,-40 L90,120 L60,90 L30,120 L0,90 L-30,120 L-60,90 Z" fill="#f4efe0" stroke="#000" strokeWidth="5" />
                {[-30, 30].map((x) => <circle key={x} cx={x} cy="-40" r="12" fill="#000" />)}
              </g>
            )}
            <g transform="translate(540 1470)">
              <Vagon>
                <g transform="translate(0 -20) scale(0.62)">
                  <EddaCuerpo id="edVa17" brazos="juntas" cierre={g >= 2268 ? 0.65 : 0.5} mx={0} />
                </g>
              </Vagon>
            </g>
            {g >= 2268 && <text x="540" y="560" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#e9e4d4" opacity={aparece(g, 2268)}>muy poco profesional</text>}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. El rincón oscuro: solo abrí los ojos
export const Rincon: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const baja = g >= 2360 && g < 2424;
  const vagon = interpolate(g, [2510, 2590], [1300, 540], clamp);
  const ojos = interpolate(g, [2597, 2650], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="rincon17">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [200, 540, 1100, 1.05], [266, 540, 1100, 1.05], [dur, 300, 1000, 1.4]])}>
          <rect width="1080" height="1920" fill="#050409" />
          <path d="M0,1500 L1080,1500" stroke="#2a2234" strokeWidth="12" />
          {g < 2424 ? (
            <g transform={`translate(${baja ? 540 - (g - 2360) * 4 : 540} 1470)`}>
              <Vagon>
                {!baja && <g transform="translate(0 -20) scale(0.62)"><EddaCuerpo id="edRi17" brazos="juntas" cierre={0.5} /></g>}
              </Vagon>
            </g>
          ) : (
            <g transform={`translate(${vagon} 1470)`}>
              <Vagon>
                {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-90 + i * 90} -40)`}><Nino i={i} frame={frame} boca={ojos > 0.5 ? "o" : "sonrisa"} cierre={0} /></g>)}
              </Vagon>
            </g>
          )}
          {/* Edda en el rincón: solo se ven los ojos */}
          <g transform="translate(260 1500)">
            {g >= 2424 && g < 2597 && <g opacity={0.15}><EddaCuerpo id="edOs17" brazos="juntas" cierre={1} /></g>}
            {ojos > 0 && [-58, 58].map((dx) => (
              <g key={dx}>
                <ellipse cx={dx} cy="-590" rx="50" ry={50 * ojos} fill="#eef0f4" />
                <circle cx={dx + 10} cy="-585" r={10 * ojos} fill="#050507" />
              </g>
            ))}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Salieron llorando, un señor sin zapatos, la bruja dimite
export const Huida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corre = (a: number) => interpolate(g, [a, a + 60], [560, -300], clamp);
  const senor = g >= 2770;
  const dimite = aparece(g, 2858);
  return (
    <AbsoluteFill>
      <Lienzo id="huida17">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.04]])}>
          <Noche />
          <FachadaBruja frame={frame} />
          <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${g < 2683 ? 540 : corre(2683 + i * 10) + i * 60} ${1700 - Math.abs(Math.sin(frame * 0.8 + i)) * 20})`}>
              {g >= 2683 && <Nino i={i} frame={frame} boca="nervios" brazos="arriba" llora cierre={0.4} />}
            </g>
          ))}
          {senor && (
            <g transform={`translate(${interpolate(g, [2770, 2850], [560, 1300], clamp)} 1700)`}>
              <Adulto id="senor17" frame={frame} ropa="#6a6a74" boca="o" brazos="arriba" cierre={0}
                pelo={<path d="M-105,-40 C-110,-100 -60,-110 -40,-100 M105,-40 C110,-100 60,-110 40,-100" stroke="#6a5a4a" strokeWidth="10" fill="none" />} />
              {[-34, 34].map((x) => <rect key={x} x={x - 22} y="-30" width="44" height="30" rx="10" fill="#f4efe0" stroke="#000" strokeWidth="3" />)}
            </g>
          )}
          {senor && (
            <g transform="translate(420 1640)">
              <path d="M-40,0 L20,0 C40,0 50,-20 40,-30 L-40,-30 Z" fill="#3a2418" stroke="#000" strokeWidth="3" />
              <path d="M30,10 L90,10 C110,10 120,-10 110,-20 L30,-20 Z" fill="#3a2418" stroke="#000" strokeWidth="3" />
            </g>
          )}
          {dimite > 0 && (
            <g transform={`translate(870 1150) scale(${dimite})`}>
              <circle cy="-120" r="70" fill="#9adf5a" stroke="#000" strokeWidth="5" />
              <path d="M-90,-180 L0,-380 L90,-180 Z" fill="#1b1424" />
              <rect x="-120" y="-40" width="240" height="140" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="45" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#d0142c">DIMITO</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Dueno: React.FC<{ frame: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, brazos = "abajo" }) => (
  <Adulto id="dueno17" frame={frame} ropa="#7a1420" pantalon="#1b1424" boca="sonrisa" brazos={brazos}
    pelo={<path d="M-110,-20 L-110,-100 L110,-100 L110,-20 Z M-140,-100 L140,-100 L140,-80 L-140,-80 Z" fill="#1b1424" stroke="#000" strokeWidth="4" />}
    extra={<path d="M-50,40 C-30,26 -10,30 0,40 C10,30 30,26 50,40 C30,56 10,50 0,44 C-10,50 -30,56 -50,40 Z" fill="#3a2418" />} />
);

// 9. Oferta de trabajo: mamá dice que no, Fermín que sí
export const Oferta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const oferta = aparece(g, 3030);
  const discuten = g >= 3317;
  return (
    <AbsoluteFill>
      <Lienzo id="oferta17">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Noche />
          <Bombillas y={280} frame={frame} />
          <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
          {oferta > 0 && (
            <g transform={`translate(540 420) rotate(-3) scale(${oferta})`}>
              <rect x="-320" y="-160" width="640" height="320" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <text y="-80" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#7a1420">SE BUSCA BRUJA</text>
              <text y="0" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">10 € / hora</text>
              <text y="70" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424" opacity={aparece(g, 3085)}>+ churros ilimitados</text>
            </g>
          )}
          <g transform="translate(180 1720) scale(0.95)"><Mama sonrisa={0} niega={g >= 3166 && g < 3228 ? Math.sin(frame * 0.5) : 0} /></g>
          <g transform="translate(400 1720) scale(0.85)"><Fermin cierre={0.35} mx={-20} brazos="mesa" habla={g >= 3228 && g < 3317 ? Math.abs(Math.sin(frame * 0.5)) : 0} /></g>
          <g transform="translate(640 1720) scale(0.8)">
            <EddaCuerpo id="edOf17" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={discuten ? -40 : 30} />
          </g>
          <g transform="translate(900 1720)"><Dueno frame={frame} brazos={g < 3100 ? "papel" : "abajo"} /></g>
          <Bocadillo x={170} y={910} w={200} k={g >= 3166 && g < 3317 ? aparece(g, 3166) : 0}>«No.»</Bocadillo>
          <Bocadillo x={580} y={660} w={480} fs={30} k={g >= 3228 && g < 3317 ? aparece(g, 3228) : 0}>«Salida profesional.»</Bocadillo>
          {discuten && (
            <g transform="translate(300 860)">
              {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M${-80 + i * 50},${Math.sin(frame * 0.6 + i) * 20} l20,-30 l20,30 l20,-30`} stroke="#d0142c" strokeWidth="6" fill="none" />
              ))}
              <text x="0" y="-80" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#e9e4d4">desde las nueve…</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Mañana empiezo a las seis, con Martes
export const Empiezo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const martes = aparece(g, 3460);
  const cerca = g >= 3510;
  return (
    <AbsoluteFill>
      <Lienzo id="empiezo17">
        <g transform={camara(frame, [[0, 540, 1000, 1], [130, 540, 1000, 1.03], [131, 660, 1200, 1.5], [dur, 660, 1200, 1.6]])}>
          <Noche />
          <FachadaBruja frame={frame} />
          <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
          <g transform="translate(540 1720)">
            <EddaCuerpo id="edEm17" brazos="juntas" cierre={cierreAuto(frame, 0.5, 7)} mx={30} />
            {/* placa de empleada */}
            <rect x="-60" y="-470" width="120" height="50" rx="6" fill="#9adf5a" stroke="#000" strokeWidth="3" />
            <text x="0" y="-436" textAnchor="middle" fontFamily={fuenteMano} fontSize="20" fill="#1b1424">BRUJA</text>
          </g>
          {martes > 0 && (
            <g transform={`translate(760 1460) scale(${martes * 0.55})`}>
              <Osito />
              {cerca && [-26, 26].map((x) => <ellipse key={x} cx={x} cy="-118" rx="18" ry="14" fill={PALETA.ojera} opacity="0.7" />)}
            </g>
          )}
          <g transform="translate(860 260)" opacity={aparece(g, 3390)}>
            <circle r="80" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            <path d="M0,0 L0,60 M0,0 L0,-50" stroke="#000" strokeWidth="8" strokeLinecap="round" />
            <text y="130" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#e9e4d4">6:00</text>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
