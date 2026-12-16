import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA23 from "../boca23.json";
import PALABRAS23 from "../palabras23.json";
import { Comoda, Email, Goodbye, LlegaEmily, Londres, Misa, Nichos, Sabado, Toros, Viernes } from "./escenas23";

export const DURACION_INGLESA = 3710;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.44: "diario.", 1.86: "Esta", 10.68: "Mamá", 20.3: "entierran", 21.02: "suelo.", 21.3: "Aquí", 24.32: "dijo:", 25.44: "like", 27.84: "sí.", 28.76: "Pero", 49.76: "no.", 50.06: "", 51.26: "El toro", 63.04: "un", 63.18: "ataúd", 65.78: "Dijo:", 86.06: "una", 86.18: "postal", 88.84: "email", 89.0: "", 102.28: "con", 113.42: "goodbye",
};
const PALABRAS = (PALABRAS23 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Emily", desde: 0, hasta: 420, C: LlegaEmily },
  { nombre: "Nichos", desde: 420, hasta: 905, C: Nichos },
  { nombre: "Misa", desde: 905, hasta: 1190, C: Misa },
  { nombre: "Toros", desde: 1190, hasta: 1740, C: Toros },
  { nombre: "Cómoda", desde: 1740, hasta: 2200, C: Comoda },
  { nombre: "Viernes", desde: 2200, hasta: 2440, C: Viernes },
  { nombre: "Sábado", desde: 2440, hasta: 2630, C: Sabado },
  { nombre: "Email", desde: 2630, hasta: 2915, C: Email },
  { nombre: "Londres", desde: 2915, hasta: 3345, C: Londres },
  { nombre: "Goodbye", desde: 3345, hasta: DURACION_INGLESA, C: Goodbye },
];

const EFECTOS: [string, number, number, number?][] = [
  ["timbre", 0.3, 0.25],
  ["campanilla", 8.5, 0.3],
  ["viento", 14.1, 0.2, 4],
  ["cuervo", 17.3, 0.25],
  ["golpe", 22.3, 0.3],
  ["campanilla", 25.4, 0.3],
  ["campanilla", 28.9, 0.35],
  ["campana", 30.5, 0.3],
  ["tension", 33.3, 0.2, 3],
  ["trompetilla", 39.8, 0.12],
  ["golpe", 43.3, 0.35],
  ["campana", 44.8, 0.25],
  ["pagina", 51.3, 0.3],
  ["garabato", 51.6, 0.3],
  ["pasos", 58.1, 0.25, 1.5],
  ["crujido", 61.7, 0.3],
  ["camara", 64.3, 0.4],
  ["sollozo", 68.8, 0.35],
  ["campanilla", 79.7, 0.3],
  ["pasos", 81.3, 0.3, 1.5],
  ["pagina", 86.1, 0.3],
  ["pito", 88.0, 0.2],
  ["timbre", 95.2, 0.15],
  ["viento", 97.3, 0.2, 5],
  ["cuervo", 103.1, 0.3],
  ["golpe", 107.6, 0.3],
  ["garabato", 109.5, 0.25],
  ["aleteo", 113.4, 0.2],
  ["grillos", 115.4, 0.2, 4],
];

export const Inglesa: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA23 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3625}>
        <Titulo texto="Diario de Edda #23" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion23.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_INGLESA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_INGLESA - s * FPS)}>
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
