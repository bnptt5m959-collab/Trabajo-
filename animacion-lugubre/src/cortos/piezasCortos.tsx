import React from "react";
import { fuenteTitulo, fuenteMano } from "../comun";
import { aparece } from "../serie2/piezas";

// Fondo degradado estilo «resumen del año»
export const FondoResumen: React.FC<{ id: string; c1: string; c2: string; frame: number }> = ({ id, c1, c2, frame }) => (
  <g>
    <defs>
      <linearGradient id={`fr${id}`} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor={c1} />
        <stop offset="1" stopColor={c2} />
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill={`url(#fr${id})`} />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={(i * 330 + frame * (0.6 + i * 0.2)) % 1400 - 150} cy={300 + i * 420} r={180 + i * 40} fill="#ffffff" opacity="0.04" />
    ))}
  </g>
);

// Ficha: etiqueta pequeña arriba + valor grande
export const Ficha: React.FC<{ g: number; etiqueta: string; aE: number; valor: string; aV: number; fs?: number; y?: number; color?: string; yE?: number }> = ({
  g, etiqueta, aE, valor, aV, fs = 120, y = 520, color = "#f4f0e6", yE,
}) => {
  const k = aparece(g, aV);
  return (
    <g>
      <text x="540" y={yE ?? y - 170} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#c8b8d8" letterSpacing="4" opacity={aparece(g, aE)}>{etiqueta}</text>
      <g transform={`translate(540 ${y}) scale(${0.85 + 0.15 * k})`} opacity={k}>
        <text textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize={fs} fill={color} stroke="#000" strokeWidth="10" paintOrder="stroke fill">{valor}</text>
      </g>
    </g>
  );
};

export const Subnota: React.FC<{ g: number; a: number; y: number; texto: string; fs?: number }> = ({ g, a, y, texto, fs = 48 }) => (
  <text x="540" y={y} textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill="#e9e4d4" opacity={aparece(g, a)}>{texto}</text>
);

export const Confeti: React.FC<{ frame: number; n?: number; colores?: string[] }> = ({ frame, n = 40, colores = ["#f27ab8", "#f2d04a", "#4ac8e8", "#7ac05a", "#e84a4a"] }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i * 97) % 1080;
      const y = ((frame * (3 + (i % 5)) + i * 211) % 2100) - 100;
      return <rect key={i} x={x} y={y} width="18" height="10" fill={colores[i % colores.length]} transform={`rotate(${frame * 6 + i * 30} ${x + 9} ${y + 5})`} />;
    })}
  </g>
);
