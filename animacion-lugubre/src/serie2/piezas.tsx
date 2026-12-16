import React from "react";
import { interpolate } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { PapelPintado } from "../lunes/escenas";
import { Dedo } from "../lunes/personajes";
import { Adulto } from "../notas/escenas13";

export const sale = (t: number) => 1 - (1 - t) ** 3;
export const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
export const entre = (g: number, a: number, b: number) => g >= a && g < b;

// Bocadillo de diálogo (k = escala 0..1)
export const Bocadillo: React.FC<{ x: number; y: number; w: number; k: number; children: React.ReactNode; fs?: number; oscuro?: boolean }> = ({ x, y, w, k, children, fs = 36, oscuro = false }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-60" width={w} height="110" rx="24" fill={oscuro ? "#1b1424" : "#f4efe0"} stroke={oscuro ? "#e9e4d4" : "#000"} strokeWidth="5" />
      <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill={oscuro ? "#e9e4d4" : "#1b1424"}>{children}</text>
    </g>
  );

// Cartel rectangular con texto de título
export const Cartel: React.FC<{ x: number; y: number; w: number; k: number; texto: string; fs?: number; fondo?: string; color?: string; r?: number; h?: number }> = ({
  x, y, w, k, texto, fs = 54, fondo = "#f4efe0", color = "#1b1424", r = -2, h = 130,
}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fondo} stroke="#000" strokeWidth="6" />
      <text y={fs * 0.35} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize={fs} fill={color}>{texto}</text>
    </g>
  );

// Texto a mano flotante
export const Nota: React.FC<{ x: number; y: number; k: number; children: React.ReactNode; fs?: number; color?: string }> = ({ x, y, k, children, fs = 40, color = "#e9e4d4" }) =>
  k <= 0 ? null : (
    <text x={x} y={y} textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill={color} opacity={k}>{children}</text>
  );

export const Cuarto: React.FC = () => (
  <g>
    <PapelPintado />
    <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
  </g>
);

export const Cielo: React.FC<{ dia?: boolean; suelo?: string }> = ({ dia = false, suelo = "#3a3a3e" }) => (
  <g>
    <rect width="1080" height="1920" fill={dia ? "#9aa8b4" : "#141428"} />
    {!dia && Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 71) % 700} r="3" fill="#f4efe0" opacity="0.6" />)}
    {dia && [[200, 300], [760, 220]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="140" ry="40" fill="#c4ccd4" />)}
    <rect x="-20" y="1650" width="1120" height="300" fill={suelo} />
  </g>
);

// Coche fúnebre de perfil, mirando a la derecha. Ruedas en y=0, ~900 de largo.
export const CocheFunebre: React.FC<{ rueda?: number; ventanilla?: number; conductor?: React.ReactNode }> = ({ rueda = 0, ventanilla = 0, conductor }) => (
  <g>
    <path d="M-460,-60 L-460,-300 L120,-300 L250,-180 L440,-160 C460,-150 470,-120 470,-60 L-460,-60 Z" fill="#0d0c12" stroke="#000" strokeWidth="6" />
    <path d="M-430,-280 L-20,-280 L-20,-180 L-430,-180 Z" fill="#3a3448" stroke="#000" strokeWidth="4" />
    {[-380, -240, -100].map((x) => <path key={x} d={`M${x},-270 C${x + 30},-230 ${x + 30},-210 ${x},-190`} stroke="#8a7a9a" strokeWidth="5" fill="none" />)}
    <g>
      <path d="M10,-280 L110,-280 L220,-180 L10,-180 Z" fill="#6a7484" stroke="#000" strokeWidth="4" />
      {conductor}
      <path d={`M10,-280 L110,-280 L220,-180 L10,-180 Z`} fill="#6a7484" stroke="#000" strokeWidth="4" opacity={1 - ventanilla} />
    </g>
    <rect x="440" y="-130" width="30" height="24" fill="#f2d890" />
    <path d="M-460,-60 L470,-60" stroke="#c9b04a" strokeWidth="6" />
    {[-300, 300].map((x) => (
      <g key={x} transform={`translate(${x} -40) rotate(${rueda})`}>
        <circle r="70" fill="#141418" stroke="#000" strokeWidth="6" />
        <circle r="30" fill="#8a8a94" />
        <path d="M-30,0 L30,0 M0,-30 L0,30" stroke="#141418" strokeWidth="6" />
      </g>
    ))}
  </g>
);

