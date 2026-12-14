import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo, parpadeoVela } from "../comun";
import { CajaLunes, Dedo, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { CabezaSimple } from "../lunes/secundarios";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { Lapida } from "../cita/escenas2";
import { Remedios } from "../abuela/escenas8";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });

// ---------- Piezas ----------

const Maleta: React.FC<{ color?: string }> = ({ color = "#5a1d2e" }) => (
  <g>
    <rect x="-70" y="-150" width="140" height="150" rx="12" fill={color} stroke="#000" strokeWidth="5" />
    <path d="M-30,-150 L-30,-180 L30,-180 L30,-150" stroke="#000" strokeWidth="8" fill="none" />
    <path d="M-70,-90 L70,-90" stroke="#000" strokeWidth="4" />
  </g>
);

const Cocina: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#4a5a52" />
    {Array.from({ length: 12 }).map((_, i) =>
      Array.from({ length: 6 }).map((__, k) => (
        <rect key={`${i}${k}`} x={k * 180} y={500 + i * 90} width="180" height="90" fill="none" stroke="#3e4c45" strokeWidth="4" />
      )),
    )}
    <rect x="-20" y="1650" width="1120" height="300" fill="#2a2a2e" />
  </g>
);

const Nevera: React.FC<{ g: number }> = ({ g }) => (
  <g>
    <rect x="-200" y="-1100" width="400" height="1100" rx="30" fill="#d8dce0" stroke="#000" strokeWidth="8" />
    <path d="M-200,-720 L200,-720" stroke="#000" strokeWidth="6" />
    <rect x="150" y="-680" width="22" height="200" rx="10" fill="#8a8e96" stroke="#000" strokeWidth="4" />
    <rect x="150" y="-1040" width="22" height="160" rx="10" fill="#8a8e96" stroke="#000" strokeWidth="4" />
    {/* La lista */}
    <g transform="translate(-20 -700) rotate(-3)">
      <rect x="-150" y="-280" width="300" height="400" fill="#f4efe0" stroke="#000" strokeWidth="5" />
      <circle cx="0" cy="-280" r="16" fill="#b01c2e" stroke="#000" strokeWidth="3" />
      <text x="0" y="-220" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#1b1424">NORMAS</text>
      <g opacity={aparece(g, 696)}>
        <text x="-130" y="-150" fontFamily={fuenteMano} fontSize="24" fill="#1b1424">1. No abrir la puerta</text>
        <text x="-110" y="-115" fontFamily={fuenteMano} fontSize="24" fill="#1b1424">a desconocidos</text>
      </g>
      <g opacity={aparece(g, 856)}>
        <text x="-130" y="-50" fontFamily={fuenteMano} fontSize="24" fill="#1b1424">2. No invocar</text>
        <text x="-110" y="-15" fontFamily={fuenteMano} fontSize="24" fill="#1b1424">a conocidos</text>
      </g>
      <g opacity={aparece(g, 930)}>
        <text x="-130" y="60" fontFamily={fuenteMano} fontSize="24" fill="#b01c2e">Te quiero. Mamá</text>
      </g>
    </g>
  </g>
);

