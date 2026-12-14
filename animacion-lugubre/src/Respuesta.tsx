import React from "react";
import { AbsoluteFill } from "remotion";
import { PALETA, espiral, fuenteMano } from "./comun";
import { EddaBusto, EddaCabeza, Polilla } from "./lunes/personajes";

// Imagen vertical para responder a comentarios: arriba queda hueco para la pegatina del comentario
export const Respuesta: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETA.noche }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="fondoResp" cx="50%" cy="60%" r="70%">
          <stop offset="0%" stopColor="#4a3a6a" />
          <stop offset="55%" stopColor="#24203a" />
          <stop offset="100%" stopColor="#0b0b14" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#fondoResp)" />
      <circle cx="540" cy="1150" r="520" fill={PALETA.luna} opacity="0.1" />
      <path d={espiral(540, 1150, 3.2, 500)} stroke="#3a3258" strokeWidth="10" fill="none" opacity="0.6" />
      {[[120, 260], [960, 380], [200, 620], [880, 760]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4 + (i % 2) * 3} fill="#d9d4e6" opacity="0.5" />
      ))}
      <text x="540" y="720" textAnchor="middle" fontFamily={fuenteMano} fontSize="58" fill="#d9d4e6" opacity="0.85">Edda responde:</text>
      <g transform="translate(-900 505) scale(1.5)">
        <EddaBusto />
        <EddaCabeza id="resp" cierre={0.5} mx={0} />
      </g>
      <g transform="translate(800 1660) rotate(-12) scale(0.85)">
        <Polilla antena={0.4} />
      </g>
    </svg>
  </AbsoluteFill>
);
