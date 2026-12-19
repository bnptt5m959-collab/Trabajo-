import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA37 from "../boca37.json";
import PALABRAS37 from "../palabras37.json";
import { AlOrgano, Demas, Felicita, Fiesta, Jubilacion, Lleno, Luces, Poema, PrimeraFila, Requiem, SilencioF, Todos } from "./escenas37";

export const DURACION_ACTUACION = 3615;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.5: "diario.", 2.04: "Hoy", 3.7: "colegio.", 9.74: "alegre.", 11.04: "Me", 14.22: "semana.", 15.16: "El", 23.76: "Primero", 44.02: "yo.", 44.66: "Me", 52.76: "Bueno.", 53.96: "Empezó", 60.6: "réquiem.", 61.9: "Con prisa.", 64.4: "Fermín.", 65.34: "Las", 76.02: "miedo.", 76.96: "Cuando", 77.08: "terminé,", 94.18: "siguientes.", 95.28: "La", 100.32: "pedido.", 101.5: "Pero",
};
const PALABRAS = (PALABRAS37 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Fiesta", desde: 0, hasta: 455, C: Fiesta },
  { nombre: "Lleno", desde: 455, hasta: 713, C: Lleno },
  { nombre: "Demas", desde: 713, hasta: 944, C: Demas },
  { nombre: "Poema", desde: 944, hasta: 1295, C: Poema },
  { nombre: "AlOrgano", desde: 1295, hasta: 1583, C: AlOrgano },
  { nombre: "Requiem", desde: 1583, hasta: 1960, C: Requiem },
  { nombre: "Luces", desde: 1960, hasta: 2309, C: Luces },
  { nombre: "SilencioF", desde: 2309, hasta: 2701, C: SilencioF },
  { nombre: "Todos", desde: 2701, hasta: 2858, C: Todos },
  { nombre: "Felicita", desde: 2858, hasta: 3143, C: Felicita },
  { nombre: "Jubilacion", desde: 3143, hasta: 3351, C: Jubilacion },
  { nombre: "PrimeraFila", desde: 3351, hasta: DURACION_ACTUACION, C: PrimeraFila },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["garabato", 9.7, 0.2],
  ["garabato", 11.4, 0.2],
  ["garabato", 12.2, 0.2],
  ["pasos", 16.0, 0.15, 2],
  ["crujido", 21.5, 0.2],
  ["campanilla", 26.8, 0.3, 1.5],
  ["silbido", 29.5, 0.15],
  ["tictac", 34.5, 0.2, 3],
  ["grillos", 36.0, 0.15, 3],
  ["arrastre", 44.5, 0.2, 1],
  ["soplido", 46.9, 0.35],
  ["respiracion", 49.9, 0.3, 1.5],
  ["tension", 56.0, 0.2, 4],
  ["latido", 61.0, 0.2, 3],
  ["stinger", 60.6, 0.3],
  ["zumbido", 65.5, 0.2, 2],
  ["crujido", 69.5, 0.2],
  ["tictac", 78.3, 0.2, 3],
  ["aplausos", 81.6, 0.3, 3],
  ["aplausos", 90.0, 0.4, 4],
  ["sollozo", 101.5, 0.25, 2],
  ["campana", 107.5, 0.2],
  ["golpe", 111.1, 0.3],
  ["campanilla", 113.5, 0.2],
  ["grillos", 115.0, 0.12, 3],
];

export const Actuacion: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA37 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3530}>
        <Titulo texto="Diario de Edda #37" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion37.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_ACTUACION).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_ACTUACION - s * FPS)}>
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