// Doña Pura, la vecina: bata de flores y rulos. Pies en (0,0)
const Pura: React.FC<{ frame: number; susto: number }> = ({ frame, susto }) => (
  <g>
    {[-34, 34].map((x) => (
      <g key={x}>
        <rect x={x - 13} y="-220" width="26" height="200" fill="#e6c7a8" stroke="#000" strokeWidth="4" />
        <ellipse cx={x + 6} cy="-12" rx="34" ry="16" fill="#d86a8a" stroke="#000" strokeWidth="4" />
      </g>
    ))}
    <path d="M-90,-600 C-130,-450 -150,-300 -150,-200 L150,-200 C150,-300 130,-450 90,-600 Z" fill="#7a9ac8" stroke="#000" strokeWidth="5" />
    {[[-60, -500], [40, -440], [-80, -330], [60, -300], [-10, -380], [80, -540]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="14" fill="#f2d04a" stroke="#000" strokeWidth="3" />
    ))}
    {susto > 0 ? (
      <>
        <Dedo d="M-80,-580 C-140,-650 -160,-720 -150,-780" grosor={22} color="#7a9ac8" />
        <Dedo d="M80,-580 C140,-650 160,-720 150,-780" grosor={22} color="#7a9ac8" />
      </>
    ) : (
      <>
        <Dedo d="M-80,-580 C-120,-480 -130,-400 -120,-330" grosor={22} color="#7a9ac8" />
        <Dedo d="M80,-580 C120,-480 130,-400 120,-330" grosor={22} color="#7a9ac8" />
      </>
    )}
    <g transform={`translate(0 ${-720 - susto * 20})`}>
      <CabezaSimple id="pura" piel={susto > 0 ? "#d8e4d0" : "#e6c7a8"} cierre={susto > 0 ? 0 : cierreAuto(frame, 0.3, 7)} boca={susto > 0 ? "o" : "sonrisa"}
        pelo={
          <g>
            <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#8a6a5a" stroke="#000" strokeWidth="5" />
            {[-70, -25, 25, 70].map((x) => (
              <rect key={x} x={x - 20} y={-120 - susto * 40} width="40" height="44" rx="14" fill="#e86a9a" stroke="#000" strokeWidth="4" />
            ))}
          </g>
        }
      />
    </g>
  </g>
);

// ---------- Escenas ----------

// 1. Se van de luna de miel
export const Despedida10: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const coche = interpolate(g, [150, 228], [0, 1400], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <Lienzo id="desp10">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.07]])}>
          <rect width="1080" height="1920" fill="#5a6a7a" />
          <rect x="560" y="300" width="560" height="1300" fill="#3a3040" stroke="#000" strokeWidth="8" />
          <rect x="700" y="1000" width="240" height="600" fill="#1b1424" stroke="#000" strokeWidth="7" />
          <rect x="640" y="480" width="160" height="200" fill="#c8b48a" stroke="#000" strokeWidth="5" />
          <rect x="880" y="480" width="160" height="200" fill="#c8b48a" stroke="#000" strokeWidth="5" />
          <rect x="-20" y="1600" width="1120" height="400" fill="#4a4a48" />
          <g transform="translate(820 1600) scale(0.75)">
            <EddaCuerpo id="edDe10" brazos="alfiler" cierre={cierreAuto(frame, 0.55, 2)} mx={-30} />
          </g>
          <g transform={`translate(${280 - coche} 1720)`}>
            <path d="M-300,0 L-300,-140 L-200,-160 L-130,-280 L230,-280 L270,-140 L300,-120 L300,0 Z" fill="#0b0a10" stroke="#000" strokeWidth="6" />
            <path d="M-110,-260 L30,-260 L30,-160 L-170,-160 Z" fill="#8a9aaa" stroke="#000" strokeWidth="5" />
            <path d="M50,-260 L210,-260 L240,-160 L50,-160 Z" fill="#8a9aaa" stroke="#000" strokeWidth="5" />
            <g transform="translate(-60 -160) scale(0.13)">
              <Mama />
            </g>
            <g transform="translate(130 -160) scale(0.11)">
              <Fermin cierre={0.4} />
            </g>
            <g transform="translate(0 -300) scale(0.8)">
              <Maleta />
            </g>
            <g transform="translate(140 -300) scale(0.6)">
              <Maleta color="#2a2430" />
            </g>
            {[-190, 190].map((x) => (
              <circle key={x} cx={x} cy="0" r="58" fill="#050507" stroke="#3a3448" strokeWidth="5" />
            ))}
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path d={`M300,-60 L${390 + i * 55},${-10 + i * 8}`} stroke="#8a8e96" strokeWidth="3" />
                <rect x={380 + i * 55} y={-30 + i * 8} width="32" height="42" fill="#8a8e96" stroke="#000" strokeWidth="3" />
              </g>
            ))}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Los cementerios de París
