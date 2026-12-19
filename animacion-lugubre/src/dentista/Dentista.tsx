import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA38 from "../boca38.json";
import PALABRAS38 from "../palabras38.json";
import { Antenas, Ernestito, Espera, Mano, Oscuras, Pegatina, Perfectos, Revision, Salida, Torno } from "./escenas38";

export const DURACION_DENTISTA = 3790;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.44: "diario.", 1.78: "Hoy", 10.82: "Todavía.", 11.38: "En", 16.08: "preocupara.", 17.38: "Que", 20.42: "todo.", 21.82: "Dejó", 22.5: "llorar.", 22.84: "Y", 26.6: "entrar.", 27.48: "Me", 30.78: "don", 31.02: "Ernesto.", 32.26: "Muy", 43.06: "levantara", 43.48: "", 45.96: "falta.", 47.24: "Que", 99.5: "Esa", 99.8: "sí", 102.66: "Mamá",
};
const PALABRAS = (PALABRAS38 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Revision", desde: 0, hasta: 325, C: Revision },
  { nombre: "Espera", desde: 325, hasta: 824, C: Espera },
  { nombre: "Ernesto", desde: 824, hasta: 1238, C: Ernestito },
  { nombre: "Mano", desde: 1238, hasta: 1492, C: Mano },
  { nombre: "Oscuras", desde: 1492, hasta: 1944, C: Oscuras },
  { nombre: "Torno", desde: 1944, hasta: 2359, C: Torno },
  { nombre: "Perfectos", desde: 2359, hasta: 2687, C: Perfectos },
  { nombre: "Pegatina", desde: 2687, hasta: 3035, C: Pegatina },
  { nombre: "Salida", desde: 3035, hasta: 3451, C: Salida },
  { nombre: "Antenas", desde: 3451, hasta: DURACION_DENTISTA, C: Antenas },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["latido", 5.0, 0.15, 2],
  ["tictac", 9.0, 0.15, 2],
  ["sollozo", 11.5, 0.25, 3],
  ["pasos", 24.0, 0.2, 1.5],
  ["timbre", 27.6, 0.2],
  ["stinger", 34.8, 0.25],
  ["tension", 39.6, 0.15, 2],
  ["garabato", 47.5, 0.25],
  ["crujido", 49.8, 0.3],
  ["pagina", 57.0, 0.25],
  ["garabato", 62.6, 0.2],
  ["zumbido", 65.7, 0.25, 5],
  ["tictac", 77.0, 0.15, 2],
  ["campanilla", 80.0, 0.3],
  ["garabato", 92.0, 0.2],
  ["arrastre", 94.5, 0.2, 1],
  ["garabato", 96.4, 0.2],
  ["pasos", 101.2, 0.15, 1.2],
  ["grillos", 113.0, 0.12, 3],
  ["campanilla", 121.2, 0.25],
];

export const Dentista: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA38 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3705}>
        <Titulo texto="Diario de Edda #38" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion38.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_DENTISTA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_DENTISTA - s * FPS)}>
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
