import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, espiral, fuenteMano, fuenteTitulo, parpadeoVela } from "../comun";
import { CajaLunes, Dedo, EddaCuerpo, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Pablo } from "../lunes/secundarios";
import { Fundir, Lienzo, LuzVela, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

// Pablo de cuerpo entero (piernas y brazos), pies en (0,0)
export const PabloCuerpo: React.FC<{ frame: number; saluda?: boolean; corre?: boolean; sudor?: number; susto?: number; ramo?: React.ReactNode; traje?: boolean }> = ({
  frame, saluda = false, corre = false, sudor = 0, susto = 0, ramo, traje = false,
}) => {
  const manga = traje ? "#16141c" : "#5e6a4a";
  const z = corre ? Math.sin(frame * 0.9) * 30 : 0;
  return (
    <g>
      <Dedo d={`M-40,-260 L${-40 + z},0`} grosor={30} color="#3a3f52" />
      <Dedo d={`M40,-260 L${40 - z},0`} grosor={30} color="#3a3f52" />
      <g transform="translate(0 -230)">
        <Pablo susto={susto} traje={traje} />
      </g>
      {saluda ? (
        <Dedo d={`M100,-500 L170,-600 L${200 + Math.sin(frame * 0.5) * 30},-720`} grosor={26} color={manga} />
      ) : (
        <Dedo d={`M100,-500 L${130 + z * 0.5},-380`} grosor={26} color={manga} />
      )}
      <Dedo d={`M-100,-500 L${-130 - z * 0.5},-380`} grosor={26} color={manga} />
      {ramo}
      <path d={`M90,${-690 + sudor * 60} c-12,18 -12,30 0,30 c12,0 12,-12 0,-30 Z`} fill="#bfe3f2" stroke="#000" strokeWidth="3" opacity={sudor > 0 ? 1 : 0} />
    </g>
  );
};

export const Ramo: React.FC<{ marchito: number }> = ({ marchito }) => {
  const colores = ["#e8445a", "#f2c23a", "#ff7ab8", "#7ac6ff", "#ff9a3a"];
  const gris = (c: string) => (marchito > 0.5 ? "#6b6460" : c);
  return (
    <g>
      {colores.map((c, i) => {
        const a = (i - 2) * 0.35 + marchito * (i - 2) * 0.5;
        const x = Math.sin(a) * 120;
        const y = -Math.cos(a) * 120 + marchito * 80;
        return (
          <g key={i}>
            <path d={`M0,0 Q${x * 0.4},${y * 0.5} ${x},${y}`} stroke="#3d6a2a" strokeWidth="7" fill="none" />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <ellipse key={k} cx={x + Math.cos(k) * 20} cy={y + Math.sin(k) * 20} rx="18" ry="12" transform={`rotate(${k * 60} ${x + Math.cos(k) * 20} ${y + Math.sin(k) * 20})`} fill={gris(c)} stroke="#000" strokeWidth="3" />
            ))}
            <circle cx={x} cy={y} r="12" fill={marchito > 0.5 ? "#4a4440" : "#ffe9a0"} stroke="#000" strokeWidth="3" />
          </g>
        );
      })}
      <path d="M-30,0 L30,0 L14,80 L-14,80 Z" fill="#e7d9f2" stroke="#000" strokeWidth="4" />
    </g>
  );
};

const Corazon: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30 Z" fill="#ff7ab8" stroke="#000" strokeWidth="4" opacity={o} />
);

