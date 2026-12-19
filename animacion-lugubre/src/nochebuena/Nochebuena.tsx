import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA32 from "../boca32.json";
import PALABRAS32 from "../palabras32.json";
import { Brindis, GambaDuelo, Llega, Mantel, PavoEscena, Preparativos, Repaso, Turron, Villancico } from "./escenas32";

export const DURACION_NOCHEBUENA = 3430;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  2.22: "Nochebuena.", 2.46: "", 3.88: "Cena", 32.54: "dijo:", 33.68: "exacto.", 44.9: "segundo,", 81.28: "tamborilero.", 97.06: "que da",
};
const PALABRAS = (PALABRAS32 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Preparativos", desde: 0, hasta: 455, C: Preparativos },
  { nombre: "Llega", desde: 455, hasta: 628, C: Llega },
  { nombre: "Mantel", desde: 628, hasta: 1043, C: Mantel },
  { nombre: "Gamba", desde: 1043, hasta: 1342, C: GambaDuelo },
  { nombre: "Pavo", desde: 1342, hasta: 1900, C: PavoEscena },
  { nombre: "Repaso", desde: 1900, hasta: 2331, C: Repaso },
  { nombre: "Villancico", desde: 2331, hasta: 2672, C: Villancico },
  { nombre: "Brindis", desde: 2672, hasta: 3089, C: Brindis },
  { nombre: "Turron", desde: 3089, hasta: DURACION_NOCHEBUENA, C: Turron },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["crepitar", 4.0, 0.15, 3],
  ["taza", 9.0, 0.2],
  ["campanilla", 9.5, 0.15],
  ["crujido", 15.5, 0.25],
  ["arrastre", 15.2, 0.25, 1.5],
  ["perchas", 21.5, 0.15, 1],
  ["crepitar", 24.0, 0.2, 2],
  ["stinger", 33.6, 0.25],
  ["taza", 35.0, 0.2],
  ["sorbo", 37.5, 0.25],
  ["latido", 40.5, 0.2, 3],
  ["stinger", 43.5, 0.3],
  ["cincel", 46.6, 0.3],
  ["cincel", 47.6, 0.3],
  ["cincel", 48.6, 0.3],
  ["tictac", 50.0, 0.2, 1.5],
  ["pagina", 65.2, 0.3],
  ["tictac", 68.8, 0.2, 2],
  ["grito", 74.4, 0.15],
  ["campana", 78.0, 0.2],
  ["campana", 80.0, 0.18],
  ["campana", 82.0, 0.16],
  ["sollozo", 87.2, 0.2, 2],
  ["campana", 89.0, 0.3],
  ["taza", 90.0, 0.2],
  ["tictac", 95.4, 0.2, 2],
  ["sollozo", 98.8, 0.25, 2],
  ["grillos", 103.0, 0.15, 4],
];

export const Nochebuena: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA32 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3345}>
        <Titulo texto="Diario de Edda #32" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion32.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_NOCHEBUENA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_NOCHEBUENA - s * FPS)}>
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
