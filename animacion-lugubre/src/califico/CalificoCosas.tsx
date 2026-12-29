import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA50 from "../boca50.json";
import PALABRAS50 from "../palabras50.json";
import { Baron50, Cuervos50, Cumple, Fermin50, Intro50, Lentejas50, LosLunes, LunesFin50, Navidad, Niebla50, Sol } from "./escenas50";

export const DURACION_CALIFICOCOSAS = 2235;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.98: "cosas.", 2.24: "Del", 4.64: "Navidad:", 6.12: "dos.", 7.52: "Las", 12.66: "niebla:", 14.16: "diez.", 15.24: "Nunca", 18.34: "sol:", 19.76: "cero.", 20.86: "Insiste", 23.82: "lunes:", 25.08: "diez.", 26.36: "Lleva", 30.32: "comedor:", 31.18: "siete.", 33.02: "Las", 33.54: "final:", 34.8: "nueve.", 36.0: "Son", 38.84: "cumpleaños:", 40.62: "cuatro.", 41.9: "Se", 45.0: "cuervos:", 46.48: "diez.", 47.68: "Las", 47.78: "palomas:", 49.08: "tres.", 50.44: "Les", 53.5: "Barón:", 54.18: "sin", 54.86: "comentarios.", 56.22: "Me", 58.38: "Fermín:", 59.88: "nueve.", 61.18: "Le", 65.42: "Lunes.", 67.18: "Lunes", 68.04: "califica.", 69.4: "Lunes", 69.92: "Lunes.",
};
const PALABRAS = (PALABRAS50 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro50", desde: 0, hasta: 129, C: Intro50 },
  { nombre: "Navidad", desde: 129, hasta: 376, C: Navidad },
  { nombre: "Niebla50", desde: 376, hasta: 544, C: Niebla50 },
  { nombre: "Sol", desde: 544, hasta: 709, C: Sol },
  { nombre: "LosLunes", desde: 709, hasta: 865, C: LosLunes },
  { nombre: "Lentejas50", desde: 865, hasta: 1162, C: Lentejas50 },
  { nombre: "Cumple", desde: 1162, hasta: 1346, C: Cumple },
  { nombre: "Cuervos50", desde: 1346, hasta: 1605, C: Cuervos50 },
  { nombre: "Baron50", desde: 1605, hasta: 1751, C: Baron50 },
  { nombre: "Fermin50", desde: 1751, hasta: 1952, C: Fermin50 },
  { nombre: "LunesFin50", desde: 1952, hasta: DURACION_CALIFICOCOSAS, C: LunesFin50 },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.2],
  ["pagina", 4.3, 0.2],
  ["golpe", 6.1, 0.3],
  ["pagina", 12.5, 0.2],
  ["campanilla", 14.2, 0.25],
  ["pagina", 18.1, 0.2],
  ["golpe", 19.8, 0.3],
  ["pagina", 23.6, 0.2],
  ["campanilla", 25.1, 0.25],
  ["pagina", 28.8, 0.2],
  ["golpe", 31.2, 0.25],
  ["golpe", 34.8, 0.25],
  ["pagina", 38.7, 0.2],
  ["golpe", 40.6, 0.3],
  ["pagina", 44.9, 0.2],
  ["cuervo", 45.5, 0.25],
  ["golpe", 49.1, 0.3],
  ["pagina", 53.5, 0.2],
  ["tension", 54.2, 0.15, 2],
  ["pagina", 58.4, 0.2],
  ["golpe", 59.9, 0.3],
  ["pagina", 65.1, 0.2],
  ["latido", 68.0, 0.2, 1.2],
];

export const CalificoCosas: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA50 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2150}>
        <Titulo texto="Diario de Edda #50" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion50.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_CALIFICOCOSAS).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_CALIFICOCOSAS - s * FPS)}>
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
