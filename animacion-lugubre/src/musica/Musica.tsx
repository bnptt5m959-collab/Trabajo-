import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA24 from "../boca24.json";
import PALABRAS24 from "../palabras24.json";
import { Aprendido, ConserjeEsc, Ensayo, FerminPasillo, Instrumentos, LunesEmocion, Manos, Pato, Pregunta, Sabana, Suena } from "./escenas24";

export const DURACION_MUSICA = 3500;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 1.54: "Hoy", 2.24: "música", 4.04: "instrumento.", 5.56: "Flauta,", 16.84: "rio.", 21.7: "solo", 25.66: "sábana", 26.9: "desde", 27.16: "1987.", 28.44: "Fuimos", 33.8: "polvo.", 34.14: "Y", 69.86: "Como", 74.7: "intentó", 77.18: "Cumpleaños", 84.2: "toque", 84.54: "en la", 89.44: "Dijo:", 96.36: "sale", 97.46: "es",
};
const PALABRAS = (PALABRAS24 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Instrumentos", desde: 0, hasta: 395, C: Instrumentos },
  { nombre: "Pregunta", desde: 395, hasta: 840, C: Pregunta },
  { nombre: "Sábana", desde: 840, hasta: 1140, C: Sabana },
  { nombre: "Manos", desde: 1140, hasta: 1470, C: Manos },
  { nombre: "Suena", desde: 1470, hasta: 1720, C: Suena },
  { nombre: "Conserje", desde: 1720, hasta: 1830, C: ConserjeEsc },
  { nombre: "Aprendido", desde: 1830, hasta: 2200, C: Aprendido },
  { nombre: "Pato", desde: 2200, hasta: 2480, C: Pato },
  { nombre: "Ensayo", desde: 2480, hasta: 2985, C: Ensayo },
  { nombre: "Fermín", desde: 2985, hasta: 3140, C: FerminPasillo },
  { nombre: "Lunes", desde: 3140, hasta: DURACION_MUSICA, C: LunesEmocion },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["pito", 5.6, 0.15],
  ["campanilla", 8.4, 0.25],
  ["golpe", 13.4, 0.25],
  ["trompetilla", 15.8, 0.12],
  ["pasos", 28.4, 0.3, 2],
  ["arrastre", 31.5, 0.35, 1.2],
  ["soplido", 33.4, 0.35],
  ["aleteo", 35.1, 0.35],
  ["silbido", 38.2, 0.15],
  ["crujido", 43.4, 0.3],
  ["tension", 45.1, 0.25, 3],
  ["campana", 49.1, 0.4],
  ["latido", 50.4, 0.25, 3],
  ["rotura", 54.8, 0.3],
  ["crujido", 55.3, 0.3],
  ["pasos", 57.6, 0.4, 2],
  ["tictac", 64.7, 0.2, 2],
  ["trompetilla", 81.2, 0.4],
  ["aplausos", 82.9, 0.1, 1.5],
  ["tictac", 92.8, 0.25, 3],
  ["campana", 97.5, 0.3],
  ["pasos", 99.9, 0.25, 1.2],
  ["pagina", 102.9, 0.3],
  ["aleteo", 108.2, 0.3],
  ["grillos", 104.8, 0.15, 4],
];

export const Musica: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA24 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3420}>
        <Titulo texto="Diario de Edda #24" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion24.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_MUSICA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_MUSICA - s * FPS)}>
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
