import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA42 from "../boca42.json";
import PALABRAS42 from "../palabras42.json";
import { AbuelaOpina, Anillo, Cafe, Cita, Contado, FuneralTia, Investiga, LunesEscucha, Ojos, PrimeraVista, Primero, Vivos } from "./escenas42";

export const DURACION_MAMAFERMIN = 3660;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  21.84: "Encarna.", 44.56: "«Pagó", 45.06: "contado.»", 51.3: "tanatorio.", 51.86: "De", 59.5: "mundo.", 60.42: "A", 103.88: "dijo:", 104.24: "«Qué", 105.72: "elegante.»", 107.82: "dijo:", 108.2: "«Talla", 109.0: "cuarenta.»",
};
const PALABRAS = (PALABRAS42 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Investiga", desde: 0, hasta: 347, C: Investiga },
  { nombre: "Ojos", desde: 347, hasta: 557, C: Ojos },
  { nombre: "FuneralTia", desde: 557, hasta: 1000, C: FuneralTia },
  { nombre: "PrimeraVista", desde: 1000, hasta: 1104, C: PrimeraVista },
  { nombre: "Contado", desde: 1104, hasta: 1409, C: Contado },
  { nombre: "Cafe", desde: 1409, hasta: 1744, C: Cafe },
  { nombre: "Vivos", desde: 1744, hasta: 1883, C: Vivos },
  { nombre: "Cita", desde: 1883, hasta: 2292, C: Cita },
  { nombre: "Anillo", desde: 2292, hasta: 2551, C: Anillo },
  { nombre: "AbuelaOpina", desde: 2551, hasta: 2954, C: AbuelaOpina },
  { nombre: "Primero", desde: 2954, hasta: 3326, C: Primero },
  { nombre: "LunesEscucha", desde: 3326, hasta: DURACION_MAMAFERMIN, C: LunesEscucha },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 2.4, 0.2],
  ["stinger", 9.3, 0.2],
  ["campanilla", 13.9, 0.25],
  ["campana", 19.7, 0.2, 3],
  ["sollozo", 23.7, 0.15, 2],
  ["pagina", 26.3, 0.15],
  ["latido", 33.4, 0.15, 1.5],
  ["tictac", 40.0, 0.2, 3],
  ["stinger", 44.6, 0.25],
  ["taza", 49.6, 0.2],
  ["sorbo", 53.0, 0.2],
  ["pasos", 58.1, 0.2, 1],
  ["campana", 62.8, 0.15, 2],
  ["pasos", 68.0, 0.2, 1.5],
  ["stinger", 74.8, 0.2],
  ["campanilla", 78.0, 0.2],
  ["pagina", 79.8, 0.2],
  ["stinger", 89.7, 0.2],
  ["pajaros", 91.0, 0.1, 3],
  ["stinger", 107.3, 0.25],
  ["latido", 110.6, 0.2, 1.2],
  ["grillos", 113.0, 0.08, 4],
];

export const MamaFermin: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA42 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3575}>
        <Titulo texto="Diario de Edda #42" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion42.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_MAMAFERMIN).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_MAMAFERMIN - s * FPS)}>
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
