import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Cuervo } from "../cita/escenas2";
import { aparece } from "../serie2/piezas";
import { Baron } from "../serie3/piezas3";
import { FondoResumen } from "../cortos/piezasCortos";

const Nota10: React.FC<{ g: number; a: number; n: string; color?: string }> = ({ g, a, n, color = "#f4f0e6" }) => {
  const k = aparece(g, a);
  return (
    <g transform={`translate(540 1060) scale(${1.4 - 0.4 * k}) rotate(${-6 + 6 * k})`} opacity={k}>
      {n.length > 2 ? <rect x="-330" y="-90" width="660" height="180" rx="90" fill="#1b1424" stroke={color} strokeWidth="10" /> : <circle r="150" fill="#1b1424" stroke={color} strokeWidth="10" />}
      <text y={n.length > 2 ? 25 : 50} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize={n.length > 2 ? 70 : 150} fill={color}>{n}</text>
      {n.length <= 2 && <text x="0" y="110" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="34" fill="#8a7a9a">/10</text>}
    </g>
  );
};

const Hoja: React.FC<{ id: string; c1: string; c2: string; titulo: string; aT: number; nota: string; aN: number; colorN?: string; desde: number; dur: number; children?: React.ReactNode; edda?: boolean }> = ({
  id, c1, c2, titulo, aT, nota, aN, colorN, desde, dur, children, edda = true,
}) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id={id}>
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.03]])}>
          <FondoResumen id={id} c1={c1} c2={c2} frame={frame} />
          <text x="540" y="260" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="96" fill="#f4f0e6" stroke="#000" strokeWidth="10" paintOrder="stroke fill" opacity={aparece(g, aT)}>{titulo}</text>
          {children}
          <Nota10 g={g} a={aN} n={nota} color={colorN} />
          {edda && <g transform="translate(870 1900) scale(0.48)"><EddaCuerpo id={`ed${id}`} brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 0. Hoy califico cosas, del uno al diez
export const Intro50: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="in50">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.05]])}>
          <FondoResumen id="in50" c1="#2a1a3a" c2="#0d0c12" frame={frame} />
          <text x="540" y="620" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="120" fill="#f4f0e6" stroke="#000" strokeWidth="10" paintOrder="stroke fill" opacity={aparece(g, 10)}>CALIFICO</text>
          <text x="540" y="760" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="120" fill="#f4f0e6" stroke="#000" strokeWidth="10" paintOrder="stroke fill" opacity={aparece(g, 29)}>COSAS</text>
          <text x="540" y="900" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="64" fill="#8a7a9a" opacity={aparece(g, 67)}>del 1 al 10</text>
          <g transform="translate(540 1880) scale(0.6)"><EddaCuerpo id="edIn50" brazos="libro" cierre={cierreAuto(g, 0.6)} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Arbol: React.FC<{ frame: number }> = ({ frame }) => (
  <g transform="translate(540 760)">
    <path d="M0,-260 L170,100 L-170,100 Z" fill="#2a6a3a" stroke="#000" strokeWidth="5" />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-110 + (i % 5) * 55} cy={-60 + Math.floor(i / 5) * 100} r="12" fill="#e84a4a" opacity={(i + Math.floor(frame / 6)) % 2 ? 1 : 0.3} />)}
  </g>
);

export const Navidad: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  return <Hoja {...p} id="na50" c1="#5a1a1a" c2="#1a0808" titulo="La Navidad" aT={139} nota="2" aN={184}><Arbol frame={frame} /></Hoja>;
};

export const Niebla50: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  return (
    <Hoja {...p} id="ni50" c1="#6a6a7a" c2="#2a2a34" titulo="La niebla" aT={380} nota="10" aN={425} colorN="#f2d04a">
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((frame * (1 + i * 0.3) + i * 260) % 1500) - 200} cy={600 + i * 90} rx="360" ry="70" fill="#e4e0ea" opacity="0.3" />)}
    </Hoja>
  );
};

