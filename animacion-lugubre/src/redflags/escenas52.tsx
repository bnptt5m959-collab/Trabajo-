import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Vela, cierreAuto } from "../lunes/personajes";
import { PropsEscena } from "../lunes/escenas";
import { Lapida } from "../cita/escenas2";
import { Nota, aparece } from "../serie2/piezas";
import { Baron, Nino } from "../serie3/piezas3";
import { PlanoLista } from "../cortos/lista";

const Bandera: React.FC<{ frame: number; color?: string }> = ({ frame, color = "#c8142c" }) => (
  <g transform="translate(-170 -20)">
    <path d="M0,-90 L0,70" stroke="#d8d4dc" strokeWidth="8" />
    <path d={`M0,-90 C30,${-100 + Math.sin(frame * 0.2) * 8} 60,${-70 + Math.sin(frame * 0.2 + 1) * 8} 90,-80 L90,-20 C60,${-10 + Math.sin(frame * 0.2 + 1) * 8} 30,${-40 + Math.sin(frame * 0.2) * 8} 0,-30 Z`} fill={color} stroke="#000" strokeWidth="4" />
  </g>
);

const Plano: React.FC<PropsEscena & { id: string; num: string; aNum: number; fondo?: string; edda?: boolean; children?: React.ReactNode }> = ({ id, num, aNum, fondo, edda, children, desde, dur }) => {
  const frame = useCurrentFrame();
  return (
    <PlanoLista id={id} desde={desde} dur={dur} num={num} aNum={aNum} fondo={fondo ?? "#2a1418"} edda={edda} marca={<Bandera frame={frame} />}>
      {children}
    </PlanoLista>
  );
};

// Intro: mis red flags como amiga. Para que nadie diga que no avisé
export const Intro52: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <PlanoLista id="in52" desde={desde} dur={dur} fondo="#2a1418" edda={false}>
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${200 + i * 170 + 170} ${420 + (i % 2) * 40})`} opacity={aparece(g, 58 + i * 4)}><Bandera frame={frame + i * 7} /></g>)}
      <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="130" fill="#f4f0e6" stroke="#000" strokeWidth="10" paintOrder="stroke fill" opacity={aparece(g, 65)}>MIS RED FLAGS</text>
      <text x="540" y="820" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="60" fill="#c8b8d8" opacity={aparece(g, 84)}>como amiga</text>
      <text x="540" y="1060" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#8a7a9a" opacity={aparece(g, 141)}>(avisada quedas)</text>
      <g transform="translate(540 1880) scale(0.6)"><EddaCuerpo id="edIn52" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
    </PlanoLista>
  );
};

// 1. Le hablo a una polilla. Y me contesta, a su manera
export const Polilla52: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  return (
    <Plano {...p} id="po52" num="1" aNum={211}>
      <g transform="translate(380 1020) scale(1.2)"><CajaLunes abierta antena={g >= 382 ? Math.sin(frame * 0.4) * 0.6 : 0} /></g>
      {g >= 257 && g < 340 && <text x="700" y="760" fontFamily={fuenteMano} fontSize="60" fill="#e9e4d4">…</text>}
      <Nota x={380} y={740} k={aparece(g, 382)} fs={44}>(a su manera)</Nota>
    </Plano>
  );
};

// 2. Cita fija en el cementerio los jueves. Si quedamos, que no sea jueves
export const Jueves: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  return (
    <Plano {...p} id="ju52" num="2" aNum={432}>
      {[0, 1, 2].map((i) => <g key={i} opacity={aparece(g, 518 + i * 5)}><Lapida x={260 + i * 280} y={1140 - (i % 2) * 40} s={0.65} texto={["", ""]} /></g>)}
      <g transform="translate(540 700)" opacity={aparece(g, 575)}>
        <rect x="-180" y="-130" width="360" height="250" fill="#f8f6ee" stroke="#000" strokeWidth="5" />
        <rect x="-180" y="-130" width="360" height="70" fill="#1b1424" />
        <text y="-80" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#fff">JUEVES</text>
        <text y="40" textAnchor="middle" fontFamily={fuenteMano} fontSize="50" fill="#1b1424">cementerio</text>
        {g >= 664 && <path d="M-160,-110 L160,100 M160,-110 L-160,100" stroke="#c8142c" strokeWidth="10" opacity={aparece(g, 664)} />}
      </g>
    </Plano>
  );
};

// 3. Mi canción favorita dura 40 minutos. Y es en latín
export const Latin: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  const barra = interpolate(g, [818, 928], [0.05, 0.2], clamp);
  return (
    <Plano {...p} id="la52" num="3" aNum={733}>
      <g transform="translate(540 900)" opacity={aparece(g, 774)}>
        <rect x="-360" y="-200" width="720" height="380" rx="30" fill="#1b1424" stroke="#8a7a9a" strokeWidth="5" />
        <rect x="-300" y="-150" width="180" height="180" fill="#3a2a4a" />
        <text x="-210" y="-40" textAnchor="middle" fontSize="80" fill="#c8b8d8">♱</text>
        <text x="-80" y="-90" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#e9e4d4">Dies Irae</text>
        <text x="-80" y="-30" fontFamily={fuenteTitulo} fontSize="34" fill="#8a7a9a" opacity={aparece(g, 871)}>en latín</text>
        <rect x="-300" y="80" width="600" height="12" rx="6" fill="#3a3448" />
        <rect x="-300" y="80" width={600 * barra} height="12" rx="6" fill="#c8b8d8" />
        <text x="-300" y="140" fontFamily={fuenteTitulo} fontSize="30" fill="#8a7a9a">{`${Math.floor(barra * 40)}:${String(Math.floor((frame * 2) % 60)).padStart(2, "0")}`}</text>
        <text x="300" y="140" textAnchor="end" fontFamily={fuenteTitulo} fontSize="30" fill="#8a7a9a" opacity={aparece(g, 808)}>40:00</text>
      </g>
    </Plano>
  );
};

// 4. Si me regalas flores, las dejo secar
export const Flores: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  const seca = interpolate(g, [1051, 1090], [0, 1], clamp);
  const c = (a: string, b: string) => (seca > 0.5 ? b : a);
  return (
    <Plano {...p} id="fl52" num="4" aNum={928}>
      <g transform="translate(540 1100)" opacity={aparece(g, 983)}>
        {[-60, 0, 60].map((x, i) => (
          <g key={x} transform={`rotate(${(i - 1) * (15 + seca * 25)} 0 0)`}>
            <path d="M0,0 L0,-300" stroke={c("#2a8a3a", "#6a5a3a")} strokeWidth="8" />
            <circle cy="-320" r={40 - seca * 12} fill={c(["#e84a6a", "#f2d04a", "#f27ab8"][i], "#5a3a2a")} stroke="#000" strokeWidth="4" />
          </g>
        ))}
        <path d="M-80,0 L80,0 L60,140 L-60,140 Z" fill="#c8b8d8" stroke="#000" strokeWidth="4" />
      </g>
      <Nota x={540} y={500} k={aparece(g, 1103)} fs={46}>(me gustan más así)</Nota>
    </Plano>
  );
};

// 5. En las fotos no sonrío. Nunca. Sobre todo en las de grupo
export const FotoGrupo: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  return (
    <Plano {...p} id="fg52" num="5" aNum={1161} edda={false}>
      <g transform="translate(540 900) rotate(-3)" opacity={aparece(g, 1214)}>
        <rect x="-420" y="-260" width="840" height="560" fill="#f8f6ee" stroke="#000" strokeWidth="6" />
        <rect x="-390" y="-230" width="780" height="440" fill="#a8c8e8" />
        <svg x="-390" y="-230" width="780" height="440" viewBox="0 0 780 440">
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${90 + i * 140 + (i > 1 ? 140 : 0)} 470)`}><Nino i={i} frame={frame} s={0.38} boca="sonrisa" brazos="arriba" /></g>)}
          <g transform="translate(370 470) scale(0.42)"><EddaCuerpo id="edFg52" brazos="juntas" cierre={0.6} /></g>
        </svg>
        <circle cx="-20" cy="-60" r="70" fill="none" stroke="#c8142c" strokeWidth="6" opacity={aparece(g, 1333)} />
      </g>
    </Plano>
  );
};

