import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA16 from "../boca16.json";
import PALABRAS16 from "../palabras16.json";
import { Cerditos, Cuento, Documental, Escondite, LunesRuido, Ninos, Pago, Truco, Vecina16, Vuelve } from "./escenas16";

export const DURACION_CANGURO = 3800;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.42: "diario.", 1.72: "La", 47.16: "acabó.", 48.12: "A", 50.74: "conté", 51.2: "Caperucita.", 53.38: "verdad.", 54.48: "La",
  67.14: "cerditos,", 68.54: "desde",
};
const PALABRAS = (PALABRAS16 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Vecina", desde: 0, hasta: 345, C: Vecina16 },
  { nombre: "Niños", desde: 345, hasta: 720, C: Ninos },
  { nombre: "Escondite", desde: 720, hasta: 1105, C: Escondite },
  { nombre: "Documental", desde: 1105, hasta: 1440, C: Documental },
  { nombre: "Cuento", desde: 1440, hasta: 1915, C: Cuento },
  { nombre: "Cerditos", desde: 1915, hasta: 2295, C: Cerditos },
  { nombre: "Truco", desde: 2295, hasta: 2690, C: Truco },
  { nombre: "Vuelve", desde: 2690, hasta: 3140, C: Vuelve },
  { nombre: "Pago", desde: 3140, hasta: 3460, C: Pago },
  { nombre: "Lunes", desde: 3460, hasta: DURACION_CANGURO, C: LunesRuido },
];

const EFECTOS: [string, number, number, number?][] = [
  ["timbre", 0.3, 0.35],
  ["pasos", 11.8, 0.3, 2],
  ["stinger", 19.0, 0.25],
  ["arrastre", 27.0, 0.3],
  ["tictac", 29.4, 0.4, 2],
  ["crujido", 31.5, 0.45],
  ["campanilla", 39.5, 0.3],
  ["viento", 40.5, 0.25, 3],
  ["sollozo", 46.5, 0.4],
  ["pagina", 51.0, 0.4],
  ["cuervo", 52.7, 0.3],
  ["pagina", 66.0, 0.4],
  ["golpe", 71.4, 0.3],
  ["golpe", 74.4, 0.3],
  ["pasos", 76.6, 0.35, 2],
  ["arrastre", 81.0, 0.35],
  ["grillos", 87.5, 0.3, 2.5],
  ["crujido", 89.8, 0.4],
  ["grito", 98.9, 0.35],
  ["respiracion", 101.2, 0.35],
  ["grito", 103.1, 0.12],
  ["pagina", 105.0, 0.35],
  ["golpe", 106.6, 0.3],
  ["aplausos", 109.6, 0.2, 2],
  ["garabato", 114.4, 0.4],
  ["aleteo", 115.7, 0.3],
  ["aplausos", 120.7, 0.15, 1.5],
  ["golpe", 124.0, 0.8],
  ["stinger", 124.0, 0.5],
];

export const Canguro: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA16 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3710}>
        <Titulo texto="Diario de Edda #16" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion16.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_CANGURO - s * FPS)}>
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
