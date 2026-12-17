import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta, clamp, fuenteTitulo } from "../comun";
import LETRA from "../letraC1.json";
import {
  Baron, CAbuela, CCamisa, CFinal, CMarcha, CNunca, CSonrisa, Cuervos, Diario, FerminPide, Foto, Gris, Intro, Lunes, Mide, Outro, PropsC, Reloj, Sombra, Toco, Vale,
} from "./escenasC1";

export const DURACION_CANCION = 4296;

type P = { w: string; s: number; e: number };
const LINEAS = LETRA as P[][];

// Letra tipo karaoke: una línea entera, con la palabra que suena resaltada
const Letra: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const idx = LINEAS.findIndex((l, i) => t >= l[0].s - 0.1 && t < Math.min(l[l.length - 1].e + 0.8, LINEAS[i + 1]?.[0].s - 0.1 || 999));
  if (idx < 0) return null;
  const l = LINEAS[idx];
  const entrada = interpolate(t, [l[0].s - 0.1, l[0].s + 0.08], [0.85, 1], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 1330 }}>
      <div style={{ scale: String(entrada), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 20px", maxWidth: 940, fontFamily: fuenteTitulo, fontWeight: 700, fontSize: 84, lineHeight: 1.1, textAlign: "center" }}>
        {l.map((p) => {
          const activa = t >= p.s && t < p.e + 0.1;
          const dicha = t >= p.s;
          return (
            <span key={p.s} style={{ color: activa ? "#c8a6ff" : dicha ? "#f1ece0" : "#9a94a8", WebkitTextStroke: "14px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 #000" }}>
              {p.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

type Plano = { nombre: string; desde: number; C: React.FC<PropsC>; k?: number };
const estribillo = (k: number, t: number[]): Plano[] => [
  { nombre: `Marcha${k}`, desde: t[0], C: CMarcha, k },
  { nombre: `Camisa${k}`, desde: t[1], C: CCamisa, k },
  { nombre: `Abuela${k}`, desde: t[2], C: CAbuela, k },
  { nombre: `Sonrisa${k}`, desde: t[3], C: CSonrisa, k },
  { nombre: `Nunca${k}`, desde: t[4], C: CNunca, k },
  { nombre: `Final${k}`, desde: t[5], C: CFinal, k },
];

const LISTA: Plano[] = [
  { nombre: "Intro", desde: 0, C: Intro },
  { nombre: "Foto", desde: 345, C: Foto },
  { nombre: "Diario", desde: 486, C: Diario },
  { nombre: "Sombra", desde: 597, C: Sombra },
  { nombre: "Mide", desde: 728, C: Mide },
  { nombre: "Reloj", desde: 829, C: Reloj },
  ...estribillo(0, [1094, 1164, 1208, 1303, 1427, 1535]),
  { nombre: "Lunes", desde: 1667, C: Lunes },
  { nombre: "Cuervos", desde: 1934, C: Cuervos },
  { nombre: "Barón", desde: 2054, C: Baron },
  { nombre: "Gris", desde: 2158, C: Gris },
  ...estribillo(1, [2420, 2485, 2530, 2626, 2748, 2867]),
  { nombre: "Fermín", desde: 2997, C: FerminPide },
  { nombre: "Toco", desde: 3132, C: Toco },
  { nombre: "Vale", desde: 3215, C: Vale },
  ...estribillo(2, [3265, 3326, 3371, 3466, 3589, 3709]),
  { nombre: "Outro", desde: 3826, C: Outro },
];

const PLANOS = LISTA.map((p, i) => ({ ...p, hasta: LISTA[i + 1]?.desde ?? DURACION_CANCION }));

export const Cancion: React.FC<{ musica: boolean }> = ({ musica }) => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    {PLANOS.map(({ nombre, desde, hasta, C, k }) => (
      <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
        <C desde={desde} dur={hasta - desde} k={k} />
      </Sequence>
    ))}
    <Letra />
    <GranoYViñeta />
    {musica && <Audio src={staticFile("cancion1.mp3")} />}
  </AbsoluteFill>
);