// Guardia civil (pies en 0)
export const Guardia: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba" | "papel"; cierre?: number }> = ({ frame, boca = "linea", brazos = "abajo", cierre }) => (
  <Adulto id="guardia" frame={frame} ropa="#4a5a3a" pantalon="#4a5a3a" boca={boca} brazos={brazos} cierre={cierre}
    pelo={<g>
      <path d="M-110,-60 C-110,-150 110,-150 110,-60 Z" fill="#0d0c12" stroke="#000" strokeWidth="5" />
      <path d="M-70,-140 C-60,-200 60,-200 70,-140 Z" fill="#0d0c12" stroke="#000" strokeWidth="5" />
      <rect x="-120" y="-66" width="240" height="18" rx="6" fill="#0d0c12" />
    </g>}
    extra={<path d="M-30,40 C-15,30 15,30 30,40" stroke="#3a2a1a" strokeWidth="10" fill="none" />} />
);

// León (pies en 0, mira a la izquierda), ~360 alto
export const Leon: React.FC<{ frame: number; cierre?: number; susto?: number; hembra?: boolean; bostezo?: number }> = ({ frame, cierre = 0.3, susto = 0, hembra = false, bostezo = 0 }) => (
  <g>
    <path d="M-60,-120 C-60,-220 260,-230 280,-120 L280,0 L230,0 L220,-70 L20,-70 L0,0 L-50,0 Z" fill="#c8963a" stroke="#000" strokeWidth="6" />
    <path d={`M280,-150 C340,-170 360,-120 ${350 + Math.sin(frame * 0.1) * 8},-60`} stroke="#000" strokeWidth="10" fill="none" />
    <g transform={`translate(-60 -200) rotate(${susto * 15})`}>
      {!hembra && <circle r="130" fill="#7a4a1a" stroke="#000" strokeWidth="6" />}
      {!hembra && Array.from({ length: 14 }).map((_, i) => (
        <path key={i} transform={`rotate(${i * 25.7})`} d="M0,-115 L22,-150 L-18,-140 Z" fill="#7a4a1a" stroke="#000" strokeWidth="3" />
      ))}
      <ellipse rx="85" ry="90" fill="#d8a64a" stroke="#000" strokeWidth="6" />
      <circle cx="-62" cy="-70" r="22" fill="#d8a64a" stroke="#000" strokeWidth="5" />
      <circle cx="62" cy="-70" r="22" fill="#d8a64a" stroke="#000" strokeWidth="5" />
      {[-32, 32].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="-15" rx="18" ry={18 * (1 - cierre) + 2 + susto * 6} fill="#f2e6a0" stroke="#000" strokeWidth="4" />
          <circle cx={x - 6} cy="-14" r={5 + susto * 2} fill="#000" />
        </g>
      ))}
      <path d="M-18,22 L18,22 L0,40 Z" fill="#3a2010" />
      {bostezo > 0 ? <ellipse cx="0" cy="62" rx="26" ry={30 * bostezo} fill="#6a1a1a" stroke="#000" strokeWidth="4" /> : <path d="M0,40 L0,55 M-20,60 Q0,70 20,60" stroke="#000" strokeWidth="4" fill="none" />}
    </g>
  </g>
);

