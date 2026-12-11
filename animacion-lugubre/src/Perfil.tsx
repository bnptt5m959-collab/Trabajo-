import React from "react";
import { AbsoluteFill } from "remotion";
import { PALETA, espiral } from "./comun";
import { EddaBusto, EddaCabeza, Polilla } from "./lunes/personajes";

// Foto de perfil cuadrada; TikTok la recorta en círculo, así que todo lo importante va centrado
export const Perfil: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETA.noche }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1080">
      <defs>
        <radialGradient id="fondoPerfil" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#4a3a6a" />
          <stop offset="55%" stopColor="#24203a" />
          <stop offset="100%" stopColor="#0b0b14" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1080" fill="url(#fondoPerfil)" />
      <circle cx="540" cy="430" r="400" fill={PALETA.luna} opacity="0.13" />
      <path d={espiral(540, 430, 3.2, 380)} stroke="#3a3258" strokeWidth="10" fill="none" opacity="0.7" />
      <g transform="translate(-612 -10) scale(1.2)">
        <EddaBusto />
        <EddaCabeza id="perfil" cierre={0.38} />
      </g>
      <g transform="translate(850 230) rotate(20) scale(0.75)">
        <Polilla />
      </g>
    </svg>
  </AbsoluteFill>
);