export const Paris: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cubo = aparece(g, 300);
  const reloj = aparece(g, 442);
  return (
    <AbsoluteFill>
      <Lienzo id="paris10">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1020, 1.06]])}>
          <rect width="1080" height="1920" fill="#3a3448" />
          <circle cx="260" cy="320" r="90" fill={PALETA.luna} />
          {/* Torre */}
          <g transform="translate(760 1400)">
            <path d="M-260,0 L-60,-900 L-20,-1150 L20,-1150 L60,-900 L260,0 L170,0 C120,-150 -120,-150 -170,0 Z" fill="#1b1826" stroke="#000" strokeWidth="6" />
            <path d="M-150,-420 L150,-420 M-90,-700 L90,-700" stroke="#000" strokeWidth="14" />
            <path d="M0,-1150 L0,-1260" stroke="#000" strokeWidth="8" />
          </g>
          <rect x="-20" y="1400" width="1120" height="600" fill="#2e3a2a" />
          <Lapida x={120} y={1480} s={0.55} r={-6} />
          <Lapida x={980} y={1500} s={0.5} r={8} />
          <Lapida x={760} y={1480} s={0.45} r={-3} />
          <g transform="translate(320 1720) scale(0.95)">
            <Mama vestido="#c8b48a" niega={g > 300 ? Math.sin(frame * 0.3) * 0.5 : 0} />
            <path d="M-40,-712 L40,-712" stroke="#08070b" strokeWidth="26" strokeLinecap="round" />
            <circle cx="-22" cy="-708" r="18" fill="#08070b" stroke="#5a5060" strokeWidth="3" />
            <circle cx="22" cy="-708" r="18" fill="#08070b" stroke="#5a5060" strokeWidth="3" />
            {cubo > 0 && (
              <g transform={`translate(-90 -310) scale(${cubo})`}>
                <path d="M-40,-60 L40,-60 L30,30 L-30,30 Z" fill="#e8445a" stroke="#000" strokeWidth="4" />
                <path d="M-40,-60 C-40,-110 40,-110 40,-60" stroke="#000" strokeWidth="4" fill="none" />
                <path d="M30,-50 L90,-150" stroke="#f2c23a" strokeWidth="10" />
              </g>
            )}
          </g>
          <g transform="translate(640 1720) scale(0.9)">
            <Fermin cierre={cierreAuto(frame, 0.45, 1)} mx={-16} brazos={reloj > 0 ? "mesa" : "colgando"} />
            {reloj > 0 && (
              <g transform={`translate(0 -640) scale(${reloj})`}>
                <rect x="-60" y="-130" width="120" height="20" fill="#6a4a2a" stroke="#000" strokeWidth="4" />
                <rect x="-60" y="110" width="120" height="20" fill="#6a4a2a" stroke="#000" strokeWidth="4" />
                <path d="M-46,-110 L46,-110 L6,0 L46,110 L-46,110 L-6,0 Z" fill="#dfe8f0" opacity="0.8" stroke="#000" strokeWidth="4" />
                <path d="M-30,-90 L30,-90 L4,-10 Z" fill="#e8c88a" />
                <path d="M-36,110 L36,110 L0,60 Z" fill="#e8c88a" />
              </g>
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Sola en casa: la lista de la nevera
export const NeveraEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="nevera10">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [96, 540, 1050, 1.05], [110, 400, 980, 1.9], [dur, 400, 980, 1.95]])}>
          <Cocina />
          <g transform="translate(420 1680)">
            <Nevera g={g} />
          </g>
          <g transform="translate(830 1720)">
            <EddaCuerpo id="edNe10" brazos="colgando" cierre={cierreAuto(frame, 0.5, 3)} mx={-30} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Doña Pura conoce la habitación de Edda
