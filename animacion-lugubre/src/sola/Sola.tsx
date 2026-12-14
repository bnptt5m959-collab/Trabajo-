import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA10 from "../boca10.json";
import PALABRAS10 from "../palabras10.json";
import { Cereales, Despedida10, FinLunes, Llamada, NeveraEsc, Ouija, Paris, Postal, Tormenta, Vecina, Vuelta } from "./escenas10";

export const DURACION_SOLA = 3510;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.42: "diario.", 24.06: "uno:", 29.32: "dos:", 49.48: "organicé", 62.06: "Suspiró.", 79.36: "ouija.", 88.52: "", 90.34: "Ponía:",
  112.14: "Bueno.", 113.28: "Yo.",
};
const PALABRAS = (PALABRAS10 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Despedida", desde: 0, hasta: 230, C: Despedida10 },
  { nombre: "París", desde: 230, hasta: 500, C: Paris },
  { nombre: "Nevera", desde: 500, hasta: 990, C: NeveraEsc },
  { nombre: "Vecina", desde: 990, hasta: 1310, C: Vecina },
  { nombre: "Cereales", desde: 1310, hasta: 1640, C: Cereales },
  { nombre: "Llamada", desde: 1640, hasta: 1990, C: Llamada },
  { nombre: "Tormenta", desde: 1990, hasta: 2290, C: Tormenta },
  { nombre: "Ouija", desde: 2290, hasta: 2610, C: Ouija },
  { nombre: "Postal", desde: 2610, hasta: 2990, C: Postal },
  { nombre: "Vuelta", desde: 2990, hasta: 3270, C: Vuelta },
  { nombre: "Fin", desde: 3270, hasta: DURACION_SOLA, C: FinLunes },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["huida", 5.0, 0.35],
  ["cuervo", 7.8, 0.35],
  ["golpe", 14.9, 0.35],
  ["tictac", 15.0, 0.3, 1.6],
  ["viento", 16.8, 0.35, 3],
  ["garabato", 23.2, 0.35],
  ["garabato", 28.5, 0.35],
  ["timbre", 33.0, 0.4],
  ["arrastre", 39.7, 0.45],
  ["grito", 40.6, 0.25],
  ["huida", 41.9, 0.45],
  ["golpe", 44.0, 0.3],
  ["golpe", 46.3, 0.3],
  ["campana", 48.8, 0.35],
  ["crujido", 52.4, 0.4],
  ["timbre", 54.6, 0.35],
  ["respiracion", 61.9, 0.4],
  ["golpe", 63.3, 0.35],
  ["lluvia", 66.3, 0.3, 10],
  ["trueno", 66.9, 0.5],
  ["soplido", 68.6, 0.4],
  ["crepitar", 70.0, 0.3, 6],
  ["tension", 76.8, 0.35, 3],
  ["viento", 80.8, 0.4, 3],
  ["stinger", 85.2, 0.3],
  ["pagina", 88.0, 0.45],
  ["pagina", 94.9, 0.45],
  ["sollozo", 97.6, 0.35],
  ["pasos", 99.8, 0.4],
  ["golpe", 107.5, 0.35],
  ["latido", 112.0, 0.4],
  ["golpe", 114.3, 0.8],
  ["stinger", 114.3, 0.5],
];

export const Sola: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA10 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3430}>
        <Titulo texto="Diario de Edda #10" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion10.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_SOLA - s * FPS)}>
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
