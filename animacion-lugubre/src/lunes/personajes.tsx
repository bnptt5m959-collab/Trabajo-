import React, { createContext } from "react";
import { interpolate } from "remotion";
import { PALETA, clamp, espiral } from "../comun";
import BOCA from "../boca.json";

// Amplitud de la voz en un fotograma global (para mover la boca)
export const VozContexto = createContext<number[]>(BOCA as number[]);

export const vozEn = (frameGlobal: number, datos: number[] = BOCA as number[]) => {
  const v = datos[Math.max(0, Math.min(datos.length - 1, Math.round(frameGlobal)))] ?? 0;
  return v < 0.12 ? 0 : Math.min(1, v * 1.2);
};

// Parpadeo automático: cada ~3,2 s, desfasado por semilla
export const cierreAuto = (frame: number, base = 0.38, semilla = 0) => {
  const periodo = 97;
  const f = (frame + semilla * 37) % periodo;
  const p = interpolate(f, [0, 3, 7], [0, 1, 0], clamp);
  return Math.min(1, base + (1 - base) * p);
};

export const Dedo: React.FC<{ d: string; grosor?: number; color?: string }> = ({ d, grosor = 17, color = PALETA.piel }) => (
  <>
    <path d={d} stroke="#000" strokeWidth={grosor + 9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={color} strokeWidth={grosor} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

export const Ojo: React.FC<{
  cx: number; cy: number; id: string; cierre: number; mx?: number; my?: number; r?: number; conPiel?: boolean; ojera?: boolean;
}> = ({ cx, cy, id, cierre, mx = 0, my = 0, r = 64, conPiel = true, ojera = true }) => {
  const borde = cy - r + cierre * 2 * r;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      {conPiel && ojera && <ellipse cx={cx} cy={cy + 6} rx={r + 22} ry={r + 26} fill={PALETA.ojera} opacity="0.9" />}
      <circle cx={cx} cy={cy} r={r} fill="#eef0f4" stroke="#000" strokeWidth="5" />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + mx} cy={cy + my + 6} r={r * 0.2} fill="#050507" />
        <circle cx={cx + mx + r * 0.06} cy={cy + my + 2} r={r * 0.055} fill="#fff" />
        {conPiel && (
          <>
            <rect x={cx - r - 5} y={cy - r - 5} width={2 * r + 10} height={Math.max(0, borde - (cy - r) + 5)} fill="#b9bccb" />
            <path d={`M${cx - r},${borde} Q${cx},${borde + 10} ${cx + r},${borde}`} stroke="#000" strokeWidth="6" fill="#b9bccb" />
          </>
        )}
      </g>
      {conPiel &&
        [-1, 0, 1].map((k) => (
          <path key={k} d={`M${cx + k * r * 0.47},${borde + 2} l${k * 10 - 4},-16`} stroke="#000" strokeWidth="4" strokeLinecap="round" opacity={cierre > 0.95 ? 0 : 1} />
        ))}
    </g>
  );
};

export type GestoCara = { cierre: number; mx?: number; my?: number; voz?: number; mueca?: number; cejas?: number; rubor?: number };

