import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { fuenteMano, fuenteTitulo } from "../comun";
import { EddaCuerpo } from "../lunes/personajes";

export type PropsFoto = {
  foto: string; x: number; y: number; s: number;
  brazos?: "juntas" | "colgando" | "libro" | "caja";
  texto?: boolean; entrada?: boolean; cierre?: number; luz?: string;
};

export const EddaFoto: React.FC<PropsFoto> = ({ foto, x, y, s, brazos = "juntas", texto = false, entrada = false, cierre = 0.55, luz }) => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Img src={staticFile(`fotos/${foto}`)} style={{ width: 1080, height: 1920, objectFit: "cover" }} />
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="sombraFoto" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.55" />
        </filter>
        <radialGradient id="suelo"><stop offset="0" stopColor="#000" stopOpacity="0.55" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={150 * s} ry={28 * s} fill="url(#suelo)" />
      <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#sombraFoto)">
        <EddaCuerpo id="edFoto" brazos={brazos} cierre={cierre} />
      </g>
      {luz && <rect width="1080" height="1920" fill={luz} opacity="0.12" style={{ mixBlendMode: "soft-light" }} />}
      {entrada && (
        <g transform={`translate(${x + 170 * s} ${y - 300 * s}) rotate(-12)`} filter="url(#sombraFoto)">
          <rect x="-130" y="-60" width="260" height="120" rx="8" fill="#f4f0e6" stroke="#1b1424" strokeWidth="4" />
          <path d="M70,-60 L70,60" stroke="#1b1424" strokeWidth="3" strokeDasharray="8 6" />
          <text x="-115" y="-15" fontFamily={fuenteTitulo} fontWeight="700" fontSize="27" fill="#1b1424">MARILYN</text>
          <text x="-115" y="20" fontFamily={fuenteTitulo} fontWeight="700" fontSize="27" fill="#1b1424">MANSON</text>
          <text x="-115" y="48" fontFamily={fuenteMano} fontSize="20" fill="#8a2a3a">pista · 2026</text>
          <text x="105" y="8" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="22" fill="#1b1424" transform="rotate(90 105 0)">Nº 666</text>
        </g>
      )}
    </svg>
    {texto && (
      <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", color: "#fff", fontFamily: "Helvetica, Arial, sans-serif", fontSize: 46, lineHeight: 1.3, fontWeight: 500, textShadow: "0 2px 8px rgba(0,0,0,.8)" }}>
        “Ha sido un año aburrido”<br />Yo un día cualquiera del 2026:
      </div>
    )}
  </AbsoluteFill>
);
