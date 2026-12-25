import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA43 from "../boca43.json";
import PALABRAS43 from "../palabras43.json";
import { Comedor, Escalera, Gimnasia, Intro, Lengua, Manana, Mates, Plastica, Recreo, Salida } from "./escenas43";

export const DURACION_DIACOLE = 4240;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  15.42: "se", 15.54: "santigua.", 25.88: "Cincuenta", 41.0: "«alegría».", 43.52: "fue:", 44.24: "«La", 44.98: "pasajera.»", 58.34: "malabares.", 58.54: "", 62.08: "Lunes", 69.82: "Gimnasia.", 104.44: "A Fermín", 106.48: "Lunes",
};
const PALABRAS = (PALABRAS43 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro", desde: 0, hasta: 218, C: Intro },
  { nombre: "Escalera", desde: 218, hasta: 596, C: Escalera },
  { nombre: "Mates", desde: 596, hasta: 1069, C: Mates },
  { nombre: "Lengua", desde: 1069, hasta: 1575, C: Lengua },
  { nombre: "Recreo", desde: 1575, hasta: 2042, C: Recreo },
  { nombre: "Gimnasia", desde: 2042, hasta: 2548, C: Gimnasia },
  { nombre: "Comedor", desde: 2548, hasta: 2902, C: Comedor },
  { nombre: "Plastica", desde: 2902, hasta: 3502, C: Plastica },
  { nombre: "Salida", desde: 3502, hasta: 3926, C: Salida },
  { nombre: "Manana", desde: 3926, hasta: DURACION_DIACOLE, C: Manana },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 1.0, 0.2],
  ["campana", 7.3, 0.2, 2],
  ["pasos", 13.8, 0.3, 1.5],
  ["stinger", 17.0, 0.2],
  ["timbre", 19.9, 0.2, 1.2],
  ["garabato", 24.0, 0.25],
  ["stinger", 33.6, 0.2],
  ["timbre", 35.6, 0.2, 1.2],
  ["garabato", 42.8, 0.3],
  ["stinger", 49.0, 0.2],
  ["timbre", 52.5, 0.2, 1.2],
  ["pajaros", 53.0, 0.1, 6],
  ["stinger", 66.7, 0.2],
  ["pito", 69.8, 0.3],
  ["pasos", 73.7, 0.2, 8],
  ["pito", 78.5, 0.25],
  ["timbre", 84.9, 0.2, 1.2],
  ["taza", 88.0, 0.2],
  ["stinger", 95.0, 0.2],
  ["timbre", 96.7, 0.2, 1.2],
  ["garabato", 102.4, 0.3],
  ["stinger", 113.7, 0.2],
  ["timbre", 116.7, 0.25, 2],
  ["pasos", 119.8, 0.2, 2],
  ["trueno", 124.6, 0.15],
  ["stinger", 128.7, 0.2],
  ["grillos", 131.0, 0.08, 5],
  ["latido", 137.7, 0.2, 1.2],
];

export const DiaCole: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA43 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={4155}>
        <Titulo texto="Diario de Edda #43" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion43.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_DIACOLE).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_DIACOLE - s * FPS)}>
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