export const Sol: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  return (
    <Hoja {...p} id="so50" c1="#c88a2a" c2="#5a2a0a" titulo="El sol" aT={550} nota="0" aN={593} colorN="#c8142c">
      <g transform="translate(540 680)">
        <circle r="110" fill="#f8d84a" stroke="#000" strokeWidth="5" />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${Math.cos(i * 0.63 + frame * 0.02) * 140},${Math.sin(i * 0.63 + frame * 0.02) * 140} L${Math.cos(i * 0.63 + frame * 0.02) * 190},${Math.sin(i * 0.63 + frame * 0.02) * 190}`} stroke="#f8a82a" strokeWidth="10" />)}
      </g>
    </Hoja>
  );
};

export const LosLunes: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  return (
    <Hoja {...p} id="lu50" c1="#2a1a3a" c2="#0d0c12" titulo="Los lunes" aT={715} nota="10" aN={752} colorN="#f2d04a">
      <g transform="translate(540 700) scale(0.9)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
    </Hoja>
  );
};

export const Lentejas50: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  const final = g >= 991;
  return (
    <Hoja {...p} id="le50" c1="#5a3a1a" c2="#1a0c08" titulo={final ? "Las del final" : "Las lentejas"} aT={884} nota={final ? "9" : "7"} aN={final ? 1044 : 935}>
      <g transform="translate(540 700)">
        <ellipse rx="220" ry="60" fill="#f4f4f4" stroke="#000" strokeWidth="5" />
        {Array.from({ length: final ? 3 : 20 }).map((_, i) => <ellipse key={i} cx={-140 + (i % 10) * 30} cy={-10 + Math.floor(i / 10) * 22} rx="11" ry="7" fill="#8a5a2a" stroke="#000" strokeWidth="1.5" />)}
      </g>
    </Hoja>
  );
};

export const Cumple: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  return (
    <Hoja {...p} id="cu50" c1="#8a2a6a" c2="#2a0a1a" titulo="Los cumpleaños" aT={1162} nota="4" aN={1219}>
      <g transform="translate(540 760)">
        <rect x="-160" y="-60" width="320" height="140" fill="#f4c8d8" stroke="#000" strokeWidth="5" />
        {[-80, 0, 80].map((x) => <g key={x}><rect x={x - 8} y="-130" width="16" height="70" fill="#4ac8e8" /><path d={`M${x},-150 q8,-${14 + Math.sin(frame * 0.4) * 4} 0,-28 q-8,14 0,28`} fill="#f2a82a" /></g>)}
      </g>
      {[0, 1, 2].map((i) => <text key={i} x={240 + i * 300} y={520 - ((frame * 3 + i * 40) % 100)} fontSize="70" fill="#f4f0e6">♪</text>)}
    </Hoja>
  );
};

export const Cuervos50: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  const palomas = g >= 1430;
  return (
    <Hoja {...p} id="cv50" c1={palomas ? "#8a9aaa" : "#1a1a2a"} c2={palomas ? "#3a4a5a" : "#050508"} titulo={palomas ? "Las palomas" : "Los cuervos"} aT={1346} nota={palomas ? "3" : "10"} aN={palomas ? 1472 : 1394} colorN={palomas ? "#c8142c" : "#f2d04a"}>
      {!palomas ? (
        <g transform="translate(540 720) scale(3)"><Cuervo graznido={0} /></g>
      ) : (
        <g transform="translate(540 720) scale(3)">
          <path d="M-50,0 C-60,-60 30,-80 50,-30 L90,-10 L40,0 Z" fill="#f4f4f4" stroke="#000" strokeWidth="2" />
          <circle cx="40" cy="-50" r="24" fill="#f4f4f4" stroke="#000" strokeWidth="2" />
          <circle cx="48" cy="-54" r="4" fill="#000" />
        </g>
      )}
    </Hoja>
  );
};

export const Baron50: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  return (
    <Hoja {...p} id="bn50" c1="#2a1a3a" c2="#0d0c12" titulo="Barón" aT={1605} nota="SIN COMENTARIOS" aN={1625} colorN="#8a7a9a">
      <g transform="translate(540 760) scale(1.1)"><Baron frame={frame} fijo /></g>
    </Hoja>
  );
};

export const Fermin50: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  const foto = g >= 1863;
  return (
    <Hoja {...p} id="fe50" c1="#1a1a2a" c2="#050508" titulo="Fermín" aT={1751} nota="9" aN={1796} edda={false}>
      {!foto ? (
        <g transform="translate(190 1820) scale(0.62)"><Fermin sombrero /></g>
      ) : (
        <g transform="translate(540 640) rotate(-4)" opacity={aparece(g, 1863)}>
          <rect x="-200" y="-160" width="400" height="300" fill="#e9e4d4" stroke="#000" strokeWidth="6" />
          <g transform="translate(-60 120) scale(0.28)"><Fermin sombrero /></g>
          <path d="M-90,-60 Q-60,-40 -30,-60" stroke="#c8142c" strokeWidth="6" fill="none" />
          <circle cx="-60" cy="-55" r="50" fill="none" stroke="#c8142c" strokeWidth="5" />
          <text x="100" y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="34" fill="#1b1424">BODA</text>
        </g>
      )}
    </Hoja>
  );
};

// Y Lunes. Lunes no se califica. Lunes es Lunes
export const LunesFin50: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tacha = interpolate(g, [2038, 2060], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="lf50">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 900, 1.1]])}>
          <FondoResumen id="lf50" c1="#2a1a3a" c2="#0d0c12" frame={frame} />
          <text x="540" y="260" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="96" fill="#f4f0e6" stroke="#000" strokeWidth="10" paintOrder="stroke fill">Lunes</text>
          <g transform="translate(540 680) scale(1.2)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
          <g transform="translate(540 1060)">
            <circle r="150" fill="#1b1424" stroke="#8a7a9a" strokeWidth="10" />
            <text y="50" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="150" fill="#8a7a9a">?</text>
            <path d={`M-140,-140 L${-140 + 280 * tacha},${-140 + 280 * tacha}`} stroke="#c8142c" strokeWidth="16" />
          </g>
          <g transform="translate(870 1900) scale(0.48)"><EddaCuerpo id="edLf50" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
