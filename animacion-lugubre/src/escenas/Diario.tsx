import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FiltroHervir, Fundido, PALETA, clamp, fuenteMano, parpadeoVela } from "../comun";

export const DURACION_DIARIO = 115;

// Cada renglón: texto, frames de inicio/fin de escritura y ancho aproximado en px
const RENGLONES = [
  { texto: "Querido diario:", desde: 14, hasta: 36, ancho: 455, y: 0 },
  { texto: "hoy alguien me sonrió.", desde: 40, hasta: 68, ancho: 650, y: 110 },
  { texto: "Lo anoto como síntoma.", desde: 72, hasta: 100, ancho: 650, y: 220 },
];

const MANO_X0 = 360; // posición del texto dentro de la hoja
const MANO_Y0 = 330;

const Dedo: React.FC<{ d: string; grosor?: number }> = ({ d, grosor = 17 }) => (
  <>
    <path d={d} stroke="#000" strokeWidth={grosor + 9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={PALETA.piel} strokeWidth={grosor} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const Una: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={6} fill="#000" />;

const ManoConPluma: React.FC<{ temblor: number }> = ({ temblor }) => (
  <g transform={`rotate(${temblor})`}>
    <defs>
      <pattern id="rayasManga" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width="80" height="80" fill={PALETA.ciruela} />
        <rect width="38" height="80" fill="#0b0a0e" />
      </pattern>
    </defs>
    {/* Manga a rayas que sale de cuadro */}
    <path d="M150,40 L240,-20 L1100,560 L960,760 Z" fill="url(#rayasManga)" stroke="#000" strokeWidth="5" />
    {/* Puño de volantes negro */}
    <path
      d="M150,40 L240,-20 L262,6 L236,20 L262,40 L232,52 L254,74 L222,82 L238,104 L205,104 L210,128 L180,118 Z"
      fill="#0b0a0e"
      stroke="#000"
      strokeWidth="4"
    />
    {/* Muñeca y palma huesudas */}
    <Dedo d="M200,60 L150,30" grosor={44} />
    <ellipse cx="128" cy="18" rx="48" ry="32" transform="rotate(-35 128 18)" fill={PALETA.piel} stroke="#000" strokeWidth="5" />
    {/* Pulgar (por detrás de la pluma) */}
    <Dedo d="M110,40 Q70,30 52,-4 L40,-34" />
    <Una x={40} y={-36} />
    {/* Pluma negra, larga */}
    <path d="M0,0 L120,-260" stroke="#08070a" strokeWidth="5" strokeLinecap="round" />
    <path
      d="M40,-80 C80,-180 90,-300 150,-420 C170,-340 160,-240 120,-150 C110,-120 80,-90 40,-80 Z"
      fill="#141218"
      stroke="#000"
      strokeWidth="3"
    />
    <path d="M60,-110 L140,-380" stroke="#2b2733" strokeWidth="3" />
    {[...Array(7)].map((_, i) => (
      <path key={i} d={`M${70 + i * 11},${-140 - i * 35} l30,-10`} stroke="#2b2733" strokeWidth="2" />
    ))}
    {/* Índice largo sobre la pluma, con nudillo marcado */}
    <Dedo d="M118,-8 L84,-52 L42,-70" />
    <Una x={40} y={-71} />
    {/* Dedos recogidos */}
    <Dedo d="M140,-2 L112,-36 L86,-30" grosor={15} />
    <Una x={84} y={-30} />
    <Dedo d="M156,12 L134,-14 L112,-6" grosor={14} />
    <Dedo d="M168,26 L150,6 L132,14" grosor={13} />
    {/* Nudillos */}
    <path d="M84,-52 m-6,-4 q6,-6 12,0 M112,-36 m-5,-4 q5,-6 10,0" stroke="#7f8197" strokeWidth="3" fill="none" />
  </g>
);

export const Diario: React.FC = () => {
  const frame = useCurrentFrame();
  const luz = parpadeoVela(frame);

  // Renglón activo y progreso de la punta de la pluma
  let puntaX = MANO_X0;
  let puntaY = MANO_Y0;
  let escribiendo = false;
  for (const r of RENGLONES) {
    if (frame >= r.desde) {
      const p = interpolate(frame, [r.desde, r.hasta], [0, 1], clamp);
      puntaX = MANO_X0 + p * r.ancho;
      puntaY = MANO_Y0 + r.y + 40;
      escribiendo = frame <= r.hasta;
    }
  }
  const garabato = escribiendo ? Math.sin(frame * 2.1) * 9 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0a0d" }}>
      {/* Movimiento lento de cámara */}
      <AbsoluteFill
        style={{
          scale: String(interpolate(frame, [0, DURACION_DIARIO], [1.05, 1.15])),
          translate: interpolate(frame, [0, DURACION_DIARIO], ["0px 0px", "-60px -20px"]),
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          <FiltroHervir id="hervir2" fuerza={2.5} />
          <defs>
            <radialGradient id="luzVela2" cx="82%" cy="18%" r="75%">
              <stop offset="0%" stopColor={PALETA.vela} stopOpacity={0.45 * luz} />
              <stop offset="60%" stopColor={PALETA.vela} stopOpacity={0.06} />
              <stop offset="100%" stopColor="#000" stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* Mesa de madera oscura con vetas */}
          <rect width="1920" height="1080" fill="#1a1216" />
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              d={`M0,${i * 80 + 20} C480,${i * 80 + 50} 960,${i * 80 - 10} 1920,${i * 80 + 30}`}
              stroke="#120c10"
              strokeWidth="6"
              fill="none"
            />
          ))}

          <g filter="url(#hervir2)">
            {/* Hoja del diario, ligeramente torcida */}
            <g transform="rotate(-3 960 540)">
              <path
                d="M230,150 L1650,170 L1640,1000 L250,990 Z"
                fill="#d9ceb0"
                stroke="#000"
                strokeWidth="5"
              />
              <path d="M940,160 L945,995" stroke="#a89c7c" strokeWidth="4" />
              {Array.from({ length: 7 }).map((_, i) => (
                <path key={i} d={`M300,${390 + i * 110} L1590,${395 + i * 110}`} stroke="#b7aa88" strokeWidth="2" />
              ))}
              {/* Mancha de tinta */}
              <path d="M1420,820 c30,-20 70,0 60,30 c20,20 -10,50 -40,40 c-30,20 -60,-10 -40,-35 c-20,-20 0,-40 20,-35 Z" fill="#14101a" opacity="0.85" />
              {/* Polilla muerta prensada */}
              <g transform="translate(1440 330) rotate(18)">
                <path d="M0,0 C-60,-50 -110,-20 -90,20 C-70,50 -30,30 0,0 Z" fill="#6d6458" stroke="#2a241e" strokeWidth="3" />
                <path d="M0,0 C60,-50 110,-20 90,20 C70,50 30,30 0,0 Z" fill="#6d6458" stroke="#2a241e" strokeWidth="3" />
                <path d="M0,0 C-40,20 -60,60 -30,70 C-10,60 0,30 0,0 Z" fill="#5a5248" stroke="#2a241e" strokeWidth="3" />
                <path d="M0,0 C40,20 60,60 30,70 C10,60 0,30 0,0 Z" fill="#5a5248" stroke="#2a241e" strokeWidth="3" />
                <ellipse cx="0" cy="14" rx="7" ry="30" fill="#2a241e" />
                <path d="M-3,-14 c-10,-20 -20,-26 -30,-24 M3,-14 c10,-20 20,-26 30,-24" stroke="#2a241e" strokeWidth="2" fill="none" />
                <circle cx="-48" cy="-6" r="9" fill="none" stroke="#3a332b" strokeWidth="3" />
                <circle cx="48" cy="-6" r="9" fill="none" stroke="#3a332b" strokeWidth="3" />
              </g>
            </g>

            {/* Tintero */}
            <g transform="translate(1680 860)">
              <path d="M-70,0 L-60,-90 L60,-90 L70,0 Z" fill="#0f0d14" stroke="#000" strokeWidth="4" />
              <rect x="-30" y="-120" width="60" height="32" fill="#0f0d14" stroke="#000" strokeWidth="4" />
              <path d="M-40,-60 L-36,-20" stroke="#3b3550" strokeWidth="6" strokeLinecap="round" />
            </g>
          </g>

          <rect width="1920" height="1080" fill="url(#luzVela2)" />
        </svg>

        {/* Texto escrito a mano, revelado letra a letra */}
        <AbsoluteFill style={{ rotate: "-3deg" }}>
          {RENGLONES.map((r) => (
            <div
              key={r.texto}
              style={{
                position: "absolute",
                left: MANO_X0,
                top: MANO_Y0 + r.y - 50,
                fontFamily: fuenteMano,
                fontSize: 58,
                color: "#1b1424",
                whiteSpace: "nowrap",
                opacity: frame < r.desde ? 0 : 1,
                clipPath: `inset(-40px ${interpolate(frame, [r.desde, r.hasta], [100, 0], clamp)}% -40px -10px)`,
              }}
            >
              {r.texto}
            </div>
          ))}
        </AbsoluteFill>

        {/* Mano siguiendo la punta */}
        <AbsoluteFill style={{ rotate: "-3deg" }}>
          <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
            <FiltroHervir id="hervir2b" fuerza={2.5} />
            <g filter="url(#hervir2b)" transform={`translate(${puntaX} ${puntaY + garabato * 0.4})`}>
              <ManoConPluma temblor={garabato * 0.3} />
            </g>
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
      <Fundido duracion={DURACION_DIARIO} entrada={10} salida={12} />
    </AbsoluteFill>
  );
};
