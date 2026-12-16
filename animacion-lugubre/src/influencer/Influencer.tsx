import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA20 from "../boca20.json";
import PALABRAS20 from "../palabras20.json";
import { Baile, Comentarios, Despedida, Llegada, LunesFiel, Maquillaje, Marca, Prima, Rutina, Seguidores } from "./escenas20";

export const DURACION_INFLUENCER = 4010;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 3.88: "Celeste.", 22.1: "¿Qué", 22.72: "vintage?", 108.96: "40.000", 109.4: "", 121.7: "Solo",
};
const PALABRAS = (PALABRAS20 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Prima", desde: 0, hasta: 480, C: Prima },
  { nombre: "Llegada", desde: 480, hasta: 975, C: Llegada },
  { nombre: "Rutina", desde: 975, hasta: 1510, C: Rutina },
  { nombre: "Comentarios", desde: 1510, hasta: 1810, C: Comentarios },
  { nombre: "Maquillaje", desde: 1810, hasta: 2280, C: Maquillaje },
  { nombre: "Baile", desde: 2280, hasta: 2680, C: Baile },
  { nombre: "Despedida", desde: 2680, hasta: 3240, C: Despedida },
  { nombre: "Seguidores", desde: 3240, hasta: 3420, C: Seguidores },
  { nombre: "Marca", desde: 3420, hasta: 3700, C: Marca },
  { nombre: "Lunes", desde: 3700, hasta: DURACION_INFLUENCER, C: LunesFiel },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 0.3, 0.3],
  ["campanilla", 7.0, 0.3],
  ["globo", 12.0, 0.25],
  ["globo", 13.7, 0.25],
  ["globo", 15.0, 0.25],
  ["arrastre", 16.2, 0.35, 2],
  ["timbre", 17.0, 0.2],
  ["campanilla", 24.0, 0.25],
  ["campanilla", 27.2, 0.25],
  ["stinger", 29.2, 0.2],
  ["tictac", 36.6, 0.3, 2.5],
  ["sorbo", 41.3, 0.4],
  ["campanilla", 43.2, 0.25],
  ["viento", 46.1, 0.25, 2.5],
  ["camara", 50.7, 0.35],
  ["pito", 55.5, 0.25],
  ["campanilla", 64.0, 0.3],
  ["garabato", 66.3, 0.35],
  ["stinger", 68.3, 0.25],
  ["rotura", 71.2, 0.25],
  ["pasos", 77.0, 0.3, 2.5],
  ["tension", 84.2, 0.3, 3.5],
  ["stinger", 88.1, 0.3],
  ["arrastre", 89.8, 0.3, 2],
  ["viento", 96.3, 0.25, 3],
  ["trueno", 102.2, 0.25],
  ["silbido", 108.5, 0.3],
  ["aleteo", 111.6, 0.3],
  ["golpe", 121.8, 0.6],
  ["grillos", 123.6, 0.2, 4],
  ["campana", 129.8, 0.3],
];

export const Influencer: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA20 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3925}>
        <Titulo texto="Diario de Edda #20" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion20.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_INFLUENCER).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_INFLUENCER - s * FPS)}>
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
