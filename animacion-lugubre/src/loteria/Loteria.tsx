import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import BOCA30 from "../boca-loteria.json";
import PALABRAS30 from "../palabras-loteria.json";
import { Acompana, Cierre, Decimos, Familia, Genio, IdA, Igual, LunesTocado, Menor, Serio, Trece } from "./escenasLoteria";

export const DURACION_LOTERIA = 3255;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 0.56: "diario.", 2.0: "Hoy", 6.58: "jugar.", 7.78: "Soy", 10.34: "suerte.", 11.66: "Creo", 14.36: "cuervos.", 17.6: "Genio", 26.88: "Había", 27.66: "décimos.", 28.9: "Muchos.", 35.24: "casa.", 36.22: "Le", 66.04: "Si", 66.72: "toca,", 88.22: "id a", 89.0: "Genio",
};
const PALABRAS = (PALABRAS30 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Acompaña", desde: 0, hasta: 170, C: Acompana },
  { nombre: "Menor", desde: 170, hasta: 455, C: Menor },
  { nombre: "Serio", desde: 455, hasta: 720, C: Serio },
  { nombre: "Décimos", desde: 720, hasta: 1080, C: Decimos },
  { nombre: "Genio", desde: 1080, hasta: 1570, C: Genio },
  { nombre: "Trece", desde: 1570, hasta: 1880, C: Trece },
  { nombre: "Familia", desde: 1880, hasta: 2345, C: Familia },
  { nombre: "Igual", desde: 2345, hasta: 2560, C: Igual },
  { nombre: "IdA", desde: 2560, hasta: 2890, C: IdA },
  { nombre: "Lunes", desde: 2890, hasta: 3105, C: LunesTocado },
  { nombre: "Cierre", desde: 3105, hasta: DURACION_LOTERIA, C: Cierre },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pasos", 0.3, 0.25, 4],
  ["campanilla", 15.5, 0.3],
  ["timbre", 17.4, 0.3],
  ["golpe", 19.6, 0.25],
  ["campanilla", 26.9, 0.35],
  ["cuervo", 13.9, 0.3],
  ["garabato", 9.4, 0.3],
  ["pagina", 11.7, 0.3],
  ["campana", 34.4, 0.25],
  ["crujido", 42.0, 0.3, 3],
  ["tictac", 46.1, 0.2, 2],
  ["pagina", 53.7, 0.3],
  ["trueno", 59.2, 0.25],
  ["pagina", 62.9, 0.3],
  ["campanilla", 67.7, 0.3],
  ["campanilla", 70.9, 0.3],
  ["campanilla", 74.3, 0.3],
  ["soplido", 80.7, 0.35],
  ["campanilla", 88.2, 0.4],
  ["grillos", 96.5, 0.15, 4],
  ["campanilla", 101.3, 0.3],
  ["aplausos", 103.6, 0.2, 3],
];

export const Loteria: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA30 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion-loteria.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_LOTERIA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_LOTERIA - s * FPS)}>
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
