import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA8 from "../boca8.json";
import PALABRAS8 from "../palabras8.json";
import { Bingo, Despedida, Foto, Habitacion8, Llegada, Pasillo8, Sillon, Testamento } from "./escenas8";

export const DURACION_ABUELA = 2270;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  1.58: "abuela.", 2.76: "A", 3.16: "otra.", 4.34: "La", 6.62: "momento.", 8.5: "Vive", 9.34: "residencia.",
  11.08: "Yo", 11.54: "visitarla.", 12.1: "Y", 14.02: "", 17.52: "noventa y cuatro", 18.22: "años.", 19.76: "Ha",
  20.72: "maridos.", 22.36: "Por",
};
const PALABRAS = (PALABRAS8 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Llegada", desde: 0, hasta: 245, C: Llegada },
  { nombre: "Pasillo", desde: 245, hasta: 470, C: Pasillo8 },
  { nombre: "Remedios", desde: 470, hasta: 760, C: Habitacion8 },
  { nombre: "Bingo", desde: 760, hasta: 1095, C: Bingo },
  { nombre: "Testamento", desde: 1095, hasta: 1275, C: Testamento },
  { nombre: "Sillón", desde: 1275, hasta: 1490, C: Sillon },
  { nombre: "Foto", desde: 1490, hasta: 1840, C: Foto },
  { nombre: "Despedida", desde: 1840, hasta: DURACION_ABUELA, C: Despedida },
];

const EFECTOS: [string, number, number, number?][] = [
  ["arrastre", 0.5, 0.4],
  ["golpe", 2.2, 0.5],
  ["pasos", 8.4, 0.4],
  ["tictac", 9.0, 0.25, 3],
  ["arrastre", 13.4, 0.4],
  ["golpe", 19.9, 0.35],
  ["golpe", 20.3, 0.35],
  ["golpe", 20.7, 0.35],
  ["latido", 22.6, 0.5],
  ["latido", 23.4, 0.5],
  ["campana", 26.2, 0.3],
  ["arrastre", 28.3, 0.4],
  ["golpe", 30.2, 0.35],
  ["golpe", 31.4, 0.35],
  ["golpe", 32.6, 0.35],
  ["campanilla", 35.0, 0.4],
  ["stinger", 35.0, 0.3],
  ["pagina", 38.0, 0.5],
  ["pagina", 40.4, 0.5],
  ["tension", 45.4, 0.4, 2],
  ["camara", 54.85, 0.5],
  ["arrastre", 58.6, 0.4],
  ["golpe", 59.8, 0.4],
  ["latido", 65.5, 0.4],
  ["golpe", 71.6, 0.8],
  ["stinger", 71.6, 0.5],
];

export const Abuela: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA8 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2150}>
        <Titulo texto="Diario de Edda #8" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion8.mp3")} />}
      {[0, 19, 38, 57].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_ABUELA - s * FPS)}>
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
