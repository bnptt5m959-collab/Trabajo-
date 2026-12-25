import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA46 from "../boca46.json";
import PALABRAS46 from "../palabras46.json";
import { CuervoVentana, Folios, Fotosintesis, Intro46, LunesNervios, Nervios, Nota8, Orgullo, Pluma, Redaccion, Rios, Suspiro } from "./escenas46";

export const DURACION_EXAMENSORPRESA = 4135;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 14.12: "Dijo:", 15.24: "«Guardad", 15.76: "libros.»", 42.76: "De luto.", 65.18: "Tajo.", 66.56: "Duero.", 68.22: "Estigia.", 109.7: "Estigia.", 114.02: "«Original,", 115.0: "preocupante.»", 119.02: "Mamá", 122.06: "Fermín", 122.6: "asintió.",
};
const PALABRAS = (PALABRAS46 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro46", desde: 0, hasta: 322, C: Intro46 },
  { nombre: "Folios", desde: 322, hasta: 693, C: Folios },
  { nombre: "Nervios", desde: 693, hasta: 1122, C: Nervios },
  { nombre: "Pluma", desde: 1122, hasta: 1391, C: Pluma },
  { nombre: "Fotosintesis", desde: 1391, hasta: 1819, C: Fotosintesis },
  { nombre: "Rios", desde: 1819, hasta: 2225, C: Rios },
  { nombre: "Redaccion", desde: 2225, hasta: 2573, C: Redaccion },
  { nombre: "CuervoVentana", desde: 2573, hasta: 2836, C: CuervoVentana },
  { nombre: "Suspiro", desde: 2836, hasta: 3124, C: Suspiro },
  { nombre: "Nota8", desde: 3124, hasta: 3571, C: Nota8 },
  { nombre: "Orgullo", desde: 3571, hasta: 3833, C: Orgullo },
  { nombre: "LunesNervios", desde: 3833, hasta: DURACION_EXAMENSORPRESA, C: LunesNervios },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 1.0, 0.2],
  ["stinger", 2.3, 0.25],
  ["pasos", 11.1, 0.2, 1.5],
  ["pagina", 13.0, 0.25],
  ["golpe", 15.5, 0.2],
  ["tension", 17.5, 0.15, 3],
  ["tictac", 24.0, 0.15, 6],
  ["rotura", 35.0, 0.15, 1],
  ["golpe", 35.2, 0.2],
  ["garabato", 38.5, 0.2],
  ["stinger", 42.8, 0.2],
  ["garabato", 46.5, 0.25],
  ["crujido", 54.5, 0.2],
  ["garabato", 62.5, 0.25],
  ["stinger", 68.2, 0.2],
  ["garabato", 75.5, 0.25],
  ["viento", 81.5, 0.12, 3],
  ["tictac", 86.0, 0.12, 4],
  ["cuervo", 90.8, 0.25],
  ["timbre", 95.2, 0.25, 1.5],
  ["respiracion", 97.8, 0.2, 1.5],
  ["pagina", 104.5, 0.25],
  ["stinger", 106.9, 0.25],
  ["garabato", 114.0, 0.25],
  ["stinger", 122.1, 0.2],
  ["latido", 130.5, 0.2, 1.2],
];

export const ExamenSorpresa: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA46 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={4050}>
        <Titulo texto="Diario de Edda #46" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion46.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_EXAMENSORPRESA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_EXAMENSORPRESA - s * FPS)}>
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
