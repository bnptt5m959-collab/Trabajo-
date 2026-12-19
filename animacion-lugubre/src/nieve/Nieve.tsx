import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA39 from "../boca39.json";
import PALABRAS39 from "../palabras39.json";
import { Angeles, Blanco, Copo, Esquis, Guerra, Ida, LapidaNieve, Nevada, Termo, Vuelta } from "./escenas39";

export const DURACION_NIEVE = 4025;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.5: "diario.", 1.9: "El", 10.7: "quitamiedos.", 10.94: "", 12.88: "Doscientos catorce.", 23.16: "destacaba.", 23.78: "Los", 25.32: "esquís.", 44.12: "inscripción:", 45.98: "yace", 113.92: "quitamiedos.", 114.18: "", 116.04: "Doscientos quince.",
};
const PALABRAS = (PALABRAS39 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Ida", desde: 0, hasta: 422, C: Ida },
  { nombre: "Blanco", desde: 422, hasta: 713, C: Blanco },
  { nombre: "Esquis", desde: 713, hasta: 1088, C: Esquis },
  { nombre: "LapidaNieve", desde: 1088, hasta: 1492, C: LapidaNieve },
  { nombre: "Guerra", desde: 1492, hasta: 1816, C: Guerra },
  { nombre: "Angeles", desde: 1816, hasta: 2395, C: Angeles },
  { nombre: "Termo", desde: 2395, hasta: 2805, C: Termo },
  { nombre: "Nevada", desde: 2805, hasta: 3260, C: Nevada },
  { nombre: "Vuelta", desde: 3260, hasta: 3586, C: Vuelta },
  { nombre: "Copo", desde: 3586, hasta: DURACION_NIEVE, C: Copo },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["zumbido", 1.5, 0.1, 5],
  ["tictac", 10.2, 0.2, 2.6],
  ["viento", 14.0, 0.2, 3],
  ["latido", 19.6, 0.15, 2],
  ["stinger", 22.7, 0.25],
  ["viento", 24.0, 0.15, 2],
  ["arrastre", 31.0, 0.15, 1],
  ["stinger", 31.5, 0.2],
  ["cincel", 38.5, 0.25],
  ["cincel", 40.0, 0.25],
  ["garabato", 45.6, 0.3],
  ["golpe", 53.8, 0.3],
  ["arrastre", 55.9, 0.2, 2],
  ["tension", 57.0, 0.2, 2],
  ["stinger", 58.9, 0.25],
  ["viento", 61.0, 0.15, 2],
  ["pasos", 70.8, 0.35, 1.5],
  ["sorbo", 76.5, 0.25],
  ["taza", 81.6, 0.2],
  ["sorbo", 83.0, 0.2],
  ["viento", 93.6, 0.2, 4],
  ["campana", 103.6, 0.2],
  ["zumbido", 108.7, 0.1, 4],
  ["tictac", 113.3, 0.2, 2.8],
  ["grillos", 119.5, 0.12, 3],
  ["latido", 130.0, 0.25, 1.2],
];

export const Nieve: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA39 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3940}>
        <Titulo texto="Diario de Edda #39" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion39.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_NIEVE).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_NIEVE - s * FPS)}>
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
