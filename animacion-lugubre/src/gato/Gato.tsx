import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA28 from "../boca28.json";
import PALABRAS28 from "../palabras28.json";
import { Alumno, Bigotes, Capa, Entra, Fijamente, Guardaespaldas, Pregunta, Respeto, Ronronear, Seis } from "./escenas28";

export const DURACION_GATO = 3235;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 10.94: "se", 11.18: "llama Barón.", 19.8: "Lunes.", 49.82: "el primer", 57.32: "está", 57.52: "costando.", 93.32: "Lunes.", 98.2: "Barón", 101.76: "Lunes",
};
const PALABRAS = (PALABRAS28 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Bigotes", desde: 0, hasta: 365, C: Bigotes },
  { nombre: "Entra", desde: 365, hasta: 760, C: Entra },
  { nombre: "Respeto", desde: 760, hasta: 900, C: Respeto },
  { nombre: "Seis", desde: 900, hasta: 1240, C: Seis },
  { nombre: "Alumno", desde: 1240, hasta: 1560, C: Alumno },
  { nombre: "Ronronear", desde: 1560, hasta: 1750, C: Ronronear },
  { nombre: "Fijamente", desde: 1750, hasta: 2120, C: Fijamente },
  { nombre: "Pregunta", desde: 2120, hasta: 2520, C: Pregunta },
  { nombre: "Capa", desde: 2520, hasta: 2750, C: Capa },
  { nombre: "Guardaespaldas", desde: 2750, hasta: DURACION_GATO, C: Guardaespaldas },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pajaros", 0.2, 0.15, 3],
  ["garabato", 7.9, 0.35],
  ["campana", 10.3, 0.3],
  ["crujido", 12.3, 0.3],
  ["pasos", 13.0, 0.15, 1],
  ["crepitar", 17.1, 0.2, 2],
  ["arrastre", 21.0, 0.2, 1],
  ["tictac", 30.4, 0.25, 2],
  ["campana", 32.0, 0.2],
  ["golpe", 35.0, 0.25],
  ["latido", 38.6, 0.2, 2],
  ["garabato", 41.6, 0.3],
  ["pagina", 45.9, 0.3],
  ["garabato", 49.3, 0.35],
  ["pagina", 52.5, 0.3],
  ["respiracion", 54.6, 0.2, 2],
  ["pagina", 58.8, 0.3],
  ["tension", 60.3, 0.25, 3],
  ["tictac", 64.6, 0.25, 3],
  ["pasos", 68.0, 0.35, 1.5],
  ["timbre", 70.8, 0.3],
  ["viento", 76.4, 0.15, 3],
  ["stinger", 82.1, 0.25],
  ["cincel", 84.1, 0.3],
  ["campanilla", 88.0, 0.3],
  ["grillos", 91.8, 0.15, 4],
  ["golpe", 101.8, 0.4],
];

export const Gato: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA28 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3150}>
        <Titulo texto="Diario de Edda #28" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion28.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_GATO).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_GATO - s * FPS)}>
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