// Murciélago colgado boca abajo (punto de agarre en 0)
export const MurcielagoColgado: React.FC<{ s?: number; respira?: number }> = ({ s = 1, respira = 0 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-8,0 L-8,20 M8,0 L8,20" stroke="#050507" strokeWidth="5" />
    <ellipse cx="0" cy={70 + respira * 2} rx={38 + respira} ry="60" fill="#14121a" stroke="#000" strokeWidth="4" />
    <path d="M-38,40 C-60,80 -50,120 -20,130 L0,110 L20,130 C50,120 60,80 38,40 Z" fill="#1e1a26" stroke="#000" strokeWidth="3" />
    <path d="M-20,150 L-28,125 L-8,138 Z M20,150 L28,125 L8,138 Z" fill="#14121a" />
    <path d="M-14,118 L14,118" stroke="#3a3448" strokeWidth="4" />
  </g>
);

// Órgano de tubos (base en 0, ~900 ancho)
export const Organo: React.FC<{ brillo?: number; sabana?: number }> = ({ brillo = 0, sabana = 0 }) => (
  <g>
    {Array.from({ length: 13 }).map((_, i) => {
      const h = 520 + Math.abs(6 - i) * -40 + 240;
      return <rect key={i} x={-390 + i * 60} y={-420 - h} width="44" height={h} rx="20" fill={brillo > 0 ? `rgb(${200 + brillo * 40},${170 + brillo * 40},${90 + brillo * 40})` : "#c9b04a"} stroke="#000" strokeWidth="5" />;
    })}
    <rect x="-440" y="-440" width="880" height="440" fill="#4a2a1a" stroke="#000" strokeWidth="7" />
    <rect x="-360" y="-330" width="720" height="70" fill="#f4efe0" stroke="#000" strokeWidth="4" />
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-345 + i * 50} y="-330" width="20" height="42" fill="#0d0c12" />)}
    {sabana > 0 && (
      <path opacity={sabana} d="M-470,0 L-460,-700 C-300,-1200 300,-1200 460,-700 L470,0 Z" fill="#e8e4dc" stroke="#000" strokeWidth="6" />
    )}
  </g>
);

// Emily, la alumna inglesa (pies en 0, escala de niña ~0.55 la de Adulto)
export const Emily: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; unas?: boolean; brazos?: "abajo" | "arriba" | "papel"; cierre?: number }> = ({ frame, boca = "sonrisa", unas = false, brazos = "abajo", cierre }) => (
  <Adulto id="emily" frame={frame} ropa="#3a6aaa" pantalon="#8a2a3a" boca={boca} brazos={brazos} cierre={cierre} piel="#f6dcc8"
    pelo={<g>
      <path d="M-105,-20 C-115,-150 115,-150 105,-20 C70,-90 -70,-90 -105,-20 Z" fill="#c8542a" stroke="#000" strokeWidth="5" />
      <path d="M-100,-10 C-130,30 -140,80 -120,120 L-95,100 C-105,60 -100,20 -90,0 Z M100,-10 C130,30 140,80 120,120 L95,100 C105,60 100,20 90,0 Z" fill="#c8542a" stroke="#000" strokeWidth="4" />
    </g>}
    extra={<g>
      {[-50, -30, 30, 50].map((x, i) => <circle key={i} cx={x} cy={28 + (i % 2) * 8} r="4" fill="#b8642a" />)}
      {unas && <circle cx="0" cy="-400" r="0" />}
    </g>} />
);

export const Ataud: React.FC<{ color?: string; s?: number; abierto?: boolean; children?: React.ReactNode }> = ({ color = "#6a3a1e", s = 1, abierto = false, children }) => (
  <g transform={`scale(${s})`}>
    <path d="M-300,-20 L-340,-120 L-260,-200 L300,-200 L340,-110 L300,-20 Z" fill={abierto ? "#efe9f2" : color} stroke="#000" strokeWidth="6" />
    {children}
    {abierto && <path d="M-300,-20 L-330,-90 L330,-90 L300,-20 Z" fill={color} stroke="#000" strokeWidth="6" />}
    <rect x="-310" y="-20" width="620" height="20" fill="#2b1f1a" />
    {[-200, 200].map((x) => <rect key={x} x={x - 30} y="-70" width="60" height="18" rx="6" fill="#c9b04a" stroke="#000" strokeWidth="3" />)}
  </g>
);

// Mano alzada sencilla
export const BrazoAlto: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <Dedo d={`M${x},${y} C${x + 30},${y - 80} ${x + 40},${y - 160} ${x + 30},${y - 230}`} grosor={22} color={color} />
);