// 1. Os presento a Pablo (respira muy alto)
export const PabloIntro: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const resp = Math.max(0, Math.sin(frame * 0.12));
  return (
    <AbsoluteFill>
      <Lienzo id="pintro">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 900, 1.08]])}>
          <PapelPintado color="#4a3a48" raya="#43343f" />
          <g transform={`translate(540 1720) scale(${2.2 + resp * 0.06} ${2.2 + resp * 0.1})`}>
            <path d="M-120,-2 L-128,120 L128,120 L120,-2 Z" fill="#5e6a4a" stroke="#000" strokeWidth="4" />
            <Pablo />
            <ellipse cx="-10" cy="-398" rx={5 + resp * 5} ry={4 + resp * 3} fill="#000" />
            <ellipse cx="10" cy="-398" rx={5 + resp * 5} ry={4 + resp * 3} fill="#000" />
          </g>
          {[0, 1].map((i) => {
            const t = ((frame * 0.03 + i * 0.5) % 1);
            return <path key={i} d={`M${500 - t * 120},${850 + t * 40} q-30,-20 -60,0`} stroke="#d8d0e8" strokeWidth="8" fill="none" opacity={(1 - t) * resp} strokeLinecap="round" />;
          })}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Mamá llora de emoción
export const MamaLlora: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lienzo id="mllora">
        <g transform={camara(frame, [[0, 540, 1000, 1.1], [dur, 540, 900, 1.25]])}>
          <PapelPintado color="#3e3a4c" raya="#373344" />
          <g transform={`translate(540 1700) rotate(${Math.sin(frame * 0.4) * 3} 0 -400)`}>
            <Mama llora={frame} />
          </g>
          <rect x="0" y="1700" width="1080" height="220" fill="#2a2228" />
          <path d="M300,1700 C360,1690 420,1720 480,1700 M600,1700 C660,1690 720,1720 780,1700" stroke="#8fc3e6" strokeWidth="10" opacity={interpolate(frame, [20, 80], [0, 1], clamp)} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. El armario con once vestidos negros
export const Armario: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const etiquetas = interpolate(g, [589, 600], [0, 1], clamp);
  const mira = interpolate(frame, [20, 60, 100, 140], [-24, 20, -10, 24], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="armario">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 900, 1.06]])}>
          <PapelPintado />
          <rect x="60" y="220" width="960" height="1240" fill="#2b1f1a" stroke="#000" strokeWidth="10" />
          <rect x="90" y="250" width="900" height="1180" fill="#140f14" />
          <path d="M100,330 L980,330" stroke="#8a8278" strokeWidth="10" />
          {Array.from({ length: 11 }).map((_, i) => {
            const x = 140 + i * 80;
            const vaiven = Math.sin(frame * 0.08 + i) * 3;
            return (
              <g key={i} transform={`rotate(${vaiven} ${x} 330)`}>
                <path d={`M${x},330 l-10,30 l-40,20 l100,0 l-40,-20 Z`} fill="none" stroke="#8a8278" strokeWidth="4" />
                <path d={`M${x - 30},380 L${x + 30},380 L${x + 60},800 L${x - 60},800 Z`} fill="#0b090d" stroke="#2c2630" strokeWidth="4" />
                <g opacity={etiquetas} transform={`translate(${x} ${560 + (i % 2) * 70}) rotate(${(i % 3) * 8 - 8})`}>
                  <rect x="-34" y="-22" width="68" height="44" fill="#e2d8c0" stroke="#000" strokeWidth="3" />
                  <text x="0" y="-2" textAnchor="middle" fontFamily={fuenteMano} fontSize="14" fill="#1b1424">el</text>
                  <text x="0" y="15" textAnchor="middle" fontFamily={fuenteMano} fontSize="14" fill="#1b1424">mejor</text>
                </g>
              </g>
            );
          })}
          <g transform="translate(540 1780) scale(1.05)">
            <EddaCuerpo id="edAr" brazos="colgando" cierre={cierreAuto(frame, 0.4, 3)} mx={mira} my={-10} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Pablo llega con flores vivas
