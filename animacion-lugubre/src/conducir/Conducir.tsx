import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA21 from "../boca21.json";
import PALABRAS21 from "../palabras21.json";
import { Acuerdo, Arranque, Carretera, Control, Copiloto, Funebre, Pregunta, Sofa, Vuelta, Vueltas } from "./escenas21";

export const DURACION_CONDUCIR = 3765;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 16.86: "fúnebre.", 21.24: "máxima:", 38.14: "Di", 50.98: "dijo:", 60.2: "Guardia", 60.58: "Civil.", 76.96: "Preguntó:", 80.6: "dije:", 84.78: "Dio", 86.94: "dijo:", 88.18: "Circulen,", 89.16: "circulen.", 110.28: "Guardia", 110.58: "Civil.", 121.6: "frene.",
};
const PALABRAS = (PALABRAS21 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Acuerdo", desde: 0, hasta: 480, C: Acuerdo },
  { nombre: "Fúnebre", desde: 480, hasta: 915, C: Funebre },
  { nombre: "Arranque", desde: 915, hasta: 1140, C: Arranque },
  { nombre: "Vueltas", desde: 1140, hasta: 1515, C: Vueltas },
  { nombre: "Carretera", desde: 1515, hasta: 1830, C: Carretera },
  { nombre: "Control", desde: 1830, hasta: 2300, C: Control },
  { nombre: "Pregunta", desde: 2300, hasta: 2860, C: Pregunta },
  { nombre: "Vuelta", desde: 2860, hasta: 3120, C: Vuelta },
  { nombre: "Sofá", desde: 3120, hasta: 3420, C: Sofa },
  { nombre: "Copiloto", desde: 3420, hasta: DURACION_CONDUCIR, C: Copiloto },
];

const EFECTOS: [string, number, number, number?][] = [
  ["tictac", 0.3, 0.25, 2],
  ["trompetilla", 6.0, 0.15],
  ["stinger", 16.1, 0.3],
  ["campana", 16.9, 0.25],
  ["golpe", 20.7, 0.3],
  ["golpe", 24.2, 0.3],
  ["sollozo", 26.6, 0.25],
  ["arrastre", 30.7, 0.35, 2],
  ["viento", 38.2, 0.2, 6],
  ["aleteo", 45.4, 0.4],
  ["pajaros", 45.6, 0.2, 2],
  ["arrastre", 50.6, 0.25, 3],
  ["pito", 59.4, 0.2],
  ["tension", 61.5, 0.25, 4],
  ["pito", 63.4, 0.3],
  ["arrastre", 65.7, 0.3, 1.5],
  ["crujido", 67.4, 0.3],
  ["latido", 75.1, 0.35, 2],
  ["stinger", 81.6, 0.4],
  ["golpe", 82.6, 0.35],
  ["pasos", 84.8, 0.3, 1],
  ["huida", 88.2, 0.3],
  ["arrastre", 95.6, 0.25, 3],
  ["campanilla", 100.5, 0.25],
  ["golpe", 112.1, 0.45],
  ["grillos", 114.3, 0.2, 4],
];

export const Conducir: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA21 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3680}>
        <Titulo texto="Diario de Edda #21" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion21.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_CONDUCIR).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_CONDUCIR - s * FPS)}>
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
