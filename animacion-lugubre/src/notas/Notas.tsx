import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA13 from "../boca13.json";
import PALABRAS13 from "../palabras13.json";
import { Boletin, Ciencias, Cobardes, Comentario, Firma, Fisica, Lapidas, Lengua, LunesDiez, Mates, Plastica, Reunion } from "./escenas13";

export const DURACION_NOTAS = 3660;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 1.98: "Hoy", 11.02: "Lengua:", 24.54: "Matemáticas:", 33.9: "Ciencias:", 37.34: "Lunes", 42.78: "Plástica:",
  54.84: "física:", 71.0: "escribió:", 72.24: "No", 109.72: "vale.",
};
const PALABRAS = (PALABRAS13 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Boletín", desde: 0, hasta: 330, C: Boletin },
  { nombre: "Lengua", desde: 330, hasta: 735, C: Lengua },
  { nombre: "Mates", desde: 735, hasta: 1015, C: Mates },
  { nombre: "Ciencias", desde: 1015, hasta: 1280, C: Ciencias },
  { nombre: "Plástica", desde: 1280, hasta: 1620, C: Plastica },
  { nombre: "Física", desde: 1620, hasta: 1785, C: Fisica },
  { nombre: "Cobardes", desde: 1785, hasta: 2130, C: Cobardes },
  { nombre: "Comentario", desde: 2130, hasta: 2440, C: Comentario },
  { nombre: "Reunión", desde: 2440, hasta: 2850, C: Reunion },
  { nombre: "Lápidas", desde: 2850, hasta: 3020, C: Lapidas },
  { nombre: "Firma", desde: 3020, hasta: 3370, C: Firma },
  { nombre: "Lunes", desde: 3370, hasta: DURACION_NOTAS, C: LunesDiez },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["pagina", 1.6, 0.4],
  ["campanilla", 6.9, 0.35],
  ["golpe", 8.8, 0.3],
  ["campanilla", 12.3, 0.35],
  ["stinger", 15.8, 0.3],
  ["huida", 20.3, 0.4],
  ["tictac", 22.4, 0.35, 2],
  ["campanilla", 25.9, 0.35],
  ["garabato", 28.8, 0.35],
  ["campanilla", 35.6, 0.35],
  ["aleteo", 37.0, 0.3],
  ["aplausos", 41.2, 0.25, 2.5],
  ["campanilla", 43.9, 0.35],
  ["garabato", 49.8, 0.4],
  ["garabato", 52.2, 0.4],
  ["golpe", 56.3, 0.6],
  ["stinger", 56.3, 0.3],
  ["pito", 58.6, 0.35],
  ["pasos", 62.6, 0.4, 3],
  ["viento", 65.0, 0.3, 2],
  ["golpe", 69.0, 0.45],
  ["garabato", 72.3, 0.4],
  ["arrastre", 73.9, 0.45],
  ["pajaros", 76.2, 0.25, 4],
  ["crujido", 81.4, 0.45],
  ["campana", 83.2, 0.25],
  ["cincel", 97.1, 0.4],
  ["golpe", 99.9, 0.45],
  ["garabato", 101.6, 0.4],
  ["latido", 111.2, 0.45],
  ["aleteo", 113.1, 0.35],
  ["campanilla", 114.7, 0.4],
  ["golpe", 119.0, 0.8],
  ["stinger", 119.0, 0.5],
];

export const Notas: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA13 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3570}>
        <Titulo texto="Diario de Edda #13" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion13.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_NOTAS - s * FPS)}>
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