export const Vecina: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [990, 1030], [-300, 260], { ...clamp, easing: sale });
  const abre = aparece(g, 1190, 12);
  const susto = g >= 1215 ? 1 : 0;
  const huye = interpolate(g, [1252, 1290], [0, 1], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <Lienzo id="vecina10">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <PapelPintado color="#5a4a5a" raya="#544454" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          {/* Puerta de la habitación */}
          <g transform="translate(620 480)">
            <rect width="320" height="1170" fill="#0b0508" stroke="#000" strokeWidth="9" />
            {abre > 0 && (
              <g opacity={abre}>
                <rect width="320" height="1170" fill="#2a0810" />
                <circle cx="160" cy="300" r="110" fill="#b01c2e" opacity="0.5" />
                {[[60, 700], [250, 640], [150, 900]].map(([x, y], i) => (
                  <g key={i} transform={`translate(${x} ${y}) scale(0.35)`}>
                    <Vela luz={parpadeoVela(frame + i * 5)} />
                  </g>
                ))}
                <path d="M40,1170 L40,1000 L280,1000 L280,1170" fill="#1b1424" stroke="#5a1d2e" strokeWidth="6" />
                <text x="160" y="480" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#d9d4e6">R.I.P.</text>
                {[0, 1, 2].map((i) => (
                  <ellipse key={i} cx={80 + i * 80} cy={160 + (i % 2) * 40} rx="10" ry="16" fill="#f2d04a" opacity={0.6 + 0.4 * Math.sin(frame * 0.3 + i)} />
                ))}
              </g>
            )}
            <g transform={`scale(${1 - abre * 0.85} 1)`}>
              <rect width="320" height="1170" fill="#3a2418" stroke="#000" strokeWidth="8" />
              <rect x="50" y="80" width="220" height="440" fill="#2e1c12" stroke="#000" strokeWidth="5" />
              <rect x="50" y="640" width="220" height="440" fill="#2e1c12" stroke="#000" strokeWidth="5" />
              <rect x="70" y="200" width="180" height="70" fill="#e9e4d4" stroke="#000" strokeWidth="4" />
              <text x="160" y="248" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">no pasar</text>
            </g>
          </g>
          <g transform={`translate(${entra - huye * 1300} ${1720 - (huye > 0 ? Math.abs(Math.sin(frame * 0.9)) * 30 : 0)}) scale(${susto && huye === 0 ? 1.03 : 1})`}>
            <Pura frame={frame} susto={susto} />
          </g>
          {huye > 0 && huye < 1 && (
            <g opacity={1 - huye}>
              {[0, 1, 2].map((i) => (
                <circle key={i} cx={entra - huye * 1300 + 200 + i * 60} cy={1690 - i * 20} r={30 + i * 10} fill="#8a7a6a" opacity="0.6" />
              ))}
            </g>
          )}
          <g transform="translate(960 1720) scale(0.8)">
            <EddaCuerpo id="edVe10" brazos="juntas" cierre={cierreAuto(frame, 0.5, 5)} mx={-24} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Cartel: React.FC<{ texto: string; k: number }> = ({ texto, k }) =>
  k <= 0 ? null : (
    <g transform={`translate(540 360) rotate(-3) scale(${k})`}>
      <rect x="-260" y="-70" width="520" height="130" fill="#e9e4d4" stroke="#000" strokeWidth="6" />
      <text y="22" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="66" fill="#1b1424">{texto}</text>
    </g>
  );

// 5. Lunes, martes... funeral de los cereales
export const Cereales: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const dia = g < 1388 ? "LUNES" : g < 1460 ? "MARTES" : "MIÉRCOLES";
  const kDia = aparece(g, g < 1388 ? 1320 : g < 1460 ? 1388 : 1460, 8);
  const funeral = g >= 1478;
  const vacia = g >= 1572;
  return (
    <AbsoluteFill>
      <Lienzo id="cereal10">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1020, 1.06]])}>
          <Cocina />
          <Cartel texto={dia} k={kDia} />
          {funeral && (
            <g opacity={aparece(g, 1478)}>
              <rect width="1080" height="1920" fill="#08070b" opacity="0.5" />
            </g>
          )}
          {/* Mesa */}
          <rect x="40" y="1180" width="1000" height="50" fill="#6a4a30" stroke="#000" strokeWidth="6" />
          <path d="M100,1230 L100,1650 M980,1230 L980,1650" stroke="#4a3424" strokeWidth="30" />
          {/* Caja de cereales */}
          <g transform={`translate(400 1180) rotate(${vacia ? -80 : 0} 70 0)`}>
            <rect x="-90" y="-320" width="180" height="320" fill="#e8a83a" stroke="#000" strokeWidth="6" />
            <text x="0" y="-200" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#8a1c2e">CRUJI</text>
            <text x="0" y="-160" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#8a1c2e">COS</text>
            <circle cx="0" cy="-80" r="36" fill="#f2d04a" stroke="#000" strokeWidth="4" />
            {funeral && <path d="M-90,-320 L90,-320 L-90,-240 Z" fill="#050507" stroke="#000" strokeWidth="3" />}
          </g>
          {vacia && (
            <g>
              {[0, 1, 2].map((i) => <circle key={i} cx={480 + i * 30} cy={1172} r="8" fill="#e8c88a" stroke="#000" strokeWidth="2" />)}
            </g>
          )}
          <g transform="translate(640 1180)">
            <path d="M-80,-60 L80,-60 C80,10 -80,10 -80,-60 Z" fill="#e9e4d4" stroke="#000" strokeWidth="5" />
            {!funeral && [-40, 0, 30].map((x) => <circle key={x} cx={x} cy={-62} r="10" fill="#e8a83a" stroke="#000" strokeWidth="2" />)}
          </g>
          {funeral && (
            <g transform="translate(220 1180) scale(0.5)">
              <Vela luz={parpadeoVela(frame)} />
            </g>
          )}
          <g transform="translate(860 1720)">
            <EddaCuerpo id="edCe10" brazos="juntas" cierre={cierreAuto(frame, 0.55, 2)} mx={-30}
              extraCabeza={funeral ? <path d="M830,170 C760,260 740,520 760,700 L880,640 C860,480 870,300 900,190 Z" fill="#050507" opacity="0.7" stroke="#000" strokeWidth="4" /> : undefined} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Telefono: React.FC = () => (
  <g>
    <path d="M-20,-60 C-50,-30 -50,30 -20,60" stroke="#08070b" strokeWidth="34" fill="none" strokeLinecap="round" />
    <rect x="-36" y="-82" width="40" height="34" rx="10" fill="#08070b" />
    <rect x="-36" y="48" width="40" height="34" rx="10" fill="#08070b" />
  </g>
);

