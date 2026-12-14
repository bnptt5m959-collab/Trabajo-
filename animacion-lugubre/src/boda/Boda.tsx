import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA9 from "../boca9.json";
import PALABRAS9 from "../palabras9.json";
import {
  Anillos, Anuncio, Banquete, CapillaCementerio, Familia9, FinTemporada, Invitados, Muerte, Oposicion, PabloFlores, PsicoLlora, RamoAbuela,
} from "./escenas9";

export const DURACION_BODA = 3600;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.4: "diario.", 1.82: "Mamá", 2.86: "Fermín.", 4.0: "El", 8.98: "aceptado.", 9.68: "Por", 16.6: "descuento.", 17.86: "Trabaja",
  20.5: "invitados.", 21.9: "Mi", 27.64: "yerno.", 53.16: "Lunes", 60.94: "Levanté", 69.62: "Dijeron:", 84.2: "", 87.6: "Lunes.",
  104.98: "Lunes.",
};
const PALABRAS = (PALABRAS9 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Anuncio", desde: 0, hasta: 372, C: Anuncio },
  { nombre: "Capilla", desde: 372, hasta: 590, C: CapillaCementerio },
  { nombre: "Invitados", desde: 590, hasta: 918, C: Invitados },
  { nombre: "Pablo", desde: 918, hasta: 1194, C: PabloFlores },
  { nombre: "Psicóloga", desde: 1194, hasta: 1494, C: PsicoLlora },
  { nombre: "Anillos", desde: 1494, hasta: 1710, C: Anillos },
  { nombre: "Oposición", desde: 1710, hasta: 2082, C: Oposicion },
  { nombre: "Muerte", desde: 2082, hasta: 2328, C: Muerte },
  { nombre: "Banquete", desde: 2328, hasta: 2736, C: Banquete },
  { nombre: "Ramo", desde: 2736, hasta: 3012, C: RamoAbuela },
  { nombre: "Familia", desde: 3012, hasta: 3366, C: Familia9 },
  { nombre: "Fin", desde: 3366, hasta: DURACION_BODA, C: FinTemporada },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["golpe", 2.9, 0.35],
  ["latido", 10.6, 0.5],
  ["latido", 11.3, 0.5],
  ["campana", 12.5, 0.4],
  ["cuervo", 13.5, 0.4],
  ["golpe", 16.5, 0.35],
  ["arrastre", 17.8, 0.4],
  ["campana", 19.8, 0.3],
  ["arrastre", 21.4, 0.4],
  ["tictac", 28.9, 0.3, 1.5],
  ["pasos", 30.6, 0.4],
  ["golpe", 37.0, 0.35],
  ["sollozo", 42.3, 0.5],
  ["sollozo", 45.5, 0.4],
  ["crujido", 51.4, 0.4],
  ["aleteo", 55.6, 0.4],
  ["tension", 59.8, 0.35, 2],
  ["golpe", 60.9, 0.4],
  ["stinger", 65.0, 0.3],
  ["campana", 71.2, 0.35],
  ["stinger", 73.3, 0.3],
  ["taza", 77.7, 0.4],
  ["golpe", 89.9, 0.35],
  ["silbido", 92.1, 0.4],
  ["golpe", 94.2, 0.35],
  ["aplausos", 95.7, 0.45],
  ["huida", 98.2, 0.35],
  ["golpe", 102.0, 0.3],
  ["golpe", 103.3, 0.3],
  ["golpe", 106.6, 0.3],
  ["tictac", 110.0, 0.35, 2],
  ["campana", 112.4, 0.4],
  ["golpe", 117.2, 0.8],
  ["stinger", 117.2, 0.5],
];

export const Boda: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA9 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3520}>
        <Titulo texto="Diario de Edda #9" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion9.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_BODA - s * FPS)}>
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
