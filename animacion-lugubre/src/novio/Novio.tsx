import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import BOCA4 from "../boca4.json";
import PALABRAS4 from "../palabras4.json";
import { CaraNoDormir, CenaTres, Consejera, Consejos, Espejo, LlegaFermin, RetratoFamilia, Suplica, Tristeza, VestidoRojo } from "./escenas4";

export const DURACION_NOVIO = 2600;
const FPS = 30;

// Correcciones de la transcripción (por segundo de inicio); "" elimina la palabra
const ARREGLOS: Record<number, string> = {
  0.9: "cita.", 2.26: "Con", 2.72: "hombre.", 4.02: "Vivo.", 7.04: "Pablo,", 22.34: "asusta.", 23.78: "Que",
  24.0: "llevara", 24.28: "", 25.92: "que", 27.86: "Y", 39.04: "Rojo.", 40.2: "Como",
  63.34: "dijo:", 64.42: "«Tienes", 65.36: "dormir».", 80.32: "Cansado", 82.24: "Como",
};
const PALABRAS = (PALABRAS4 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Espejo", desde: 0, hasta: 165, C: Espejo },
  { nombre: "Tristeza", desde: 165, hasta: 415, C: Tristeza },
  { nombre: "Consejera", desde: 415, hasta: 600, C: Consejera },
  { nombre: "Consejos", desde: 600, hasta: 1010, C: Consejos },
  { nombre: "Vestido rojo", desde: 1010, hasta: 1290, C: VestidoRojo },
  { nombre: "Fermín", desde: 1290, hasta: 1590, C: LlegaFermin },
  { nombre: "Cena", desde: 1590, hasta: 1835, C: CenaTres },
  { nombre: "Cara", desde: 1835, hasta: 2110, C: CaraNoDormir },
  { nombre: "Súplica", desde: 2110, hasta: 2330, C: Suplica },
  { nombre: "Familia", desde: 2330, hasta: DURACION_NOVIO, C: (p) => <RetratoFamilia {...p} titulo={2505 - 2330} /> },
];

const EFECTOS: [string, number, number, number?][] = [
  ["golpe", 4.0, 0.4],
  ["lluvia", 5.6, 0.3, 8.2],
  ["trueno", 11.0, 0.3],
  ["pagina", 14.5, 0.5],
  ["pagina", 20.0, 0.45],
  ["golpe", 22.15, 0.5],
  ["pagina", 23.55, 0.5],
  ["pagina", 27.6, 0.5],
  ["golpe", 30.45, 0.75],
  ["silbido", 37.3, 0.35],
  ["stinger", 39.0, 0.4],
  ["timbre", 42.7, 0.6],
  ["arrastre", 43.2, 0.45],
  ["cuervo", 46.6, 0.4],
  ["latido", 48.3, 0.7],
  ["latido", 49.4, 0.6],
  ["tictac", 55.2, 0.3, 3.5],
  ["sorbo", 56.4, 0.5],
  ["taza", 58.6, 0.35],
  ["latido", 66.9, 0.6],
  ["latido", 67.9, 0.55],
  ["sollozo", 74.7, 0.3],
  ["campana", 77.9, 0.3],
  ["respiracion", 80.3, 0.45],
  ["golpe", 83.3, 0.8],
  ["stinger", 83.3, 0.5],
];

export const Novio: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA4 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion4.mp3")} />}
      {[0, 19, 38, 57, 76].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_NOVIO - s * FPS)}>
          <Audio src={staticFile("sfx/zumbido.wav")} volume={0.2} />
        </Sequence>
      ))}
      {EFECTOS.map(([archivo, s, vol, max], i) => (
        <Sequence key={i} name={archivo} from={Math.round(s * FPS)} durationInFrames={max ? Math.round(max * FPS) : undefined}>
          <Audio src={staticFile(`sfx/${archivo}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  </VozContexto.Provider>
);
