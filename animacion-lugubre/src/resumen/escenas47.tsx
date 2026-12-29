import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Lapida } from "../cita/escenas2";
import { aparece } from "../serie2/piezas";
import { Ficha, FondoResumen, Subnota } from "../cortos/piezasCortos";

const Marco: React.FC<{ id: string; c1: string; c2: string; children: React.ReactNode; edda?: boolean; desde: number; dur: number }> = ({ id, c1, c2, children, edda = true, desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id={id}>
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.03]])}>
          <FondoResumen id={id} c1={c1} c2={c2} frame={frame} />
          {children}
          {edda && <g transform="translate(860 1890) scale(0.5)"><EddaCuerpo id={`ed${id}`} brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 1. Ha llegado mi resumen del año
export const Intro47: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Marco id="in47" c1="#2a1a3a" c2="#0d0c12" desde={desde} dur={dur}>
      <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#c8b8d8" opacity={aparece(g, 77)}>MI RESUMEN</text>
      <g transform={`translate(540 820) scale(${0.8 + 0.2 * aparece(g, 93)})`} opacity={aparece(g, 93)}>
        <text textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="260" fill="#f4f0e6" stroke="#000" strokeWidth="12" paintOrder="stroke fill">2026</text>
      </g>
      <text x="540" y="960" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#8a7a9a" letterSpacing="6" opacity={aparece(g, 99)}>EN NEGRO</text>
    </Marco>
  );
};

// 2. Canción más escuchada: un réquiem. 847 veces
export const Cancion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Marco id="ca47" c1="#3a1a4a" c2="#120a1a" desde={desde} dur={dur}>
      <Ficha g={g} etiqueta="CANCIÓN MÁS ESCUCHADA" aE={144} valor="Réquiem" aV={219} />
      <g transform={`translate(540 860) rotate(${frame * 2})`} opacity={aparece(g, 160)}>
        <circle r="170" fill="#0d0c12" stroke="#3a3448" strokeWidth="6" />
        {[60, 100, 140].map((r) => <circle key={r} r={r} fill="none" stroke="#2a2234" strokeWidth="3" />)}
        <circle r="45" fill="#8a1a2a" /><circle r="8" fill="#000" />
      </g>
      <Subnota g={g} a={256} y={1150} texto="847 veces" fs={60} />
    </Marco>
  );
};

// 3. Persona con la que más he hablado: Lunes. No ha contestado. Es buen oyente
export const Persona: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Marco id="pe47" c1="#1a2a4a" c2="#0a0c1a" desde={desde} dur={dur}>
      <Ficha g={g} etiqueta="PERSONA CON LA QUE MÁS HE HABLADO" aE={341} valor="Lunes" aV={430} />
      <g transform="translate(540 960) scale(1.2)" opacity={aparece(g, 430)}><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
      <Subnota g={g} a={477} y={1150} texto="Respuestas: 0" fs={52} />
    </Marco>
  );
};

// 4. Lugar más visitado: el cementerio. 112 visitas. El guarda ya me saluda
export const Lugar: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Marco id="lu47" c1="#1a3a2a" c2="#0a120c" desde={desde} dur={dur}>
      <Ficha g={g} etiqueta="LUGAR MÁS VISITADO" aE={598} valor="El cementerio" aV={655} fs={100} />
      {[0, 1, 2].map((i) => <g key={i} opacity={aparece(g, 670 + i * 6)}><Lapida x={300 + i * 240} y={1000 - (i % 2) * 40} s={0.6} texto={["", ""]} /></g>)}
      <Subnota g={g} a={707} y={1150} texto="112 visitas" fs={60} />
    </Marco>
  );
};

// 5. Minutos sonriendo: tres. Uno fue sin querer
export const Minutos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Marco id="mi47" c1="#4a3a1a" c2="#120c0a" desde={desde} dur={dur}>
      <Ficha g={g} etiqueta="MINUTOS SONRIENDO" aE={836} valor="3" aV={902} fs={300} y={800} yE={420} />
      <Subnota g={g} a={940} y={1060} texto="(uno, sin querer)" fs={54} />
    </Marco>
  );
};

