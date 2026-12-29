import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { PropsEscena } from "../lunes/escenas";
import { Nota, aparece } from "../serie2/piezas";
import { Nino } from "../serie3/piezas3";
import { PlanoLista } from "../cortos/lista";

const Sol: React.FC<{ frame: number; s?: number }> = ({ frame, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <circle r="90" fill="#f8d84a" stroke="#000" strokeWidth="5" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${Math.cos(i * 0.63 + frame * 0.02) * 115},${Math.sin(i * 0.63 + frame * 0.02) * 115} L${Math.cos(i * 0.63 + frame * 0.02) * 155},${Math.sin(i * 0.63 + frame * 0.02) * 155}`} stroke="#f8a82a" strokeWidth="9" />)}
  </g>
);

const Interrogacion: React.FC<{ g: number; a: number }> = ({ g, a }) => (
  <text x="870" y="1560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#c8b8d8" opacity={aparece(g, a)}>?</text>
);

export const Intro51: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <PlanoLista id="in51" desde={desde} dur={dur} edda={false}>
      <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#c8b8d8" opacity={aparece(g, 53)}>COSAS QUE NO ENTIENDO</text>
      <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="100" fill="#f4f0e6" stroke="#000" strokeWidth="8" paintOrder="stroke fill" opacity={aparece(g, 89)}>DE LA GENTE</text>
      <text x="540" y="830" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="100" fill="#f4f0e6" stroke="#000" strokeWidth="8" paintOrder="stroke fill" opacity={aparece(g, 98)}>NORMAL</text>
      <g transform="translate(540 1880) scale(0.6)"><EddaCuerpo id="edIn51" brazos="libro" cierre={cierreAuto(g, 0.6)} /></g>
    </PlanoLista>
  );
};

// 1. Duermen con la persiana subida
export const Persiana: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sube = interpolate(g, [210, 240], [0, 1], clamp);
  return (
    <PlanoLista id="pe51" desde={desde} dur={dur} num="1" aNum={136}>
      <rect x="240" y="560" width="600" height="560" fill="#9ad0f0" stroke="#3a2418" strokeWidth="20" />
      <g transform="translate(540 840)"><Sol frame={frame} s={0.9} /></g>
      <rect x="250" y="570" width="580" height={540 * (1 - sube)} fill="#6a5a4a" />
      {Array.from({ length: 12 }).map((_, i) => (i * 45 < 540 * (1 - sube) ? <path key={i} d={`M250,${570 + i * 45} L830,${570 + i * 45}`} stroke="#3a2a1a" strokeWidth="4" /> : null))}
      <Nota x={540} y={480} k={aparece(g, 321)} fs={46}>(a propósito)</Nota>
      <Interrogacion g={g} a={300} />
    </PlanoLista>
  );
};

// 2. La playa: se tumban al sol durante horas y luego se quejan
export const Playa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const rojo = interpolate(g, [557, 600], [0, 1], clamp);
  return (
    <PlanoLista id="pl51" desde={desde} dur={dur} num="2" aNum={372} fondo="#8ad0f0">
      <g transform="translate(840 560)"><Sol frame={frame} /></g>
      <rect x="-20" y="1100" width="1120" height="560" fill="#f2d890" />
      <rect x="-20" y="980" width="1120" height="130" fill="#3a8ad0" />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${430 + i * 330} 1470)`} opacity={aparece(g, 478)}>
          <rect x="-150" y="-20" width="300" height="60" fill={i ? "#4ac8e8" : "#e84a6a"} stroke="#000" strokeWidth="4" />
          <g transform="rotate(-90) scale(0.4)"><Nino i={i + 2} frame={frame} s={1} boca={rojo > 0.5 ? "o" : "sonrisa"} /></g>
          <circle cx="-150" cy="-5" r="40" fill="#e84a4a" opacity={rojo * 0.6} />
        </g>
      ))}
      <Nota x={540} y={850} k={aparece(g, 543)} fs={46}>(horas)</Nota>
      {g >= 602 && <text x="540" y="760" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#c8142c" opacity={aparece(g, 602)}>¡AY!</text>}
    </PlanoLista>
  );
};