// 6. Mi padrastro tiene una funeraria y sabe tu talla solo con mirarte
export const Talla: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  const mide = interpolate(g, [1596, 1640], [0, 1], clamp);
  return (
    <Plano {...p} id="ta52" num="6" aNum={1444} edda={false}>
      <g transform="translate(320 1800) scale(0.82)"><Fermin sombrero /></g>
      <g transform="translate(780 1820) scale(0.5)"><Nino i={2} frame={0} s={1} boca={mide > 0.5 ? "o" : "sonrisa"} /></g>
      {mide > 0 && (
        <g opacity={mide}>
          <path d="M920,1180 L920,1820" stroke="#f2d04a" strokeWidth="5" strokeDasharray="14 10" />
          <path d="M900,1180 L940,1180 M900,1820 L940,1820" stroke="#f2d04a" strokeWidth="5" />
          <text x="920" y="1150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#f2d04a">1,32</text>
        </g>
      )}
      <Nota x={540} y={560} k={aparece(g, 1640)} fs={46}>(solo con mirarte)</Nota>
    </Plano>
  );
};

// 7. Mi gata favorita no es mía. Es del vecino. Y lleva capa
export const Capa: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  return (
    <Plano {...p} id="ca52" num="7" aNum={1704}>
      <g transform="translate(540 1050)"><Baron frame={frame} s={2.2} fijo /></g>
      <Nota x={540} y={600} k={aparece(g, 1818)} fs={46}>(del vecino)</Nota>
    </Plano>
  );
};

// Pero si eres mi amiga, te escribo en mi diario, en la página buena
export const PaginaBuena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const negras = interpolate(g, [1950, 1990], [0, 1], clamp);
  return (
    <PlanoLista id="pb52" desde={desde} dur={dur} fondo="#1b1424">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${170 + i * 125 + 170} ${330 + (i % 2) * 30})`}><Bandera frame={frame + i * 5} color={negras > 0.5 ? "#1b1424" : "#c8142c"} /></g>)}
      <g transform="translate(540 900) rotate(-2)" opacity={aparece(g, 2019)}>
        <rect x="-330" y="-260" width="660" height="520" fill="#f8f6ee" stroke="#000" strokeWidth="6" />
        <text y="-170" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#5a2a5a">LA PÁGINA BUENA</text>
        <path d="M-280,-130 L280,-130" stroke="#c8b8d8" strokeWidth="3" />
        <text y="-50" textAnchor="middle" fontFamily={fuenteMano} fontSize="48" fill="#1b1424">— Lunes</text>
        <text y="30" textAnchor="middle" fontFamily={fuenteMano} fontSize="48" fill="#1b1424" opacity={aparece(g, 2191)}>— tú</text>
        <text x="200" y="210" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#8a7a9a" opacity={aparece(g, 2150)}>(es cortita)</text>
      </g>
      {[220, 860].map((x, i) => <g key={x} transform={`translate(${x} 1560) scale(0.45)`}><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3 + i)} /></g>)}
    </PlanoLista>
  );
};