export const Flores: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const pinza = interpolate(g, [736, 748], [0, 1], clamp);
  const marchito = interpolate(g, [792, 800], [0, 1], clamp);
  const ramoX = interpolate(pinza, [0, 1], [380, 720]);
  const ramoY = interpolate(pinza, [0, 1], [1260, 1010]);
  return (
    <AbsoluteFill>
      <Lienzo id="flores">
        <g transform={camara(frame, [[0, 540, 1050, 1.05], [dur, 600, 1050, 1.12]])}>
          <rect width="1080" height="1920" fill="#191622" />
          <rect x="120" y="420" width="540" height="1180" fill="#8f8a7c" stroke="#000" strokeWidth="10" />
          <rect x="140" y="440" width="500" height="1160" fill="#a7a28e" />
          <rect x="660" y="420" width="70" height="1180" fill="#2b1f1a" stroke="#000" strokeWidth="6" />
          <rect y="1600" width="1080" height="320" fill="#2a1d1e" />
          <g transform="translate(390 1640)">
            <PabloCuerpo frame={frame} sudor={0} />
          </g>
          <g transform={`translate(${ramoX} ${ramoY}) rotate(${pinza * 160}) scale(1.1)`}>
            <Ramo marchito={marchito} />
          </g>
          <g transform="translate(880 1700) scale(1.05)">
            <EddaCuerpo id="edFl" brazos="colgando" cierre={cierreAuto(frame, 0.45, 2)} mx={-22} />
          </g>
          {pinza > 0 && (
            <path d={`M${ramoX + 30},${ramoY + 70} L800,1250`} stroke="#9a9aa8" strokeWidth="10" strokeLinecap="round" />
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export const Lapida: React.FC<{ x: number; y: number; s: number; r?: number; texto?: string[] }> = ({ x, y, s, r = 0, texto }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-110,0 L-110,-220 C-110,-330 110,-330 110,-220 L110,0 Z" fill="#6f6a72" stroke="#000" strokeWidth="7" />
    <path d="M-80,-60 L80,-60" stroke="#4a4650" strokeWidth="4" />
    {texto?.map((t, i) => (
      <text key={i} x="0" y={-220 + i * 50} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize={i === 0 ? 44 : 30} fill="#1f1c24">{t}</text>
    ))}
  </g>
);

export const Cuervo: React.FC<{ graznido: number }> = ({ graznido }) => (
  <g>
    <path d="M-50,0 C-60,-60 30,-80 50,-30 L90,-10 L40,0 Z" fill="#050507" />
    <circle cx="40" cy="-50" r="24" fill="#050507" />
    <circle cx="48" cy="-54" r="5" fill="#d8c94a" />
    <path d={`M60,-52 L96,${-48 - graznido * 6} L62,-40 Z`} fill="#2a2a30" />
    <path d={`M60,-44 L92,${-36 + graznido * 14} L62,-38 Z`} fill="#2a2a30" />
    <path d="M-20,0 L-20,24 M10,0 L10,24" stroke="#050507" strokeWidth="5" />
  </g>
);

// 6. El cementerio
export const Cementerio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const grazna = (g >= 870 && g < 890) || (g >= 990 && g < 1010) ? Math.abs(Math.sin(g * 0.8)) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="cemen">
        <g transform={camara(frame, [[0, 540, 900, 1.15], [dur, 540, 1050, 1]])}>
          <rect width="1080" height="1920" fill="#14131f" />
          <circle cx="760" cy="420" r="150" fill={PALETA.luna} />
          <path d={espiral(790, 400, 2, 60)} stroke="#d4cdb3" strokeWidth="5" fill="none" />
          <path d="M0,1200 C300,1150 700,1230 1080,1180 L1080,1920 L0,1920 Z" fill="#1d1b28" />
          <path d="M180,1220 C170,1000 230,900 200,760 M200,880 C260,840 300,800 320,740 M196,940 C140,900 110,860 90,800" stroke="#050507" strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d={espiral(320, 730, 1.3, 16)} stroke="#050507" strokeWidth="8" fill="none" />
          <Lapida x={120} y={1330} s={0.6} r={-8} />
          <Lapida x={420} y={1290} s={0.45} r={6} />
          <Lapida x={980} y={1340} s={0.7} r={10} />
          <Lapida x={760} y={1300} s={0.5} r={-4} />
          <g transform="translate(760 1150)">
            <Cuervo graznido={grazna} />
          </g>
          <g transform="translate(380 1680) scale(0.95)">
            <PabloCuerpo frame={frame} sudor={interpolate(frame, [80, 200], [0, 1], clamp)} />
          </g>
          <g transform="translate(700 1700) scale(0.95)">
            <EddaCuerpo id="edCe" brazos="juntas" cierre={cierreAuto(frame, 0.3, 1)} mx={-14} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La abuela (su lápida)
export const Abuela: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const saluda = g >= 1239 && g < 1300;
  return (
    <AbsoluteFill>
      <Lienzo id="abuela">
        <g transform={camara(frame, [[0, 540, 1100, 1], [120, 540, 1100, 1], [dur, 540, 1200, 1.12]])}>
          <rect width="1080" height="1920" fill="#14131f" />
          <path d="M0,1300 C300,1270 700,1330 1080,1290 L1080,1920 L0,1920 Z" fill="#1d1b28" />
          <Lapida x={540} y={1380} s={1.4} texto={["ROSARIO", "1931 - 2021", "Por fin", "descansa"]} />
          <path d="M440,1380 C470,1350 600,1350 640,1380" stroke="#4d3a46" strokeWidth="14" fill="none" />
          <g transform="translate(200 1780)">
            <PabloCuerpo frame={frame} saluda={saluda} sudor={interpolate(frame, [140, 260], [0, 1], clamp)} />
          </g>
          <g transform="translate(880 1800)">
            <EddaCuerpo id="edAb" brazos="colgando" cierre={cierreAuto(frame, 0.35, 4)} mx={-20} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Merienda: batido de fresa vs. café solo
export const Merienda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sorbe = g >= 1503 && g < 1545;
  return (
    <AbsoluteFill>
      <Lienzo id="merienda">
        <g transform={camara(frame, [[0, 540, 1100, 1], [190, 540, 1150, 1.05], [204, 760, 1300, 2.3], [dur, 760, 1300, 2.4]])}>
          <rect width="1080" height="1920" fill="#5a4a56" />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={i} x={i * 160} y="0" width="80" height="1920" fill="#64525f" />
          ))}
          <g transform="translate(240 1700) scale(1.05)">
            <PabloCuerpo frame={frame} />
          </g>
          <g transform="translate(840 1720) scale(1.05)">
            <EddaCuerpo id="edMe" brazos="colgando" cierre={cierreAuto(frame, 0.4, 2)} mx={-18} />
          </g>
          <rect x="40" y="1380" width="1000" height="40" fill="#2b1f1a" stroke="#000" strokeWidth="6" />
          <rect x="60" y="1420" width="960" height="500" fill="#3a2a22" />
          {/* Batido de fresa */}
          <g transform="translate(320 1380)">
            <path d="M-60,-260 L60,-260 L40,0 L-40,0 Z" fill="#ffb3cf" stroke="#000" strokeWidth="6" />
            <path d="M-70,-260 C-80,-320 -20,-330 0,-360 C20,-330 80,-320 70,-260 Z" fill="#fff6ec" stroke="#000" strokeWidth="5" />
            <circle cx="10" cy="-370" r="18" fill="#d8203a" stroke="#000" strokeWidth="4" />
            <path d={`M30,-300 L${sorbe ? 0 : 60},-470`} stroke="#ff6aa0" strokeWidth="12" strokeLinecap="round" />
          </g>
          {/* Café solo */}
          <g transform="translate(760 1380)">
            <path d="M-60,-110 L60,-110 L50,0 L-50,0 Z" fill="#1a1418" stroke="#000" strokeWidth="6" />
            <path d="M60,-86 C100,-86 100,-30 54,-30" stroke="#1a1418" strokeWidth="14" fill="none" />
            <ellipse cx="0" cy="-108" rx="58" ry="10" fill="#050304" />
            {[0, 1].map((i) => (
              <path key={i} d={`M${-20 + i * 30},-130 C${-30 + i * 30},${-160 - Math.sin(frame * 0.1 + i) * 6} ${-10 + i * 30},-180 ${-20 + i * 30},-215`} stroke="#8a8794" strokeWidth="5" fill="none" opacity="0.6" />
            ))}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. "De mayor quiero ser feliz" → "Es un síntoma"
export const Feliz: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const revientan = g >= 1838;
  return (
    <AbsoluteFill>
      <Lienzo id="feliz">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 940, 1.1]])}>
          <rect width="1080" height="1920" fill={revientan ? "#2a2433" : "#6a5468"} />
          <g transform="translate(540 1720) scale(2.2)">
            <path d="M-120,-2 L-128,120 L128,120 L120,-2 Z" fill="#5e6a4a" stroke="#000" strokeWidth="4" />
            <Pablo />
          </g>
          {Array.from({ length: 7 }).map((_, i) => {
            const t = ((frame * 0.012 + i / 7) % 1);
            return revientan ? (
              <g key={i}>
                {[0, 1, 2, 3].map((k) => (
                  <path key={k} d={`M${200 + i * 110},${900 - i * 50} l${Math.cos(k * 1.6) * 30},${Math.sin(k * 1.6) * 30}`} stroke="#ff7ab8" strokeWidth="6" opacity={interpolate(g, [1838, 1850], [1, 0], clamp)} />
                ))}
              </g>
            ) : (
              <Corazon key={i} x={200 + i * 110 + Math.sin(frame * 0.1 + i) * 20} y={1100 - t * 800} s={0.8 + (i % 3) * 0.3} o={1 - t} />
            );
          })}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Las manos