// Cabeza de Edda, centrada en torno a (960, 430). Incluye cuello.
export const EddaCabeza: React.FC<GestoCara & { id: string }> = ({ id, cierre, mx = 0, my = 0, voz = 0, mueca = 0, cejas = 0, rubor = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}piel`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor={PALETA.sombraPiel} />
        <stop offset="65%" stopColor={PALETA.piel} />
        <stop offset="100%" stopColor="#e8e1d2" />
      </linearGradient>
    </defs>
    {/* Melena trasera */}
    <path d="M720,360 C700,150 1220,150 1200,360 L1215,660 L1180,620 L1160,680 L1130,630 L1100,690 L1070,650 L850,650 L820,690 L790,630 L760,680 L740,620 L705,660 Z" fill={PALETA.pelo} stroke="#000" strokeWidth="5" />
    {/* Cuello */}
    <path d="M928,600 L926,740 L994,740 L992,600 Z" fill={`url(#${id}piel)`} stroke="#000" strokeWidth="5" />
    {/* Cara */}
    <path d="M760,380 C755,230 1165,230 1160,380 C1158,500 1060,620 960,640 C860,620 762,500 760,380 Z" fill={`url(#${id}piel)`} stroke="#000" strokeWidth="6" />
    <ellipse cx="840" cy="520" rx="46" ry="24" fill="#e07a9a" opacity={rubor * 0.8} />
    <ellipse cx="1080" cy="520" rx="46" ry="24" fill="#e07a9a" opacity={rubor * 0.8} />
    <Ojo cx={880} cy={430} id={`${id}oi`} cierre={cierre} mx={mx} my={my} />
    <Ojo cx={1040} cy={430} id={`${id}od`} cierre={cierre} mx={mx} my={my} />
    {/* Cejas tristes (cejas>0 = más alzadas) */}
    <path d={`M800,${348 - cejas * 20} C830,${336 - cejas * 24} 880,${326 - cejas * 26} 930,${316 - cejas * 30}`} stroke="#000" strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d={`M1120,${348 - cejas * 20} C1090,${336 - cejas * 24} 1040,${326 - cejas * 26} 990,${316 - cejas * 30}`} stroke="#000" strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d="M962,480 C954,510 952,522 968,526" stroke="#4d4b63" strokeWidth="4" fill="none" strokeLinecap="round" />
    {voz > 0.05 ? (
      <ellipse cx="960" cy="575" rx={13 + voz * 7} ry={3 + voz * 15} fill="#1a0d18" stroke="#000" strokeWidth="4" />
    ) : (
      <path d={`M930,578 Q960,${570 - mueca * 4} 990,${578 - mueca * 16}`} stroke="#1a0d18" strokeWidth="5" fill="none" strokeLinecap="round" />
    )}
    <path d="M948,594 Q960,599 972,594" stroke="#5b3a55" strokeWidth="4" fill="none" strokeLinecap="round" />
    {/* Flequillo con picos y mechón blanco */}
    <path d="M752,400 C735,190 1185,190 1168,400 L1150,330 L1120,372 L1090,326 L1060,368 L1030,322 L1000,364 L970,320 L940,362 L910,322 L880,366 L850,326 L820,372 L790,330 Z" fill={PALETA.pelo} stroke="#000" strokeWidth="5" />
    <path d="M1080,212 C1110,240 1120,290 1120,372 L1090,326 C1092,280 1080,240 1060,214 Z" fill="#e7e5ee" stroke="#000" strokeWidth="4" />
    <path d="M840,240 C900,210 980,205 1030,220" stroke="#2d2b40" strokeWidth="8" fill="none" strokeLinecap="round" />
  </g>
);

// Gorro de fiesta, en coordenadas de la cabeza (encima del flequillo)
export const GorroFiesta: React.FC<{ caido?: number }> = ({ caido = 0 }) => (
  <g transform={`rotate(${16 + caido * 30} 975 225)`}>
    <path d="M885,598 L890,222 M1062,598 L1058,222" stroke="#9a92a8" strokeWidth="3" fill="none" opacity="0.8" />
    <path d="M880,225 L975,-70 L1068,225 Z" fill="#ff8fc0" stroke="#000" strokeWidth="6" />
    <path d="M915,120 L1030,120 M940,40 L1005,40" stroke="#f2d04a" strokeWidth="14" />
    {[[930, 190], [1010, 180], [975, 80], [960, 160], [1030, 205]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="9" fill="#7ac6ff" stroke="#000" strokeWidth="2" />
    ))}
    <path d="M870,228 C930,212 1020,212 1078,228" stroke="#000" strokeWidth="5" fill="none" />
    <circle cx="975" cy="-78" r="24" fill="#f2d04a" stroke="#000" strokeWidth="5" />
  </g>
);

