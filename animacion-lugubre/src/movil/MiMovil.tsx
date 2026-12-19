import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA40 from "../boca40.json";
import PALABRAS40 from "../palabras40.json";
import { Apps, Chat, Duda, Fondo, Grupo, GrupoClase, Llamada, Mapa, Pasos, Regalo, Selfie } from "./escenas40";

export const DURACION_MIMOVIL = 3875;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.52: "diario.", 2.02: "Mamá", 13.94: "GPS.", 14.96: "Tiene", 18.96: "tres:", 37.32: "feliz.", 38.66: "Le", 41.54: "familia.", 42.52: "En", 52.22: "lee.", 53.98: "velatorios.", 55.16: "Me", 57.54: "pasos.", 58.94: "Ayer", 59.7: "mil,", 70.18: "sitio.", 71.18: "Los", 74.98: "personas.", 76.24: "Un", 78.12: "segundos.", 79.42: "Lo", 80.2: "silenciado.", 81.76: "Para", 91.26: "solo.", 92.48: "Salí", 95.3: "conejo.", 96.76: "He",
};
const PALABRAS = (PALABRAS40 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Regalo", desde: 0, hasta: 227, C: Regalo },
  { nombre: "Mapa", desde: 227, hasta: 449, C: Mapa },
  { nombre: "Apps", desde: 449, hasta: 1004, C: Apps },
  { nombre: "Grupo", desde: 1004, hasta: 1363, C: Grupo },
  { nombre: "Chat", desde: 1363, hasta: 1655, C: Chat },
  { nombre: "Pasos", desde: 1655, hasta: 2036, C: Pasos },
  { nombre: "Duda", desde: 2036, hasta: 2231, C: Duda },
  { nombre: "GrupoClase", desde: 2231, hasta: 2599, C: GrupoClase },
  { nombre: "Selfie", desde: 2599, hasta: 3059, C: Selfie },
  { nombre: "Llamada", desde: 3059, hasta: 3451, C: Llamada },
  { nombre: "Fondo", desde: 3451, hasta: DURACION_MIMOVIL, C: Fondo },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 2.4, 0.25],
  ["stinger", 6.0, 0.2],
  ["pito", 10.6, 0.2],
  ["pito", 11.5, 0.2],
  ["latido", 13.9, 0.2, 1.5],
  ["pagina", 15.3, 0.2],
  ["crujido", 20.4, 0.2],
  ["tictac", 23.8, 0.25, 1.5],
  ["timbre", 25.4, 0.15, 1.2],
  ["viento", 27.6, 0.15, 2],
  ["pasos", 31.8, 0.3, 1.5],
  ["pito", 35.0, 0.15],
  ["garabato", 39.1, 0.3],
  ["pito", 44.1, 0.2],
  ["pito", 46.8, 0.2],
  ["pito", 48.1, 0.2],
  ["stinger", 53.3, 0.2],
  ["pasos", 56.7, 0.3, 4],
  ["aplausos", 65.1, 0.2, 2.5],
  ["silbido", 65.3, 0.15],
  ["pito", 76.2, 0.12],
  ["pito", 76.4, 0.12],
  ["pito", 76.7, 0.12],
  ["pito", 77.0, 0.12],
  ["pito", 77.4, 0.12],
  ["pito", 77.8, 0.12],
  ["golpe", 80.2, 0.3],
  ["camara", 87.6, 0.35],
  ["trompetilla", 90.9, 0.15],
  ["rotura", 96.8, 0.2],
  ["arrastre", 98.4, 0.2],
  ["tension", 100.4, 0.15, 1.5],
  ["timbre", 102.9, 0.3, 2],
  ["grillos", 107.0, 0.1, 6],
  ["stinger", 113.2, 0.2],
  ["pito", 117.7, 0.15],
  ["latido", 121.7, 0.2, 1.2],
  ["pito", 125.7, 0.2],
];

export const MiMovil: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA40 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3790}>
        <Titulo texto="Diario de Edda #40" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion40.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_MIMOVIL).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_MIMOVIL - s * FPS)}>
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
