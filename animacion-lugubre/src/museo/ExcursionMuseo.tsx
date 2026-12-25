import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA45 from "../boca45.json";
import PALABRAS45 from "../palabras45.json";
import { AlFinal, Bus45, Egipcia, Envidia, Intro45, MasAlla, Nefer, Pintura, Retratos, Tienda, Vuelta } from "./escenas45";

export const DURACION_EXCURSIONMUSEO = 4475;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  27.56: "Paisajes,", 64.74: "", 65.12: "Si", 91.76: "Lunes", 115.98: "", 116.16: "una postal", 120.44: "Dijo:", 120.94: "«Qué", 121.54: "bonito»,", 144.66: "tiene", 144.94: "sala", 145.18: "",
};
const PALABRAS = (PALABRAS45 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro45", desde: 0, hasta: 385, C: Intro45 },
  { nombre: "Bus45", desde: 385, hasta: 715, C: Bus45 },
  { nombre: "Pintura", desde: 715, hasta: 1160, C: Pintura },
  { nombre: "Retratos", desde: 1160, hasta: 1647, C: Retratos },
  { nombre: "AlFinal", desde: 1647, hasta: 2086, C: AlFinal },
  { nombre: "Egipcia", desde: 2086, hasta: 2491, C: Egipcia },
  { nombre: "Nefer", desde: 2491, hasta: 2931, C: Nefer },
  { nombre: "MasAlla", desde: 2931, hasta: 3319, C: MasAlla },
  { nombre: "Tienda", desde: 3319, hasta: 3742, C: Tienda },
  { nombre: "Vuelta", desde: 3742, hasta: 4124, C: Vuelta },
  { nombre: "Envidia", desde: 4124, hasta: DURACION_EXCURSIONMUSEO, C: Envidia },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 1.0, 0.2],
  ["stinger", 2.7, 0.2],
  ["zumbido", 12.8, 0.1, 8],
  ["stinger", 17.8, 0.2],
  ["pasos", 24.0, 0.15, 1.5],
  ["trueno", 37.1, 0.3],
  ["stinger", 38.7, 0.2],
  ["stinger", 48.4, 0.2],
  ["stinger", 51.6, 0.2],
  ["tictac", 67.1, 0.25, 2],
  ["golpe", 69.7, 0.25],
  ["viento", 72.4, 0.12, 5],
  ["stinger", 77.3, 0.2],
  ["latido", 87.4, 0.15, 1.5],
  ["stinger", 91.4, 0.2],
  ["garabato", 107.0, 0.25],
  ["campana", 110.6, 0.15, 1.5],
  ["stinger", 117.4, 0.2],
  ["grillos", 125.0, 0.08, 6],
  ["zumbido", 125.0, 0.06, 6],
  ["stinger", 130.9, 0.2],
  ["latido", 144.2, 0.2, 1.2],
];

export const ExcursionMuseo: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA45 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={4390}>
        <Titulo texto="Diario de Edda #45" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion45.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_EXCURSIONMUSEO).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_EXCURSIONMUSEO - s * FPS)}>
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
