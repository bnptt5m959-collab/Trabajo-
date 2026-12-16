import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA17 from "../boca17.json";
import PALABRAS17 from "../palabras17.json";
import { Algodon, Empiezo, Fiestas, Huida, Noria, Oferta, Peluche, Rincon, Tiovivo, TrenBruja } from "./escenas17";

export const DURACION_FERIA = 3670;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.52: "diario.", 2.0: "Han", 10.6: "tiovivo,", 10.7: "", 26.52: "yo.", 27.24: "Luego,", 45.82: "Martes.", 59.52: "la", 59.76: "tarde.",
  60.48: "Y entonces", 60.82: "lo", 65.94: "", 100.98: "Diez",
};
const PALABRAS = (PALABRAS17 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Fiestas", desde: 0, hasta: 285, C: Fiestas },
  { nombre: "Tiovivo", desde: 285, hasta: 800, C: Tiovivo },
  { nombre: "Noria", desde: 800, hasta: 1140, C: Noria },
  { nombre: "Peluche", desde: 1140, hasta: 1470, C: Peluche },
  { nombre: "Algodón", desde: 1470, hasta: 1800, C: Algodon },
  { nombre: "Tren", desde: 1800, hasta: 2330, C: TrenBruja },
  { nombre: "Rincón", desde: 2330, hasta: 2680, C: Rincon },
  { nombre: "Huida", desde: 2680, hasta: 2950, C: Huida },
  { nombre: "Oferta", desde: 2950, hasta: 3380, C: Oferta },
  { nombre: "Empiezo", desde: 3380, hasta: DURACION_FERIA, C: Empiezo },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["aplausos", 2.0, 0.15, 2],
  ["silbido", 9.6, 0.25, 4],
  ["tictac", 14.2, 0.25, 2],
  ["huida", 19.8, 0.35],
  ["stinger", 26.1, 0.35],
  ["viento", 28.2, 0.3, 3],
  ["cuervo", 33.0, 0.3],
  ["golpe", 38.7, 0.3],
  ["golpe", 39.4, 0.3],
  ["campanilla", 41.2, 0.35],
  ["aleteo", 47.4, 0.3],
  ["viento", 53.8, 0.25, 2],
  ["trueno", 62.0, 0.3],
  ["arrastre", 67.0, 0.35],
  ["crujido", 68.7, 0.4],
  ["globo", 71.0, 0.35],
  ["soplido", 73.3, 0.35],
  ["pasos", 78.6, 0.3, 1.5],
  ["arrastre", 83.6, 0.35],
  ["latido", 86.5, 0.45],
  ["stinger", 87.0, 0.3],
  ["grito", 89.4, 0.25],
  ["huida", 92.3, 0.4],
  ["golpe", 95.3, 0.3],
  ["pagina", 101.0, 0.4],
  ["golpe", 105.6, 0.35],
  ["garabato", 110.6, 0.35],
  ["campanilla", 113.0, 0.35],
  ["stinger", 117.2, 0.3],
  ["golpe", 119.6, 0.8],
  ["stinger", 119.6, 0.5],
];

export const Feria: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA17 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3580}>
        <Titulo texto="Diario de Edda #17" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion17.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_FERIA - s * FPS)}>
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
