import React from "react";
import { Dedo, Ojo } from "./personajes";

// Cabeza genérica de personaje secundario, centrada en (0,0), radio ~110
export const CabezaSimple: React.FC<{
  id: string; piel: string; cierre: number; mx?: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; pelo: React.ReactNode; extra?: React.ReactNode;
}> = ({ id, piel, cierre, mx = 0, boca = "linea", pelo, extra }) => (
  <g>
    <ellipse cx="0" cy="0" rx="105" ry="118" fill={piel} stroke="#000" strokeWidth="5" />
    <Ojo cx={-40} cy={-10} r={30} id={`${id}a`} cierre={cierre} mx={mx} ojera={false} />
    <Ojo cx={40} cy={-10} r={30} id={`${id}b`} cierre={cierre} mx={mx} ojera={false} />
    {boca === "o" && <ellipse cx="0" cy="62" rx="14" ry="18" fill="#2a0d10" stroke="#000" strokeWidth="4" />}
    {boca === "linea" && <path d="M-22,62 L22,62" stroke="#000" strokeWidth="5" strokeLinecap="round" />}
    {boca === "sonrisa" && <path d="M-36,50 Q0,90 36,50" stroke="#000" strokeWidth="5" fill="#5a1d22" />}
    {boca === "nervios" && <path d="M-34,62 l11,-8 l11,8 l11,-8 l11,8 l11,-8" stroke="#000" strokeWidth="5" fill="none" strokeLinecap="round" />}
    {pelo}
    {extra}
  </g>
);

export const Pablo: React.FC<{ susto?: number; traje?: boolean }> = ({ susto = 0, traje = false }) => (
  <g>
    <path d="M-120,0 L-100,-300 C-60,-340 60,-340 100,-300 L120,0 Z" fill={traje ? "#16141c" : "#5e6a4a"} stroke="#000" strokeWidth="5" />
    {traje && (
      <>
        <path d="M-40,-318 L0,-220 L40,-318 Z" fill="#e9e6ee" stroke="#000" strokeWidth="4" />
        <path d="M0,-300 L-12,-280 L0,-160 L12,-280 Z" fill="#050507" stroke="#000" strokeWidth="3" />
      </>
    )}
    <g transform={`translate(${-susto * 30} -420) rotate(${-susto * 10})`}>
      <CabezaSimple
        id="pablo" piel="#e0c8b4" cierre={susto > 0.5 ? 0 : 0.15} mx={susto * 12} boca={susto > 0.5 ? "o" : "sonrisa"}
        pelo={<path d="M-105,-30 C-110,-150 110,-150 105,-30 L80,-70 L50,-40 L20,-80 L-10,-45 L-40,-80 L-70,-40 Z" fill="#6b3d22" stroke="#000" strokeWidth="5" />}
        extra={<g fill="#b77a5e">{[-60, -50, 50, 60].map((x, i) => <circle key={i} cx={x} cy={30 + (i % 2) * 10} r="5" />)}</g>}
      />
    </g>
  </g>
);

export const Marta: React.FC<{ susto?: number }> = ({ susto = 0 }) => (
  <g>
    <path d="M-130,0 L-90,-300 C-50,-330 50,-330 90,-300 L130,0 Z" fill="#7b5a6e" stroke="#000" strokeWidth="5" />
    <g transform={`translate(${-susto * 34} -420) rotate(${-susto * 12})`}>
      <CabezaSimple
        id="marta" piel="#ecd5c4" cierre={susto > 0.5 ? 0 : 0.15} mx={susto * 12} boca={susto > 0.5 ? "o" : "sonrisa"}
        pelo={
          <g fill="#c9a24a" stroke="#000" strokeWidth="5">
            <path d="M-105,-20 C-115,-150 115,-150 105,-20 C60,-90 -60,-90 -105,-20 Z" />
            <path d="M-100,-40 C-160,-20 -170,60 -150,110 C-130,60 -120,20 -96,0 Z" />
            <path d="M100,-40 C160,-20 170,60 150,110 C130,60 120,20 96,0 Z" />
          </g>
        }
      />
    </g>
  </g>
);

export const Perro: React.FC<{ ladrido: number }> = ({ ladrido }) => (
  <g>
    <ellipse cx="0" cy="-70" rx="90" ry="55" fill="#8a6440" stroke="#000" strokeWidth="5" />
    {[-60, -25, 25, 60].map((x) => <rect key={x} x={x - 9} y={-40} width="18" height="42" rx="6" fill="#8a6440" stroke="#000" strokeWidth="4" />)}
    <g transform={`translate(80 -130) rotate(${-ladrido * 12})`}>
      <circle r="52" fill="#8a6440" stroke="#000" strokeWidth="5" />
      <path d="M-40,-20 C-70,0 -60,50 -40,50 Z" fill="#5c3f24" stroke="#000" strokeWidth="4" />
      <circle cx="14" cy="-10" r="8" fill="#000" />
      <ellipse cx="46" cy="10" rx="12" ry="9" fill="#000" />
      <path d={`M20,28 Q36,${34 + ladrido * 22} 50,28`} stroke="#000" strokeWidth="4" fill={ladrido > 0.2 ? "#3a1014" : "none"} />
    </g>
    <path d="M-88,-90 C-120,-120 -110,-150 -96,-160" stroke="#000" strokeWidth="14" fill="none" strokeLinecap="round" />
  </g>
);

