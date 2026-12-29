import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA49 from "../boca49.json";
import PALABRAS49 from "../palabras49.json";
import { Base, Broche, Bufanda, Circunstancias, Intro49, Labios, Lista, Ojeras, Vestido49 } from "./escenas49";

export const DURACION_GRWMFUNERAL = 2225;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Arréglate", 1.82: "funeral.", 5.28: "base.", 7.0: "uso.", 8.04: "Ya", 9.3: "fábrica.", 12.84: "ojeras.", 15.76: "entierros.", 18.56: "cumpleaños.", 20.48: "ciruela.", 22.62: "labios.", 25.26: "«Noche", 25.88: "luna».", 28.0: "días.", 29.62: "favorito.", 31.7: "vestido.", 33.82: "iguales.", 35.34: "", 35.5: "elijo", 36.68: "menos.", 38.22: "elegante.", 40.86: "rayas.", 41.34: "Siempre.", 43.12: "Aunque", 43.98: "calor.", 46.48: "espiral.", 48.46: "abuela.", 51.08: "viva,", 51.46: "pero", 53.32: "quiere.", 55.2: "último:", 55.62: "", 57.08: "circunstancias.", 60.2: "practicarla.", 62.14: "Lista.", 63.32: "Ah,", 65.9: "nadie.", 67.66: "martes.", 68.94: "Me", 69.52: "igual.",
};
const PALABRAS = (PALABRAS49 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro49", desde: 0, hasta: 68, C: Intro49 },
  { nombre: "Base", desde: 68, hasta: 293, C: Base },
  { nombre: "Ojeras", desde: 293, hasta: 630, C: Ojeras },
  { nombre: "Labios", desde: 630, hasta: 906, C: Labios },
  { nombre: "Vestido49", desde: 906, hasta: 1161, C: Vestido49 },
  { nombre: "Bufanda", desde: 1161, hasta: 1332, C: Bufanda },
  { nombre: "Broche", desde: 1332, hasta: 1608, C: Broche },
  { nombre: "Circunstancias", desde: 1608, hasta: 1864, C: Circunstancias },
  { nombre: "Lista", desde: 1864, hasta: DURACION_GRWMFUNERAL, C: Lista },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.2],
  ["pagina", 2.3, 0.2],
  ["stinger", 6.8, 0.25],
  ["pagina", 9.8, 0.2],
  ["campanilla", 19.9, 0.2],
  ["pagina", 21.0, 0.2],
  ["sorbo", 23.5, 0.15],
  ["pagina", 30.2, 0.2],
  ["perchas", 32.2, 0.25, 1.5],
  ["stinger", 36.2, 0.2],
  ["pagina", 38.7, 0.2],
  ["pagina", 44.4, 0.2],
  ["stinger", 52.8, 0.2],
  ["pagina", 53.6, 0.2],
  ["tension", 57.5, 0.15, 2],
  ["campana", 62.1, 0.2, 2],
  ["stinger", 67.6, 0.25],
];

export const GrwmFuneral: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA49 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2140}>
        <Titulo texto="Diario de Edda #49" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion49.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_GRWMFUNERAL).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_GRWMFUNERAL - s * FPS)}>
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