export const Manos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const junta = interpolate(g, [1915, 1935], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const tic = g >= 2012 && g < 2030 ? Math.sin(g * 1.5) * 4 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="manos">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.15]])}>
          <rect width="1080" height="1920" fill="#2a2228" />
          {/* Mano de Pablo: calentita */}
          <g transform={`translate(${-80 + junta * 420} 1000)`}>
            <rect x="-600" y="-70" width="560" height="140" fill="#5e6a4a" stroke="#000" strokeWidth="6" />
            <path d="M-50,-80 C40,-100 150,-60 190,-10 C200,20 180,50 150,60 L-50,80 Z" fill="#f0b8a0" stroke="#000" strokeWidth="6" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${40 + i * 40},-110 c-10,-20 10,-30 0,-50`} stroke="#ff9a7a" strokeWidth="5" fill="none" opacity="0.7" />
            ))}
          </g>
          {/* Mano de Edda: huesuda */}
          <g transform={`translate(${1160 - junta * 420} 1000) rotate(${tic})`}>
            <rect x="40" y="-60" width="600" height="120" fill={PALETA.ciruela} stroke="#000" strokeWidth="6" />
            <path d="M40,-60 L20,-80 L40,-90 L20,-110 M40,60 L20,80 L40,90" stroke="#000" strokeWidth="6" fill="#1c1322" />
            <Dedo d="M40,0 L-20,-40 L-120,-50" grosor={20} />
            <Dedo d="M40,6 L-30,-4 L-140,-6" grosor={20} />
            <Dedo d="M40,14 L-30,30 L-130,40" grosor={20} />
            <Dedo d="M40,22 L-20,60 L-100,80" grosor={18} />
            <Dedo d="M30,-30 L-10,-90 L-60,-110" grosor={20} />
            {[[-120, -50], [-140, -6], [-130, 40], [-100, 80], [-60, -110]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="6" fill="#000" />
            ))}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. El contrato firmado con sangre
export const Pacto: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const desenrolla = interpolate(frame, [4, 24], [0, 1], clamp);
  const destello = interpolate(g, [2350, 2353, 2358], [0, 1, 0], clamp);
  const relampago = interpolate(g, [2356, 2358, 2362, 2364, 2368], [0, 1, 0.2, 0.7, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="pacto">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 600, 1000, 1.08]])}>
          <PapelPintado />
          <g transform="translate(220 1780) scale(0.9)">
            <PabloCuerpo frame={frame} sudor={interpolate(frame, [30, 200], [0, 1], clamp)} susto={interpolate(g, [2356, 2362], [0, 0.7], clamp)} />
          </g>
          <g transform="translate(860 1820) scale(0.95)">
            <EddaCuerpo id="edPa" brazos="colgando" cierre={cierreAuto(frame, 0.35, 5)} mx={-22} />
          </g>
          {/* Pergamino */}
          <g transform="translate(650 700)">
            <rect x="-260" y="0" width="520" height={620 * desenrolla} fill="#d9ceb0" stroke="#000" strokeWidth="6" />
            <rect x="-280" y="-30" width="560" height="50" rx="25" fill="#bfae86" stroke="#000" strokeWidth="6" />
            <rect x="-280" y={620 * desenrolla - 20} width="560" height="50" rx="25" fill="#bfae86" stroke="#000" strokeWidth="6" />
            <g opacity={desenrolla > 0.9 ? 1 : 0}>
              <text x="0" y="90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#1b1424">CONTRATO DE</text>
              <text x="0" y="150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#1b1424">NOVIAZGO</text>
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M-200,${220 + i * 50} L${200 - (i % 2) * 60},${220 + i * 50}`} stroke="#8a7f6a" strokeWidth="4" />
              ))}
              <text x="-200" y="520" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">Firma:</text>
              <path d="M-80,530 L200,530" stroke="#1b1424" strokeWidth="3" />
              <text x="60" y="580" textAnchor="middle" fontFamily={fuenteMano} fontSize="22" fill="#8a1a24">(con sangre)</text>
            </g>
          </g>
          {/* Pluma muy afilada */}
          <g transform="translate(860 1120) rotate(-35)">
            <path d="M0,0 L0,-260" stroke="#08070a" strokeWidth="6" />
            <path d="M0,-40 C40,-140 40,-260 90,-360 C100,-260 80,-150 0,-40 Z" fill="#141218" stroke="#000" strokeWidth="3" />
            <path d="M-6,0 L0,40 L6,0 Z" fill="#c8c8d8" stroke="#000" strokeWidth="2" />
            <g opacity={destello} transform="translate(0 40)">
              <path d="M-30,0 L30,0 M0,-30 L0,30" stroke="#fff" strokeWidth="6" />
            </g>
          </g>
        </g>
        <rect width="1080" height="1920" fill="#d8dcff" opacity={relampago * 0.35} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 13. Pablo sale corriendo
