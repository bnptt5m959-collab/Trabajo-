import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta, clamp } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena, Retrato } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import BOCA2 from "../boca2.json";
import PALABRAS2 from "../palabras2.json";
import {
  Abuela, Armario, CenaSola, Cementerio, Feliz, Flores, Huida, MamaLlora, MamaPregunta, Manos, Merienda, PabloIntro, Pacto,
} from "./escenas2";

export const DURACION_CITA = 3170;
const FPS = 30;

// "Que falta de respeto" lleva tilde; "Que Pablo ya no..." no
const PALABRAS = (PALABRAS2 as { w: string; s: number; e: number }[]).map((p) => (p.s === 26.4 ? { ...p, w: "Qué" } : p));

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Pablo", desde: 0, hasta: 189, C: PabloIntro },
  { nombre: "Mamá llora", desde: 189, hasta: 330, C: MamaLlora },
  { nombre: "Humanidad", desde: 330, hasta: 429, C: (p) => <Retrato {...p} zoom={[1.12, 1.22]} cierreBase={() => 0.5} /> },
  { nombre: "Armario", desde: 429, hasta: 645, C: Armario },
  { nombre: "Flores", desde: 645, hasta: 855, C: Flores },
  { nombre: "Cementerio", desde: 855, hasta: 1110, C: Cementerio },
  { nombre: "Abuela", desde: 1110, hasta: 1398, C: Abuela },
  { nombre: "Merienda", desde: 1398, hasta: 1635, C: Merienda },
  { nombre: "Feliz", desde: 1635, hasta: 1884, C: Feliz },
  { nombre: "Manos", desde: 1884, hasta: 2079, C: Manos },
  {
    nombre: "Rubor", desde: 2079, hasta: 2175,
    C: (p) => <Retrato {...p} sinParpadeo zoom={[1.2, 1.3]} rubor={(f) => interpolate(f, [0, 4, 36, 42], [0, 1, 1, 0], clamp)} />,
  },
  { nombre: "Pacto", desde: 2175, hasta: 2397, C: Pacto },
  { nombre: "Huida", desde: 2397, hasta: 2580, C: Huida },
  { nombre: "Mamá pregunta", desde: 2580, hasta: 2805, C: MamaPregunta },
  { nombre: "Cena sola", desde: 2805, hasta: 2958, C: CenaSola },
  {
    nombre: "Final", desde: 2958, hasta: DURACION_CITA,
    C: (p) => (
      <Retrato
        {...p}
        zoom={[1.05, 1.25]}
        cejas={0.15}
        textoTitulo="Diario de Edda #2"
        titulo={175}
        mirada={(f) => interpolate(f, [72, 80, 104, 112], [0, -26, -26, 0], clamp)}
        cierreBase={(f) => interpolate(f, [126, 134], [0.38, 0.58], clamp)}
      />
    ),
  },
];

const EFECTOS: [string, number, number, number?][] = [
  ["respiracion", 1.9, 0.5],
  ["sollozo", 6.5, 0.5],
  ["sollozo", 8.4, 0.45],
  ["golpe", 12.95, 0.7],
  ["perchas", 14.6, 0.5],
  ["perchas", 17.3, 0.5],
  ["pajaros", 21.6, 0.45],
  ["golpe", 26.35, 0.55],
  ["viento", 28.5, 0.35],
  ["cuervo", 29.0, 0.55],
  ["cuervo", 33.0, 0.45],
  ["grillos", 42.2, 0.7],
  ["grillos", 44.0, 0.7],
  ["sorbo", 50.1, 0.6],
  ["golpe", 53.3, 0.5],
  ["golpe", 61.3, 0.6],
  ["latido", 64.4, 0.7],
  ["latido", 67.0, 0.7],
  ["golpe", 78.5, 0.6],
  ["trueno", 78.6, 0.55],
  ["pasos", 80.1, 0.6],
  ["huida", 80.3, 0.6],
  ["silbido", 80.6, 0.35],
  ["rotura", 92.6, 0.6],
  ["tictac", 93.6, 0.3, 5],
  ["golpe", 104.1, 0.8],
  ["stinger", 104.1, 0.5],
];

export const Cita: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA2 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion2.mp3")} />}
      {[0, 19, 38, 57, 76, 95].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={20 * FPS}>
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
