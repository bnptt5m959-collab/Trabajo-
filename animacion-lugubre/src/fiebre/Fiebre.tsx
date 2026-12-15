import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA11 from "../boca11.json";
import PALABRAS11 from "../palabras11.json";
import { Abuela11, Baja, Cama, CatalogoEsc, Diagnostico, Estetoscopio, Final11, Frente, MamaPilla, SalaEspera, Visita, Zumo } from "./escenas11";

export const DURACION_FIEBRE = 3690;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.46: "diario.", 2.02: "Hoy", 8.78: "frente.", 9.94: "Dijo", 19.2: "con tos", 110.98: "colegio.", 113.62: "duró.",
};
const PALABRAS = (PALABRAS11 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Cama", desde: 0, hasta: 225, C: Cama },
  { nombre: "Frente", desde: 225, hasta: 455, C: Frente },
  { nombre: "Espera", desde: 455, hasta: 820, C: SalaEspera },
  { nombre: "Estetoscopio", desde: 820, hasta: 1180, C: Estetoscopio },
  { nombre: "Diagnóstico", desde: 1180, hasta: 1490, C: Diagnostico },
  { nombre: "Zumo", desde: 1490, hasta: 1795, C: Zumo },
  { nombre: "Visita", desde: 1795, hasta: 2045, C: Visita },
  { nombre: "Catálogo", desde: 2045, hasta: 2405, C: CatalogoEsc },
  { nombre: "Mamá", desde: 2405, hasta: 2650, C: MamaPilla },
  { nombre: "Abuela", desde: 2650, hasta: 3020, C: Abuela11 },
  { nombre: "Baja", desde: 3020, hasta: 3290, C: Baja },
  { nombre: "Final", desde: 3290, hasta: DURACION_FIEBRE, C: Final11 },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["latido", 4.9, 0.45],
  ["latido", 5.6, 0.45],
  ["crepitar", 10.6, 0.35, 2.5],
  ["pasos", 15.4, 0.35],
  ["sollozo", 19.0, 0.2],
  ["arrastre", 25.4, 0.45],
  ["latido", 31.0, 0.5],
  ["golpe", 33.2, 0.3],
  ["golpe", 33.6, 0.3],
  ["golpe", 34.0, 0.3],
  ["tension", 36.0, 0.35, 2.5],
  ["golpe", 41.0, 0.6],
  ["stinger", 47.4, 0.3],
  ["pagina", 49.8, 0.4],
  ["sorbo", 53.8, 0.4],
  ["sorbo", 57.6, 0.45],
  ["pasos", 60.0, 0.4],
  ["golpe", 64.6, 0.35],
  ["pagina", 68.6, 0.45],
  ["campanilla", 71.6, 0.35],
  ["arrastre", 77.2, 0.35],
  ["arrastre", 81.4, 0.45],
  ["campanilla", 85.8, 0.35],
  ["timbre", 88.3, 0.35],
  ["stinger", 96.2, 0.3],
  ["campana", 99.2, 0.35],
  ["grillos", 100.8, 0.35, 8],
  ["tictac", 103.2, 0.3, 2],
  ["golpe", 105.9, 0.35],
  ["pasos", 109.8, 0.35],
  ["golpe", 119.9, 0.8],
  ["stinger", 119.9, 0.5],
];

export const Fiebre: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA11 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3600}>
        <Titulo texto="Diario de Edda #11" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion11.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_FIEBRE - s * FPS)}>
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
