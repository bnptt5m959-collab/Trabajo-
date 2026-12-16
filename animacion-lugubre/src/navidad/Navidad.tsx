import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA26 from "../boca26.json";
import PALABRAS26 from "../palabras26.json";
import { Calendario, Concurso, Cruz, CuraEsc, Demas, Dibujo, Explica, Firma, Gane, Jurado } from "./escenas26";

export const DURACION_NAVIDAD = 3615;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 2.02: "Ayuntamiento", 12.4: "pueblo.", 13.3: "Los", 17.7: "Papá", 27.78: "gárgolas", 28.3: "y", 39.82: "espinas.", 40.92: "El", 46.18: "dijo:", 47.42: "Bonita,", 58.92: "diferente.", 60.44: "Que", 61.46: "cruz,", 62.2: "el belén", 63.36: "final.", 63.76: "Y", 67.82: "identifico.", 68.88: "El", 88.56: "Papá", 88.9: "Noel", 89.06: "", 94.26: "gárgolas.", 105.52: "les", 105.68: "reconforta.", 106.98: "Lunes",
};
const PALABRAS = (PALABRAS26 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Concurso", desde: 0, hasta: 395, C: Concurso },
  { nombre: "Demás", desde: 395, hasta: 610, C: Demas },
  { nombre: "Dibujo", desde: 610, hasta: 990, C: Dibujo },
  { nombre: "Cruz", desde: 990, hasta: 1225, C: Cruz },
  { nombre: "Jurado", desde: 1225, hasta: 1565, C: Jurado },
  { nombre: "Explica", desde: 1565, hasta: 2065, C: Explica },
  { nombre: "Cura", desde: 2065, hasta: 2535, C: CuraEsc },
  { nombre: "Gané", desde: 2535, hasta: 2860, C: Gane },
  { nombre: "Calendario", desde: 2860, hasta: 3210, C: Calendario },
  { nombre: "Firma", desde: 3210, hasta: DURACION_NAVIDAD, C: Firma },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.3],
  ["pagina", 5.9, 0.3],
  ["campanilla", 9.4, 0.25],
  ["garabato", 13.7, 0.3],
  ["garabato", 15.6, 0.3],
  ["trompetilla", 18.6, 0.15],
  ["garabato", 20.4, 0.4, 3],
  ["pagina", 23.2, 0.3],
  ["pagina", 23.9, 0.3],
  ["pagina", 24.6, 0.3],
  ["campana", 33.1, 0.3],
  ["tension", 37.2, 0.2, 3],
  ["grillos", 43.4, 0.3, 2],
  ["campanilla", 47.4, 0.25],
  ["campana", 54.3, 0.25],
  ["latido", 57.2, 0.25, 3],
  ["stinger", 65.0, 0.3],
  ["tictac", 68.9, 0.25, 2.5],
  ["campana", 76.4, 0.3],
  ["aplausos", 84.6, 0.25, 3],
  ["campanilla", 90.0, 0.3],
  ["pagina", 95.3, 0.3],
  ["campanilla", 99.6, 0.3],
  ["golpe", 101.6, 0.3],
  ["campana", 104.3, 0.2],
  ["aleteo", 107.3, 0.25],
  ["stinger", 115.6, 0.3],
];

export const Navidad: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA26 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3530}>
        <Titulo texto="Diario de Edda #26" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion26.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_NAVIDAD).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_NAVIDAD - s * FPS)}>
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
