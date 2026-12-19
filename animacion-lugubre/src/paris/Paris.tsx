import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA35 from "../boca35.json";
import PALABRAS35 from "../palabras35.json";
import { Avion, Cafeteria, Catacumbas, Control, Eiffel, Guia, NotreDame, Organizacion, Postal, Silencio, Votacion } from "./escenas35";

export const DURACION_PARIS = 3715;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 2.88: "París.", 4.18: "Mamá", 5.46: "Torre", 5.78: "Eiffel.", 13.5: "Lunes", 21.98: "día:", 23.28: "Torre", 27.6: "cuarenta", 34.66: "día:", 62.76: "Bueno.", 64.4: "Nadie", 66.68: "fuera,", 86.16: "día:", 88.84: "Gárgolas", 100.0: "una", 100.22: "postal", 106.82: "idea.",
};
const PALABRAS = (PALABRAS35 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Votacion", desde: 0, hasta: 448, C: Votacion },
  { nombre: "Avion", desde: 448, hasta: 650, C: Avion },
  { nombre: "Eiffel", desde: 650, hasta: 1024, C: Eiffel },
  { nombre: "Catacumbas", desde: 1024, hasta: 1367, C: Catacumbas },
  { nombre: "Organizacion", desde: 1367, hasta: 1625, C: Organizacion },
  { nombre: "Silencio", desde: 1625, hasta: 1980, C: Silencio },
  { nombre: "Cafeteria", desde: 1980, hasta: 2182, C: Cafeteria },
  { nombre: "Guia", desde: 2182, hasta: 2556, C: Guia },
  { nombre: "NotreDame", desde: 2556, hasta: 2948, C: NotreDame },
  { nombre: "Postal", desde: 2948, hasta: 3233, C: Postal },
  { nombre: "Control", desde: 3233, hasta: DURACION_PARIS, C: Control },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["garabato", 4.7, 0.25],
  ["garabato", 10.1, 0.25],
  ["trompetilla", 13.2, 0.12],
  ["zumbido", 15.0, 0.15, 4],
  ["viento", 21.7, 0.15, 2.5],
  ["camara", 27.6, 0.3],
  ["camara", 28.0, 0.25],
  ["camara", 28.4, 0.25],
  ["trueno", 33.0, 0.2],
  ["viento", 34.2, 0.2, 3],
  ["latido", 38.0, 0.15, 3],
  ["stinger", 45.6, 0.2],
  ["pagina", 52.6, 0.3],
  ["pasos", 54.2, 0.15, 4],
  ["grillos", 60.0, 0.1, 3],
  ["taza", 66.5, 0.25],
  ["sorbo", 68.0, 0.2],
  ["pasos", 72.8, 0.15, 1],
  ["pagina", 83.7, 0.3],
  ["cuervo", 85.5, 0.15],
  ["camara", 94.3, 0.4],
  ["cincel", 96.9, 0.25],
  ["pagina", 103.7, 0.25],
  ["arrastre", 108.0, 0.2, 1.2],
  ["crujido", 112.9, 0.3],
  ["tension", 114.5, 0.2, 3],
  ["timbre", 119.3, 0.15],
];

export const Paris: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA35 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3630}>
        <Titulo texto="Diario de Edda #35" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion35.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_PARIS).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_PARIS - s * FPS)}>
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
