import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA33 from "../boca33.json";
import PALABRAS33 from "../palabras33.json";
import { BaronCapa, BombonesEscena, CuervoEscena, Despierta, JerseyEscena, MisRegalos, Paquetes, PlumaEscena, Recordatorio, UnaCaja } from "./escenas33";

export const DURACION_REGALOS = 3875;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.42: "diario.", 2.48: "Navidad.", 3.78: "Mamá", 8.48: "despierta.", 10.02: "Desde", 12.04: "Pensando.", 13.44: "Debajo", 19.16: "aprende.", 20.16: "El", 21.0: "Mamá.", 22.48: "jersey", 22.86: "rosa.", 24.14: "Con", 29.74: "armario.", 30.98: "Con", 86.74: "Mamá,", 88.42: "a ciprés.", 105.86: "rió",
};
const PALABRAS = (PALABRAS33 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Despierta", desde: 0, hasta: 403, C: Despierta },
  { nombre: "Paquetes", desde: 403, hasta: 667, C: Paquetes },
  { nombre: "Jersey", desde: 667, hasta: 1074, C: JerseyEscena },
  { nombre: "Bombones", desde: 1074, hasta: 1483, C: BombonesEscena },
  { nombre: "Pluma", desde: 1483, hasta: 2056, C: PlumaEscena },
  { nombre: "Cuervo", desde: 2056, hasta: 2531, C: CuervoEscena },
  { nombre: "MisRegalos", desde: 2531, hasta: 2985, C: MisRegalos },
  { nombre: "Recordatorio", desde: 2985, hasta: 3305, C: Recordatorio },
  { nombre: "Baron", desde: 3305, hasta: 3528, C: BaronCapa },
  { nombre: "UnaCaja", desde: 3528, hasta: DURACION_REGALOS, C: UnaCaja },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["tictac", 5.0, 0.2, 2],
  ["campana", 8.5, 0.2],
  ["grillos", 10.5, 0.12, 2.5],
  ["campanilla", 14.6, 0.25],
  ["garabato", 16.6, 0.25],
  ["stinger", 22.4, 0.25],
  ["perchas", 28.4, 0.3, 1.5],
  ["arrastre", 30.0, 0.2, 1],
  ["pagina", 36.0, 0.25],
  ["arrastre", 38.5, 0.2, 1],
  ["crujido", 48.4, 0.3],
  ["crujido", 48.7, 0.3],
  ["pagina", 51.8, 0.25],
  ["garabato", 55.8, 0.3],
  ["campana", 58.0, 0.15],
  ["arrastre", 64.2, 0.2, 1],
  ["crujido", 71.7, 0.3],
  ["aleteo", 73.7, 0.3, 1.5],
  ["cuervo", 80.0, 0.25],
  ["garabato", 84.4, 0.2],
  ["crepitar", 86.3, 0.2, 2],
  ["perchas", 90.0, 0.15, 1],
  ["pagina", 96.7, 0.25],
  ["taza", 100.0, 0.15],
  ["trompetilla", 105.5, 0.15],
  ["tension", 107.5, 0.2, 2],
  ["aleteo", 112.8, 0.2, 1.2],
  ["campanilla", 113.8, 0.25],
  ["latido", 123.0, 0.25, 1.5],
];

export const Regalos: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA33 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3790}>
        <Titulo texto="Diario de Edda #33" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion33.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_REGALOS).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_REGALOS - s * FPS)}>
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
