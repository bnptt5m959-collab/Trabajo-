import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA22 from "../boca22.json";
import PALABRAS22 from "../palabras22.json";
import { Autobus, Cabras, Cuervos, CuidadorEsc, Delfines, Duelo, Esconden, Excursion, LunesMirada, Murcielagos, Rey } from "./escenas22";

export const DURACION_ZOO = 3765;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.46: "diario.", 1.78: "Hoy", 10.02: "tres.", 10.88: "El", 11.04: "primero:", 12.46: "los", 48.48: "Bien.", 49.56: "Ya", 67.6: "Bostezó.", 115.04: "Lunes",
};
const PALABRAS = (PALABRAS22 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Excursión", desde: 0, hasta: 320, C: Excursion },
  { nombre: "Murciélagos", desde: 320, hasta: 785, C: Murcielagos },
  { nombre: "Delfines", desde: 785, hasta: 1100, C: Delfines },
  { nombre: "Cuervos", desde: 1100, hasta: 1530, C: Cuervos },
  { nombre: "Cabras", desde: 1530, hasta: 1700, C: Cabras },
  { nombre: "Rey", desde: 1700, hasta: 1980, C: Rey },
  { nombre: "Duelo", desde: 1980, hasta: 2445, C: Duelo },
  { nombre: "Esconden", desde: 2445, hasta: 2600, C: Esconden },
  { nombre: "Cuidador", desde: 2600, hasta: 2945, C: CuidadorEsc },
  { nombre: "Autobús", desde: 2945, hasta: 3420, C: Autobus },
  { nombre: "Lunes", desde: 3420, hasta: DURACION_ZOO, C: LunesMirada },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pajaros", 0.2, 0.2, 4],
  ["pagina", 5.6, 0.35],
  ["campanilla", 9.6, 0.3],
  ["aleteo", 10.9, 0.3],
  ["tictac", 16.9, 0.25, 3],
  ["pasos", 26.4, 0.3, 1.5],
  ["silbido", 30.0, 0.2],
  ["cuervo", 36.9, 0.3],
  ["cuervo", 42.3, 0.25],
  ["pagina", 48.5, 0.3],
  ["pasos", 54.7, 0.3, 1.5],
  ["trueno", 57.0, 0.15],
  ["campana", 59.4, 0.25],
  ["tension", 64.6, 0.3, 4],
  ["tictac", 66.1, 0.25, 4],
  ["respiracion", 67.6, 0.3],
  ["pasos", 71.9, 0.25, 1],
  ["latido", 76.4, 0.3, 4],
  ["stinger", 80.4, 0.4],
  ["huida", 82.2, 0.35],
  ["arrastre", 84.4, 0.25, 1.5],
  ["grito", 96.5, 0.15],
  ["huida", 96.6, 0.3],
  ["campanilla", 101.3, 0.3],
  ["cuervo", 103.5, 0.35],
  ["pasos", 107.4, 0.3, 1.2],
  ["aleteo", 108.8, 0.35],
  ["grillos", 114.2, 0.2, 4],
];

export const Zoo: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA22 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3680}>
        <Titulo texto="Diario de Edda #22" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion22.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_ZOO).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_ZOO - s * FPS)}>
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
