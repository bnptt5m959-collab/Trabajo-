import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteTitulo } from "../comun";
import PALABRAS from "../palabras.json";

type P = { w: string; s: number; e: number };

const CORRECCIONES_1: Record<string, string> = { alfeizar: "alféizar", hamster: "hámster" };

const preparar = (lista: P[], correcciones: Record<string, string>) => {
  const palabras: P[] = lista.map((p, i, arr) => {
    let w = p.w;
    const limpio = w.replace(/[.,:]/g, "");
    if (correcciones[limpio]) w = w.replace(limpio, correcciones[limpio]);
    else if (correcciones[limpio.toLowerCase()]) w = w.toLowerCase().replace(limpio.toLowerCase(), correcciones[limpio.toLowerCase()]);
    if (i > 0 && arr[i - 1].w === "Era" && /^Lunes/.test(w)) w = w.toLowerCase();
    return { ...p, w };
  });
  // Agrupa en bloques de hasta 3 palabras, cortando en signos de puntuación
  const bloques: P[][] = [];
  let actual: P[] = [];
  for (const p of palabras) {
    actual.push(p);
    if (actual.length >= 3 || /[.,:?!]$/.test(p.w)) {
      bloques.push(actual);
      actual = [];
    }
  }
  if (actual.length) bloques.push(actual);
  return bloques;
};

const BLOQUES_1 = preparar(PALABRAS as P[], CORRECCIONES_1);

export const Subtitulos: React.FC<{ palabras?: P[]; correcciones?: Record<string, string> }> = ({ palabras, correcciones = {} }) => {
  const bloques = React.useMemo(() => (palabras ? preparar(palabras, correcciones) : BLOQUES_1), [palabras, correcciones]);
  const frame = useCurrentFrame();
  const t = frame / 30;
  const idx = bloques.findIndex((b, i) => {
    const fin = Math.min(b[b.length - 1].e + 0.35, bloques[i + 1]?.[0].s ?? 999);
    return t >= b[0].s - 0.05 && t < fin;
  });
  if (idx < 0) return null;
  const b = bloques[idx];
  const entrada = interpolate(t, [b[0].s - 0.05, b[0].s + 0.1], [0.85, 1], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 1250 }}>
      <div
        style={{
          scale: String(entrada),
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0 22px",
          maxWidth: 860,
          fontFamily: fuenteTitulo,
          fontWeight: 700,
          fontSize: 96,
          lineHeight: 1.1,
          textAlign: "center",
        }}
      >
        {b.map((p) => {
          const activa = t >= p.s && t < p.e + 0.1;
          return (
            <span
              key={`${p.s}`}
              style={{
                color: activa ? "#c8a6ff" : "#f1ece0",
                WebkitTextStroke: "14px #000",
                paintOrder: "stroke fill",
                textShadow: "0 6px 0 #000",
              }}
            >
              {p.w.replace(/,$/, "")}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
