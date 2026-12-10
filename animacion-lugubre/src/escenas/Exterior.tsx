import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FiltroHervir, Fundido, PALETA, clamp, espiral, parpadeoVela } from "../comun";

export const DURACION_EXTERIOR = 110;

const Murcielago: React.FC<{ x: number; y: number; s: number; fase: number }> = ({
  x,
  y,
  s,
  fase,
}) => {
  const frame = useCurrentFrame();
  const aleteo = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.55 + fase));
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * aleteo})`}>
      <path
        d="M0,0 C-10,-14 -28,-16 -44,-6 C-36,-6 -32,0 -34,6 C-26,0 -18,2 -14,8 C-10,2 -4,2 0,6 C4,2 10,2 14,8 C18,2 26,0 34,6 C32,0 36,-6 44,-6 C28,-16 10,-14 0,0 Z"
        fill="#050507"
      />
    </g>
  );
};

export const Exterior: React.FC = () => {
  const frame = useCurrentFrame();
  const luz = parpadeoVela(frame);

  // Acercamiento lento hacia la ventana encendida
  const zoom = interpolate(frame, [0, DURACION_EXTERIOR], [1, 1.75], {
    ...clamp,
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETA.noche }}>
      <AbsoluteFill style={{ scale: String(zoom), transformOrigin: "1062px 470px" }}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          <FiltroHervir id="hervir1" />
          <defs>
            <radialGradient id="cielo" cx="70%" cy="30%" r="80%">
              <stop offset="0%" stopColor="#3a3757" />
              <stop offset="45%" stopColor={PALETA.indigo} />
              <stop offset="100%" stopColor={PALETA.noche} />
            </radialGradient>
            <radialGradient id="halo" cx="50%" cy="50%" r="50%">
              <stop offset="40%" stopColor="#ece6cf" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ece6cf" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ventanaLuz" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={PALETA.vela} stopOpacity="0.55" />
              <stop offset="100%" stopColor={PALETA.vela} stopOpacity="0" />
            </radialGradient>
            <filter id="niebla">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>

          <rect width="1920" height="1080" fill="url(#cielo)" />

          {/* Estrellas */}
          {Array.from({ length: 40 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 397) % 1920}
              cy={(i * 211) % 520}
              r={1 + (i % 3) * 0.6}
              fill="#cfcbe6"
              opacity={0.25 + 0.35 * Math.abs(Math.sin(frame * 0.07 + i))}
            />
          ))}

          {/* Luna enorme */}
          <circle cx="1420" cy="300" r="330" fill="url(#halo)" />
          <g filter="url(#hervir1)">
            <circle cx="1420" cy="300" r="200" fill={PALETA.luna} />
            <path d={espiral(1470, 260, 2.2, 70)} stroke="#d4cdb3" strokeWidth="5" fill="none" />
            <circle cx="1360" cy="370" r="22" fill="#d8d1b8" />
          </g>

          {/* Nubes alargadas que cruzan la luna */}
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={interpolate(frame, [0, DURACION_EXTERIOR], [900 + i * 260, 1150 + i * 220])}
              y={250 + i * 55}
              width={420 - i * 60}
              height={10 + i * 3}
              rx={8}
              fill="#1b1a2c"
              opacity={0.85}
            />
          ))}

          <g filter="url(#hervir1)">
            {/* Colinas del fondo */}
            <path
              d="M0,820 C240,700 420,760 620,720 C820,680 980,760 1200,730 C1460,690 1700,760 1920,700 L1920,1080 L0,1080 Z"
              fill="#15141f"
            />

            {/* Colina en espiral con camino */}
            <path
              d="M0,1080 L0,900 C200,880 380,760 640,700 C820,660 900,640 980,620 C1080,600 1180,640 1220,700 C1260,760 1380,880 1560,920 C1720,950 1860,960 1920,960 L1920,1080 Z"
              fill="#0e0d15"
            />
            <path
              d={espiral(1320, 860, 2.6, 120, -1)}
              stroke="#24223a"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M640,1080 C700,980 760,900 860,840 C930,800 960,720 1010,660"
              stroke="#24223a"
              strokeWidth="14"
              fill="none"
              strokeDasharray="30 22"
            />

            {/* Casa torcida y espigada */}
            <g transform="rotate(-4 1060 620)">
              <path d="M960,640 L970,300 L1150,290 L1165,640 Z" fill="#141320" stroke="#000" strokeWidth="4" />
              <path d="M950,310 L1060,120 L1172,300 Z" fill="#0c0b12" stroke="#000" strokeWidth="4" />
              {/* Torre torcida */}
              <path d="M1110,300 L1112,170 C1112,150 1160,150 1162,170 L1160,300 Z" fill="#11101a" stroke="#000" strokeWidth="4" />
              <path d="M1104,175 C1120,120 1130,70 1172,20 C1160,80 1170,130 1168,175 Z" fill="#0a0910" stroke="#000" strokeWidth="4" />
              <path d="M1172,20 C1190,10 1198,26 1186,34" stroke="#000" strokeWidth="4" fill="none" />
              {/* Ventanas apagadas */}
              <path d="M990,360 L1030,356 L1032,420 L992,424 Z" fill="#0a0a0f" stroke="#2c2a40" strokeWidth="3" />
              <path d="M1080,520 L1120,518 L1122,580 L1082,584 Z" fill="#0a0a0f" stroke="#2c2a40" strokeWidth="3" />
              {/* Ventana encendida (la de Edda) */}
              <circle cx="1065" cy="475" r={110 * luz} fill="url(#ventanaLuz)" />
              <path
                d="M1040,440 L1090,436 L1094,512 L1042,516 Z"
                fill={PALETA.vela}
                opacity={0.55 + 0.45 * luz}
                stroke="#2c2a40"
                strokeWidth="3"
              />
              <path d="M1066,438 L1068,514 M1041,476 L1092,474" stroke="#3a2a1c" strokeWidth="3" />
              {/* Silueta en la ventana */}
              <path d="M1058,516 C1056,494 1060,480 1068,478 C1078,480 1082,494 1080,516 Z" fill="#1a120c" />
              <circle cx="1069" cy="470" r="9" fill="#1a120c" />
              {/* Puerta */}
              <path d="M1010,640 L1012,570 C1012,548 1052,548 1054,570 L1056,640 Z" fill="#07070b" stroke="#2c2a40" strokeWidth="3" />
            </g>

            {/* Árbol retorcido */}
            <g stroke="#050507" strokeLinecap="round" fill="none">
              <path d="M300,1080 C320,950 260,880 300,780 C330,700 280,640 300,560" strokeWidth="38" />
              <path d="M300,600 C360,560 380,500 450,480 C500,466 520,420 500,390" strokeWidth="14" />
              <path d={espiral(500, 380, 1.4, 22)} strokeWidth="7" />
              <path d="M300,580 C240,540 200,480 140,470 C100,462 80,420 100,390" strokeWidth="12" />
              <path d={espiral(100, 380, 1.3, 18, -1)} strokeWidth="6" />
              <path d="M300,560 C300,480 330,430 310,370 C296,330 320,300 340,290" strokeWidth="10" />
              <path d={espiral(352, 288, 1.2, 14)} strokeWidth="5" />
              <path d="M310,700 C380,690 420,650 470,660" strokeWidth="9" />
              <path d="M290,760 C230,740 200,700 160,710" strokeWidth="8" />
            </g>
          </g>

          {/* Murciélagos */}
          {[0, 1, 2, 3].map((i) => (
            <Murcielago
              key={i}
              x={interpolate(frame, [0, DURACION_EXTERIOR], [1500 + i * 70, 400 + i * 140])}
              y={180 + i * 45 + Math.sin(frame * 0.12 + i) * 25}
              s={0.9 - i * 0.12}
              fase={i * 1.3}
            />
          ))}

          {/* Niebla baja */}
          <g filter="url(#niebla)" opacity={0.5}>
            {[0, 1, 2, 3].map((i) => (
              <ellipse
                key={i}
                cx={interpolate(frame, [0, DURACION_EXTERIOR], [i * 520 - 100, i * 520 + 80])}
                cy={940 + (i % 2) * 50}
                rx={360}
                ry={55}
                fill="#7b7898"
              />
            ))}
          </g>
        </svg>
      </AbsoluteFill>
      <Fundido duracion={DURACION_EXTERIOR} entrada={18} salida={14} />
    </AbsoluteFill>
  );
};
