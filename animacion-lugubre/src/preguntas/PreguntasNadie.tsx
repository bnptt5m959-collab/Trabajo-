import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA53 from "../boca53.json";
import PALABRAS53 from "../palabras53.json";
import { Ataud53, CapaBaron, Color, Descansa, FerminRie, Intro53, Mayor, Miedo, TuTurno, Verano } from "./escenas53";

export const DURACION_PREGUNTASNADIE = 2385;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 1.98: "Hoy", 2.22: "contesto", 7.92: "Solo", 17.08: "payasos.", 18.56: "Y", 27.44: "solo", 32.66: "descansa.", 33.96: "Que", 46.94: "foto.", 48.06: "No", 53.7: "Solo", 56.98: "Barón", 60.2: "nadie.", 61.38: "Ni", 61.96: "Barón.",
};
const PALABRAS = (PALABRAS53 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro53", desde: 0, hasta: 178, C: Intro53 },
  { nombre: "Ataud53", desde: 178, hasta: 436, C: Ataud53 },
  { nombre: "Miedo", desde: 436, hasta: 640, C: Miedo },
  { nombre: "Color", desde: 640, hasta: 909, C: Color },
  { nombre: "Descansa", desde: 909, hasta: 1081, C: Descansa },
  { nombre: "Verano", desde: 1081, hasta: 1217, C: Verano },
  { nombre: "FerminRie", desde: 1217, hasta: 1498, C: FerminRie },
  { nombre: "Mayor", desde: 1498, hasta: 1690, C: Mayor },
  { nombre: "CapaBaron", desde: 1690, hasta: 1903, C: CapaBaron },
  { nombre: "TuTurno", desde: 1903, hasta: DURACION_PREGUNTASNADIE, C: TuTurno },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 0.3, 0.2],
  ["campanilla", 5.9, 0.2],
  ["crujido", 8.0, 0.2],
  ["campanilla", 14.5, 0.2],
  ["stinger", 16.7, 0.2],
  ["arrastre", 19.1, 0.2, 1],
  ["campanilla", 21.3, 0.2],
  ["campanilla", 30.3, 0.2],
  ["campanilla", 36.0, 0.2],
  ["lluvia", 38.7, 0.12, 2.5],
  ["campanilla", 40.6, 0.2],
  ["camara", 46.7, 0.25],
  ["golpe", 48.1, 0.25],
  ["campanilla", 49.9, 0.2],
  ["campanilla", 56.3, 0.2],
  ["tension", 59.0, 0.15, 2],
  ["stinger", 63.4, 0.2],
  ["pagina", 68.0, 0.2],
  ["latido", 73.4, 0.2, 1.2],
];

export const PreguntasNadie: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA53 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2300}>
        <Titulo texto="Diario de Edda #53" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion53.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_PREGUNTASNADIE).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_PREGUNTASNADIE - s * FPS)}>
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
