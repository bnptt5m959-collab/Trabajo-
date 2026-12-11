import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { Dedo, EddaBusto, EddaCabeza, EddaCuerpo, Mama, cierreAuto } from "../lunes/personajes";
import { Psicologa } from "../lunes/secundarios";
import { Cuervo, Lapida, Ramo } from "../cita/escenas2";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";

// ---------- Piezas ----------

const SalaConsulta: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <rect width="1080" height="1920" fill="#4a4a3e" />
    {Array.from({ length: 14 }).map((_, i) => (
      <rect key={i} x={i * 84} y="0" width="10" height="1920" fill="#424236" />
    ))}
    {[[160, 360, -5], [420, 330, 3]].map(([x, y, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`}>
        <rect x={x - 90} y={y - 70} width="180" height="140" fill="#2d2a22" stroke="#000" strokeWidth="7" />
        <rect x={x - 74} y={y - 54} width="148" height="108" fill="#e2d8c0" />
        <path d={`M${x - 50},${y - 20} L${x + 50},${y - 20} M${x - 40},${y + 10} L${x + 40},${y + 10}`} stroke="#8a7f6a" strokeWidth="5" />
      </g>
    ))}
    <g transform="translate(860 360)">
      <circle r="62" fill="#d8d0bc" stroke="#000" strokeWidth="7" />
      <path d={`M0,0 L${Math.sin(frame * 0.21) * 42},${-Math.cos(frame * 0.21) * 42} M0,0 L18,-20`} stroke="#000" strokeWidth="5" />
    </g>
  </>
);

const Mesa: React.FC = () => (
  <>
    <rect x="0" y="1360" width="1080" height="560" fill="#5a3e2a" stroke="#000" strokeWidth="6" />
    <path d="M0,1400 L1080,1400" stroke="#3a281a" strokeWidth="8" />
  </>
);

// Mancha de tinta simétrica a partir de media silueta
const Mancha: React.FC<{ d: string }> = ({ d }) => (
  <g fill="#0b0a10">
    <path d={d} />
    <path d={d} transform="scale(-1 1)" />
  </g>
);

const MANCHAS = [
  "M0,-250 C60,-260 120,-200 100,-140 C160,-150 200,-60 140,-20 C220,20 200,120 120,110 C150,180 90,250 30,220 C20,240 0,250 0,250 Z",
  "M0,-200 C40,-280 160,-240 130,-160 C220,-180 240,-80 170,-50 C260,0 220,90 150,70 C190,150 120,230 60,180 C40,230 0,240 0,240 Z",
  "M0,-230 C80,-220 90,-140 60,-110 C190,-160 230,-40 150,0 C230,60 170,160 100,120 C110,210 50,250 0,230 Z",
];

const Ataud: React.FC<{ alegre?: boolean; frame?: number; silbato?: number }> = ({ alegre = false, frame = 0, silbato = 0 }) => (
  <g>
    <path d="M0,-270 L120,-180 L86,270 L-86,270 L-120,-180 Z" fill="#0b0a10" />
    <path d="M0,-150 L0,90 M-60,-60 L60,-60" stroke="#e2d8c0" strokeWidth="14" />
    {alegre && (
      <g>
        {Array.from({ length: 22 }).map((_, i) => {
          const x = ((i * 97) % 560) - 280;
          const y = (((i * 61 + frame * 4) % 640) - 320);
          return <rect key={i} x={x} y={y} width="16" height="10" fill={["#ff8fc0", "#f2d04a", "#7ac6ff", "#9be07a"][i % 4]} transform={`rotate(${i * 40 + frame * 6} ${x} ${y})`} />;
        })}
        <path d="M-40,-268 L0,-380 L40,-268 Z" fill="#ff8fc0" stroke="#000" strokeWidth="4" />
        <circle cx="0" cy="-384" r="12" fill="#f2d04a" stroke="#000" strokeWidth="3" />
      </g>
    )}
    {silbato > 0 && (
      <g opacity={silbato}>
        <path d="M-90,-170 C-40,-60 40,-60 90,-170" stroke="#d01c2e" strokeWidth="8" fill="none" />
        <g transform="translate(0 -80)">
          <rect x="-34" y="-22" width="68" height="44" rx="20" fill="#c9ccd6" stroke="#000" strokeWidth="4" />
          <rect x="30" y="-12" width="40" height="18" fill="#c9ccd6" stroke="#000" strokeWidth="4" />
        </g>
      </g>
    )}
  </g>
);

export const Pañuelo: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <path transform={`translate(${x} ${y}) rotate(${Math.sin(frame * 0.15) * 5})`} d="M-10,0 L60,-10 C70,60 50,120 70,170 L-40,180 C-20,120 -30,60 -10,0 Z" fill="#0b0a10" stroke="#4a4458" strokeWidth="4" />
);

// Sombrero de viuda con velo (coordenadas de la cabeza)
const SombreroViuda: React.FC = () => (
  <g>
    <ellipse cx="960" cy="230" rx="300" ry="50" fill="#050507" stroke="#2a2730" strokeWidth="6" />
    <path d="M800,230 C800,90 1120,90 1120,230 Z" fill="#050507" stroke="#2a2730" strokeWidth="6" />
    <path d="M740,240 C760,420 820,560 960,600 C1100,560 1160,420 1180,240 Z" fill="#0b0a10" opacity="0.45" />
    {Array.from({ length: 6 }).map((_, i) => (
      <path key={i} d={`M${770 + i * 75},245 L${800 + i * 60},580`} stroke="#000" strokeWidth="2" opacity="0.5" />
    ))}
    <circle cx="1100" cy="180" r="30" fill="#2a1020" stroke="#000" strokeWidth="4" />
  </g>
);

// ---------- Escenas ----------

// 1. Sala de espera: mamá arrastra a Edda
export const Espera: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [0, 165], [0, 1], { ...clamp, easing: (x) => x * (2 - x) });
  const mx = interpolate(k, [0, 1], [620, 330]);
  const ex = interpolate(k, [0, 1], [1120, 830]);
  const tiembla = frame >= 172 && frame < 215 ? Math.sin(frame * 2.3) * 7 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="espera">
        <g transform={camara(frame, [[0, 640, 1050, 1.05], [dur, 540, 1050, 1.1]])}>
          <rect width="1080" height="1920" fill="#3e4a44" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x={i * 84} y="0" width="10" height="1920" fill="#36413b" />
          ))}
          <g transform={`translate(${tiembla} 0)`}>
            <rect x="20" y="560" width="300" height="1090" fill="#3a2418" stroke="#000" strokeWidth="8" />
            <rect x="60" y="680" width="220" height="70" fill="#d9cfa8" stroke="#000" strokeWidth="4" />
            <text x="170" y="728" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#1b1424">PSICÓLOGA</text>
            <circle cx="290" cy="1120" r="16" fill="#b8a079" stroke="#000" strokeWidth="4" />
          </g>
          {tiembla !== 0 && (
            <g stroke="#e9e4d4" strokeWidth="6" strokeLinecap="round">
              <path d="M340,700 l40,-20 M345,800 l46,0 M340,900 l40,20" />
            </g>
          )}
          {[620, 800, 980].map((x) => (
            <g key={x} transform={`translate(${x} 1650)`}>
              <path d="M-70,0 L-70,-280 L70,-280 L70,0" fill="none" stroke="#2a221e" strokeWidth="14" />
              <rect x="-80" y="-170" width="160" height="30" fill="#5a4a3a" stroke="#000" strokeWidth="4" />
            </g>
          ))}
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a2a24" />
          <g transform={`translate(${mx} 1690) rotate(${Math.sin(frame * 0.3) * 2})`}>
            <Mama />
          </g>
          <Dedo d={`M${mx + 56},1090 C${mx + 150},1100 ${ex - 330},1120 ${ex - 262},1134`} grosor={22} color="#08070b" />
          <g transform={`translate(${ex} 1700) rotate(${14 + Math.sin(frame * 0.5) * 2}) scale(-1 1)`}>
            <EddaCuerpo id="edEp" brazos="percha" cierre={cierreAuto(frame, 0.55, 2)} mx={-20} mueca={-0.6} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Manchas de tinta que se vuelven ataúdes
export const Manchas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const carta = g < 400 ? 0 : g < 497 ? 1 : 2;
  const inicio = [270, 400, 497][carta];
  const morph = [359, 455, 548][carta];
  const entra = interpolate(g, [inicio - (carta === 0 ? 0 : 0), inicio + 10], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const m = interpolate(g, [morph, morph + 8], [0, 1], clamp);
  const silbato = interpolate(g, [612, 622], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="manchas">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 900, 1.08]])}>
          <SalaConsulta frame={frame} />
          <g transform={`translate(${interpolate(entra, [0, 1], [1500, 540])} 860) rotate(${interpolate(entra, [0, 1], [20, carta * 2 - 2])})`}>
            <rect x="-330" y="-420" width="660" height="840" fill="#efe9da" stroke="#000" strokeWidth="8" />
            <g opacity={1 - m}>
              <Mancha d={MANCHAS[carta]} />
            </g>
            <g opacity={m}>
              <Ataud alegre={carta === 2} frame={frame} silbato={carta === 2 ? silbato : 0} />
            </g>
            {carta === 2 && silbato > 0 && (
              <text x="0" y="380" textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#1b1424" opacity={silbato}>profe de gimnasia</text>
            )}
          </g>
          {/* Mano de la psicóloga sosteniendo la lámina */}
          <Dedo d="M-40,1500 C100,1400 160,1320 210,1270" grosor={40} color="#a08a4a" />
          <circle cx="225" cy="1258" r="30" fill="#e6c7a8" stroke="#000" strokeWidth="5" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. El dibujo de la familia: tres lápidas
export const DibujoFamilia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const piezas: [number, number, number, string][] = [
    [220, 1000, 784, "MAMÁ"],
    [540, 960, 796, "FERMÍN"],
    [850, 1040, 808, "LUNES"],
  ];
  return (
    <AbsoluteFill>
      <Lienzo id="dibujo">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 980, 1.1]])}>
          <rect width="1080" height="1920" fill="#5a3e2a" />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M0,${i * 230 + 60} C400,${i * 230 + 40} 700,${i * 230 + 90} 1080,${i * 230 + 60}`} stroke="#4e3524" strokeWidth="8" fill="none" />
          ))}
          <g transform="rotate(-3 540 960)">
            <rect x="80" y="480" width="920" height="1000" fill="#f4f0e4" stroke="#000" strokeWidth="6" />
            <text x="540" y="600" textAnchor="middle" fontFamily={fuenteMano} fontSize="58" fill="#1b1424">Mi familia</text>
            <path d="M120,1300 C400,1280 700,1320 960,1290" stroke="#3d6a2a" strokeWidth="10" fill="none" />
            <g transform="translate(870 720)" opacity={interpolate(g, [700, 720], [0, 1], clamp)}>
              <circle r="60" fill="#0b0a10" />
              {Array.from({ length: 8 }).map((_, i) => (
                <path key={i} d="M0,-80 L0,-110" stroke="#0b0a10" strokeWidth="9" transform={`rotate(${i * 45})`} strokeLinecap="round" />
              ))}
            </g>
            {piezas.map(([x, y, t, nombre], i) => {
              const k = interpolate(g, [t, t + 10], [0, 1], clamp);
              return (
                <g key={i}>
                  <defs>
                    <clipPath id={`lap${i}`}>
                      <rect x={x - 130} y={y - 20 + (1 - k) * 400} width="260" height="400" />
                    </clipPath>
                  </defs>
                  <g clipPath={`url(#lap${i})`}>
                    <path d={`M${x - 100},${y + 300} L${x - 100},${y + 80} C${x - 100},${y - 20} ${x + 100},${y - 20} ${x + 100},${y + 80} L${x + 100},${y + 300} Z`} fill="#9a96a0" stroke="#1b1424" strokeWidth="9" strokeLinejoin="round" />
                    {Array.from({ length: 7 }).map((_, j) => (
                      <path key={j} d={`M${x - 90},${y + 90 + j * 30} L${x + 90},${y + 70 + j * 30}`} stroke="#7a7680" strokeWidth="6" />
                    ))}
                    <text x={x} y={y + 90} textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">{nombre}</text>
                    <text x={x} y={y + 150} textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">RIP</text>
                  </g>
                </g>
              );
            })}
          </g>
          {/* Cera negra en la mano de Edda */}
          {(() => {
            const activo = piezas.findIndex(([, , t]) => g >= t && g < t + 12);
            const [x, y] = activo >= 0 ? [piezas[activo][0] + 60, piezas[activo][1] + 120 + Math.sin(g * 1.5) * 40] : [930, 1500];
            return (
              <g>
                <Dedo d={`M1150,1900 C1050,1700 ${x + 80},${y + 200} ${x + 20},${y + 40}`} grosor={44} color={PALETA.ciruela} />
                <circle cx={x + 20} cy={y + 34} r="30" fill={PALETA.piel} stroke="#000" strokeWidth="5" />
                <rect x={x - 6} y={y - 60} width="24" height="90" fill="#0b0a10" stroke="#000" strokeWidth="3" transform={`rotate(-20 ${x} ${y})`} />
              </g>
            );
          })()}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. De mayor, viuda: tres maridos en el cementerio
