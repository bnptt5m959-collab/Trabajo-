import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA12 from "../boca12.json";
import PALABRAS12 from "../palabras12.json";
import { Actuacion, Alegria, Apunta, Arreglo, Clase12, Funcion, LagrimaFermin, Publico, Teatro, TutuRosa } from "./escenas12";

export const DURACION_BALLET = 3780;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.44: "diario.", 1.66: "Mamá", 3.24: "ballet.", 7.64: "socializo.", 9.06: "Con", 12.84: "tutú.", 13.9: "Rosa.", 15.6: "Con",
  35.52: "ballet", 45.26: "tutú.", 54.38: "Lunes.", 69.66: "llamaba:", 70.14: "El", 79.84: "retorcí.", 109.64: "tan bien",
};
const PALABRAS = (PALABRAS12 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Apunta", desde: 0, hasta: 340, C: Apunta },
  { nombre: "Tutú", desde: 340, hasta: 680, C: TutuRosa },
  { nombre: "Clase", desde: 680, hasta: 1010, C: Clase12 },
  { nombre: "Alegría", desde: 1010, hasta: 1305, C: Alegria },
  { nombre: "Arreglo", desde: 1305, hasta: 1800, C: Arreglo },
  { nombre: "Función", desde: 1800, hasta: 2215, C: Funcion },
  { nombre: "Actuación", desde: 2215, hasta: 2690, C: Actuacion },
  { nombre: "Público", desde: 2690, hasta: 2990, C: Publico },
  { nombre: "Fermín", desde: 2990, hasta: 3420, C: LagrimaFermin },
  { nombre: "Teatro", desde: 3420, hasta: DURACION_BALLET, C: Teatro },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["pagina", 1.6, 0.4],
  ["golpe", 8.8, 0.3],
  ["arrastre", 12.6, 0.35],
  ["campanilla", 15.6, 0.4],
  ["rotura", 20.9, 0.35],
  ["perchas", 23.0, 0.2, 3],
  ["crujido", 26.8, 0.4],
  ["viento", 31.0, 0.3, 2],
  ["campanilla", 34.2, 0.35],
  ["golpe", 40.8, 0.4],
  ["stinger", 41.6, 0.3],
  ["grillos", 43.6, 0.3, 4],
  ["sorbo", 46.4, 0.4],
  ["aleteo", 51.8, 0.4],
  ["campana", 60.3, 0.35],
  ["aplausos", 63.2, 0.3],
  ["trueno", 69.8, 0.3],
  ["arrastre", 77.2, 0.45],
  ["crujido", 79.6, 0.45],
  ["respiracion", 81.2, 0.35],
  ["latido", 84.2, 0.45],
  ["latido", 85.0, 0.4],
  ["soplido", 87.9, 0.45],
  ["sollozo", 90.4, 0.45],
  ["sollozo", 92.6, 0.4],
  ["sollozo", 94.6, 0.45],
  ["grito", 97.4, 0.25],
  ["campanilla", 101.6, 0.4],
  ["aplausos", 107.4, 0.25],
  ["garabato", 114.6, 0.4],
  ["garabato", 117.3, 0.35],
  ["arrastre", 121.5, 0.4],
  ["golpe", 123.0, 0.8],
  ["stinger", 123.0, 0.5],
];

export const Ballet: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA12 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3690}>
        <Titulo texto="Diario de Edda #12" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion12.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_BALLET - s * FPS)}>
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
