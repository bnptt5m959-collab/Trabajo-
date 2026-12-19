import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA34 from "../boca34.json";
import PALABRAS34 from "../palabras34.json";
import { Carne, Escribe, Fotos, Lacre, Latin, LunesCarta, MamaLee, Niebla, Posdata, Queridos, Quinto, Registro, Respuesta } from "./escenas34";

export const DURACION_CARTAREYES = 3695;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 1.9: "Mamá", 4.42: "Reyes", 4.72: "Magos.", 7.28: "tiempo.", 8.18: "La", 13.96: "negro.", 14.92: "Queridos", 15.22: "Reyes", 15.54: "Magos.", 22.62: "Primero:", 31.1: "Segundo:", 39.0: "Tercero:", 40.38: "Mamá", 48.14: "Cuarto:", 55.14: "Quinto:", 57.1: "Lunes,", 61.56: "les", 64.78: "Firmado:", 66.18: "Edda.", 67.42: "Posdata:", 77.38: "Reyes", 84.38: "Dice:", 85.42: "Querida", 86.02: "Edda.", 87.4: "La", 90.82: "cuervo,", 95.32: "difícil:", 96.72: "tu", 101.44: "Posdata:", 104.92: "Fermín", 115.52: "Reyes",
};
const PALABRAS = (PALABRAS34 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Escribe", desde: 0, hasta: 375, C: Escribe },
  { nombre: "Lacre", desde: 375, hasta: 440, C: Lacre },
  { nombre: "Queridos", desde: 440, hasta: 679, C: Queridos },
  { nombre: "Niebla", desde: 679, hasta: 933, C: Niebla },
  { nombre: "Carne", desde: 933, hasta: 1170, C: Carne },
  { nombre: "Fotos", desde: 1170, hasta: 1444, C: Fotos },
  { nombre: "Latin", desde: 1444, hasta: 1654, C: Latin },
  { nombre: "Quinto", desde: 1654, hasta: 1943, C: Quinto },
  { nombre: "Posdata", desde: 1943, hasta: 2209, C: Posdata },
  { nombre: "MamaLee", desde: 2209, hasta: 2378, C: MamaLee },
  { nombre: "Respuesta", desde: 2378, hasta: 3148, C: Respuesta },
  { nombre: "Registro", desde: 3148, hasta: 3380, C: Registro },
  { nombre: "LunesCarta", desde: 3380, hasta: DURACION_CARTAREYES, C: LunesCarta },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["garabato", 8.5, 0.3, 2],
  ["crepitar", 11.0, 0.15, 2],
  ["crujido", 13.4, 0.35],
  ["garabato", 15.0, 0.3, 3],
  ["viento", 23.0, 0.2, 3],
  ["pasos", 29.5, 0.15, 1.2],
  ["cuervo", 32.8, 0.3],
  ["golpe", 38.0, 0.35],
  ["camara", 41.5, 0.3],
  ["pito", 47.0, 0.2],
  ["pagina", 48.6, 0.3],
  ["cincel", 50.5, 0.2],
  ["campanilla", 61.5, 0.2],
  ["garabato", 65.0, 0.35],
  ["taza", 69.7, 0.2],
  ["taza", 70.2, 0.2],
  ["crepitar", 71.0, 0.15, 2],
  ["pagina", 74.5, 0.3],
  ["stinger", 76.7, 0.25],
  ["campana", 79.3, 0.25],
  ["pagina", 80.5, 0.25],
  ["garabato", 85.4, 0.2, 2],
  ["garabato", 90.5, 0.2, 2],
  ["garabato", 96.9, 0.2, 2],
  ["campanilla", 103.0, 0.2],
  ["pagina", 105.0, 0.3],
  ["tension", 109.5, 0.2, 2],
  ["grillos", 113.0, 0.15, 4],
];

export const CartaReyes: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA34 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3610}>
        <Titulo texto="Diario de Edda #34" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion34.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_CARTAREYES).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_CARTAREYES - s * FPS)}>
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
