import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA18 from "../boca18.json";
import PALABRAS18 from "../palabras18.json";
import { ColLombarda, Internet, Lentejas, LunesDieta, Menu, Morado, Olla, Quinoa, Urgencias } from "./escenas18";

export const DURACION_COMIDA = 3400;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 7.36: "verde.", 8.18: "Desayuno:", 10.1: "verde.", 11.42: "Comida:", 13.02: "verde.", 14.34: "Cena:", 89.38: "compensa",
  90.74: "si", 91.9: "así.", 92.76: "Hizo", 93.02: "lentejas.", 94.42: "Marrones.", 96.0: "Normales.", 97.72: "echo", 100.24: "digo.", 101.12: "Lunes",
};
const PALABRAS = (PALABRAS18 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Internet", desde: 0, hasta: 245, C: Internet },
  { nombre: "Menú", desde: 245, hasta: 555, C: Menu },
  { nombre: "Quinoa", desde: 555, hasta: 730, C: Quinoa },
  { nombre: "Urgencias", desde: 730, hasta: 1150, C: Urgencias },
  { nombre: "Col", desde: 1150, hasta: 1540, C: ColLombarda },
  { nombre: "Olla", desde: 1540, hasta: 2170, C: Olla },
  { nombre: "Morado", desde: 2170, hasta: 2550, C: Morado },
  { nombre: "Lentejas", desde: 2550, hasta: 3030, C: Lentejas },
  { nombre: "Lunes", desde: 3030, hasta: DURACION_COMIDA, C: LunesDieta },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["campanilla", 5.8, 0.3],
  ["sorbo", 9.6, 0.4],
  ["sorbo", 12.7, 0.35],
  ["golpe", 15.6, 0.25],
  ["stinger", 20.0, 0.25],
  ["huida", 28.0, 0.35],
  ["tictac", 31.2, 0.3, 2],
  ["pasos", 35.9, 0.35, 1.5],
  ["golpe", 41.7, 0.4],
  ["latido", 45.9, 0.45],
  ["latido", 46.6, 0.4],
  ["crepitar", 52.5, 0.3, 3],
  ["golpe", 61.2, 0.2],
  ["golpe", 62.6, 0.2],
  ["golpe", 64.4, 0.2],
  ["golpe", 66.0, 0.2],
  ["golpe", 67.9, 0.25],
  ["crujido", 75.5, 0.45],
  ["stinger", 76.0, 0.3],
  ["sorbo", 79.0, 0.35],
  ["garabato", 86.0, 0.35],
  ["stinger", 90.8, 0.3],
  ["campanilla", 97.4, 0.3],
  ["aleteo", 101.2, 0.3],
  ["campanilla", 108.9, 0.4],
  ["golpe", 110.6, 0.8],
  ["stinger", 110.6, 0.5],
];

export const Comida: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA18 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3310}>
        <Titulo texto="Diario de Edda #18" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion18.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_COMIDA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_COMIDA - s * FPS)}>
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
