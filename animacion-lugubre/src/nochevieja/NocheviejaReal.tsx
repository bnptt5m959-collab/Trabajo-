import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA48 from "../boca48.json";
import PALABRAS48 from "../palabras48.json";
import { Abrazo, Baile, Brindis, Deseos, Intro48, Mejor, Uvas, Vestido } from "./escenas48";

export const DURACION_NOCHEVIEJAREAL = 1810;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  1.7: "Nochevieja.", 1.88: "", 2.6: "Y", 10.28: "negro.", 11.52: "El", 16.92: "quieta.", 18.1: "Muy", 18.28: "quieta.", 19.54: "Como", 19.78: "Nefer.", 23.12: "verdes.", 24.48: "Yo", 26.32: "prisa.", 27.34: "La", 30.8: "que", 34.32: "Lunes.", 35.48: "Con", 35.78: "agua.", 37.02: "Él", 41.76: "niebla.", 42.9: "Me", 50.1: "Fermín", 50.72: "asiente.", 52.1: "Una", 54.8: "Nochevieja", 55.04: "",
};
const PALABRAS = (PALABRAS48 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro48", desde: 0, hasta: 169, C: Intro48 },
  { nombre: "Vestido", desde: 169, hasta: 404, C: Vestido },
  { nombre: "Baile", desde: 404, hasta: 642, C: Baile },
  { nombre: "Uvas", desde: 642, hasta: 895, C: Uvas },
  { nombre: "Brindis", desde: 895, hasta: 1157, C: Brindis },
  { nombre: "Deseos", desde: 1157, hasta: 1362, C: Deseos },
  { nombre: "Abrazo", desde: 1362, hasta: 1610, C: Abrazo },
  { nombre: "Mejor", desde: 1610, hasta: DURACION_NOCHEVIEJAREAL, C: Mejor },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 1.7, 0.2],
  ["stinger", 3.4, 0.2],
  ["aplausos", 5.6, 0.08, 3],
  ["stinger", 9.3, 0.25],
  ["aplausos", 13.5, 0.08, 3],
  ["stinger", 16.4, 0.25],
  ["aplausos", 21.4, 0.08, 3],
  ["stinger", 24.5, 0.25],
  ["aplausos", 29.8, 0.08, 2],
  ["stinger", 33.5, 0.25],
  ["aplausos", 38.6, 0.06, 2],
  ["stinger", 41.3, 0.25],
  ["viento", 42.9, 0.2, 3],
  ["aplausos", 45.4, 0.08, 3],
  ["stinger", 48.7, 0.25],
  ["campana", 53.7, 0.2, 3],
];

export const NocheviejaReal: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA48 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={1725}>
        <Titulo texto="Diario de Edda #48" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion48.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_NOCHEVIEJAREAL).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_NOCHEVIEJAREAL - s * FPS)}>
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
