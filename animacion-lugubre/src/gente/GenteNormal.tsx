import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA51 from "../boca51.json";
import PALABRAS51 from "../palabras51.json";
import { Avion, Cantan, Corren, Fotos51, Intro51, Persiana, Plantas, Playa, Rara } from "./escenas51";

export const DURACION_GENTENORMAL = 2525;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 0.44: "diario.", 1.76: "Cosas", 4.54: "Uno.", 6.3: "Duermen", 7.38: "subida.", 8.8: "Dejan", 9.64: "sol.", 10.7: "A", 12.4: "Dos.", 13.94: "Van", 14.46: "playa.", 15.94: "Se", 18.1: "horas.", 18.58: "Y", 22.18: "Tres.", 23.76: "Aplauden", 29.18: "trabajo.", 30.36: "Fermín", 30.82: "", 30.98: "entierra", 35.7: "Cuatro.", 37.02: "Se", 37.74: "sonriendo.", 39.36: "Todas.", 40.52: "Hasta", 41.14: "museos.", 42.56: "Delante", 43.1: "Nefer.", 43.38: "Cinco.", 46.5: "Cantan", 48.34: "cumpleaños.", 49.92: "En", 50.34: "alta.", 50.76: "Y", 51.8: "desafinando.", 52.58: "Todos", 55.36: "Seis.", 56.82: "Tienen", 57.38: "verdes.", 58.8: "Las", 58.98: "riegan.", 60.24: "Las", 60.5: "cuidan.", 61.1: "Y", 66.48: "Siete.", 67.88: "Corren", 68.34: "gusto.", 69.72: "Nadie", 70.22: "persigue.", 70.62: "Y", 77.58: "nada.", 78.54: "Pero",
};
const PALABRAS = (PALABRAS51 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro51", desde: 0, hasta: 136, C: Intro51 },
  { nombre: "Persiana", desde: 136, hasta: 372, C: Persiana },
  { nombre: "Playa", desde: 372, hasta: 665, C: Playa },
  { nombre: "Avion", desde: 665, hasta: 1071, C: Avion },
  { nombre: "Fotos51", desde: 1071, hasta: 1301, C: Fotos51 },
  { nombre: "Cantan", desde: 1301, hasta: 1661, C: Cantan },
  { nombre: "Plantas", desde: 1661, hasta: 1994, C: Plantas },
  { nombre: "Corren", desde: 1994, hasta: 2197, C: Corren },
  { nombre: "Rara", desde: 2197, hasta: DURACION_GENTENORMAL, C: Rara },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 0.3, 0.2],
  ["pagina", 4.5, 0.2],
  ["arrastre", 7.0, 0.25, 1],
  ["pagina", 12.4, 0.2],
  ["sollozo", 20.3, 0.15, 1],
  ["pagina", 22.2, 0.2],
  ["silbido", 23.3, 0.2, 2],
  ["aplausos", 24.4, 0.15, 3],
  ["stinger", 30.4, 0.2],
  ["pagina", 35.7, 0.2],
  ["camara", 37.7, 0.3],
  ["camara", 39.4, 0.3],
  ["camara", 42.6, 0.3],
  ["pagina", 43.4, 0.2],
  ["aplausos", 46.5, 0.1, 4],
  ["pagina", 55.4, 0.2],
  ["crujido", 62.0, 0.2],
  ["pagina", 66.5, 0.2],
  ["pasos", 67.0, 0.2, 4],
  ["stinger", 73.2, 0.2],
  ["latido", 79.0, 0.2, 1.2],
];

export const GenteNormal: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA51 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2440}>
        <Titulo texto="Diario de Edda #51" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion51.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_GENTENORMAL).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_GENTENORMAL - s * FPS)}>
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