// 6. Velas encendidas: 1.200. Mamá: demasiadas. Yo: pocas
export const Velas47: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const n = Math.min(24, Math.max(0, Math.floor((g - 1076) * 0.8)));
  return (
    <Marco id="ve47" c1="#4a2a1a" c2="#140a08" desde={desde} dur={dur} edda={false}>
      <Ficha g={g} etiqueta="VELAS ENCENDIDAS" aE={1012} valor="1.200" aV={1076} fs={170} />
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} transform={`translate(${130 + (i % 8) * 117} ${850 + Math.floor(i / 8) * 110}) scale(0.32)`}><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3 + i)} /></g>
      ))}
      <g transform="translate(220 1890) scale(0.6)"><Mama /></g>
      <g transform="translate(860 1890) scale(0.5)"><EddaCuerpo id="edVe47" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
      <text x="220" y="1420" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="44" fill="#e9e4d4" opacity={aparece(g, 1148)}>«Demasiadas»</text>
      <text x="860" y="1520" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="44" fill="#e9e4d4" opacity={aparece(g, 1205)}>«Pocas»</text>
    </Marco>
  );
};

// 7. Mi momento del año: cuando Fermín asintió. Una vez
export const Momento: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  const asiente = interpolate(g, [1348, 1358, 1368], [0, 7, 0], clamp);
  return (
    <Marco id="mo47" c1="#2a2a3a" c2="#0a0a10" desde={desde} dur={dur} edda={false}>
      <Ficha g={g} etiqueta="MI MOMENTO DEL AÑO" aE={1260} valor="Fermín asintió" aV={1333} fs={96} />
      <g transform={`translate(540 1890) scale(0.8) rotate(${asiente} 0 -700)`} opacity={aparece(g, 1300)}><Fermin sombrero /></g>
      <Subnota g={g} a={1387} y={700} texto="(una vez)" fs={56} />
    </Marco>
  );
};

// 8. Mi estilo musical: tristeza clásica
export const Estilo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Marco id="es47" c1="#3a1a2a" c2="#100810" desde={desde} dur={dur}>
      <Ficha g={g} etiqueta="MI ESTILO MUSICAL" aE={1438} valor="Tristeza clásica" aV={1500} fs={96} />
      {[0, 1, 2, 3, 4].map((i) => (
        <text key={i} x={200 + i * 170} y={900 + Math.sin(frame * 0.05 + i) * 30} fontSize="90" fill="#8a7a9a" opacity={aparece(g, 1500 + i * 4)}>♩</text>
      ))}
    </Marco>
  );
};

// 9. Mi aura de 2026: niebla
export const Aura: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const niebla = interpolate(g, [1652, 1690], [0, 1], clamp);
  return (
    <Marco id="au47" c1="#6a6a7a" c2="#2a2a34" desde={desde} dur={dur}>
      <Ficha g={g} etiqueta="MI AURA DE 2026" aE={1580} valor="Niebla" aV={1652} fs={160} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={((frame * (1 + i * 0.3) + i * 260) % 1500) - 200} cy={800 + i * 180} rx="360" ry="80" fill="#e4e0ea" opacity={0.3 * niebla} />
      ))}
    </Marco>
  );
};

// 10. Lunes también tiene resumen: igual que el del año pasado. No cambia. Por eso le admiro
export const LunesResumen: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Marco id="lr47" c1="#2a1a3a" c2="#0d0c12" desde={desde} dur={dur}>
      <text x="540" y="380" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#c8b8d8" letterSpacing="4">RESUMEN DE LUNES</text>
      <g transform="translate(540 600)" opacity={aparece(g, 1747)}>
        <rect x="-330" y="-110" width="660" height="230" rx="24" fill="#1b1424" stroke="#8a7a9a" strokeWidth="4" />
        <text y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="44" fill="#e9e4d4">Todo igual que en 2025</text>
        <text y="60" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="40" fill="#8a7a9a" opacity={aparece(g, 1877)}>Cambios: 0</text>
      </g>
      <g transform="translate(540 1000) scale(1.2)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
    </Marco>
  );
};