// Busto: abrigo, bufanda y broche. Coordenadas del mismo sistema que la cabeza.
export const EddaBusto: React.FC = () => (
  <g>
    <path d="M960,700 C860,710 760,740 700,810 C630,900 600,1100 590,1900 L1330,1900 C1320,1100 1290,900 1220,810 C1160,740 1060,710 960,700 Z" fill={PALETA.ciruela} stroke="#000" strokeWidth="5" />
    <path d="M960,770 L960,1900" stroke="#000" strokeWidth="4" />
    {[830, 910, 990, 1070, 1150].map((y) => (
      <circle key={y} cx="990" cy={y} r="9" fill="#0c0a10" stroke="#3a2c44" strokeWidth="3" />
    ))}
    <path d="M880,700 C900,750 1020,750 1040,700 L1046,740 C1020,790 900,790 874,740 Z" fill="#cfc9d6" stroke="#000" strokeWidth="5" />
    <path d="M1000,750 L1080,1900 L1150,1900 L1040,740 Z" fill="#cfc9d6" stroke="#000" strokeWidth="5" />
    {Array.from({ length: 24 }).map((_, i) => (
      <path key={i} d={`M${1006 + i * 7},${785 + i * 46} L${1048 + i * 7},${778 + i * 46}`} stroke="#0d0c10" strokeWidth="20" />
    ))}
    <path d="M890,722 L1032,722 M884,745 L1040,745" stroke="#0d0c10" strokeWidth="12" />
    <circle cx="880" cy="810" r="26" fill="#8f8aa3" stroke="#000" strokeWidth="4" />
    <path d={espiral(880, 810, 2.5, 20)} stroke="#2b2635" strokeWidth="3" fill="none" />
  </g>
);

