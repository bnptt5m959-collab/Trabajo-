import React from "react";
import { AbsoluteFill } from "remotion";
import { PALETA, espiral, fuenteTitulo, parpadeoVela } from "./comun";
import { EddaBusto, EddaCabeza, Polilla, Vela } from "./lunes/personajes";

// Banner de cuadrícula: 3 publicaciones de 1080x1920 que juntas forman una imagen.
// TikTok recorta ~240 px arriba y abajo en la cuadrícula: lo importante va entre y=240 y y=1680.
export const BannerTikTok: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETA.noche }}>
    <svg width="100%" height="100%" viewBox="0 0 3240 1920">
      <defs>
        <radialGradient id="cieloT" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#3a3757" />
          <stop offset="55%" stopColor={PALETA.indigo} />
          <stop offset="100%" stopColor={PALETA.noche} />
        </radialGradient>
      </defs>
      <rect width="3240" height="1920" fill="url(#cieloT)" />
      {Array.from({ length: 90 }).map((_, i) => (
        <circle key={i} cx={(i * 397) % 3240} cy={(i * 211) % 1920} r={2 + (i % 3)} fill="#cfcbe6" opacity={0.2 + (i % 4) * 0.12} />
      ))}
      {/* Luna gigante en la publicación central */}
      <circle cx="1620" cy="820" r="470" fill={PALETA.luna} />
      <path d={espiral(1680, 760, 2.4, 160)} stroke="#d4cdb3" strokeWidth="8" fill="none" />
      {/* Suelo */}
      <path d="M0,1500 C800,1440 2400,1540 3240,1470 L3240,1920 L0,1920 Z" fill="#0e0d15" />
      {/* Árbol retorcido (izquierda) */}
      <g stroke="#050507" strokeLinecap="round" fill="none">
        <path d="M300,1560 C320,1320 260,1200 300,1050 C330,950 280,880 300,780" strokeWidth="46" />
        <path d="M300,840 C380,800 410,730 490,710" strokeWidth="16" />
        <path d={espiral(500, 700, 1.4, 26)} strokeWidth="8" />
        <path d="M300,820 C220,780 180,710 110,700" strokeWidth="14" />
        <path d={espiral(104, 690, 1.3, 22, -1)} strokeWidth="7" />
      </g>
      {/* Casa torcida (derecha) */}
      <g transform="translate(2950 1520) rotate(-5) scale(0.9)">
        <path d="M-100,0 L-90,-340 L90,-350 L105,0 Z" fill="#141320" stroke="#000" strokeWidth="6" />
        <path d="M-110,-330 L0,-560 L112,-340 Z" fill="#0c0b12" stroke="#000" strokeWidth="6" />
        <path d="M-30,-200 L20,-204 L24,-128 L-28,-124 Z" fill={PALETA.vela} stroke="#2c2a40" strokeWidth="4" />
      </g>
      {/* Título repartido: DIARIO | Edda | DE EDDA */}
      <text x="540" y="660" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="250" fill="#ece6cf" stroke="#000" strokeWidth="14" paintOrder="stroke fill">Diario</text>
      <text x="2700" y="660" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="250" fill="#ece6cf" stroke="#000" strokeWidth="14" paintOrder="stroke fill">de Edda</text>
      <text x="540" y="1640" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="88" fill="#c8a6ff" stroke="#000" strokeWidth="7" paintOrder="stroke fill">Una niña. Un diario.</text>
      <text x="2700" y="1640" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="88" fill="#c8a6ff" stroke="#000" strokeWidth="7" paintOrder="stroke fill">Ninguna alegría.</text>
      {/* Edda en el centro */}
      <g transform="translate(320 330) scale(1.35)">
        <EddaBusto />
        <EddaCabeza id="bannerT" cierre={0.38} />
      </g>
      <g transform="translate(2040 1680) scale(1.1)">
        <Vela luz={parpadeoVela(5)} alto={260} />
      </g>
      <g transform="translate(1250 420) rotate(-18) scale(1.1)">
        <Polilla />
      </g>
    </svg>
  </AbsoluteFill>
);
