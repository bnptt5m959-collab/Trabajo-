import React from "react";
import { fuenteMano, fuenteTitulo } from "../comun";
import { Gato } from "../lunes/personajes";
import { Adulto } from "../notas/escenas13";

export type Boca = "o" | "linea" | "sonrisa" | "nervios";
export type Brazos = "abajo" | "arriba" | "papel";
export const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;
export const COLORES = ["#e8a03a", "#4a9ae8", "#e84a6a", "#5ac85a", "#c86ae8", "#f2d04a"];
const peloCorto = (c: string) => <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={c} stroke="#000" strokeWidth="5" />;

// Niño genérico (pies en 0, escala s)
export const Nino: React.FC<{ i: number; frame: number; boca?: Boca; brazos?: Brazos; s?: number; cierre?: number; llora?: boolean }> = ({ i, frame, boca = "sonrisa", brazos = "abajo", s = 0.5, cierre, llora = false }) => (
  <g transform={`scale(${s})`}>
    <Adulto id={`nino3${i}`} frame={frame} ropa={COLORES[i % 6]} boca={boca} brazos={brazos} cierre={cierre}
      pelo={peloCorto(["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i % 4])}
      extra={llora ? <g>{[-40, 40].map((x, k) => <ellipse key={x} cx={x} cy={30 + ((frame * 5 + k * 25) % 90)} rx="9" ry="13" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}</g> : undefined} />
  </g>
);

export const Lucia: React.FC<{ frame: number; boca?: Boca; brazos?: Brazos; s?: number; cierre?: number }> = ({ frame, boca = "sonrisa", brazos = "abajo", s = 0.55, cierre }) => (
  <g transform={`scale(${s})`}>
    <Adulto id="lucia3" frame={frame} ropa="#f27ab8" pantalon="#f4efe0" boca={boca} brazos={brazos} piel="#f6dcc8" cierre={cierre}
      pelo={<g>
        <path d="M-105,-20 C-115,-150 115,-150 105,-20 C70,-90 -70,-90 -105,-20 Z" fill="#f2d070" stroke="#000" strokeWidth="5" />
        <path d="M-105,-40 C-170,-40 -190,40 -160,90 L-120,40 Z M105,-40 C170,-40 190,40 160,90 L120,40 Z" fill="#f2d070" stroke="#000" strokeWidth="5" />
      </g>}
      extra={<g>{[-60, 30, 70, -20].map((x, i) => <circle key={i} cx={x} cy={-90 + (i % 2) * 30} r="5" fill="#fff6a0" />)}</g>} />
  </g>
);

export const Marcos: React.FC<{ frame: number; boca?: Boca; brazos?: Brazos; s?: number; cierre?: number }> = ({ frame, boca = "sonrisa", brazos = "abajo", s = 0.55, cierre }) => (
  <g transform={`scale(${s})`}>
    <Adulto id="marcos3" frame={frame} ropa="#5ac85a" pantalon="#3a4a8a" boca={boca} brazos={brazos} cierre={cierre}
      pelo={<g>{peloCorto("#6a3a22")}<path d="M-60,-110 L-40,-150 L-10,-115 L20,-155 L40,-112 L70,-140 L70,-100" fill="#6a3a22" stroke="#000" strokeWidth="4" /></g>} />
  </g>
);

export const Profe: React.FC<{ frame: number; boca?: Boca; brazos?: Brazos; cierre?: number }> = ({ frame, boca = "sonrisa", brazos = "abajo", cierre }) => (
  <Adulto id="profe3" frame={frame} ropa="#3a8a7a" pantalon="#2a2a3a" boca={boca} brazos={brazos} cierre={cierre}
    pelo={<path d="M-110,-10 C-130,-160 130,-160 110,-10 C130,60 120,120 100,140 L80,40 C60,-60 -60,-60 -80,40 L-100,140 C-120,120 -130,60 -110,-10 Z" fill="#8a3a5a" stroke="#000" strokeWidth="5" />}
    extra={<g><circle cx="-40" cy="-10" r="38" fill="none" stroke="#c8542a" strokeWidth="6" /><circle cx="40" cy="-10" r="38" fill="none" stroke="#c8542a" strokeWidth="6" /></g>} />
);

export const Conserje: React.FC<{ frame: number; boca?: Boca; llora?: boolean }> = ({ frame, boca = "o", llora = false }) => (
  <Adulto id="conserje3" frame={frame} ropa="#5a6a8a" pantalon="#3a3a4a" boca={boca} cierre={llora ? 0.6 : 0}
    pelo={<path d="M-105,-30 C-100,-80 -80,-100 -60,-90 M105,-30 C100,-80 80,-100 60,-90" stroke="#8a8a8a" strokeWidth="14" fill="none" />}
    extra={<g>
      <path d="M-50,35 C-25,25 25,25 50,35" stroke="#5a5a5a" strokeWidth="12" fill="none" />
      {llora && [-40, 40].map((x, k) => <ellipse key={x} cx={x} cy={30 + ((frame * 5 + k * 25) % 90)} rx="9" ry="13" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}
    </g>} />
);

export const Senor: React.FC<{ id: string; frame: number; ropa?: string; pelo?: string; boca?: Boca; brazos?: Brazos; cierre?: number; extra?: React.ReactNode; bigote?: boolean; calvo?: boolean }> = ({ id, frame, ropa = "#5a5a6a", pelo = "#4a3a2a", boca = "linea", brazos = "abajo", cierre, extra, bigote = false, calvo = false }) => (
  <Adulto id={id} frame={frame} ropa={ropa} boca={boca} brazos={brazos} cierre={cierre}
    pelo={calvo ? <path d="M-105,-30 C-100,-80 -80,-100 -60,-90 M105,-30 C100,-80 80,-100 60,-90" stroke={pelo} strokeWidth="14" fill="none" /> : peloCorto(pelo)}
    extra={<g>{bigote && <path d="M-50,40 C-25,30 25,30 50,40 L40,60 C20,50 -20,50 -40,60 Z" fill={pelo} />}{extra}</g>} />
);

export const Senora: React.FC<{ id: string; frame: number; ropa?: string; pelo?: string; boca?: Boca; brazos?: Brazos; cierre?: number; extra?: React.ReactNode }> = ({ id, frame, ropa = "#8a5a7a", pelo = "#d8d4dc", boca = "linea", brazos = "abajo", cierre, extra }) => (
  <Adulto id={id} frame={frame} ropa={ropa} boca={boca} brazos={brazos} cierre={cierre}
    pelo={<g>{peloCorto(pelo)}<circle cy="-140" r="45" fill={pelo} stroke="#000" strokeWidth="5" /></g>} extra={extra} />
);

// Barón: gato con capa (sentado, base en 0)
export const Baron: React.FC<{ frame: number; capa?: boolean; s?: number; ronronea?: boolean; fijo?: boolean; forro?: string }> = ({ frame, capa = true, s = 1.5, ronronea = false, fijo = false, forro = "#5c1628" }) => (
  <g transform={`scale(${s})`}>
    {capa && <path d="M-70,-120 C-110,-40 -110,0 -100,10 L100,10 C110,0 110,-40 70,-120 Z" fill={forro} stroke="#000" strokeWidth="4" />}
    <Gato fase={fijo ? 0 : frame * 0.1} sentado />
    {capa && <path d="M-50,-110 L50,-110" stroke="#c9b04a" strokeWidth="8" />}
    {ronronea && [0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 16},-190 q8,-10 0,-20 q-8,-10 0,-20`} stroke="#e9e4d4" strokeWidth="4" fill="none" opacity={Math.abs(Math.sin(frame * 0.3 + i))} />)}
  </g>
);

export const Mesa: React.FC<{ y?: number; mantel?: string; x1?: number; x2?: number }> = ({ y = 1290, mantel, x1 = 80, x2 = 1000 }) => (
  <g>
    <rect x={x1} y={y} width={x2 - x1} height="40" fill={mantel ?? "#3a2418"} stroke="#000" strokeWidth="5" />
    {mantel && <path d={`M${x1},${y + 40} L${x1},${y + 140} L${x2},${y + 140} L${x2},${y + 40} Z`} fill={mantel} stroke="#000" strokeWidth="5" />}
    <rect x={x1 + 30} y={y + 40} width="30" height={1650 - y - 40} fill="#3a2418" />
    <rect x={x2 - 60} y={y + 40} width="30" height={1650 - y - 40} fill="#3a2418" />
  </g>
);

// Árbol de Navidad (base en 0)
export const Arbol: React.FC<{ frame: number; s?: number; negro?: boolean }> = ({ frame, s = 1, negro = false }) => (
  <g transform={`scale(${s})`}>
    <rect x="-30" y="-90" width="60" height="90" fill="#5a3a22" stroke="#000" strokeWidth="5" />
    <rect x="-80" y="-60" width="160" height="60" fill="#7a1a2a" stroke="#000" strokeWidth="5" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M0,${-620 + i * 150} L${170 + i * 60},${-300 + i * 110} L${-170 - i * 60},${-300 + i * 110} Z`} fill={negro ? "#1b1424" : "#1f5a3a"} stroke="#000" strokeWidth="6" />
    ))}
    {Array.from({ length: 12 }).map((_, i) => {
      const y = -520 + (i % 6) * 70;
      const x = ((i * 97) % 220) - 110;
      return <circle key={i} cx={x * (0.4 + (y + 520) / 520)} cy={y + 40} r="14" fill={["#c8142c", "#c9b04a", "#8a6ac8", "#e9e4d4"][i % 4]} stroke="#000" strokeWidth="3" opacity={0.6 + 0.4 * Math.abs(Math.sin(frame * 0.08 + i))} />;
    })}
    <path d="M0,-690 L18,-640 L70,-640 L28,-610 L44,-560 L0,-590 L-44,-560 L-28,-610 L-70,-640 L-18,-640 Z" fill="#c9b04a" stroke="#000" strokeWidth="4" />
  </g>
);

// Paquete de regalo (base en 0)
export const Regalo: React.FC<{ w?: number; h?: number; color?: string; lazo?: string; abierto?: number; etiqueta?: string }> = ({ w = 160, h = 130, color = "#c8142c", lazo = "#c9b04a", abierto = 0, etiqueta }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke="#000" strokeWidth="5" />
    <rect x="-12" y={-h} width="24" height={h} fill={lazo} stroke="#000" strokeWidth="3" />
    <g transform={`translate(${abierto * w * 0.7} ${-abierto * 120}) rotate(${abierto * 30})`}>
      <rect x={-w / 2 - 10} y={-h - 28} width={w + 20} height="32" fill={color} stroke="#000" strokeWidth="5" />
      <rect x="-12" y={-h - 28} width="24" height="32" fill={lazo} stroke="#000" strokeWidth="3" />
      <path d={`M0,${-h - 28} C-50,${-h - 80} -70,${-h - 30} 0,${-h - 28} C50,${-h - 80} 70,${-h - 30} 0,${-h - 28}`} fill={lazo} stroke="#000" strokeWidth="4" />
    </g>
    {etiqueta && (
      <g transform={`translate(${w / 2 - 20} ${-h + 30}) rotate(12)`}>
        <rect x="-10" y="-22" width="120" height="44" fill="#f4efe0" stroke="#000" strokeWidth="3" />
        <text x="50" y="10" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">{etiqueta}</text>
      </g>
    )}
  </g>
);

export const Nieve: React.FC<{ frame: number; n?: number; vel?: number; grande?: boolean }> = ({ frame, n = 40, vel = 2, grande = false }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i * 211 + Math.sin(frame * 0.03 + i) * 30) % 1080;
      const y = ((i * 397) % 1920 + frame * vel * (0.6 + (i % 5) * 0.15)) % 1920;
      return <circle key={i} cx={x} cy={y} r={(grande ? 10 : 5) + (i % 3) * 2} fill="#f4f4fa" opacity="0.9" />;
    })}
  </g>
);

