import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { EddaCabeza, EddaCuerpo, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Cartel, Cuarto, Nota, aparece } from "../serie2/piezas";
import { cabeza } from "../serie3/piezas3";
import { Remedios } from "../abuela/escenas8";

const Tocador: React.FC = () => (
  <g>
    <Cuarto />
    <rect x="60" y="1460" width="960" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
    <rect x="100" y="1500" width="880" height="440" fill="#2a1a14" />
  </g>
);

const Cara: React.FC<{ g: number; id: string; y?: number; s?: number; mueca?: number }> = ({ g, id, y = 760, s = 1.6, mueca = 0 }) => (
  <g transform={cabeza(540, y, s)}><EddaCabeza id={id} cierre={cierreAuto(g, 0.55)} mueca={mueca} /></g>
);

const Paso: React.FC<{ g: number; a: number; n: string; texto: string }> = ({ g, a, n, texto }) => (
  <g transform="translate(540 200)" opacity={aparece(g, a)}>
    <rect x="-330" y="-56" width="660" height="100" rx="50" fill="#1b1424" stroke="#8a7a9a" strokeWidth="4" />
    <text y="14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#e9e4d4">{`PASO ${n} · ${texto}`}</text>
  </g>
);

const Escena: React.FC<{ id: string; dur: number; zoom?: number; children: React.ReactNode }> = ({ id, dur, zoom = 1.03, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lienzo id={id}>
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, zoom]])}>{children}</g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 1. Arréglate conmigo para un funeral
export const Intro49: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Escena id="in49" dur={dur}>
      <Cuarto />
      <rect x="300" y="420" width="480" height="760" rx="240" fill="#8a94a8" stroke="#3a2418" strokeWidth="24" />
      <g transform="translate(540 1820) scale(0.85)"><EddaCuerpo id="edIn49" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
      <Cartel x={540} y={240} w={640} k={aparece(g, 0)} texto="GET READY WITH ME" fs={50} fondo="#1b1424" color="#e9e4d4" />
      <Cartel x={540} y={350} w={420} k={aparece(g, 55)} texto="UN FUNERAL" fs={54} fondo="#efe8d8" color="#1b1424" />
    </Escena>
  );
};

// 2. Primero, la base. Yo no uso. Ya vengo pálida de fábrica
export const Base: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Escena id="ba49" dur={dur}>
      <Tocador />
      <Cara g={g} id="caBa49" />
      <g transform="translate(860 1430)" opacity={aparece(g, 158)}>
        <rect x="-50" y="-130" width="100" height="160" rx="16" fill="#f2c8a8" stroke="#000" strokeWidth="4" />
        <rect x="-30" y="-170" width="60" height="44" fill="#1b1424" />
        {g >= 204 && <path d="M-90,-190 L90,60 M90,-190 L-90,60" stroke="#c8142c" strokeWidth="14" />}
      </g>
      <Paso g={g} a={68} n="1" texto="LA BASE" />
      <Nota x={540} y={1600} k={aparece(g, 260)} fs={44}>(de fábrica)</Nota>
    </Escena>
  );
};

// 3. Las ojeras: ciruela para entierros, berenjena para cumpleaños. Hoy, ciruela
export const Ojeras: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  const hoy = g >= 596;
  return (
    <Escena id="oj49" dur={dur}>
      <Tocador />
      <Cara g={g} id="caOj49" />
      {[["#6a2a5a", "CIRUELA", "entierros", 424], ["#4a1a4a", "BERENJENA", "cumpleaños", 491]].map(([c, n, u, a], i) => (
        <g key={i} transform={`translate(${200 + i * 680} 1080)`} opacity={aparece(g, a as number)}>
          <circle r="70" fill={c as string} stroke={hoy && i === 0 ? "#f2d04a" : "#000"} strokeWidth={hoy && i === 0 ? 10 : 5} />
          <text y="-90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="38" fill="#e9e4d4">{n as string}</text>
        </g>
      ))}
      <Paso g={g} a={293} n="2" texto="LAS OJERAS" />
      {hoy && <Cartel x={540} y={1080} w={360} k={aparece(g, 596)} texto="HOY: CIRUELA" fs={44} fondo="#6a2a5a" color="#f4f0e6" />}
    </Escena>
  );
};

// 4. Los labios: «Noche sin luna». Todos los días
export const Labios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  const sube = interpolate(g, [700, 730], [0, 1], clamp);
  return (
    <Escena id="la49" dur={dur}>
      <Tocador />
      <Cara g={g} id="caLa49" />
      <g transform="translate(860 1400)">
        <rect x="-40" y="-40" width="80" height="120" rx="8" fill="#c8a040" stroke="#000" strokeWidth="4" />
        <path d={`M-30,-40 L-30,${-40 - 90 * sube} Q0,${-80 - 90 * sube} 30,${-60 - 90 * sube} L30,-40 Z`} fill="#1b1424" stroke="#000" strokeWidth="3" />
      </g>
      <Paso g={g} a={630} n="3" texto="LOS LABIOS" />
      <Cartel x={540} y={1600} w={460} k={aparece(g, 758)} texto="«NOCHE SIN LUNA»" fs={36} fondo="#1b1424" color="#e9e4d4" />
    </Escena>
  );
};

