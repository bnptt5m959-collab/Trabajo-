import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FiltroHervir, Fundido, PALETA, Subtitulo, clamp, espiral, parpadeoVela } from "../comun";

export const DURACION_RETRATO = 150;

const APAGON = 128; // la vela se apaga
const FRASES = [
  { texto: "Dicen que debería sonreír más.", desde: 52, hasta: 94, boca: [54, 84] },
  { texto: "Lo haré. En mi funeral.", desde: 96, hasta: 128, boca: [98, 114] },
];

// Párpado: 0 = abierto del todo, 1 = cerrado
const parpado = (frame: number) => {
  const base = 0.38; // mirada caída, de aburrimiento eterno
  const parpadeo = (inicio: number) =>
    interpolate(frame, [inicio, inicio + 3, inicio + 7], [0, 1, 0], clamp);
  return Math.min(1, base + (1 - base) * Math.max(parpadeo(26), parpadeo(88), parpadeo(118)));
};

const Ojo: React.FC<{ cx: number; cy: number; id: string; frame: number; conPiel?: boolean }> = ({
  cx,
  cy,
  id,
  frame,
  conPiel = true,
}) => {
  const r = 64;
  // La mirada se desvía hacia la ventana y vuelve a cámara
  const mx = interpolate(frame, [40, 48, 66, 74], [0, -24, -24, 0], clamp);
  const my = interpolate(frame, [40, 48, 66, 74], [0, -6, -6, 0], clamp);
  const cierre = parpado(frame);
  const bordePárpado = cy - r + cierre * 2 * r;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      {conPiel && <ellipse cx={cx} cy={cy + 6} rx={r + 22} ry={r + 26} fill={PALETA.ojera} opacity="0.9" />}
      <circle cx={cx} cy={cy} r={r} fill="#eef0f4" stroke="#000" strokeWidth="5" />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + mx} cy={cy + my + 6} r={13} fill="#050507" />
        <circle cx={cx + mx + 4} cy={cy + my + 2} r={3.5} fill="#fff" />
        {conPiel && (
          <>
            <rect x={cx - r - 5} y={cy - r - 5} width={2 * r + 10} height={bordePárpado - (cy - r) + 5} fill="#b9bccb" />
            <path
              d={`M${cx - r},${bordePárpado} Q${cx},${bordePárpado + 10} ${cx + r},${bordePárpado}`}
              stroke="#000"
              strokeWidth="6"
              fill="#b9bccb"
            />
          </>
        )}
      </g>
      {/* Pestañas puntiagudas */}
      {conPiel &&
        [-1, 0, 1].map((k) => (
          <path
            key={k}
            d={`M${cx + k * 30},${bordePárpado + 2} l${k * 10 - 4},-16`}
            stroke="#000"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={cierre > 0.95 ? 0 : 1}
          />
        ))}
    </g>
  );
};