export const Aula: React.FC<{ texto?: string }> = ({ texto }) => (
  <g>
    <rect width="1080" height="1920" fill="#d8d0b8" />
    <rect x="120" y="260" width="840" height="420" fill="#2e4a3a" stroke="#6a4a30" strokeWidth="20" />
    {texto && <text x="540" y="490" textAnchor="middle" fontFamily={fuenteMano} fontSize="64" fill="#e9e4d4">{texto}</text>}
    <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
  </g>
);

export const SalonActos: React.FC<{ luz?: number }> = ({ luz = 1 }) => (
  <g>
    <rect width="1080" height="1920" fill="#4a3a3a" />
    <path d="M-20,0 L200,0 L160,1650 L-20,1650 Z M1100,0 L880,0 L920,1650 L1100,1650 Z" fill="#7a1a2a" stroke="#000" strokeWidth="6" />
    {[300, 780].map((x) => <rect key={x} x={x - 90} y="80" width="180" height="30" fill={luz > 0.5 ? "#f4f4ff" : "#3a3a44"} stroke="#000" strokeWidth="4" />)}
    <rect x="-20" y="1650" width="1120" height="300" fill="#5a3a22" />
    <rect width="1080" height="1920" fill="#000" opacity={(1 - luz) * 0.55} />
  </g>
);