// 6. La abuela llama
export const Llamada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const suspiro = g >= 1858 && g < 1900;
  const vestido = aparece(g, 1898, 12);
  return (
    <AbsoluteFill>
      <Lienzo id="llamada10">
        <rect width="1080" height="960" fill="#b8a890" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 100} width="50" height="960" fill="#ae9e86" />)}
        <g transform="translate(330 930) scale(0.95)">
          <Remedios cierre={suspiro ? 0.85 : cierreAuto(frame, 0.5, 1)} mx={18} />
          <g transform="translate(-110 -690) rotate(-10)">
            <Telefono />
          </g>
          {suspiro && (
            <path d={`M30,${-600 - (g - 1858) * 2} c30,-10 50,10 80,0`} stroke="#d9d4e6" strokeWidth="8" fill="none" strokeLinecap="round" opacity={1 - (g - 1858) / 42} />
          )}
        </g>
        {vestido > 0 && (
          <g transform={`translate(800 460) scale(${vestido})`}>
            <path d="M-60,-300 L60,-300 M0,-330 L0,-300" stroke="#8a8e96" strokeWidth="8" />
            <path d="M-60,-300 L-150,200 L150,200 L60,-300 Z" fill="#08070b" stroke="#000" strokeWidth="5" />
            <path d="M-60,-300 L-120,-200 M60,-300 L120,-200" stroke="#08070b" strokeWidth="30" strokeLinecap="round" />
            <g transform="translate(-40 310)">
              <path d="M-120,0 L80,0 C110,0 120,-30 120,-60 L-100,-60 Z" fill="#c8ccd4" stroke="#000" strokeWidth="5" />
              <path d="M-60,-60 C-60,-110 60,-110 60,-60" stroke="#000" strokeWidth="10" fill="none" />
            </g>
            <text x="0" y="420" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">planchado</text>
          </g>
        )}
        <rect y="955" width="1080" height="10" fill="#000" />
        <g transform="translate(0 960)">
          <rect width="1080" height="960" fill="#2a2234" />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 100} width="50" height="960" fill="#241d2e" />)}
          <g transform="translate(540 1500) scale(1.6)">
            <EddaCuerpo id="edLl10" brazos="izquierdo" cierre={cierreAuto(frame, 0.5, 4)} mx={-20} />
            <Dedo d="M62,-540 C120,-520 130,-580 96,-610" grosor={20} color={PALETA.ciruela} />
            <g transform="translate(96 -620) rotate(8) scale(0.9)">
              <Telefono />
            </g>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Tormenta, apagón y muchas velas
