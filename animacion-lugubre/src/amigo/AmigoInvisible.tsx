import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA30 from "../boca30.json";
import PALABRAS30 from "../palabras30.json";
import { Clase, Contrario, Enciende, Intercambio, Invisible, Saludo, Tarjeta, Unicornios, Vitrinas } from "./escenas30";

export const DURACION_AMIGOINVISIBLE = 3385;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  11.94: "fondo.", 27.38: "cinco", 37.22: "Olor", 37.56: "a", 37.74: "lavanda.", 39.82: "alegre.", 45.38: "escribí:", 100.46: "mirada.", 101.5: "Lunes",
};
const PALABRAS = (PALABRAS30 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Clase", desde: 0, hasta: 384, C: Clase },
  { nombre: "Contrario", desde: 384, hasta: 785, C: Contrario },
  { nombre: "Vitrinas", desde: 785, hasta: 1171, C: Vitrinas },
  { nombre: "Tarjeta", desde: 1171, hasta: 1642, C: Tarjeta },
  { nombre: "Intercambio", desde: 1642, hasta: 1991, C: Intercambio },
  { nombre: "Enciende", desde: 1991, hasta: 2374, C: Enciende },
  { nombre: "Unicornios", desde: 2374, hasta: 2757, C: Unicornios },
  { nombre: "Saludo", desde: 2757, hasta: 3045, C: Saludo },
  { nombre: "Invisible", desde: 3045, hasta: DURACION_AMIGOINVISIBLE, C: Invisible },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["garabato", 2.9, 0.3],
  ["arrastre", 9.5, 0.2, 1.5],
  ["stinger", 13.3, 0.3],
  ["perchas", 17.0, 0.2, 1.5],
  ["campanilla", 22.3, 0.2],
  ["pasos", 29.0, 0.2, 1.5],
  ["campana", 30.2, 0.2],
  ["tension", 33.8, 0.2, 2],
  ["garabato", 37.2, 0.25],
  ["pagina", 41.0, 0.3],
  ["arrastre", 43.0, 0.25, 1],
  ["garabato", 45.0, 0.3],
  ["garabato", 49.0, 0.25],
  ["garabato", 51.5, 0.25],
  ["crujido", 56.8, 0.3],
  ["latido", 61.0, 0.2, 3],
  ["tictac", 64.3, 0.2, 2],
  ["crepitar", 70.9, 0.25, 3],
  ["soplido", 74.8, 0.35],
  ["pajaros", 76.2, 0.15, 2.5],
  ["crepitar", 77.4, 0.2, 2],
  ["crujido", 81.8, 0.25],
  ["campanilla", 85.8, 0.3],
  ["pito", 87.0, 0.15],
  ["viento", 91.0, 0.15, 3],
  ["pasos", 92.0, 0.2, 1.5],
  ["stinger", 100.0, 0.25],
  ["grillos", 101.5, 0.15, 4],
  ["latido", 108.8, 0.25, 1.5],
];

export const AmigoInvisible: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA30 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3300}>
        <Titulo texto="Diario de Edda #30" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion30.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_AMIGOINVISIBLE).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_AMIGOINVISIBLE - s * FPS)}>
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
