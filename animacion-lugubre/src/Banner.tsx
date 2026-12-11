import React from "react";
import { AbsoluteFill } from "remotion";
import { PALETA, espiral, fuenteTitulo, parpadeoVela } from "./comun";
import { EddaBusto, EddaCabeza, Polilla, Vela } from "./lunes/personajes";

// Banner de YouTube 2560x1440. La zona segura (visible en todos los dispositivos)
// es el rectángulo central de 1546x423: x 507-2053, y 508-931.
export const Banner: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETA.noche }}>
    <svg width="100%" height="100%" viewBox="0 0 2560 1440">
      <defs>
        <radialGradient id="cieloB" cx="62%" cy="45%" r="70%">
          <stop offset="0%" stopColor="#3a3757" />
          <stop offset="50%" stopColor={PALETA.indigo} />
          <stop offset="100%" stopColor={PALETA.noche} />
        </radialGradient>
        <clipPath id="recorteEdda">
          <rect x="0" y="0" width="2560" height="960" />
        </clipPath>
      </defs>
      <rect width="2560" height="1440" fill="url(#cieloB)" />
      {Array.from({ length: 70 }).map((_, i) => (
        <circle key={i} cx={(i * 397) % 2560} cy={(i * 211) % 1440} r={1.5 + (i % 3)} fill="#cfcbe6" opacity={0.2 + (i % 4) * 0.12} />
      ))}
      {/* Luna con espiral detrás de Edda */}
      <circle cx="1720" cy="720" r="300" fill={PALETA.luna} opacity="0.95" />
      <path d={espiral(1760, 690, 2.4, 110)} stroke="#d4cdb3" strokeWidth="7" fill="none" />
      {/* Colina en espiral y casa torcida a la derecha */}
      <path d="M1900,1440 C2000,1000 2250,900 2560,880 L2560,1440 Z" fill="#0e0d15" />
      <path d={espiral(2300, 1100, 2.4, 110, -1)} stroke="#24223a" strokeWidth="9" fill="none" />
      <g transform="translate(2150 930) rotate(-5) scale(0.55)">
        <path d="M-100,0 L-90,-340 L90,-350 L105,0 Z" fill="#141320" stroke="#000" strokeWidth="6" />
        <path d="M-110,-330 L0,-520 L112,-340 Z" fill="#0c0b12" stroke="#000" strokeWidth="6" />
        <path d="M-30,-200 L20,-204 L24,-128 L-28,-124 Z" fill={PALETA.vela} stroke="#2c2a40" strokeWidth="4" />
      </g>
      {/* Árbol retorcido a la izquierda */}
      <g stroke="#050507" strokeLinecap="round" fill="none">
        <path d="M260,1440 C280,1200 220,1100 260,960 C290,860 240,800 260,700" strokeWidth="40" />
        <path d="M260,760 C330,720 360,660 430,640" strokeWidth="14" />
        <path d={espiral(440, 630, 1.4, 24)} strokeWidth="7" />
        <path d="M260,740 C190,700 150,640 90,630" strokeWidth="12" />
        <path d={espiral(84, 620, 1.3, 20, -1)} strokeWidth="6" />
      </g>
      {/* Título */}
      <text x="560" y="700" fontFamily={fuenteTitulo} fontWeight="700" fontSize="170" fill="#ece6cf" stroke="#000" strokeWidth="10" paintOrder="stroke fill">
        Diario de Edda
      </text>
      <text x="570" y="830" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#c8a6ff" stroke="#000" strokeWidth="6" paintOrder="stroke fill">
        Una niña. Un diario. Ninguna alegría.
      </text>
      <text x="570" y="905" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#9a94b4">
        Nuevo episodio cada semana
      </text>
      {/* Edda asomando por abajo */}
      <g clipPath="url(#recorteEdda)">
        <g transform="translate(1030 400) scale(0.72)">
          <EddaBusto />
          <EddaCabeza id="banner" cierre={0.38} mx={-14} />
        </g>
      </g>
      <rect x="1500" y="955" width="440" height="10" fill="#000" opacity="0" />
      <g transform="translate(2010 930) scale(0.7)">
        <Vela luz={parpadeoVela(3)} alto={200} />
      </g>
      <g transform="translate(1520 470) rotate(-18) scale(0.6)">
        <Polilla />
      </g>
      {/* Niebla baja */}
      <rect x="0" y="930" width="2560" height="510" fill="#0b0b14" opacity="0.85" />
    </svg>
  </AbsoluteFill>
);