const VELAS: [number, number, number][] = [
  [140, 1260, 2100], [940, 1260, 2112], [300, 1140, 2124], [780, 1140, 2136], [540, 1080, 2148], [80, 1500, 2160], [1000, 1500, 2170],
  [220, 1620, 2178], [860, 1620, 2186], [420, 1300, 2192], [660, 1300, 2198],
];
export const Tormenta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const rayo = interpolate(g, [2010, 2012, 2018, 2022, 2026], [0, 1, 0.2, 0.8, 0], clamp);
  const oscuro = g >= 2058 ? 1 : 0;
  const encendidas = VELAS.filter(([, , t]) => g >= t).length;
  const calor = Math.min(1, encendidas / VELAS.length);
  return (
    <AbsoluteFill>
      <Lienzo id="tormenta10">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1080, 1.1]])}>
          <PapelPintado />
          <rect x="300" y="300" width="480" height="560" fill="#14122a" stroke="#000" strokeWidth="12" />
          <path d="M540,300 L540,860 M300,580 L780,580" stroke="#000" strokeWidth="10" />
          {Array.from({ length: 20 }).map((_, i) => (
            <path key={i} d={`M${320 + ((i * 53 + frame * 9) % 460)},${320 + ((i * 97 + frame * 23) % 520)} l-8,30`} stroke="#8a9ab4" strokeWidth="3" />
          ))}
          {rayo > 0 && <path d="M600,310 L560,450 L610,450 L540,620" stroke="#fff6c8" strokeWidth="10" fill="none" />}
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(540 1720)">
            <EddaCuerpo id="edTo10" brazos="juntas" cierre={calor > 0.9 ? 0.3 : cierreAuto(frame, 0.5, 2)} mx={0} rubor={calor > 0.9 ? 0.5 : 0} />
          </g>
          <rect x="-200" y="-200" width="1480" height="2400" fill="#030208" opacity={oscuro * (0.85 - calor * 0.45)} />
          {VELAS.map(([x, y, t], i) =>
            g >= t ? (
              <g key={i} transform={`translate(${x} ${y}) scale(0.45)`}>
                <Vela luz={parpadeoVela(frame + i * 7)} />
              </g>
            ) : null,
          )}
          {encendidas > 0 && <rect x="-200" y="-200" width="1480" height="2400" fill="#f2a83a" opacity={calor * 0.12} />}
        </g>
        <rect width="1080" height="1920" fill="#e8f0ff" opacity={rayo * 0.6} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. La ouija: contesta Paco