const Edda: React.FC<{ frame: number }> = ({ frame }) => {
  const hablando = FRASES.some((f) => frame >= f.boca[0] && frame <= f.boca[1]);
  const apertura = hablando ? Math.abs(Math.sin(frame * 0.55)) * (0.5 + 0.5 * Math.abs(Math.sin(frame * 0.23))) : 0;
  // Media sonrisa inquietante tras "En mi funeral."
  const mueca = interpolate(frame, [114, 120], [0, 1], clamp);

  return (
    <g>
      <defs>
        <linearGradient id="pielLuz" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={PALETA.sombraPiel} />
          <stop offset="65%" stopColor={PALETA.piel} />
          <stop offset="100%" stopColor="#e8e1d2" />
        </linearGradient>
      </defs>

      {/* Pelo trasero, melena recta con puntas afiladas */}
      <path
        d="M720,360 C700,150 1220,150 1200,360 L1215,660 L1180,620 L1160,680 L1130,630 L1100,690 L1070,650 L850,650 L820,690 L790,630 L760,680 L740,620 L705,660 Z"
        fill={PALETA.pelo}
        stroke="#000"
        strokeWidth="5"
      />

      {/* Cuerpo: abrigo ciruela de hombros caídos */}
      <path
        d="M960,690 C860,700 760,730 700,800 C640,880 610,980 600,1080 L1320,1080 C1310,980 1280,880 1220,800 C1160,730 1060,700 960,690 Z"
        fill={PALETA.ciruela}
        stroke="#000"
        strokeWidth="5"
      />
      <path d="M960,760 L960,1080" stroke="#000" strokeWidth="4" />
      {[820, 900, 980, 1060].map((y) => (
        <circle key={y} cx="990" cy={y} r="9" fill="#0c0a10" stroke="#3a2c44" strokeWidth="3" />
      ))}

      {/* Cuello delgado */}
      <path d="M928,600 L926,720 L994,720 L992,600 Z" fill="url(#pielLuz)" stroke="#000" strokeWidth="5" />

      {/* Bufanda a rayas, larga, que cuelga */}
      <g>
        <path d="M880,690 C900,740 1020,740 1040,690 L1046,730 C1020,780 900,780 874,730 Z" fill="#cfc9d6" stroke="#000" strokeWidth="5" />
        <path d="M1000,740 L1060,1080 L1130,1080 L1040,730 Z" fill="#cfc9d6" stroke="#000" strokeWidth="5" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M${1006 + i * 8},${775 + i * 46} L${1048 + i * 11},${768 + i * 46}`}
            stroke="#0d0c10"
            strokeWidth="20"
          />
        ))}
        <path d="M890,712 L1032,712 M884,735 L1040,735" stroke="#0d0c10" strokeWidth="12" />
      </g>

      {/* Broche en espiral */}
      <circle cx="880" cy="800" r="26" fill="#8f8aa3" stroke="#000" strokeWidth="4" />
      <path d={espiral(880, 800, 2.5, 20)} stroke="#2b2635" strokeWidth="3" fill="none" />

      {/* Cara: frente ancha y barbilla afilada */}
      <path
        d="M760,380 C755,230 1165,230 1160,380 C1158,500 1060,620 960,640 C860,620 762,500 760,380 Z"
        fill="url(#pielLuz)"
        stroke="#000"
        strokeWidth="6"
      />

      {/* Ojos enormes */}
      <Ojo cx={880} cy={430} id="ojoIzq" frame={frame} />
      <Ojo cx={1040} cy={430} id="ojoDer" frame={frame} />

      {/* Cejas tristes */}
      <path d="M800,348 C830,336 880,326 930,316" stroke="#000" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M1120,348 C1090,336 1040,326 990,316" stroke="#000" strokeWidth="9" strokeLinecap="round" fill="none" />

      {/* Nariz mínima */}
      <path d="M962,480 C954,510 952,522 968,526" stroke="#4d4b63" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Boca */}
      {hablando ? (
        <ellipse cx="960" cy="575" rx={14 + apertura * 6} ry={3 + apertura * 14} fill="#1a0d18" stroke="#000" strokeWidth="4" />
      ) : (
        <path
          d={`M930,${578} Q960,${570 - mueca * 4} 990,${578 - mueca * 16}`}
          stroke="#1a0d18"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {/* Labio inferior oscuro */}
      <path d="M948,592 Q960,597 972,592" stroke="#5b3a55" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Flequillo recto con picos y mechón blanco */}
      <path
        d="M752,400 C735,190 1185,190 1168,400 L1150,330 L1120,372 L1090,326 L1060,368 L1030,322 L1000,364 L970,320 L940,362 L910,322 L880,366 L850,326 L820,372 L790,330 Z"
        fill={PALETA.pelo}
        stroke="#000"
        strokeWidth="5"
      />
      <path
        d="M1080,212 C1110,240 1120,290 1120,372 L1090,326 C1092,280 1080,240 1060,214 Z"
        fill="#e7e5ee"
        stroke="#000"
        strokeWidth="4"
      />
      {/* Brillo azulado en el pelo */}
      <path d="M840,240 C900,210 980,205 1030,220" stroke="#2d2b40" strokeWidth="8" fill="none" strokeLinecap="round" />
    </g>
  );
};

export const Retrato: React.FC = () => {
  const frame = useCurrentFrame();
  const vela = parpadeoVela(frame);
  const llama = interpolate(frame, [APAGON - 4, APAGON + 2], [1, 0], clamp);
  const oscuridad = interpolate(frame, [APAGON, APAGON + 5], [0, 0.95], clamp);
  const ojosEnLaOscuridad = interpolate(frame, [APAGON + 6, APAGON + 12], [0, 1], clamp);
  const respiracion = Math.sin(frame * 0.08) * 4;
  const arana = interpolate(frame, [0, 70, 100], [-40, 170, 150], { ...clamp, easing: Easing.bezier(0.3, 0, 0.3, 1) });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETA.noche }}>
      <AbsoluteFill
        style={{
          scale: String(interpolate(frame, [0, DURACION_RETRATO], [1, 1.1], clamp)),
          transformOrigin: "960px 470px",
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          <FiltroHervir id="hervir3" fuerza={2.5} />
          <defs>
            <radialGradient id="luzVela3" cx="80%" cy="78%" r="70%">
              <stop offset="0%" stopColor={PALETA.vela} stopOpacity={0.5 * vela * llama} />
              <stop offset="50%" stopColor={PALETA.vela} stopOpacity={0.08 * llama} />
              <stop offset="100%" stopColor="#000" stopOpacity={0} />
            </radialGradient>
            <filter id="desenfoque">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* Papel pintado de rayas */}
          <rect width="1920" height="1080" fill="#1b1826" />
          {Array.from({ length: 24 }).map((_, i) => (
            <rect key={i} x={i * 84} y="0" width="34" height="1080" fill="#15131e" />
          ))}

          <g filter="url(#hervir3)">
            {/* Ventana torcida con luna y barrotes */}
            <g transform="rotate(5 330 360)">
              <path d="M170,140 L490,160 L470,600 L190,580 Z" fill="#2a2a46" stroke="#000" strokeWidth="8" />
              <circle cx="380" cy="300" r="90" fill={PALETA.luna} opacity="0.9" />
              <path d={espiral(400, 285, 2, 40)} stroke="#d4cdb3" strokeWidth="4" fill="none" />
              <path d="M330,150 L330,590 M180,360 L480,380" stroke="#000" strokeWidth="12" />
              <path d="M150,130 C200,260 160,420 200,620 L120,620 L110,120 Z" fill="#3b2140" stroke="#000" strokeWidth="5" />
            </g>

            {/* Cuadro con polilla clavada */}
            <g transform="rotate(-6 1580 300)">
              <rect x="1470" y="180" width="220" height="250" fill="#2d2a22" stroke="#000" strokeWidth="10" />
              <rect x="1490" y="200" width="180" height="210" fill="#c9bea0" />
              <path d="M1580,300 C1540,250 1500,270 1510,310 C1520,340 1560,330 1580,300 Z M1580,300 C1620,250 1660,270 1650,310 C1640,340 1600,330 1580,300 Z" fill="#6d6458" stroke="#2a241e" strokeWidth="3" />
              <path d="M1580,280 L1580,340" stroke="#2a241e" strokeWidth="8" strokeLinecap="round" />
              <circle cx="1580" cy="276" r="5" fill="#b33" />
            </g>

            {/* Araña que baja por su hilo */}
            <path d={`M1300,0 L1300,${arana}`} stroke="#8c8aa3" strokeWidth="2" />
            <g transform={`translate(1300 ${arana}) rotate(${Math.sin(frame * 0.1) * 6})`}>
              <circle r="14" fill="#050507" />
              {[-1, 1].map((s) =>
                [0, 1, 2, 3].map((k) => (
                  <path
                    key={`${s}${k}`}
                    d={`M0,0 q${s * 20},${-14 + k * 8} ${s * 30},${4 + k * 8}`}
                    stroke="#050507"
                    strokeWidth="3"
                    fill="none"
                  />
                )),
              )}
            </g>

            {/* Edda */}
            <g transform={`translate(0 ${respiracion})`}>
              <Edda frame={frame} />
            </g>

            {/* Vela en primer plano */}
            <g transform="translate(1560 860)">
              <path d="M-80,220 L-70,170 L70,170 L80,220 Z" fill="#2b2630" stroke="#000" strokeWidth="5" />
              <path d="M-36,170 L-36,-10 C-36,-24 36,-24 36,-10 L36,170 Z" fill="#e4dcc6" stroke="#000" strokeWidth="5" />
              <path d="M-36,10 C-26,30 -30,60 -20,70 C-14,50 -16,20 -10,0" fill="#efe8d4" stroke="#000" strokeWidth="3" />
              <path d="M0,-20 L0,-40" stroke="#000" strokeWidth="4" />
              <g opacity={llama} transform={`scale(${0.8 + 0.25 * vela} ${llama * (0.85 + 0.3 * vela)})`}>
                <path d="M0,-40 C-24,-70 -10,-110 2,-140 C12,-110 26,-72 0,-40 Z" fill={PALETA.vela} stroke="#000" strokeWidth="3" />
                <path d="M0,-48 C-8,-64 -4,-82 1,-96 C6,-82 10,-64 0,-48 Z" fill="#fff6d8" />
              </g>
              {/* Humo tras apagarse */}
              <path
                d={`M0,-44 C-20,-90 30,-130 0,-180 C-30,-230 20,-270 -10,-320`}
                stroke="#7d7a90"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                strokeDasharray="600"
                strokeDashoffset={interpolate(frame, [APAGON, APAGON + 20], [600, 0], clamp)}
                opacity={interpolate(frame, [APAGON, APAGON + 4, DURACION_RETRATO], [0, 0.6, 0.15], clamp)}
                filter="url(#desenfoque)"
              />
            </g>
          </g>

          <rect width="1920" height="1080" fill="url(#luzVela3)" />
          <rect width="1920" height="1080" fill="#000" opacity={oscuridad} />

          {/* Solo sus ojos siguen ahí, mirándote */}
          <g opacity={ojosEnLaOscuridad * 0.85} transform={`translate(0 ${respiracion})`}>
            <Ojo cx={880} cy={430} id="ojoIzqN" frame={frame} conPiel={false} />
            <Ojo cx={1040} cy={430} id="ojoDerN" frame={frame} conPiel={false} />
          </g>
        </svg>
      </AbsoluteFill>

      {FRASES.map((f) => (
        <Subtitulo key={f.texto} texto={f.texto} desde={f.desde} hasta={f.hasta} />
      ))}
      <Fundido duracion={DURACION_RETRATO} entrada={12} salida={10} />
    </AbsoluteFill>
  );
};
