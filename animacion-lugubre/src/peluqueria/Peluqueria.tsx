import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA14 from "../boca14.json";
import PALABRAS14 from "../palabras14.json";
import { Contagioso, DiaSiguiente, Fachada, Flequillo, Mechon, Nacimiento, Rinde, Rizos, Rubio, Triste, Vanessa14 } from "./escenas14";

export const DURACION_PELUQUERIA = 3440;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.58: "diario.", 22.52: "Despidiéndome", 26.38: "Vanesa.", 33.82: "Vanesa", 34.68: "«Déjamelo", 36.06: "mí».",
  80.74: "Vanesa", 82.28: "si", 86.88: "Lunes.", 88.96: "Vanesa", 98.3: "Vanesa", 100.68: "Seria.",
};
const PALABRAS = (PALABRAS14 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Triste", desde: 0, hasta: 300, C: Triste },
  { nombre: "Fachada", desde: 300, hasta: 740, C: Fachada },
  { nombre: "Vanessa", desde: 740, hasta: 1195, C: Vanessa14 },
  { nombre: "Flequillo", desde: 1195, hasta: 1580, C: Flequillo },
  { nombre: "Rubio", desde: 1580, hasta: 1950, C: Rubio },
  { nombre: "Rizos", desde: 1950, hasta: 2185, C: Rizos },
  { nombre: "Mechón", desde: 2185, hasta: 2420, C: Mechon },
  { nombre: "Nacimiento", desde: 2420, hasta: 2630, C: Nacimiento },
  { nombre: "Rinde", desde: 2630, hasta: 2860, C: Rinde },
  { nombre: "Día siguiente", desde: 2860, hasta: 3165, C: DiaSiguiente },
  { nombre: "Contagioso", desde: 3165, hasta: DURACION_PELUQUERIA, C: Contagioso },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["lluvia", 3.3, 0.25, 3],
  ["pasos", 8.0, 0.35, 2],
  ["campanilla", 10.4, 0.4],
  ["sorbo", 13.8, 0.25],
  ["silbido", 18.0, 0.3, 2.5],
  ["viento", 22.4, 0.3, 2],
  ["timbre", 25.0, 0.3],
  ["stinger", 33.9, 0.25],
  ["camara", 36.9, 0.5],
  ["cincel", 40.3, 0.3],
  ["golpe", 43.0, 0.35],
  ["cincel", 45.5, 0.3],
  ["golpe", 47.1, 0.35],
  ["rotura", 51.4, 0.3],
  ["soplido", 53.8, 0.3],
  ["campana", 57.2, 0.2],
  ["grillos", 61.3, 0.25, 3],
  ["tictac", 67.0, 0.35, 4],
  ["arrastre", 71.4, 0.4],
  ["sorbo", 76.3, 0.35],
  ["sorbo", 77.5, 0.35],
  ["sorbo", 78.7, 0.35],
  ["stinger", 79.3, 0.3],
  ["campanilla", 84.6, 0.35],
  ["aleteo", 85.4, 0.3],
  ["sollozo", 89.5, 0.4],
  ["garabato", 91.3, 0.4],
  ["golpe", 93.4, 0.35],
  ["viento", 95.8, 0.3, 3],
  ["latido", 102.0, 0.4],
  ["stinger", 103.6, 0.3],
  ["trompetilla", 110.2, 0.35],
  ["golpe", 112.2, 0.8],
  ["stinger", 112.2, 0.5],
];

export const Peluqueria: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA14 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3345}>
        <Titulo texto="Diario de Edda #14" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion14.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_PELUQUERIA - s * FPS)}>
          <Audio src={staticFile("sfx/zumbido.wav")} volume={0.2 * VOL_EFECTOS} />
        </Sequence>
      ))}
      {EFECTOS.map(([archivo, s, vol, max], i) => (
        <Sequence key={i} name={archivo} from={Math.round(s * FPS)} durationInFrames={max ? Math.round(max * FPS) : undefined}>
          <Audio src={staticFile(`sfx/${archivo}.wav`)} volume={vol * VOL_EFECTOS} />
        </Sequence>
      ))}
    </AbsoluteFill>
  </VozContexto.Provider>
);