// 5. El vestido: doce iguales. Elijo el que tiene un botón menos. Es el elegante
export const Vestido49: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  const elige = g >= 1060;
  return (
    <Escena id="ve49" dur={dur}>
      <Cuarto />
      <rect x="80" y="380" width="920" height="760" fill="#3a2418" stroke="#000" strokeWidth="10" />
      <path d="M100,460 L980,460" stroke="#8a8a8a" strokeWidth="8" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`translate(${140 + i * 72} 460)`} opacity={aparece(g, 967 + i * 2)}>
          <path d="M0,0 L0,30" stroke="#8a8a8a" strokeWidth="4" />
          <path d="M-28,30 L28,30 L40,330 L-40,330 Z" fill="#0d0c12" stroke={elige && i === 7 ? "#f2d04a" : "#000"} strokeWidth={elige && i === 7 ? 6 : 3} />
          {[0, 1, 2].map((b) => (i === 7 && b === 2 ? null : <circle key={b} cx="0" cy={80 + b * 50} r="6" fill="#8a7a9a" />))}
        </g>
      ))}
      <g transform="translate(540 1820) scale(0.7)"><EddaCuerpo id="edVe49" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
      <Paso g={g} a={906} n="4" texto="EL VESTIDO" />
      <Nota x={680} y={1200} k={aparece(g, 1087)} fs={42}>(un botón menos)</Nota>
    </Escena>
  );
};

// 6. La bufanda de rayas. Siempre. Aunque haga calor
export const Bufanda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Escena id="bu49" dur={dur}>
      <rect width="1080" height="1920" fill="#f2d08a" />
      <g transform="translate(860 420)" opacity={aparece(g, 1294)}>
        <circle r="110" fill="#f8d84a" stroke="#000" strokeWidth="5" />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${Math.cos(i * 0.63 + frame * 0.01) * 140},${Math.sin(i * 0.63 + frame * 0.01) * 140} L${Math.cos(i * 0.63 + frame * 0.01) * 190},${Math.sin(i * 0.63 + frame * 0.01) * 190}`} stroke="#f8a82a" strokeWidth="10" />)}
      </g>
      <rect x="-20" y="1560" width="1120" height="400" fill="#c8a06a" />
      <g transform="translate(540 1820) scale(0.85)"><EddaCuerpo id="edBu49" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
      <Paso g={g} a={1161} n="5" texto="LA BUFANDA" />
      <Cartel x={300} y={760} w={320} k={aparece(g, 1240)} texto="SIEMPRE" fs={56} fondo="#1b1424" color="#e9e4d4" />
      <text x="860" y="640" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#c8142c" opacity={aparece(g, 1319)}>40 °C</text>
    </Escena>
  );
};

// 7. El broche de espiral. Fue de mi abuela. Remedios sigue viva, pero ya no lo quiere
export const Broche: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abuela = g >= 1462;
  return (
    <Escena id="br49" dur={dur}>
      <Cuarto />
      {!abuela ? (
        <g transform={`translate(540 860) rotate(${frame * 0.6})`} opacity={aparece(g, 1376)}>
          <circle r="190" fill="#c8b8d8" stroke="#000" strokeWidth="8" />
          <path d={Array.from({ length: 60 }).map((_, i) => `${i === 0 ? "M" : "L"}${Math.cos(i * 0.4) * i * 2.7},${Math.sin(i * 0.4) * i * 2.7}`).join(" ")} stroke="#3a2a4a" strokeWidth="10" fill="none" />
        </g>
      ) : (
        <g>
          <g transform="translate(320 1800) scale(0.95)"><Remedios cierre={0.5} sonrisa={g >= 1544 ? 0 : 1} /></g>
          <g transform="translate(820 1800) scale(0.72)"><EddaCuerpo id="edBr49" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Nota x={320} y={760} k={aparece(g, 1523)} fs={46}>(sigue viva)</Nota>
          <Cartel x={540} y={1060} w={460} k={aparece(g, 1582)} texto="«YA NO LO QUIERO»" fs={38} fondo="#efe8d8" color="#1b1424" />
        </g>
      )}
      <Paso g={g} a={1332} n="6" texto="EL BROCHE" />
    </Escena>
  );
};

// 8. Lo último: la cara de circunstancias. No necesito practicarla
export const Circunstancias: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Escena id="ci49" dur={dur} zoom={1.12}>
      <rect width="1080" height="1920" fill="#1b1424" />
      <Cara g={g} id="caCi49" y={820} s={1.9} />
      <Paso g={g} a={1608} n="7" texto="LA CARA" />
      <Cartel x={540} y={1440} w={440} k={aparece(g, 1789)} texto="SIN ENSAYAR" fs={50} fondo="#efe8d8" color="#1b1424" />
    </Escena>
  );
};

// 9. Lista. Y no es el funeral de nadie: es un martes. Me arreglo igual
export const Lista: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Escena id="li49" dur={dur} zoom={1.05}>
      <Cuarto />
      <g transform="translate(250 620)" opacity={aparece(g, 2026)}>
        <rect x="-150" y="-170" width="300" height="320" fill="#f8f6ee" stroke="#000" strokeWidth="6" />
        <rect x="-150" y="-170" width="300" height="80" fill="#c8142c" stroke="#000" strokeWidth="6" />
        <text y="-115" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#fff">MARTES</text>
        <text y="80" textAnchor="middle" fontFamily={fuenteMano} fontSize="130" fill="#1b1424">13</text>
      </g>
      <g transform="translate(620 1880) scale(0.7)"><EddaCuerpo id="edLi49" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
      <Cartel x={600} y={300} w={300} k={aparece(g, 1864)} texto="LISTA" fs={64} fondo="#1b1424" color="#e9e4d4" />
    </Escena>
  );
};
