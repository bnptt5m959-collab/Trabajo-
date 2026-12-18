import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA29 from "../boca29.json";
import PALABRAS29 from "../palabras29.json";
import { Ahorrar, Amigos, Ejemplo, Esquelas, Hablar, Lista, Paciencia, Parque, Perfume, Tinta } from "./escenas29";

export const DURACION_PROPOSITOS = 3900;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.46: "diario.", 1.9: "Mamá", 12.54: "uno:", 25.3: "dos:", 39.82: "tres:", 54.6: "cuatro:", 73.12: "cinco:", 84.7: "seis:", 95.34: "siete:", 21.12: "Lunes.", 36.36: "Solo", 67.92: "cumplen", 68.22: "", 88.96: "Lunes.",
};
const PALABRAS = (PALABRAS29 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Lista", desde: 0, hasta: 360, C: Lista },
  { nombre: "Hablar", desde: 360, hasta: 738, C: Hablar },
  { nombre: "Paciencia", desde: 738, hasta: 1170, C: Paciencia },
  { nombre: "Perfume", desde: 1170, hasta: 1620, C: Perfume },
  { nombre: "Amigos", desde: 1620, hasta: 2175, C: Amigos },
  { nombre: "Esquelas", desde: 2175, hasta: 2525, C: Esquelas },
  { nombre: "Ahorrar", desde: 2525, hasta: 2843, C: Ahorrar },
  { nombre: "Parque", desde: 2843, hasta: 3165, C: Parque },
  { nombre: "Tinta", desde: 3165, hasta: 3540, C: Tinta },
  { nombre: "Ejemplo", desde: 3540, hasta: DURACION_PROPOSITOS, C: Ejemplo },
];

const EFECTOS: [string, number, number, number?][] = [
  ["garabato", 7.8, 0.35],
  ["sollozo", 10.1, 0.25, 1.5],
  ["pagina", 12.0, 0.3],
  ["garabato", 15.8, 0.3],
  ["tictac", 20.0, 0.2, 2],
  ["campanilla", 22.4, 0.3],
  ["pagina", 24.8, 0.3],
  ["tictac", 29.3, 0.3, 1.3],
  ["pasos", 33.6, 0.3, 1.2],
  ["tension", 36.4, 0.2, 2],
  ["pagina", 39.3, 0.3],
  ["soplido", 43.3, 0.25],
  ["garabato", 47.2, 0.3],
  ["stinger", 49.3, 0.25],
  ["pagina", 54.0, 0.3],
  ["garabato", 59.6, 0.25],
  ["garabato", 61.3, 0.25],
  ["garabato", 63.5, 0.25],
  ["viento", 67.0, 0.15, 2.5],
  ["cuervo", 69.9, 0.25],
  ["pagina", 72.6, 0.3],
  ["pagina", 80.5, 0.35],
  ["campanilla", 82.4, 0.35],
  ["pagina", 84.2, 0.3],
  ["taza", 85.8, 0.3],
  ["cincel", 87.1, 0.3],
  ["campana", 92.7, 0.25],
  ["pagina", 94.8, 0.3],
  ["grito", 97.6, 0.25],
  ["huida", 97.7, 0.3],
  ["garabato", 101.2, 0.4],
  ["garabato", 105.6, 0.25],
  ["garabato", 112.4, 0.45],
  ["sollozo", 115.7, 0.2, 1.5],
  ["grillos", 118.3, 0.15, 4],
  ["golpe", 125.5, 0.3],
];

export const Propositos: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA29 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3815}>
        <Titulo texto="Diario de Edda #29" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion29.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_PROPOSITOS).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_PROPOSITOS - s * FPS)}>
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