export const Ouija: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fantasma = aparece(g, 2430, 16);
  const shh = g >= 2560;
  const px = 540 + Math.sin(frame * 0.07) * 180;
  const py = 1260 + Math.cos(frame * 0.09) * 60;
  return (
    <AbsoluteFill>
      <Lienzo id="ouija10">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1000, 1.08]])}>
          <rect width="1080" height="1920" fill="#0e0b14" />
          <ellipse cx="540" cy="1250" rx="520" ry="320" fill="#f2a83a" opacity="0.08" />
          {fantasma > 0 && (
            <g opacity={fantasma * 0.85} transform={`translate(540 ${620 + Math.sin(frame * 0.1) * 14})`}>
              <path d="M-220,300 C-240,0 -200,-300 0,-320 C200,-300 240,0 220,300 L160,260 L100,320 L40,260 L-20,320 L-80,260 L-140,320 Z" fill="#c8d8f0" opacity="0.5" />
              <g transform="scale(1.2)">
                <CabezaSimple id="paco" piel="#c8d8e8" cierre={0.4} boca={shh ? "o" : "sonrisa"}
                  pelo={<path d="M-105,-20 C-120,-90 -90,-110 -70,-100 L-90,-20 Z M105,-20 C120,-90 90,-110 70,-100 L90,-20 Z" fill="#e8eef4" stroke="#000" strokeWidth="4" />}
                  extra={<path d="M-20,-10 L20,-10" stroke="#3a2a1a" strokeWidth="6" />} />
              </g>
              {shh && <Dedo d="M80,200 C60,150 20,120 0,70" grosor={22} color="#c8d8e8" />}
              <text y="-190" textAnchor="middle" fontFamily={fuenteMano} fontSize="48" fill="#e9e4d4">Paco</text>
            </g>
          )}
          {/* Tablero */}
          <g transform="translate(540 1260)">
            <rect x="-420" y="-200" width="840" height="400" rx="40" fill="#c8a870" stroke="#000" strokeWidth="7" />
            <text x="-300" y="-120" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">SÍ</text>
            <text x="230" y="-120" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">NO</text>
            <text y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="42" fill="#1b1424">A B C D E F G H I J K L M</text>
            <text y="60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="42" fill="#1b1424">N O P Q R S T U V W X Y Z</text>
            <text y="160" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">ADIÓS</text>
          </g>
          <g transform={`translate(${px} ${py})`}>
            <path d="M0,-70 L60,40 L-60,40 Z" fill="#e9e4d4" stroke="#000" strokeWidth="5" />
            <circle cx="0" cy="0" r="18" fill="#dfe8f0" stroke="#000" strokeWidth="4" />
          </g>
          {[[100, 1520], [980, 1520]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(0.5)`}>
              <Vela luz={parpadeoVela(frame + i * 9)} />
            </g>
          ))}
          <g transform="translate(540 2120) scale(1.1)">
            <EddaCuerpo id="edOu10" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. La postal de París
export const Postal: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const giro = interpolate(g, [2846, 2862], [0, 1], clamp);
  const lagrima = g >= 2926;
  const escala = Math.abs(Math.cos(giro * Math.PI));
  const reverso = giro < 0.5;
  return (
    <AbsoluteFill>
      <Lienzo id="postal10">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.05]])}>
          <PapelPintado />
          <g transform={`translate(540 700) rotate(-4) scale(${escala} 1)`}>
            <rect x="-400" y="-260" width="800" height="520" fill="#f4efe0" stroke="#000" strokeWidth="7" />
            {reverso ? (
              <g>
                <path d="M60,-220 L60,220" stroke="#8a8278" strokeWidth="4" />
                <rect x="270" y="-230" width="100" height="120" fill="#c8b4e0" stroke="#000" strokeWidth="4" />
                <path d="M300,-150 L320,-210 L340,-150" stroke="#1b1424" strokeWidth="5" fill="none" />
                <text x="-360" y="-150" fontFamily={fuenteMano} fontSize="34" fill="#1b1424" opacity={aparece(g, 2756)}>Querida Edda,</text>
                <text x="-360" y="-80" fontFamily={fuenteMano} fontSize="34" fill="#1b1424" opacity={aparece(g, 2790)}>ojalá estuvieras</text>
                <text x="-360" y="-20" fontFamily={fuenteMano} fontSize="34" fill="#1b1424" opacity={aparece(g, 2790)}>aquí.</text>
                <text x="-330" y="120" fontFamily={fuenteMano} fontSize="30" fill="#b01c2e" opacity={aparece(g, 2800)}>Mamá y Fermín</text>
                {[-100, -40, 20, 80].map((y) => <path key={y} d={`M100,${y} L360,${y}`} stroke="#8a8278" strokeWidth="3" />)}
              </g>
            ) : (
              <g>
                <rect x="-370" y="-230" width="740" height="460" fill="#6a6a7a" />
                <rect x="-370" y="80" width="740" height="150" fill="#3e4a38" />
                <g transform="translate(0 100) scale(1.3)">
                  <path d="M-110,0 L-110,-220 C-110,-320 110,-320 110,-220 L110,0 Z" fill="#9d9283" stroke="#000" strokeWidth="6" />
                  <path d="M0,-240 L0,-120 M-40,-200 L40,-200" stroke="#2a241e" strokeWidth="10" />
                </g>
                <text x="0" y="-170" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#e9e4d4">Paris</text>
              </g>
            )}
          </g>
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(540 1740)">
            <EddaCuerpo id="edPo10" brazos="juntas" cierre={lagrima ? 0.25 : cierreAuto(frame, 0.5, 3)} mx={0} rubor={lagrima ? 0.6 : 0} />
            {lagrima && (
              <circle cx={30} cy={-570 + ((g - 2926) % 40) * 2} r="9" fill="#8fc3e6" stroke="#000" strokeWidth="2" />
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Vuelven: "¿me has echado de menos?"
export const Vuelta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [2990, 3040], [-500, 0], { ...clamp, easing: sale });
  const miente = g >= 3226;
  return (
    <AbsoluteFill>
      <Lienzo id="vuelta10">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [220, 540, 1050, 1.05], [232, 820, 1150, 1.6], [dur, 820, 1150, 1.65]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform={`translate(${entra} 0)`}>
            <g transform="translate(220 1720) scale(0.85)">
              <Fermin cierre={cierreAuto(frame, 0.45, 1)} mx={14} />
            </g>
            <g transform="translate(110 1720) scale(0.9)">
              <Maleta />
            </g>
            <g transform="translate(470 1720)">
              <Mama sonrisa={1} />
              <g transform="translate(0 -830) rotate(-8)">
                <path d="M-70,20 L70,20 L40,-40 L-40,-40 Z" fill="#c8302e" stroke="#000" strokeWidth="4" />
                <circle cy="-46" r="10" fill="#c8302e" stroke="#000" strokeWidth="3" />
              </g>
            </g>
          </g>
          <g transform="translate(820 1720)">
            <EddaCuerpo id="edVu10" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={miente ? 30 : -24} mueca={miente ? 0.3 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lunes y yo lo hemos pasado genial. Bueno. Yo.
export const FinLunes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const primerPlano = g >= 3356;
  return (
    <AbsoluteFill>
      <Lienzo id="finlunes10">
        {!primerPlano ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <PapelPintado />
            <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
            <rect x="180" y="1300" width="720" height="60" fill="#5a3e2a" stroke="#000" strokeWidth="6" />
            <path d="M240,1360 L240,1650 M840,1360 L840,1650" stroke="#3a2418" strokeWidth="24" />
            <g transform="translate(700 1290) scale(0.9)">
              <CajaLunes abierta />
            </g>
            <g transform="translate(330 1720)">
              <EddaCuerpo id="edFi10" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={30} rubor={0.4} />
            </g>
            {[[160, 500, "#e8445a"], [900, 420, "#f2c23a"], [540, 300, "#7ac6ff"]].map(([x, y, c], i) => (
              <path key={i} d={`M${x},${y} l20,${30 + i * 10}`} stroke={c as string} strokeWidth="8" strokeLinecap="round" transform={`translate(0 ${(frame * 4 + i * 60) % 400})`} />
            ))}
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 960, 1.9], [dur, 540, 960, 2.0]])}>
            <rect x="-400" y="-400" width="1880" height="2720" fill="#2a1d1e" />
            <g transform="translate(540 1000) scale(1.2)">
              <CajaLunes abierta />
            </g>
            {g >= 3398 && <text x="540" y="1180" textAnchor="middle" fontFamily={fuenteMano} fontSize="22" fill="#e9e4d4" opacity="0.6">(silencio)</text>}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