// Edda de cuerpo entero, en coordenadas locales con los pies en (0,0) y ~900 px de alto
export const EddaCuerpo: React.FC<GestoCara & { id: string; sombrero?: boolean; extraCabeza?: React.ReactNode; brazos?: "juntas" | "colgando" | "cordel" | "libro" | "caja" | "alfiler" | "percha" | "izquierdo"; paso?: number }> = ({
  id, brazos = "colgando", paso = 0, sombrero = false, extraCabeza, ...gesto
}) => {
  const pierna = Math.sin(paso) * 14;
  return (
    <g>
      {/* Piernas a rayas */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 34 + s * pierna * 0.4} 0) rotate(${s * pierna * 0.3} 0 -260)`}>
          <rect x={-13} y={-262} width={26} height={225} fill="#e4e0ea" stroke="#000" strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={-13} y={-252 + i * 32} width={26} height={15} fill="#0d0c10" />
          ))}
          <path d="M-20,-40 L18,-40 C30,-40 46,-24 46,-8 L46,0 L-22,0 Z" fill="#0a090d" stroke="#000" strokeWidth="4" />
        </g>
      ))}
      {/* Vestido-abrigo acampanado */}
      <path d="M-70,-560 C-110,-480 -150,-360 -170,-250 L170,-250 C150,-360 110,-480 70,-560 Z" fill={PALETA.ciruela} stroke="#000" strokeWidth="5" />
      <path d="M-170,-250 L-150,-230 L-130,-250 L-110,-230 L-90,-250 L-70,-230 L-50,-250 L-30,-230 L-10,-250 L10,-230 L30,-250 L50,-230 L70,-250 L90,-230 L110,-250 L130,-230 L150,-250 L170,-250 Z" fill="#1c1322" stroke="#000" strokeWidth="3" />
      {[-500, -440, -380, -320].map((y) => (
        <circle key={y} cx="12" cy={y} r="6" fill="#0c0a10" />
      ))}
      {/* Bufanda */}
      <path d="M-46,-580 L46,-580 L50,-548 L-50,-548 Z" fill="#cfc9d6" stroke="#000" strokeWidth="4" />
      <path d="M20,-552 L60,-330 L96,-336 L48,-556 Z" fill="#cfc9d6" stroke="#000" strokeWidth="4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${26 + i * 7},${-520 + i * 40} L${54 + i * 8},${-525 + i * 40}`} stroke="#0d0c10" strokeWidth="12" />
      ))}
      {/* Brazos */}
      {brazos === "juntas" && (
        <>
          <Dedo d="M-62,-540 C-90,-470 -70,-420 -16,-410" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M62,-540 C90,-470 70,-420 16,-410" grosor={20} color={PALETA.ciruela} />
          <circle cx="0" cy="-410" r="20" fill={PALETA.piel} stroke="#000" strokeWidth="4" />
        </>
      )}
      {brazos === "colgando" && (
        <>
          <Dedo d="M-62,-540 C-96,-460 -104,-400 -100,-330" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M62,-540 C96,-460 104,-400 100,-330" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M-100,-328 L-102,-296 M-96,-326 L-90,-300" grosor={8} />
          <Dedo d="M100,-328 L102,-296 M96,-326 L90,-300" grosor={8} />
        </>
      )}
      {brazos === "cordel" && (
        <>
          <Dedo d="M62,-540 C96,-460 104,-400 100,-330" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M-62,-540 C-110,-480 -150,-420 -170,-380" grosor={20} color={PALETA.ciruela} />
          <circle cx="-176" cy="-372" r="14" fill={PALETA.piel} stroke="#000" strokeWidth="4" />
        </>
      )}
      {brazos === "libro" && (
        <>
          <Dedo d="M-62,-540 C-90,-470 -60,-430 -40,-440" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M62,-540 C90,-470 60,-430 40,-440" grosor={20} color={PALETA.ciruela} />
          <path d="M-90,-500 L0,-470 L90,-500 L90,-400 L0,-370 L-90,-400 Z" fill="#0e0c12" stroke="#000" strokeWidth="5" />
          <path d="M0,-470 L0,-370" stroke="#3a3446" strokeWidth="4" />
          <path d={espiral(-45, -440, 1.6, 18)} stroke="#6a6278" strokeWidth="3" fill="none" />
        </>
      )}
      {brazos === "caja" && (
        <>
          <Dedo d="M-62,-540 C-90,-470 -70,-420 -40,-420" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M62,-540 C90,-470 70,-420 40,-420" grosor={20} color={PALETA.ciruela} />
          <g transform="translate(0 -420) scale(0.5)">
            <CajaLunes abierta />
          </g>
        </>
      )}
      {brazos === "alfiler" && (
        <>
          <Dedo d="M-62,-540 C-96,-460 -104,-400 -100,-330" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M62,-540 C120,-560 150,-640 150,-720" grosor={20} color={PALETA.ciruela} />
          <circle cx="150" cy="-728" r="15" fill={PALETA.piel} stroke="#000" strokeWidth="4" />
          <path d="M150,-740 L150,-800" stroke="#c9ccd6" strokeWidth="5" />
          <circle cx="150" cy="-740" r="6" fill="#b01c2e" />
        </>
      )}
      {brazos === "izquierdo" && <Dedo d="M-62,-540 C-96,-460 -104,-400 -100,-330" grosor={20} color={PALETA.ciruela} />}
      {brazos === "percha" && (
        <>
          <Dedo d="M-62,-540 C-96,-460 -104,-400 -100,-330" grosor={20} color={PALETA.ciruela} />
          <Dedo d="M62,-540 C130,-560 190,-570 250,-566" grosor={20} color={PALETA.ciruela} />
          <circle cx="262" cy="-566" r="15" fill={PALETA.piel} stroke="#000" strokeWidth="4" />
        </>
      )}
      {/* Cabeza */}
      <g transform="translate(-336 -742) scale(0.35)">
        <EddaCabeza id={id} {...gesto} />
        {sombrero && <GorroFiesta />}
        {extraCabeza}
      </g>
    </g>
  );
};