// 3. Aplauden cuando aterriza el avión. A Fermín nadie le aplaude
export const Avion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fermin = g >= 911;
  const x = interpolate(g, [700, 780], [1200, 540], clamp);
  return (
    <PlanoLista id="av51" desde={desde} dur={dur} num="3" aNum={665} fondo={fermin ? "#1b1424" : "#a8c8e8"}>
      {!fermin ? (
        <g>
          <g transform={`translate(${x} ${interpolate(g, [700, 780], [600, 900], clamp)}) rotate(${interpolate(g, [700, 780], [10, 0], clamp)})`}>
            <path d="M-220,0 C-220,-50 200,-50 240,0 C200,40 -220,40 -220,0 Z" fill="#f4f4f4" stroke="#000" strokeWidth="5" />
            <path d="M-40,0 L-120,-130 L-60,-130 L60,0 Z M-180,-10 L-230,-90 L-190,-90 L-150,-10 Z" fill="#c8c8d8" stroke="#000" strokeWidth="4" />
          </g>
          {g >= 733 && [0, 1, 2, 3].map((i) => <text key={i} x={200 + i * 220} y={1180 - ((frame * 3 + i * 30) % 80)} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424" opacity={aparece(g, 733)}>¡PLAS!</text>)}
        </g>
      ) : (
        <g>
          <g transform="translate(400 1650) scale(0.75)"><Fermin sombrero /></g>
          <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#8a7a9a" opacity={aparece(g, 1007)}>Aplausos: 0</text>
        </g>
      )}
    </PlanoLista>
  );
};

// 4. Se hacen fotos sonriendo. Todas. Hasta delante de Nefer
export const Fotos51: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const flash = (g >= 1132 && g < 1138) || (g >= 1181 && g < 1187) || (g >= 1277 && g < 1283);
  return (
    <PlanoLista id="fo51" desde={desde} dur={dur} num="4" aNum={1071} fondo={g >= 1277 ? "#3a3024" : "#2a2234"}>
      {g >= 1277 && (
        <g transform="translate(300 1050) scale(0.75)" opacity={aparece(g, 1277)}>
          <path d="M-150,-420 C-160,-460 160,-460 150,-420 L130,360 L-130,360 Z" fill="#c8942a" stroke="#000" strokeWidth="6" />
          <path d="M-120,-400 C-120,-440 120,-440 120,-400 L105,340 L-105,340 Z" fill="#2a4a8a" stroke="#000" strokeWidth="4" />
          <ellipse cy="-300" rx="80" ry="90" fill="#e0b050" stroke="#000" strokeWidth="4" />
        </g>
      )}
      <g transform="translate(680 1720)"><Nino i={4} frame={frame} s={0.5} boca="sonrisa" brazos="arriba" /></g>
      <rect x="700" y="1280" width="80" height="60" rx="8" fill="#2a2a2a" stroke="#000" strokeWidth="3" />
      {flash && <rect width="1080" height="1920" fill="#fff" opacity="0.7" />}
      <Nota x={540} y={520} k={aparece(g, 1181)} fs={46}>(todas)</Nota>
    </PlanoLista>
  );
};

// 5. Cantan en los cumpleaños, alto y desafinando, todos a la vez
export const Cantan: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <PlanoLista id="ca51" desde={desde} dur={dur} num="5" aNum={1301} fondo="#5a2a5a">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${170 + i * 180} 1820)`}><Nino i={i} frame={frame} s={0.42} boca="o" brazos="arriba" /></g>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <text key={i} x={140 + (i % 4) * 200 + Math.sin(frame * 0.3 + i) * 20} y={760 - ((frame * 4 + i * 50) % 200)} fontSize={60 + (i % 3) * 20} fill={["#f2d04a", "#f27ab8", "#4ac8e8"][i % 3]} transform={`rotate(${(i % 2 ? 1 : -1) * 15} ${140 + (i % 4) * 200} 700)`} opacity={aparece(g, 1395)}>♪</text>
      ))}
      <text x="540" y="520" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#c8142c" opacity={aparece(g, 1554)}>DESAFINANDO</text>
    </PlanoLista>
  );
};

// 6. Plantas verdes que riegan y se secan igual. Yo me ahorro el paso
export const Plantas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  const seca = interpolate(g, [1862, 1892], [0, 1], clamp);
  return (
    <PlanoLista id="pt51" desde={desde} dur={dur} num="6" aNum={1661}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${260 + i * 280} 1100)`}>
          <path d="M-70,-120 L70,-120 L55,0 L-55,0 Z" fill="#a85a2a" stroke="#000" strokeWidth="4" />
          <g transform={`rotate(${seca * (i - 1) * 30} 0 -120)`}>
            <path d="M0,-120 L0,-300" stroke={seca > 0.5 ? "#6a5a3a" : "#2a8a3a"} strokeWidth="8" />
            {[-1, 1].map((s) => <ellipse key={s} cx={s * 40} cy={-230} rx="40" ry="18" fill={seca > 0.5 ? "#8a6a3a" : "#4ac05a"} stroke="#000" strokeWidth="3" transform={`rotate(${s * -30 + seca * s * 50} ${s * 40} -230)`} />)}
          </g>
        </g>
      ))}
      {g >= 1764 && g < 1862 && <path d="M760,700 L840,640 L880,700 L800,760 Z" fill="#4a8ad0" stroke="#000" strokeWidth="4" />}
      <Nota x={540} y={560} k={aparece(g, 1928)} fs={46}>(yo me ahorro el paso)</Nota>
    </PlanoLista>
  );
};

// 7. Corren por gusto. Nadie les persigue
export const Corren: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <PlanoLista id="co51" desde={desde} dur={dur} num="7" aNum={1994} fondo="#4a6a4a" edda={false}>
      {[0, 1].map((i) => {
        const x = ((frame * 14 + i * 600) % 1400) - 200;
        return <g key={i} transform={`translate(${x} ${1830 - Math.abs(Math.sin(frame * 0.4 + i)) * 30})`}><Nino i={i + 3} frame={frame} s={0.45} boca="o" brazos="arriba" /></g>;
      })}
      <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#e9e4d4" opacity={aparece(g, 2092)}>Perseguidores: 0</text>
      <g transform="translate(880 1900) scale(0.5)"><EddaCuerpo id="edCo51" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
    </PlanoLista>
  );
};

// 8. Mamá dice que la rara soy yo. Lunes está de mi parte
export const Rara: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <PlanoLista id="ra51" desde={desde} dur={dur} edda={false}>
      <g transform="translate(250 1800) scale(0.9)"><Mama /></g>
      <g transform="translate(560 1560) scale(0.6)" opacity={aparece(g, 2296)}><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
      <g transform="translate(830 1800) scale(0.72)"><EddaCuerpo id="edRa51" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
      <text x="540" y="500" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#e9e4d4" opacity={aparece(g, 2245)}>¿LA RARA?</text>
    </PlanoLista>
  );
};
