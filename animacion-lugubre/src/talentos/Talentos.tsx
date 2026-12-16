import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA19 from "../boca19.json";
import PALABRAS19 from "../palabras19.json";
import { Cartel, Fin, Jurado, Lucia, LunesArte, Minutos, MoscaEsc, Premios, Recreo, Turno } from "./escenas19";

export const DURACION_TALENTOS = 3600;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 26.64: "Salí al", 27.02: "", 55.86: "dúo.", 62.58: "dije:",
};
const PALABRAS = (PALABRAS19 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Cartel", desde: 0, hasta: 375, C: Cartel },
  { nombre: "Lucía", desde: 375, hasta: 735, C: Lucia },
  { nombre: "Turno", desde: 735, hasta: 960, C: Turno },
  { nombre: "Minutos", desde: 960, hasta: 1455, C: Minutos },
  { nombre: "Mosca", desde: 1455, hasta: 1840, C: MoscaEsc },
  { nombre: "Fin", desde: 1840, hasta: 2195, C: Fin },
  { nombre: "Jurado", desde: 2195, hasta: 2680, C: Jurado },
  { nombre: "Premios", desde: 2680, hasta: 2985, C: Premios },
  { nombre: "Recreo", desde: 2985, hasta: 3270, C: Recreo },
  { nombre: "Lunes", desde: 3270, hasta: DURACION_TALENTOS, C: LunesArte },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["campanilla", 4.4, 0.3],
  ["stinger", 9.3, 0.2],
  ["campanilla", 11.3, 0.35],
  ["aplausos", 14.0, 0.2, 1.5],
  ["golpe", 19.4, 0.45],
  ["aplausos", 22.3, 0.12, 1],
  ["pasos", 26.6, 0.35, 1.8],
  ["tension", 30.6, 0.25, 4],
  ["tictac", 32.2, 0.3, 3],
  ["tictac", 35.5, 0.3, 3],
  ["respiracion", 43.9, 0.35],
  ["aleteo", 48.6, 0.35],
  ["tension", 52.0, 0.3, 4],
  ["sollozo", 57.2, 0.35],
  ["sollozo", 58.6, 0.3],
  ["campana", 63.7, 0.3],
  ["aplausos", 67.8, 0.25, 3],
  ["pagina", 76.6, 0.35],
  ["pagina", 78.7, 0.35],
  ["sorbo", 83.2, 0.35],
  ["aplausos", 89.6, 0.2, 2],
  ["campanilla", 92.5, 0.35],
  ["sorbo", 95.5, 0.35],
  ["pito", 103.8, 0.3],
  ["viento", 109.2, 0.25, 3],
  ["stinger", 114.7, 0.25],
  ["golpe", 117.0, 0.8],
  ["stinger", 117.0, 0.5],
];

export const Talentos: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA19 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3510}>
        <Titulo texto="Diario de Edda #19" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion19.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_TALENTOS).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_TALENTOS - s * FPS)}>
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