export const Loro: React.FC<{ pico: number }> = ({ pico }) => (
  <g>
    <path d="M0,-150 C-50,-140 -60,-40 -20,0 L20,0 C50,-50 40,-140 0,-150 Z" fill="#5d8a3a" stroke="#000" strokeWidth="5" />
    <path d="M-10,-10 L-30,70 L10,60 Z" fill="#3e6a2a" stroke="#000" strokeWidth="4" />
    <circle cx="10" cy="-150" r="42" fill="#7aa24a" stroke="#000" strokeWidth="5" />
    <circle cx="20" cy="-160" r="10" fill="#fff" stroke="#000" strokeWidth="3" />
    <circle cx="22" cy="-160" r="4" fill="#000" />
    <path d="M44,-158 C80,-150 70,-120 50,-118 Z" fill="#e8c460" stroke="#000" strokeWidth="4" />
    <path d={`M46,-128 C60,${-120 + pico * 20} 54,${-110 + pico * 20} 44,${-112 + pico * 12} Z`} fill="#d1a840" stroke="#000" strokeWidth="4" />
  </g>
);

export const Psicologa: React.FC<{ frame: number; mira: number; sudor: number; llora?: boolean; chorro?: number; delantal?: boolean }> = ({
  frame, mira, sudor, llora = false, chorro = 0, delantal = false,
}) => (
  <g>
    <path d="M-200,0 C-190,-200 -150,-280 0,-290 C150,-280 190,-200 200,0 Z" fill="#a08a4a" stroke="#000" strokeWidth="5" />
    <path d="M-40,-286 L0,-200 L40,-286" fill="#e9e1cf" stroke="#000" strokeWidth="4" />
    <g transform="translate(0 -420) scale(1.1)">
      <CabezaSimple
        id="psico" piel="#e6c7a8" cierre={0.1 + 0.2 * Math.abs(Math.sin(frame * 0.05))} mx={mira * 18} boca="nervios"
        pelo={
          <g fill="#4a2e1e" stroke="#000" strokeWidth="5">
            {[-90, -50, -10, 30, 70].map((x, i) => <circle key={x} cx={x + 10} cy={-100 + (i % 2) * 14} r="42" />)}
            <circle cx="-100" cy="-40" r="36" />
            <circle cx="100" cy="-40" r="36" />
          </g>
        }
        extra={
          <g>
            <circle cx="-40" cy="-10" r="40" fill="none" stroke="#2a1d12" strokeWidth="6" />
            <circle cx="40" cy="-10" r="40" fill="none" stroke="#2a1d12" strokeWidth="6" />
            <path d="M0,-10 L0,-12" stroke="#2a1d12" strokeWidth="6" />
            <path d={`M95,${-40 + sudor * 70} c-12,18 -12,30 0,30 c12,0 12,-12 0,-30 Z`} fill="#bfe3f2" stroke="#000" strokeWidth="3" opacity={sudor > 0 ? 1 : 0} />
          </g>
        }
      />
    </g>
    {delantal && <path d="M-110,-250 L110,-250 L130,0 L-130,0 Z" fill="#6a8a4a" stroke="#000" strokeWidth="5" />}
    <Dedo d="M-150,-200 C-170,-120 -110,-60 -40,-70" grosor={30} color={delantal ? "#6a8a4a" : "#a08a4a"} />
    {chorro > 0 &&
      Array.from({ length: 8 }).map((_, i) => {
        const t = (frame * 0.05 + i / 8) % 1;
        const x = (i % 2 ? 1 : -1) * (80 + (i % 4) * 22) + (i % 2 ? 1 : -1) * t * 60;
        return <path key={i} d={`M${x},${-520 + t * 220} c-10,15 -10,25 0,25 c10,0 10,-10 0,-25 Z`} fill="#bfe3f2" stroke="#000" strokeWidth="3" opacity={chorro * (1 - t * 0.5)} />;
      })}
    {llora &&
      [-1, 1].map((s) =>
        [0, 1, 2, 3, 4].map((k) => {
          const t = (frame * 0.07 + k / 5) % 1;
          return <circle key={`${s}${k}`} cx={s * (44 + t * 140)} cy={-431 + t * 50 + t * t * 300} r={10 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
        }),
      )}
  </g>
);