export const Huida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const p = interpolate(g, [2403, 2470], [0, 1], { ...clamp, easing: (x) => x * x });
  const admira = interpolate(g, [2511, 2522], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="huida">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 600, 1050, 1.08]])}>
          <rect width="1080" height="1920" fill="#2d2a48" />
          <circle cx="300" cy="400" r="110" fill={PALETA.luna} />
          <path d="M0,1050 C300,1000 700,1080 1080,1030 L1080,1920 L0,1920 Z" fill="#1d1b28" />
          <path d={espiral(820, 1000, 2.2, 90, -1)} stroke="#2c2a40" strokeWidth="8" fill="none" />
          <path d="M380,1920 L520,1060 L560,1060 L760,1920 Z" fill="#3a3030" />
          {/* Pablo huye hacia el horizonte */}
          <g transform={`translate(${440 + p * 100} ${1700 - p * 640}) scale(${0.9 - p * 0.82})`}>
            <PabloCuerpo frame={frame} corre />
          </g>
          {[0, 1, 2, 3, 4].map((i) => {
            const t = interpolate(g, [2403 + i * 8, 2440 + i * 8], [0, 1], clamp);
            return <circle key={i} cx={460 + i * 20} cy={1720 - i * 90} r={30 + t * 60} fill="#6a6378" opacity={t > 0 ? (1 - t) * 0.7 : 0} />;
          })}
          <g transform="translate(880 1860) scale(1.1)">
            <EddaCuerpo id="edHu" brazos="colgando" cierre={interpolate(admira, [0, 1], [0.4, 0.1])} mx={-26} my={-10} rubor={admira * 0.7} cejas={admira * 0.5} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 14. Mamá pregunta qué tal