// Lunes: la polilla. Centro en (0,0), ~200 px de envergadura. aleteo 0..1 abre las alas
export const Polilla: React.FC<{ antena?: number; ala?: number; color?: string }> = ({ antena = 0, ala = 0, color = "#6d6458" }) => (
  <g>
    <g transform={`rotate(${-ala * 25})`}>
      <path d="M0,0 C-60,-50 -110,-20 -90,20 C-70,50 -30,30 0,0 Z" fill={color} stroke="#2a241e" strokeWidth="3" />
      <path d="M0,0 C-40,20 -60,60 -30,70 C-10,60 0,30 0,0 Z" fill="#5a5248" stroke="#2a241e" strokeWidth="3" />
      <circle cx="-48" cy="-6" r="9" fill="none" stroke="#3a332b" strokeWidth="3" />
    </g>
    <g transform={`rotate(${ala * 25})`}>
      <path d="M0,0 C60,-50 110,-20 90,20 C70,50 30,30 0,0 Z" fill={color} stroke="#2a241e" strokeWidth="3" />
      <path d="M0,0 C40,20 60,60 30,70 C10,60 0,30 0,0 Z" fill="#5a5248" stroke="#2a241e" strokeWidth="3" />
      <circle cx="48" cy="-6" r="9" fill="none" stroke="#3a332b" strokeWidth="3" />
    </g>
    <ellipse cx="0" cy="14" rx="8" ry="32" fill="#2a241e" />
    <path d={`M-3,-14 c-10,-20 -20,-26 -30,${-24 - antena * 14}`} stroke="#2a241e" strokeWidth="3" fill="none" />
    <path d={`M3,-14 c10,-20 20,-26 30,${-24 + antena * 4}`} stroke="#2a241e" strokeWidth="3" fill="none" />
  </g>
);

// Caja de cerillas con cojín de terciopelo. Centro (0,0), ~300x180
export const CajaLunes: React.FC<{ abierta?: boolean; vacia?: boolean; tapada?: boolean; antena?: number; ala?: number; lapida?: boolean }> = ({
  abierta = true, vacia = false, tapada = false, antena = 0, ala = 0, lapida = false,
}) => (
  <g>
    <path d="M-160,-70 L160,-70 L170,90 L-170,90 Z" fill="#c9b48a" stroke="#000" strokeWidth="6" />
    <path d="M-140,-50 L140,-50 L148,72 L-148,72 Z" fill="#5c1628" stroke="#000" strokeWidth="4" />
    <path d="M-120,-30 C-60,-50 60,-50 120,-30" stroke="#7a2438" strokeWidth="6" fill="none" />
    {!vacia && !tapada && (
      <g transform="translate(0 10) scale(0.85)">
        <Polilla antena={antena} ala={ala} />
      </g>
    )}
    {tapada && (
      <path d="M-180,-60 C-100,-90 100,-40 180,-70 L190,80 C100,100 -100,70 -186,96 Z" fill="#e8e2d6" stroke="#000" strokeWidth="5" />
    )}
    {tapada && <path d="M-150,-20 C-60,-10 60,-30 160,0" stroke="#bdb5a6" strokeWidth="4" fill="none" />}
    {abierta && (
      <g>
        <path d="M-160,-70 L-150,-160 L150,-160 L160,-70 Z" fill="#b8a079" stroke="#000" strokeWidth="6" />
        <path d="M-120,-140 L120,-140 L126,-92 L-126,-92 Z" fill="#7d2a1f" />
        <circle cx="0" cy="-116" r="16" fill="#e7d9b6" stroke="#000" strokeWidth="3" />
      </g>
    )}
    {lapida && (
      <g transform="translate(110 -120) rotate(8)">
        <path d="M-50,90 L-50,-20 C-50,-70 50,-70 50,-20 L50,90 Z" fill="#9d9283" stroke="#000" strokeWidth="5" />
        <text x="0" y="10" textAnchor="middle" fontSize="26" fontWeight="bold" fill="#2a241e" fontFamily="serif">LUNES</text>
        <path d="M-30,40 L30,40 M-20,56 L20,56" stroke="#2a241e" strokeWidth="3" />
      </g>
    )}
  </g>
);