export const Notas: React.FC<{ frame: number; color?: string; n?: number; y?: number }> = ({ frame, color = "#e9e4d4", n = 6, y = 500 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const t = (frame * 0.012 + i / n) % 1;
      return <text key={i} x={180 + ((i * 173) % 720)} y={y + 300 - t * 400} fontSize={70} fill={color} opacity={Math.sin(t * Math.PI)}>{["♪", "♫", "♩", "♬"][i % 4]}</text>;
    })}
  </g>
);

// Título rotulado tipo «Día uno»
export const Rotulo: React.FC<{ k: number; texto: string; y?: number; fondo?: string; color?: string; fs?: number }> = ({ k, texto, y = 300, fondo = "#efe8d8", color = "#1b1424", fs = 78 }) =>
  k <= 0 ? null : (
    <g transform={`translate(540 ${y}) rotate(-2) scale(${k})`}>
      <rect x={-texto.length * fs * 0.3 - 50} y="-80" width={texto.length * fs * 0.6 + 100} height="160" fill={fondo} stroke="#000" strokeWidth="6" />
      <text y="28" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize={fs} fill={color}>{texto}</text>
    </g>
  );

// Calavera simple (centro en 0, radio ~ 60*s)
export const Calavera: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = "#e9e4d4" }) => (
  <g transform={`scale(${s})`}>
    <path d="M-60,0 C-60,-80 60,-80 60,0 C60,30 40,40 35,60 L-35,60 C-40,40 -60,30 -60,0 Z" fill={color} stroke="#000" strokeWidth="5" />
    <ellipse cx="-24" cy="0" rx="16" ry="18" fill="#1b1424" />
    <ellipse cx="24" cy="0" rx="16" ry="18" fill="#1b1424" />
    <path d="M0,18 L-8,32 L8,32 Z" fill="#1b1424" />
    {[-18, -6, 6, 18].map((x) => <path key={x} d={`M${x},48 L${x},62`} stroke="#000" strokeWidth="3" />)}
  </g>
);