export const Viuda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tumbas: [number, number, number][] = [[200, 1440, 1108], [540, 1400, 1117], [880, 1440, 1126]];
  return (
    <AbsoluteFill>
      <Lienzo id="viuda">
        <g transform={camara(frame, [[0, 540, 900, 1.25], [140, 540, 920, 1.25], [170, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <rect width="1080" height="1920" fill="#232232" />
          <circle cx="840" cy="320" r="110" fill={PALETA.luna} opacity="0.8" />
          {Array.from({ length: 30 }).map((_, i) => {
            const t = ((frame * 0.06 + i * 0.137) % 1);
            return <path key={i} d={`M${(i * 131) % 1080},${t * 1920} l-8,40`} stroke="#8fa0c0" strokeWidth="3" opacity="0.5" />;
          })}
          <path d="M-20,1450 C300,1400 700,1460 1100,1420 L1100,1940 L-20,1940 Z" fill="#141320" />
          {tumbas.map(([x, y, t], i) => {
            const k = interpolate(g, [t, t + 8], [0, 1], { ...clamp, easing: (z) => 1 - (1 - z) ** 3 });
            return k > 0 ? <Lapida key={i} x={x} y={y} s={0.95 * k} r={(i - 1) * 6} texto={["MARIDO", `nº ${i + 1}`]} /> : null;
          })}
          <g transform="translate(540 1760) scale(1.45)">
            <EddaCuerpo id="edVi" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mueca={g >= 1108 ? 0.6 : 0} extraCabeza={<SombreroViuda />} />
          </g>
          <text x="540" y="230" textAnchor="middle" fontFamily={fuenteMano} fontSize="64" fill="#d9d4e6" opacity={interpolate(g, [960, 975], [0, 1], clamp)}>Edda, de mayor</text>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Merienda con los amigos del cementerio
export const Amigos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const gira = g >= 1405 && g < 1450;
  const asiente = g >= 1420 && g < 1440 ? Math.abs(Math.sin((g - 1420) * 0.5)) : 0;
  const amigos: [number, number, string][] = [[170, 1300, "ANSELMO"], [420, 1210, "ROSARIO"], [700, 1220, "PACO"], [930, 1310, "Dña. LOLA"]];
  return (
    <AbsoluteFill>
      <Lienzo id="amigos">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1150, 1.12]])}>
          <rect width="1080" height="1920" fill="#3a3550" />
          <circle cx="200" cy="360" r="90" fill="#e8c9a0" opacity="0.5" />
          <path d="M-20,1200 C300,1150 700,1220 1100,1170 L1100,1940 L-20,1940 Z" fill="#26303a" />
          {amigos.map(([x, y, n], i) => (
            <g key={i}>
              <Lapida x={x} y={y} s={0.75} r={(i - 1.5) * 5} texto={[n]} />
              <g transform={`translate(${x + 40} ${y + 40})`}>
                <path d="M-24,0 L24,0 L18,30 L-18,30 Z" fill="#e9e6ee" stroke="#000" strokeWidth="3" />
                <path d="M24,6 C40,6 40,22 22,22" stroke="#000" strokeWidth="3" fill="none" />
              </g>
            </g>
          ))}
          <g transform="translate(930 1080) scale(1.1)">
            <Cuervo graznido={g >= 1368 && g < 1380 ? 1 : 0} />
          </g>
          <path d="M120,1640 L960,1640 L1040,1880 L40,1880 Z" fill="#e2d8c0" stroke="#000" strokeWidth="6" />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${160 + i * 140},1640 L${100 + i * 170},1880`} stroke="#0b0a10" strokeWidth="26" opacity="0.8" />
          ))}
          <g transform={`translate(540 1700) rotate(${asiente * 4})`}>
            <EddaCuerpo id="edAm" brazos="juntas" cierre={cierreAuto(frame, 0.45, 4) + asiente * 0.2} mx={gira ? 26 : -10} my={asiente * 10} />
          </g>
          <g transform="translate(330 1700)">
            <path d="M-60,0 L-50,-90 C-50,-130 50,-130 50,-90 L60,0 Z" fill="#2a2440" stroke="#000" strokeWidth="5" />
            <path d="M50,-80 C100,-90 110,-60 70,-40" stroke="#000" strokeWidth="6" fill="none" />
            <circle cx="0" cy="-130" r="10" fill="#000" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Piensa en algo bonito: el funeral de la psicóloga
export const Bonito: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const burbuja = interpolate(g, [1586, 1600], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const flores = interpolate(g, [1690, 1700], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="bonito">
        <g transform={camara(frame, [[0, 540, 1100, 1], [96, 540, 1100, 1.02], [120, 540, 760, 1.15], [dur, 540, 760, 1.2]])}>
          <SalaConsulta frame={frame} />
          <g transform="translate(270 1360) scale(0.95)">
            <Psicologa frame={frame} mira={1} sudor={0} />
          </g>
          <g transform="translate(810 1700) scale(1.05)">
            <EddaCuerpo id="edBo" brazos="colgando" cierre={burbuja > 0 ? 0.7 : cierreAuto(frame, 0.45, 5)} mx={-22} my={-14} mueca={burbuja * 0.4} />
          </g>
          <Mesa />
          <g opacity={burbuja} transform={`translate(560 720) scale(${burbuja})`}>
            <circle cx="210" cy="420" r="22" fill="#f0ece0" stroke="#000" strokeWidth="5" />
            <circle cx="170" cy="360" r="34" fill="#f0ece0" stroke="#000" strokeWidth="5" />
            <path d="M-380,0 C-420,-200 -260,-340 -120,-300 C-40,-400 160,-380 220,-280 C380,-300 440,-120 380,-20 C440,120 300,260 160,220 C60,320 -140,300 -200,220 C-360,260 -460,120 -380,0 Z" fill="#f0ece0" stroke="#000" strokeWidth="6" />
            <g transform="translate(-20 0) scale(0.8)">
              <path d="M-180,40 L-150,-40 L150,-40 L180,40 L150,100 L-150,100 Z" fill="#2b1f1a" stroke="#000" strokeWidth="5" />
              <text x="0" y="50" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e2d8c0">Psicóloga</text>
              {[-260, -150, -40, 70, 180, 290].map((x) => (
                <g key={x} transform={`translate(${x} 230)`}>
                  <path d="M-30,0 L-30,-80 L30,-80 L30,0 M-30,-30 L30,-30" stroke="#3a2a1e" strokeWidth="8" fill="none" />
                </g>
              ))}
              <g transform="translate(300 260) scale(0.3)">
                <EddaCuerpo id="edBoMini" brazos="juntas" cierre={0.5} />
              </g>
              {flores > 0 && (
                <g transform="translate(240 120) scale(0.45)" opacity={flores}>
                  <Ramo marchito={1} />
                </g>
              )}
            </g>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La psicóloga suda: "todavía"
export const Sudor: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const chorro = interpolate(g, [1790, 1830, 1900, 2030], [0, 0.4, 0.7, 1], clamp);
  const todavia = g >= 2036;
  return (
    <AbsoluteFill>
      <Lienzo id="sudor">
        <g transform={camara(frame, [[0, 540, 960, 1], [250, 540, 960, 1.06], [266, 760, 820, 1.7], [dur, 760, 820, 1.78]])}>
          <SalaConsulta frame={frame} />
          <g transform={`translate(300 ${1880 + Math.sin(frame * 1.3) * 3 * chorro}) scale(1.75)`}>
            <Psicologa frame={frame} mira={1.2} sudor={chorro > 0 ? (frame % 40) / 40 : 0} chorro={chorro} />
          </g>
          <g transform="translate(60 460) scale(0.78)">
            <EddaBusto />
            <EddaCabeza id="cabSu" cierre={todavia ? 0.45 : cierreAuto(frame, 0.45, 3)} mx={-24} mueca={todavia ? 0.7 : 0} cejas={todavia ? -0.3 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Llora ella; Edda le da un pañuelo negro
export const LloraElla: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const llora = g >= 2156;
  const panuelo = g >= 2212;
  return (
    <AbsoluteFill>
      <Lienzo id="llora">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 520, 1080, 1.12]])}>
          <SalaConsulta frame={frame} />
          <g transform={`translate(270 ${1360 + (llora ? Math.sin(frame * 0.8) * 5 : 0)}) scale(0.95)`}>
            <Psicologa frame={frame} mira={1} sudor={0} llora={llora} />
          </g>
          <g transform="translate(780 1700) scale(1.05) scale(-1 1)">
            <EddaCuerpo id="edLl" brazos={panuelo ? "percha" : "colgando"} cierre={cierreAuto(frame, 0.5, 1)} mx={20} />
          </g>
          {panuelo && <Pañuelo x={780 - 262 * 1.05} y={1700 - 566 * 1.05} frame={frame} />}
          <Mesa />
          {llora && <path d="M300,1400 C380,1390 460,1410 540,1400" stroke="#8fc3e6" strokeWidth="10" opacity={interpolate(g, [2160, 2240], [0, 1], clamp)} />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. La floristería: la psicóloga se esconde
export const Floristeria: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abre = interpolate(g, [2534, 2544], [0, 1], clamp);
  const esconde = interpolate(g, [2562, 2570], [0, 1], { ...clamp, easing: (x) => x * x });
  const marchita = (x: number) => interpolate(g, [2550 + (1000 - x) / 20, 2560 + (1000 - x) / 20], [0, 1], clamp);
  const colores = ["#e8445a", "#f2c23a", "#ff7ab8", "#7ac6ff", "#ff9a3a", "#b07ae0"];
  return (
    <AbsoluteFill>
      <Lienzo id="flores5">
        <g transform={camara(frame, [[0, 500, 1050, 1.02], [180, 520, 1050, 1.06], [200, 600, 1050, 1.08], [dur, 600, 1050, 1.1]])}>
          <rect width="1080" height="1920" fill="#e4dccb" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x={i * 84} y="0" width="30" height="1920" fill="#dad1bd" />
          ))}
          <text x="420" y="250" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#6a8a4a" stroke="#000" strokeWidth="3">Flores Marisa</text>
          {[540, 840].map((y) =>
            [0, 1, 2, 3, 4].map((i) => {
              const x = 100 + i * 150;
              const mk = marchita(x);
              return (
                <g key={`${y}${i}`} transform={`translate(${x} ${y})`}>
                  {[-30, 0, 30].map((dx, j) => {
                    const cx = dx * (1 + mk * 0.6);
                    const cy = -80 + mk * 70 + (j === 1 ? -20 : 0);
                    return (
                      <g key={j}>
                        <path d={`M0,0 Q${cx * 0.5},${cy * 0.5} ${cx},${cy}`} stroke={mk > 0.5 ? "#5a5040" : "#3d6a2a"} strokeWidth="5" fill="none" />
                        <circle cx={cx} cy={cy} r="20" fill={mk > 0.5 ? "#6b6460" : colores[(i + j + y) % 6]} stroke="#000" strokeWidth="3" />
                      </g>
                    );
                  })}
                  <path d="M-45,0 L45,0 L35,90 L-35,90 Z" fill="#8a8a92" stroke="#000" strokeWidth="4" />
                </g>
              );
            }),
          )}
          <rect x="0" y="380" width="800" height="16" fill="#5a3e2a" />
          {/* Puerta con campanilla */}
          <rect x="820" y="420" width="250" height="1230" fill="#cfd8dc" stroke="#000" strokeWidth="10" />
          <rect x="820" y="420" width="250" height="1230" fill="#14122a" opacity={abre} />
          {abre > 0 && (
            <g transform="translate(950 1700) scale(1)">
              <EddaCuerpo id="edFl5" brazos="colgando" cierre={cierreAuto(frame, 0.45, 2)} mx={-26} mueca={0.4} />
            </g>
          )}
          <g transform={`translate(840 440) rotate(${abre > 0 && g < 2560 ? Math.sin(g * 1.4) * 20 : 0})`}>
            <path d="M0,0 L0,30" stroke="#000" strokeWidth="3" />
            <path d="M-18,60 C-18,20 18,20 18,60 Z" fill="#d8c04a" stroke="#000" strokeWidth="3" />
          </g>
          <g transform={`translate(380 ${1300 + esconde * 600}) scale(0.95)`}>
            <Psicologa frame={frame} mira={abre > 0 ? 1.4 : 0} sudor={abre > 0 ? (frame % 40) / 40 : 0} delantal />
          </g>
          <rect x="-20" y="1300" width="820" height="640" fill="#6a8a4a" stroke="#000" strokeWidth="8" />
          <path d="M-20,1350 L800,1350" stroke="#4a6a2a" strokeWidth="10" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#5a5048" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