export const Vela: React.FC<{ luz: number; llama?: number; alto?: number }> = ({ luz, llama = 1, alto = 180 }) => (
  <g>
    <path d={`M-36,0 L-36,${-alto} C-36,${-alto - 14} 36,${-alto - 14} 36,${-alto} L36,0 Z`} fill="#e4dcc6" stroke="#000" strokeWidth="5" />
    <path d={`M-36,${-alto + 20} C-26,${-alto + 40} -30,${-alto + 70} -20,${-alto + 80} C-14,${-alto + 60} -16,${-alto + 30} -10,${-alto + 10}`} fill="#efe8d4" stroke="#000" strokeWidth="3" />
    <path d={`M0,${-alto - 10} L0,${-alto - 30}`} stroke="#000" strokeWidth="4" />
    <g transform={`translate(0 ${-alto - 30}) scale(${(0.8 + 0.25 * luz) * llama} ${llama * (0.85 + 0.3 * luz)})`} opacity={llama > 0.02 ? 1 : 0}>
      <path d="M0,0 C-24,-30 -10,-70 2,-100 C12,-70 26,-32 0,0 Z" fill={PALETA.vela} stroke="#000" strokeWidth="3" />
      <path d="M0,-8 C-8,-24 -4,-42 1,-56 C6,-42 10,-24 0,-8 Z" fill="#fff6d8" />
    </g>
  </g>
);