export const MamaPregunta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const susto = interpolate(g, [2758, 2763], [0, 1], clamp);
  const temblor = g > 2758 && g < 2800 ? Math.sin(g * 3) * 6 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="mpreg">
        <g transform={camara(frame, [[0, 540, 1050, 1], [170, 540, 1050, 1], [180, 420, 900, 1.5], [dur, 420, 900, 1.55]])}>
          <rect width="1080" height="1920" fill="#5a6370" />
          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 6 }).map((_, c) => (
              <rect key={`${r}${c}`} x={c * 180 + 4} y={400 + r * 110 + 4} width="172" height="102" fill={(r + c) % 2 ? "#6a7480" : "#626b78"} />
            )),
          )}
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 8 }).map((_, c) => (
              <rect key={`s${r}${c}`} x={c * 140} y={1500 + r * 70} width="140" height="70" fill={(r + c) % 2 ? "#111" : "#d8d0bc"} />
            )),
          )}
          <g transform={`translate(${420 + temblor} 1640)`}>
            <Mama susto={susto} />
          </g>
          <g opacity={susto > 0 ? 1 : 0}>
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M${300 + i * 40},1560 l${(i - 2) * 30},-40`} stroke="#e8e2d6" strokeWidth="10" strokeLinecap="round" />
            ))}
          </g>
          <g transform="translate(860 1720) scale(0.95)">
            <EddaCuerpo id="edMp" brazos="colgando" cierre={cierreAuto(frame, 0.4, 1)} mx={-22} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 15. Cena sola (con Lunes de centro de mesa)
export const CenaSola: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const luz = parpadeoVela(frame + desde);
  return (
    <AbsoluteFill>
      <Lienzo id="cena">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 900, 1.1]])}>
          <PapelPintado />
          {/* Mesa larguísima en perspectiva */}
          <path d="M440,700 L640,700 L1000,1920 L80,1920 Z" fill="#2b1f1a" stroke="#000" strokeWidth="6" />
          {[0, 1, 2, 3].map((i) => {
            const y = 820 + i * 260;
            const w = 120 + i * 120;
            return (
              <g key={i}>
                <rect x={540 - w - 70 - i * 30} y={y - 160 - i * 30} width={50 + i * 15} height={200 + i * 60} fill="#140f14" stroke="#000" strokeWidth="4" />
                <rect x={540 + w + 20 + i * 15} y={y - 160 - i * 30} width={50 + i * 15} height={200 + i * 60} fill="#140f14" stroke="#000" strokeWidth="4" />
              </g>
            );
          })}
          <g transform="translate(540 1160) scale(0.55)">
            <CajaLunes abierta />
          </g>
          <g transform="translate(450 1250) scale(0.5)">
            <Vela luz={luz} alto={200} />
          </g>
          <g transform="translate(640 1250) scale(0.5)">
            <Vela luz={parpadeoVela(frame + 11)} alto={240} />
          </g>
          {/* Edda al fondo, diminuta */}
          <g transform="translate(540 760) scale(0.3)">
            <EddaCuerpo id="edCs" brazos="colgando" cierre={cierreAuto(frame, 0.45, 2)} />
          </g>
          <rect x="430" y="690" width="220" height="30" fill="#2b1f1a" stroke="#000" strokeWidth="4" />
        </g>
        <LuzVela cx="50%" cy="62%" luz={luz} id="lvCs" fuerza={0.4} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
