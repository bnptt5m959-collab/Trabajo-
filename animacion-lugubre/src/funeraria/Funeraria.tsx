import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import BOCA6 from "../boca6.json";
import PALABRAS6 from "../palabras6.json";
import { Comida, Enterradora, Fachada, Maquillaje, Probador, Taller, Titulo, Velatorio } from "./escenas6";

export const DURACION_FUNERARIA = 2360;
const FPS = 30;
// Volumen general de los efectos (antes 1.0): más bajos para que la voz mande
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  1.68: "trabajo.", 2.98: "Una", 13.52: "ataúdes.", 15.06: "Como", 25.02: "«Descanse", 25.62: "paz»",
  26.42: "me", 29.18: "pondría:", 30.4: "«Por", 31.18: "calló».", 33.36: "", 65.1: "mayor:", 66.54: "enterradora.",
};
const PALABRAS = (PALABRAS6 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Fachada", desde: 0, hasta: 360, C: Fachada },
  { nombre: "Probador", desde: 360, hasta: 650, C: Probador },
  { nombre: "Taller", desde: 650, hasta: 960, C: Taller },
  { nombre: "Velatorio", desde: 960, hasta: 1290, C: Velatorio },
  { nombre: "Maquillaje", desde: 1290, hasta: 1640, C: Maquillaje },
  { nombre: "Comida", desde: 1640, hasta: 1880, C: Comida },
  { nombre: "Enterradora", desde: 1880, hasta: DURACION_FUNERARIA, C: Enterradora },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pajaros", 0.2, 0.45],
  ["campana", 3.3, 0.4],
  ["latido", 9.9, 0.6],
  ["latido", 10.7, 0.55],
  ["arrastre", 12.4, 0.5],
  ["golpe", 13.5, 0.45],
  ["golpe", 19.95, 0.55],
  ["cincel", 22.4, 0.5],
  ["cincel", 22.9, 0.5],
  ["cincel", 23.3, 0.5],
  ["garabato", 27.4, 0.5],
  ["cincel", 30.4, 0.5],
  ["cincel", 30.7, 0.5],
  ["cincel", 31.0, 0.5],
  ["cincel", 31.3, 0.5],
  ["cincel", 31.6, 0.5],
  ["sollozo", 32.8, 0.55],
  ["sollozo", 35.0, 0.5],
  ["pagina", 36.3, 0.5],
  ["campana", 40.8, 0.3],
  ["garabato", 48.4, 0.35],
  ["garabato", 49.4, 0.35],
  ["golpe", 52.1, 0.4],
  ["crujido", 56.0, 0.5],
  ["crujido", 57.5, 0.5],
  ["grillos", 59.6, 0.6],
  ["golpe", 66.5, 0.6],
  ["sollozo", 68.1, 0.6],
  ["sollozo", 71.6, 0.55],
  ["golpe", 74.4, 0.8],
  ["stinger", 74.4, 0.5],
];

export const Funeraria: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA6 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2236}>
        <Titulo texto="Diario de Edda #6" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion6.mp3")} />}
      {[0, 19, 38, 57].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_FUNERARIA - s * FPS)}>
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