// Mamá: silueta alta y estirada con moño, ojos blancos
export const Mama: React.FC<{
  santiguarse?: number; susto?: number; llora?: number; come?: number; globo?: boolean; vestido?: string; labios?: number; niega?: number; sonrisa?: number;
}> = ({ santiguarse = 0, susto = 0, llora = -1, come = -1, globo = false, vestido, labios = 0, niega = 0, sonrisa = 0 }) => {
  const mano = santiguarse > 0 ? [[0, -560], [0, -470], [-30, -515], [30, -515]][Math.floor(santiguarse * 4) % 4] : null;
  return (
    <g>
      <path d="M-60,-620 C-90,-400 -120,-180 -130,0 L130,0 C120,-180 90,-400 60,-620 Z" fill="#08070b" />
      {vestido && (
        <g>
          <path d="M-62,-600 C-90,-400 -124,-180 -134,0 L134,0 C124,-180 90,-400 62,-600 C30,-570 -30,-570 -62,-600 Z" fill={vestido} stroke="#000" strokeWidth="5" />
          <path d="M-134,0 L-110,-30 L-90,0 L-70,-30 L-50,0 L-30,-30 L-10,0 L10,-30 L30,0 L50,-30 L70,0 L90,-30 L110,0 L134,0" fill="none" stroke="#000" strokeWidth="3" opacity="0.5" />
        </g>
      )}
      <path d="M-20,-640 L20,-640 L22,-600 L-22,-600 Z" fill="#08070b" />
      <g transform={`translate(${niega * 22} 0) rotate(${niega * 6} 0 -640)`}>
        <ellipse cx="0" cy="-700" rx="52" ry="66" fill="#08070b" />
        <circle cx="0" cy="-778" r="34" fill="#08070b" />
        <circle cx="-18" cy="-706" r={8 + susto * 8} fill="#f2efe6" />
        <circle cx="18" cy="-706" r={8 + susto * 8} fill="#f2efe6" />
        {susto > 0 && <ellipse cx="0" cy="-662" rx={8} ry={6 + susto * 12} fill="#f2efe6" />}
        {labios > 0 && <path d="M-16,-664 Q0,-674 16,-664 Q0,-648 -16,-664 Z" fill="#d0142c" opacity={labios} />}
        {sonrisa > 0 && <path d="M-26,-668 Q0,-640 26,-668" stroke="#f2efe6" strokeWidth="6" fill="none" strokeLinecap="round" opacity={sonrisa} />}
      </g>
      {llora >= 0 &&
        [-1, 1].map((s) =>
          [0, 1, 2, 3, 4].map((k) => {
            const t = ((llora * 0.08 + k / 5) % 1);
            return <circle key={`${s}${k}`} cx={s * (18 + t * 120)} cy={-706 + t * 40 + t * t * 260} r={9 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
          }),
        )}
      {come >= 0 ? (
        (() => {
          const k = (Math.sin(come * 0.35) + 1) / 2;
          const hx = 130 - k * 120, hy = -380 - k * 290;
          return (
            <>
              <path d="M-56,-600 C-80,-480 -86,-400 -84,-320" stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
              <path d={`M56,-600 C${100 - k * 20},-${500 + k * 60} ${hx + 20},${hy + 60} ${hx},${hy}`} stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
              <path d={`M${hx - 14},${hy - 6} c8,-14 20,-4 28,-12`} stroke="#f08a1c" strokeWidth="11" fill="none" strokeLinecap="round" opacity={k > 0.9 ? 0 : 1} />
            </>
          );
        })()
      ) : globo ? (
        <>
          <path d="M-56,-600 C-80,-480 -86,-400 -84,-320" stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d="M56,-600 C100,-650 120,-720 130,-780" stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
        </>
      ) : mano ? (
        <path d={`M50,-600 C70,-560 40,-540 ${mano[0]},${mano[1]}`} stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
      ) : susto > 0 ? (
        <>
          <path d="M-56,-600 C-90,-660 -70,-700 -44,-706" stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d="M56,-600 C90,-660 70,-700 44,-706" stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M-56,-600 C-80,-480 -86,-400 -84,-320" stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d="M56,-600 C80,-480 86,-400 84,-320" stroke="#08070b" strokeWidth="22" fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

// Gato negro con cola en espiral. Pies en (0,0)
export const Gato: React.FC<{ fase: number; sentado?: boolean }> = ({ fase, sentado = false }) => (
  <g>
    <path d={sentado ? "M-60,0 C-70,-90 -40,-150 0,-150 C40,-150 70,-90 60,0 Z" : "M-110,-20 C-110,-90 90,-100 100,-30 L100,0 L-110,0 Z"} fill="#050507" />
    {!sentado &&
      [-80, -40, 50, 85].map((x, i) => (
        <rect key={x} x={x} y={-30 + Math.sin(fase + i * 1.6) * 6} width="16" height={36} rx="6" fill="#050507" />
      ))}
    <g transform={sentado ? "translate(0 -150)" : "translate(110 -70)"}>
      <circle r="48" fill="#050507" />
      <path d="M-40,-20 L-44,-70 L-12,-40 Z M40,-20 L44,-70 L12,-40 Z" fill="#050507" />
      <ellipse cx="-17" cy="-4" rx="11" ry="13" fill="#d8c94a" />
      <ellipse cx="17" cy="-4" rx="11" ry="13" fill="#d8c94a" />
      <rect x="-19" y="-14" width="4" height="20" fill="#050507" />
      <rect x="15" y="-14" width="4" height="20" fill="#050507" />
    </g>
    <path d={sentado ? `M50,-20 C110,-30 120,-90 ${100 + Math.sin(fase) * 6},-140` : `M-108,-50 C-170,-60 -180,-140 ${-150 + Math.sin(fase) * 8},-180`} stroke="#050507" strokeWidth="14" fill="none" strokeLinecap="round" />
    <path d={sentado ? espiral(100, -150, 1.2, 14) : espiral(-150, -190, 1.2, 14)} stroke="#050507" strokeWidth="9" fill="none" />
  </g>
);

// Fermín: enterrador alto y triste. Pies en (0,0), ~1200 px de alto
export const Fermin: React.FC<{ cierre?: number; mx?: number; habla?: number; gira?: number; sombrero?: boolean; brazos?: "colgando" | "mesa" }> = ({
  cierre = 0.45, mx = 0, habla = 0, gira = 0, sombrero = true, brazos = "colgando",
}) => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s}>
        <rect x={s * 34 - 14} y="-440" width="28" height="420" fill="#121016" stroke="#000" strokeWidth="4" />
        <path d={`M${s * 34 - 20},-24 L${s * 34 + 18 + s * 16},-24 C${s * 34 + 30 + s * 16},-24 ${s * 34 + 40 + s * 16},-10 ${s * 34 + 40 + s * 16},0 L${s * 34 - 22},0 Z`} fill="#050507" />
      </g>
    ))}
    <path d="M-90,-860 C-110,-700 -120,-520 -100,-380 L100,-380 C120,-520 110,-700 90,-860 C40,-880 -40,-880 -90,-860 Z" fill="#16141c" stroke="#000" strokeWidth="5" />
    <path d="M-40,-870 L0,-720 L40,-870 Z" fill="#e3e1e6" stroke="#000" strokeWidth="4" />
    <path d="M0,-850 L-12,-830 L0,-700 L12,-830 Z" fill="#050507" stroke="#000" strokeWidth="3" />
    <path d="M-50,-760 L-20,-600 M50,-760 L20,-600" stroke="#000" strokeWidth="4" />
    <circle cx="-40" cy="-800" r="10" fill="#5a1d2e" stroke="#000" strokeWidth="2" />
    {brazos === "colgando" ? (
      <>
        <Dedo d="M-88,-840 C-118,-720 -126,-600 -120,-470" grosor={24} color="#16141c" />
        <Dedo d="M88,-840 C118,-720 126,-600 120,-470" grosor={24} color="#16141c" />
        <circle cx="-120" cy="-458" r="16" fill="#c9cfc4" stroke="#000" strokeWidth="4" />
        <circle cx="120" cy="-458" r="16" fill="#c9cfc4" stroke="#000" strokeWidth="4" />
      </>
    ) : (
      <>
        <Dedo d="M-88,-840 C-118,-720 -110,-640 -60,-610" grosor={24} color="#16141c" />
        <Dedo d="M88,-840 C118,-720 110,-640 60,-610" grosor={24} color="#16141c" />
      </>
    )}
    <rect x="-18" y="-920" width="36" height="60" fill="#c9cfc4" stroke="#000" strokeWidth="4" />
    <g transform={`rotate(${gira} 0 -900)`}>
      <ellipse cx="0" cy="-1010" rx="72" ry="108" fill="#c9cfc4" stroke="#000" strokeWidth="5" />
      <Ojo cx={-28} cy={-1030} r={24} id="ferI" cierre={cierre} mx={mx} />
      <Ojo cx={28} cy={-1030} r={24} id="ferD" cierre={cierre} mx={mx} />
      <path d="M-58,-1074 L-12,-1066 M58,-1074 L12,-1066" stroke="#000" strokeWidth="6" strokeLinecap="round" />
      <path d="M0,-1010 C-6,-980 -10,-966 6,-962" stroke="#5b6058" strokeWidth="4" fill="none" strokeLinecap="round" />
      {habla > 0.05 ? (
        <ellipse cx="0" cy="-938" rx="12" ry={3 + habla * 10} fill="#1a0d18" stroke="#000" strokeWidth="3" />
      ) : (
        <path d="M-20,-934 Q0,-942 20,-934" stroke="#1a0d18" strokeWidth="4" fill="none" strokeLinecap="round" />
      )}
      <path d="M-74,-1030 C-80,-1130 80,-1130 74,-1030 C60,-1090 10,-1100 0,-1080 C-10,-1100 -60,-1090 -74,-1030 Z" fill="#0b0a10" stroke="#000" strokeWidth="4" />
      {sombrero && (
        <g>
          <rect x="-110" y="-1112" width="220" height="16" rx="6" fill="#050507" />
          <path d="M-62,-1110 L-58,-1290 L58,-1290 L62,-1110 Z" fill="#0b0a10" stroke="#2a2730" strokeWidth="4" />
          <rect x="-60" y="-1146" width="120" height="20" fill="#3a2f40" />
        </g>
      )}
    </g>
  </g>
);
