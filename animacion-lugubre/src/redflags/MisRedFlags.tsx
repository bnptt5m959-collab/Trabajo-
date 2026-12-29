import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA52 from "../boca52.json";
import PALABRAS52 from "../palabras52.json";
import { Capa, Flores, FotoGrupo, Intro52, Jueves, Latin, PaginaBuena, Polilla52, Talla } from "./escenas52";

export const DURACION_MISREDFLAGS = 2340;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.0: "Querido", 0.5: "diario.", 1.92: "Mis", 3.08: "amiga.", 4.2: "Para", 5.76: "avisé.", 7.02: "Uno.", 8.56: "Le", 9.44: "polilla.", 10.84: "Y", 11.5: "contesta.", 12.74: "A", 14.4: "Dos.", 16.0: "Tengo", 17.28: "cementerio.", 19.0: "Los", 19.18: "jueves.", 20.64: "Si", 22.46: "sea", 22.62: "jueves.", 24.44: "Tres.", 25.12: "Mi", 27.28: "minutos.", 28.34: "Y", 30.94: "Cuatro.", 32.34: "Si", 35.36: "secar.", 36.62: "Me", 38.7: "Cinco.", 40.2: "En", 41.06: "sonrío.", 42.36: "Nunca.", 43.66: "Ni", 44.44: "grupo.", 45.6: "Sobre", 48.14: "Seis.", 49.64: "Mi", 50.94: "funeraria.", 52.42: "Y", 53.2: "talla", 56.8: "Siete.", 57.98: "Mi", 59.38: "mía.", 60.6: "Es", 61.14: "vecino.", 62.44: "Y", 67.92: "diario.", 69.36: "En", 70.12: "buena.", 71.42: "Es", 71.68: "cortita.", 73.04: "Pero",
};
const PALABRAS = (PALABRAS52 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro52", desde: 0, hasta: 211, C: Intro52 },
  { nombre: "Polilla52", desde: 211, hasta: 432, C: Polilla52 },
  { nombre: "Jueves", desde: 432, hasta: 733, C: Jueves },
  { nombre: "Latin", desde: 733, hasta: 928, C: Latin },
  { nombre: "Flores", desde: 928, hasta: 1161, C: Flores },
  { nombre: "FotoGrupo", desde: 1161, hasta: 1444, C: FotoGrupo },
  { nombre: "Talla", desde: 1444, hasta: 1704, C: Talla },
  { nombre: "Capa", desde: 1704, hasta: 1950, C: Capa },
  { nombre: "PaginaBuena", desde: 1950, hasta: DURACION_MISREDFLAGS, C: PaginaBuena },
];

const EFECTOS: [string, number, number, number?][] = [
  ["stinger", 2.0, 0.2],
  ["pagina", 7.0, 0.2],
  ["aleteo", 12.7, 0.2],
  ["pagina", 14.4, 0.2],
  ["campana", 17.3, 0.15, 2],
  ["golpe", 22.1, 0.25],
  ["pagina", 24.4, 0.2],
  ["campana", 25.8, 0.1, 4],
  ["pagina", 30.9, 0.2],
  ["crujido", 35.0, 0.2],
  ["pagina", 38.7, 0.2],
  ["camara", 40.5, 0.3],
  ["pagina", 48.1, 0.2],
  ["tension", 53.2, 0.15, 2],
  ["pagina", 56.8, 0.2],
  ["pagina", 65.0, 0.2],
  ["latido", 72.5, 0.2, 1.2],
];

export const MisRedFlags: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA52 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2255}>
        <Titulo texto="Diario de Edda #52" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion52.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_MISREDFLAGS).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_MISREDFLAGS - s * FPS)}>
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
