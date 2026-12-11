import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, espiral, fuenteMano } from "../comun";
import { CajaLunes, Dedo, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { CabezaSimple } from "../lunes/secundarios";
import { AtaudLado } from "../funeraria/escenas6";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

// ---------- Piezas ----------

type Estilo = "marta" | "rizos" | "melena";
type Nina = { id: string; estilo: Estilo; pelo: string; ropa: string; piel?: string; cierre?: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; ojeras?: number; llora?: boolean; frame?: number; tiembla?: number; mx?: number };

const PeloNina: React.FC<{ estilo: Estilo; pelo: string }> = ({ estilo, pelo }) => (
  <g fill={pelo} stroke="#000" strokeWidth="5">
    {estilo === "marta" && (
      <>
        <path d="M-105,-20 C-115,-150 115,-150 105,-20 C60,-90 -60,-90 -105,-20 Z" />
        <path d="M-100,-40 C-160,-20 -170,60 -150,110 C-130,60 -120,20 -96,0 Z" />
        <path d="M100,-40 C160,-20 170,60 150,110 C130,60 120,20 96,0 Z" />
      </>
    )}
    {estilo === "rizos" &&
      [-90, -50, -10, 30, 70, -100, 100].map((x, i) => <circle key={i} cx={x + (i < 5 ? 10 : 0)} cy={i < 5 ? -100 + (i % 2) * 14 : -40} r={i < 5 ? 40 : 34} />)}
    {estilo === "melena" && (
      <path d="M-115,60 C-140,-170 140,-170 115,60 L90,60 C95,-40 60,-80 0,-84 C-60,-80 -95,-40 -90,60 Z" />
    )}
  </g>
);

// Niña de busto (torso de 0 a -300, cabeza en -420)
const NinaBusto: React.FC<Nina> = ({ id, estilo, pelo, ropa, piel = "#ecd5c4", cierre = 0.15, boca = "sonrisa", ojeras = 0, llora = false, frame = 0, tiembla = 0, mx = 0 }) => (
  <g transform={`translate(${Math.sin(frame * 1.7) * tiembla * 6} 0)`}>
    <path d="M-130,0 L-90,-300 C-50,-330 50,-330 90,-300 L130,0 Z" fill={ropa} stroke="#000" strokeWidth="5" />
    <g transform="translate(0 -420)">
      <CabezaSimple
        id={id} piel={piel} cierre={cierre} mx={mx} boca={boca}
        pelo={<PeloNina estilo={estilo} pelo={pelo} />}
        extra={
          <g>
            {ojeras > 0 && [-40, 40].map((x) => <ellipse key={x} cx={x} cy={-4} rx="44" ry="42" fill={PALETA.ojera} opacity={ojeras * 0.85} style={{ mixBlendMode: "multiply" }} />)}
            {llora &&
              [-1, 1].map((s) =>
                [0, 1, 2, 3].map((k) => {
                  const t = (frame * 0.07 + k / 4 + (id.length % 3) * 0.1) % 1;
                  return <circle key={`${s}${k}`} cx={s * (40 + t * 110)} cy={-10 + t * 30 + t * t * 220} r={8 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
                }),
              )}
          </g>
        }
      />
    </g>
  </g>
);

const MARTA = { estilo: "marta" as Estilo, pelo: "#c9a24a", ropa: "#ff9ccc" };
const LUCIA = { estilo: "rizos" as Estilo, pelo: "#3a2418", ropa: "#7ac6ff", piel: "#d8a888" };
const SARA = { estilo: "melena" as Estilo, pelo: "#e07a3a", ropa: "#9be07a" };

// Marta de cuerpo entero, pies en (0,0)
const MartaCuerpo: React.FC<Omit<Nina, keyof typeof MARTA | "id">> = (p) => (
  <g>
    {[-40, 40].map((x) => (
      <g key={x}>
        <rect x={x - 14} y="-270" width="28" height="240" fill="#f2f0f4" stroke="#000" strokeWidth="4" />
        <path d={`M${x - 20},-36 L${x + 26},-36 C${x + 38},-36 ${x + 44},-20 ${x + 44},0 L${x - 22},0 Z`} fill="#c0507a" stroke="#000" strokeWidth="4" />
      </g>
    ))}
    <g transform="translate(0 -250)">
      <NinaBusto id="martaC" {...MARTA} {...p} />
    </g>
  </g>
);

// Gorro de dormir (coordenadas de la cabeza de Edda)
const GorroDormir: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <path d={`M760,260 C760,120 1000,90 1120,150 C1220,200 1260,320 ${1270 + Math.sin(frame * 0.1) * 10},470 L1230,480 C1200,360 1150,300 1110,280 C1000,250 860,250 760,300 Z`} fill="#4a3e5e" stroke="#000" strokeWidth="6" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${880 + i * 110},${200 + i * 30} C${920 + i * 110},${230 + i * 40} ${930 + i * 110},${280 + i * 40} ${920 + i * 110},${320 + i * 40}`} stroke="#8a7ea8" strokeWidth="14" fill="none" />
    ))}
    <path d="M750,300 C850,250 1050,250 1170,300" stroke="#cfc9d6" strokeWidth="26" fill="none" strokeLinecap="round" />
    <circle cx={1258 + Math.sin(frame * 0.1) * 10} cy="500" r="36" fill="#cfc9d6" stroke="#000" strokeWidth="5" />
  </g>
);

const Mano: React.FC<{ unas: string[]; x: number; y: number; s?: number; r?: number }> = ({ unas, x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-110,60 C-120,-40 -90,-90 -60,-100 L60,-100 C90,-90 120,-40 110,60 C80,140 -80,140 -110,60 Z" fill="#ecd5c4" stroke="#000" strokeWidth="6" />
    {[-80, -40, 0, 40, 80].map((dx, i) => (
      <g key={i}>
        <rect x={dx - 18} y={-100 - (i === 0 || i === 4 ? 70 : 130)} width="36" height={i === 0 || i === 4 ? 90 : 150} rx="18" fill="#ecd5c4" stroke="#000" strokeWidth="5" />
        <rect x={dx - 12} y={-100 - (i === 0 || i === 4 ? 66 : 126)} width="24" height="30" rx="10" fill={unas[i]} stroke="#000" strokeWidth="3" />
      </g>
    ))}
  </g>
);

const Linterna: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <path d="M0,0 L-160,-520 L160,-520 Z" fill="#fff6c8" opacity="0.18" />
    <rect x="-22" y="0" width="44" height="110" rx="8" fill="#3a3a44" stroke="#000" strokeWidth="4" />
    <rect x="-30" y="-14" width="60" height="22" rx="6" fill="#fff6c8" stroke="#000" strokeWidth="4" />
  </g>
);

const Habitacion: React.FC<{ noche?: number }> = ({ noche = 0 }) => (
  <>
    <PapelPintado color="#e8b8cc" raya="#e0aec4" />
    <rect x="720" y="300" width="260" height="320" fill={noche > 0.5 ? "#14122a" : "#bfe3f2"} stroke="#fff" strokeWidth="14" />
    <path d="M850,300 L850,620 M720,460 L980,460" stroke="#fff" strokeWidth="10" />
    {[160, 300, 440].map((x, i) => (
      <path key={x} d={`M${x},${260 + i * 20} l20,-40 l20,40 l-40,-14 l40,0 Z`} fill="#fff6a0" stroke="#c9a24a" strokeWidth="3" />
    ))}
    <rect x="-20" y="1500" width="1120" height="440" fill="#d890b0" />
    <rect width="1080" height="1920" fill="#0b0a1a" opacity={noche * 0.72} />
  </>
);

// ---------- Escenas ----------

// 1. Marta entrega la invitación (sus amigas se aguantan la risa)
export const InvitaMarta: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const risa = frame >= 96 ? 1 : 0.3;
  return (
    <AbsoluteFill>
      <Lienzo id="invita7">
        <g transform={camara(frame, [[0, 540, 1050, 1.05], [dur, 520, 1050, 1.12]])}>
          <rect width="1080" height="1920" fill="#2c3a34" />
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i}>
              <rect x={i * 180 + 10} y="300" width="160" height="900" fill="#5a6a7a" stroke="#000" strokeWidth="6" />
              {[0, 1, 2].map((k) => <rect key={k} x={i * 180 + 50} y={340 + k * 22} width="80" height="8" fill="#3a4654" />)}
              <circle cx={i * 180 + 140} cy="760" r="10" fill="#c9ccd6" stroke="#000" strokeWidth="3" />
            </g>
          ))}
          <g transform={`translate(170 ${1240 + Math.sin(frame * 1.4) * 4 * risa}) scale(0.8)`}>
            <NinaBusto id="lu1" {...LUCIA} boca="nervios" cierre={0.4} frame={frame} tiembla={risa * 0.5} />
          </g>
          <g transform={`translate(560 ${1240 + Math.sin(frame * 1.5 + 1) * 4 * risa}) scale(0.8)`}>
            <NinaBusto id="sa1" {...SARA} boca="nervios" cierre={0.4} frame={frame} tiembla={risa * 0.5} />
          </g>
          <rect x="-20" y="1240" width="1120" height="700" fill="#3a3a32" />
          <g transform="translate(360 1700) scale(0.95)">
            <MartaCuerpo boca="nervios" cierre={0.1} mx={14} frame={frame} tiembla={0.6} />
          </g>
          <Dedo d="M470,1160 C540,1150 580,1140 620,1120" grosor={22} color={MARTA.ropa} />
          <g transform={`translate(${660 + Math.sin(frame * 1.9) * 5} 1090) rotate(${-8 + Math.sin(frame * 2.1) * 4})`}>
            <rect x="-70" y="-50" width="140" height="100" fill="#ff9ccc" stroke="#000" strokeWidth="5" />
            <path d="M-70,-50 L0,10 L70,-50" stroke="#000" strokeWidth="4" fill="none" />
            <path d="M0,-6 C-12,-22 -26,-6 0,12 C26,-6 12,-22 0,-6 Z" fill="#e8445a" stroke="#000" strokeWidth="2" />
          </g>
          <g transform="translate(840 1720)">
            <EddaCuerpo id="edIn7" brazos="colgando" cierre={cierreAuto(frame, 0.5, 2)} mx={-24} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Llega a casa de Marta con pijama, almohada y ataúd plegable
export const LlegaEdda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const gorro = g >= 205;
  const almohada = interpolate(g, [258, 266], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const ataud = interpolate(g, [316, 324], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const asoma = interpolate(g, [190, 205, 470, 486], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="llega7">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [260, 540, 1000, 1.05], [280, 700, 1150, 1.5], [dur, 700, 1150, 1.55]])}>
          <rect width="1080" height="1920" fill="#14122a" />
          <circle cx="160" cy="260" r="70" fill={PALETA.luna} />
          <path d="M80,1660 L80,620 L540,330 L1000,620 L1000,1660 Z" fill="#f0b8d0" stroke="#000" strokeWidth="10" />
          {[220, 860].map((x) => (
            <g key={x}>
              <rect x={x - 80} y="760" width="160" height="200" fill="#fff6c8" stroke="#fff" strokeWidth="10" />
              <path d={`M${x - 80},760 C${x - 40},800 ${x - 40},900 ${x - 80},960 M${x + 80},760 C${x + 40},800 ${x + 40},900 ${x + 80},960`} fill="#ff9ccc" stroke="#000" strokeWidth="3" />
            </g>
          ))}
          <rect x="330" y="1060" width="250" height="600" fill="#fff6c8" stroke="#000" strokeWidth="8" />
          <g transform={`translate(${440 - asoma * 40} 1230) scale(0.7)`} opacity={asoma}>
            <NinaBusto id="ma2" {...MARTA} boca="o" cierre={0} mx={20} />
          </g>
          <rect x="330" y="1060" width={250 - asoma * 160} height="600" fill="#c0507a" stroke="#000" strokeWidth="8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a2622" />
          {/* Ataúd plegable a la espalda */}
          <g transform={`translate(${760 + 70} ${1720 - 360}) rotate(12) scale(${0.7 * ataud})`} opacity={ataud}>
            <path d="M0,-380 L110,-280 L80,300 L-80,300 L-110,-280 Z" fill="#2a1d1e" stroke="#000" strokeWidth="7" />
            <path d="M0,-250 L0,100 M-60,-150 L60,-150" stroke="#c9b04a" strokeWidth="10" />
            <path d="M-90,-40 L90,-40" stroke="#000" strokeWidth="5" strokeDasharray="14 10" />
          </g>
          <g transform="translate(760 1720)">
            <EddaCuerpo id="edLl7" brazos="colgando" cierre={cierreAuto(frame, 0.5, 3)} mx={-24} extraCabeza={gorro ? <GorroDormir frame={frame} /> : undefined} />
          </g>
          {almohada > 0 && (
            <g transform={`translate(650 1350) rotate(-10) scale(${almohada})`}>
              <path d="M-90,-50 C-100,-60 100,-60 90,-50 C110,0 110,0 90,50 C100,60 -100,60 -90,50 C-110,0 -110,0 -90,-50 Z" fill="#0d0c10" stroke="#2a2730" strokeWidth="5" />
              <path d={espiral(0, 0, 1.6, 26)} stroke="#4a4458" strokeWidth="3" fill="none" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Uñas: rosa por el día, negras por la noche
export const Unas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const noche = g >= 738;
  if (!noche) {
    const negras = interpolate(g, [676, 700], [0, 5], clamp);
    return (
      <AbsoluteFill>
        <Lienzo id="unas7">
          <g transform={camara(frame, [[0, 540, 1080, 1.02], [dur, 540, 1100, 1.08]])}>
            <Habitacion />
            {[[170, LUCIA, "lu3"], [420, MARTA, "ma3"], [660, SARA, "sa3"]].map(([x, n, id]) => (
              <g key={id as string} transform={`translate(${x} 1500) scale(0.85)`}>
                <NinaBusto id={id as string} {...(n as typeof MARTA)} cierre={0.35} mx={10} />
              </g>
            ))}
            {[170, 420, 660].map((x) => (
              <Mano key={x} unas={Array(5).fill("#ff7ab8")} x={x + 30} y={1440} s={0.32} r={-10} />
            ))}
            <g transform="translate(900 1720)">
              <EddaCuerpo id="edUn" brazos="juntas" cierre={cierreAuto(frame, 0.5, 1)} my={14} />
            </g>
            <Mano unas={Array.from({ length: 5 }).map((_, i) => (i < negras ? "#0b0a10" : "#ecd5c4"))} x={900} y={1290} s={0.32} r={8} />
          </g>
        </Lienzo>
        <Fundir dur={dur} />
      </AbsoluteFill>
    );
  }
  const pintadas = interpolate(g, [770, 830], [0, 5], clamp);
  const brocha = Math.min(4, Math.floor(pintadas));
  return (
    <AbsoluteFill>
      <Lienzo id="unas7n">
        <rect width="1080" height="1920" fill="#2a1e2a" />
        <path d="M0,900 C300,860 800,920 1080,880 L1080,1920 L0,1920 Z" fill="#c8a0b8" opacity="0.4" />
        <Mano unas={Array.from({ length: 5 }).map((_, i) => (i < pintadas ? "#0b0a10" : "#ff7ab8"))} x={540} y={1020} s={1.6} r={-6} />
        <g transform={`translate(${540 + (brocha - 2) * 64 * 1.6} ${1020 - 1.6 * (brocha === 0 || brocha === 4 ? 150 : 210)})`}>
          <Dedo d="M600,600 C400,400 200,200 60,40" grosor={50} color={PALETA.ciruela} />
          <circle cx="50" cy="30" r="40" fill={PALETA.piel} stroke="#000" strokeWidth="6" />
          <path d="M30,10 L-20,-50" stroke="#0b0a10" strokeWidth="14" strokeLinecap="round" />
        </g>
        {[0, 1, 2].map((i) => (
          <text key={i} x={200 + i * 40} y={500 - i * 50 - ((frame * 0.8) % 30)} fontFamily={fuenteMano} fontSize={60 + i * 10} fill="#cfc9d6">z</text>
        ))}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4 y 5. Corro con linternas: verdad o reto, e historias de miedo
const Corro: React.FC<{ frame: number; g: number; susto: number; llora: boolean; edda: React.ReactNode }> = ({ frame, susto, llora, edda }) => (
  <>
    {[[160, LUCIA, "lu4"], [400, MARTA, "ma4"], [640, SARA, "sa4"]].map(([x, n, id], i) => (
      <g key={id as string} transform={`translate(${(x as number) + susto * (i - 1) * -30} 1500) scale(0.85)`}>
        <NinaBusto id={id as string} {...(n as typeof MARTA)} cierre={susto > 0.5 ? 0 : 0.3} mx={14} boca={llora ? "o" : susto > 0.5 ? "o" : "linea"} frame={frame} tiembla={susto} llora={llora} />
      </g>
    ))}
    {edda}
    <path d="M-20,1440 L1100,1440 L1100,1520 L-20,1520 Z" fill="#b07090" opacity="0.5" />
  </>
);

const SacoEdda: React.FC<{ frame: number; id: string; cierre: number; extra?: React.ReactNode; mueca?: number }> = ({ frame, id, cierre, extra, mueca = 0 }) => (
  <g>
    <g transform="translate(900 1540) scale(0.85)">
      <EddaCuerpo id={id} brazos="juntas" cierre={cierre} mx={-20} mueca={mueca} />
    </g>
    <path d="M770,1200 C790,1150 1010,1150 1030,1200 L1060,1530 L740,1530 Z" fill="#0d0c10" stroke="#2a2730" strokeWidth="6" />
    <path d={espiral(900, 1380, 2, 40)} stroke="#4a4458" strokeWidth="4" fill="none" />
    {extra}
    <Linterna x={900} y={1210 + Math.sin(frame * 0.2) * 3} r={0} o={0.9} />
  </g>
);

export const Verdad: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corte = interpolate(g, [990, 1006, 1120, 1135], [0, 1, 1, 0.25], clamp);
  const susto = interpolate(g, [1000, 1012], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="verdad7">
        <g transform={camara(frame, [[0, 540, 1150, 1.05], [140, 540, 1150, 1.1], [160, 540, 1300, 1.0], [dur, 540, 1300, 1.04]])}>
          <Habitacion noche={1} />
          <rect x="-20" y="1520" width="1120" height="900" fill="#3a2a1e" opacity={corte} /><rect x="-20" y="1940" width="1120" height="500" fill="#1d141a" />
          <g opacity={corte}>
            {[[180, 1800, -6], [480, 1760, 4], [800, 1820, -3]].map(([x, y, r], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(0.6)`}>
                <path d="M-110,0 L-110,-220 C-110,-330 110,-330 110,-220 L110,0 Z" fill="#6f6a72" stroke="#000" strokeWidth="7" />
                <text x="0" y="-200" textAnchor="middle" fontFamily={fuenteMano} fontSize="50" fill="#1f1c24">RIP</text>
              </g>
            ))}
            <path d="M600,1640 l60,0 m-30,0 l0,60 m-50,30 l100,0" stroke="#e2d8c0" strokeWidth="12" strokeLinecap="round" />
            <circle cx="320" cy="1650" r="26" fill="#e2d8c0" stroke="#000" strokeWidth="4" />
          </g>
          <Corro frame={frame} g={g} susto={susto} llora={false}
            edda={<SacoEdda frame={frame} id="edVe7" cierre={cierreAuto(frame, 0.5, 2)} mueca={g >= 1140 ? 0.3 : 0} />} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export const Historias: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fantasma = interpolate(g, [1348, 1360, 1405, 1412], [0, 1, 1, 0], clamp);
  const album = interpolate(g, [1414, 1426], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const llora = g >= 1566;
  return (
    <AbsoluteFill>
      <Lienzo id="hist7">
        <g transform={camara(frame, [[0, 540, 1150, 1.05], [dur, 540, 1100, 1.1]])}>
          <Habitacion noche={1} />
          <Corro frame={frame} g={g} susto={llora ? 0.5 : 0} llora={llora}
            edda={<SacoEdda frame={frame} id="edHi7" cierre={cierreAuto(frame, 0.5, 4)} />} />
          {fantasma > 0 && (
            <g transform={`translate(400 ${700 + Math.sin(frame * 0.15) * 20}) scale(${fantasma})`} opacity={fantasma}>
              <path d="M-120,200 C-130,-160 130,-160 120,200 L90,170 L60,200 L30,170 L0,200 L-30,170 L-60,200 L-90,170 Z" fill="#f2f0f4" stroke="#000" strokeWidth="6" />
              <circle cx="-40" cy="-20" r="16" fill="#000" />
              <circle cx="40" cy="-20" r="16" fill="#000" />
              <ellipse cx="0" cy="50" rx="18" ry="26" fill="#000" />
            </g>
          )}
          {album > 0 && (
            <g transform={`translate(560 760) scale(${album}) rotate(-3)`} opacity={album}>
              <rect x="-380" y="-260" width="760" height="520" fill="#2a1d1e" stroke="#000" strokeWidth="8" />
              <rect x="-360" y="-240" width="720" height="480" fill="#e2d8c0" />
              <text x="0" y="-180" textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#1b1424">Mi familia</text>
              <g transform="translate(-230 200) scale(0.28)"><Mama /></g>
              <g transform="translate(0 210) scale(0.24)"><Fermin /></g>
              <g transform="translate(230 90) scale(0.55)"><CajaLunes abierta /></g>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Medianoche: se van al pasillo; luego le toman el pulso
export const Medianoche: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const huida = interpolate(g, [1656, 1715], [0, 1], { ...clamp, easing: (x) => x * x });
  const toques = [1836, 1856, 1876];
  const toque = toques.some((t) => g >= t && g < t + 10);
  const marta = interpolate(g, [1820, 1832], [0, 1], clamp);
  const hora = interpolate(g, [1600, 1626], [11.4, 12], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="medianoche7">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [130, 540, 1000, 1.0], [150, 540, 1200, 1.25], [dur, 520, 1200, 1.3]])}>
          <Habitacion noche={1} />
          <g transform="translate(260 520)">
            <circle r="110" fill="#e8e1cc" stroke="#000" strokeWidth="8" />
            <path d="M0,0 L0,-55" stroke="#000" strokeWidth="10" strokeLinecap="round" transform={`rotate(${hora * 30})`} />
            <path d="M0,0 L0,-85" stroke="#000" strokeWidth="6" strokeLinecap="round" transform={`rotate(${hora * 360})`} />
          </g>
          <rect x="880" y="700" width="190" height="820" fill={g >= 1650 ? "#3a3448" : "#c0507a"} stroke="#000" strokeWidth="8" />
          {[0, 1, 2].map((i) => {
            const x = interpolate(huida, [0, 1], [180 + i * 220, 1300 + i * 120]);
            return (
              <g key={i} transform={`translate(${x} 1500)`} opacity={g >= 1650 ? 1 : 0}>
                <path d="M-110,0 C-120,-70 110,-70 110,0 Z" fill={["#7ac6ff", "#ff9ccc", "#9be07a"][i]} stroke="#000" strokeWidth="5" />
                <g transform="translate(0 -40) scale(0.45)">
                  <NinaBusto id={`hu${i}`} {...[LUCIA, MARTA, SARA][i]} boca="o" cierre={0} mx={20} />
                </g>
              </g>
            );
          })}
          <g transform="translate(470 1500) scale(0.85)">
            <AtaudLado>
              <g transform="translate(330 -270) rotate(-90)">
                <EddaCuerpo id="edMe7" brazos="juntas" cierre={1} extraCabeza={<GorroDormir frame={0} />} />
              </g>
            </AtaudLado>
          </g>
          {marta > 0 && (
            <g opacity={marta}>
              <g transform="translate(860 1350) scale(0.75)">
                <NinaBusto id="ma6" {...MARTA} boca="nervios" cierre={0} mx={-20} ojeras={0.4} />
              </g>
              <Dedo d={`M790,1150 C700,1140 ${toque ? 300 : 360},1170 ${toque ? 250 : 320},${toque ? 1210 : 1190}`} grosor={20} color={MARTA.ropa} />
              <Linterna x={760} y={1170} r={-70} o={0.9} />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Por la mañana: Marta tiene ojeras como Edda
export const Manana: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mira = g >= 2155;
  return (
    <AbsoluteFill>
      <Lienzo id="manana7">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [150, 540, 1050, 1.05], [235, 600, 1100, 1.35], [dur, 600, 1100, 1.4]])}>
          <rect width="1080" height="1920" fill="#bfe3f2" />
          <circle cx="880" cy="260" r="110" fill="#fff2a0" />
          <path d="M60,1660 L60,620 L540,330 L1020,620 L1020,1660 Z" fill="#f0b8d0" stroke="#000" strokeWidth="10" />
          <rect x="330" y="1060" width="420" height="600" fill="#5a3a4a" stroke="#000" strokeWidth="8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8ab070" />
          <g transform="translate(420 1720) scale(0.88)">
            <MartaCuerpo boca="linea" cierre={0.5} ojeras={1} mx={0} frame={frame} tiembla={mira ? 0.6 : 0} />
          </g>
          <g transform="translate(720 1720)">
            <EddaCuerpo id="edMa7" brazos="colgando" cierre={cierreAuto(frame, 0.5, 2)} mx={mira ? -26 : 0} mueca={mira ? 0.45 : 0} extraCabeza={<GorroDormir frame={frame} />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
