import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA27 from "../boca27.json";
import PALABRAS27 from "../palabras27.json";
import { Cartas, Cena, Cobertura, CuervosEsc, Enviar, FerminNo, Llevarselo, LunesDesconectado, OuijaEsc, SinInternet, Videollamada, Vuelve } from "./escenas27";

export const DURACION_INTERNET = 3500;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 24.78: "Cree", 49.0: "seguidos.", 49.52: "Al", 57.98: "wifi.", 58.92: "La", 64.98: "cenar.", 65.54: "Para", 67.06: "vez,", 68.06: "usé", 68.56: "ouija.", 81.4: "Preguntando:", 85.66: "videollamada.", 85.9: "", 90.94: "", 105.76: "Lunes",
};
const PALABRAS = (PALABRAS27 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Sin internet", desde: 0, hasta: 305, C: SinInternet },
  { nombre: "Cobertura", desde: 305, hasta: 600, C: Cobertura },
  { nombre: "Fermín", desde: 600, hasta: 820, C: FerminNo },
  { nombre: "Cartas", desde: 820, hasta: 1095, C: Cartas },
  { nombre: "Enviar", desde: 1095, hasta: 1340, C: Enviar },
  { nombre: "Cuervos", desde: 1340, hasta: 1765, C: CuervosEsc },
  { nombre: "Cena", desde: 1765, hasta: 1965, C: Cena },
  { nombre: "Ouija", desde: 1965, hasta: 2290, C: OuijaEsc },
  { nombre: "Videollamada", desde: 2290, hasta: 2690, C: Videollamada },
  { nombre: "Vuelve", desde: 2690, hasta: 2940, C: Vuelve },
  { nombre: "Llevárselo", desde: 2940, hasta: 3170, C: Llevarselo },
  { nombre: "Lunes", desde: 3170, hasta: DURACION_INTERNET, C: LunesDesconectado },
];

const EFECTOS: [string, number, number, number?][] = [
  ["rotura", 1.8, 0.2],
  ["pito", 2.0, 0.15],
  ["tictac", 4.6, 0.2, 2],
  ["sollozo", 8.3, 0.35],
  ["pasos", 10.3, 0.3, 4],
  ["viento", 17.1, 0.2, 3],
  ["pagina", 20.2, 0.3],
  ["crujido", 29.7, 0.25],
  ["garabato", 31.1, 0.35, 2.5],
  ["crepitar", 34.3, 0.3, 2],
  ["golpe", 39.0, 0.25],
  ["aleteo", 41.4, 0.3],
  ["cuervo", 44.8, 0.35],
  ["cuervo", 50.6, 0.25],
  ["aleteo", 51.9, 0.4],
  ["campanilla", 54.0, 0.3],
  ["stinger", 56.7, 0.2],
  ["aleteo", 59.0, 0.3],
  ["cuervo", 61.5, 0.35],
  ["sorbo", 63.6, 0.3],
  ["viento", 65.6, 0.15, 3],
  ["arrastre", 72.1, 0.25, 2],
  ["pasos", 76.6, 0.3, 1],
  ["stinger", 78.4, 0.3],
  ["tension", 81.4, 0.2, 3],
  ["trompetilla", 87.2, 0.12],
  ["timbre", 90.0, 0.25],
  ["sollozo", 92.3, 0.3],
  ["campanilla", 100.9, 0.25],
  ["cuervo", 103.3, 0.4],
  ["cuervo", 104.0, 0.3],
  ["grillos", 105.8, 0.2, 4],
];

export const Internet: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA27 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3420}>
        <Titulo texto="Diario de Edda #27" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion27.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_INTERNET).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_INTERNET - s * FPS)}>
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
