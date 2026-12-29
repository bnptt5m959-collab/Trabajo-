import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA47 from "../boca47.json";
import PALABRAS47 from "../palabras47.json";
import { Aura, Cancion, Estilo, Intro47, Lugar, LunesResumen, Minutos, Momento, Persona, Velas47 } from "./escenas47";

export const DURACION_RESUMEN2026 = 2070;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.52: "diario.", 5.62: "escuchada:", 7.3: "réquiem.", 13.0: "hablado:", 14.34: "Lunes.", 15.48: "Él", 16.68: "vez.", 17.76: "Es", 17.98: "buen oyente.", 20.46: "visitado:", 21.94: "cementerio.", 23.96: "visitas.", 25.64: "El", 26.2: "ya me", 28.72: "sonriendo:", 30.06: "tres.", 31.32: "Uno", 34.28: "encendidas:", 35.86: "1.200.", 37.36: "Mamá", 38.28: "demasiadas.", 39.74: "Yo", 43.1: "año:", 44.44: "Fermín", 44.94: "asintió.", 46.22: "Una", 48.58: "musical:", 50.66: "clásica.", 52.68: "Mi", 53.3: "2026:", 55.08: "niebla.", 56.9: "Lunes", 60.92: "pasado.", 62.08: "Él", 62.58: "cambia.", 63.68: "Por",
};
const PALABRAS = (PALABRAS47 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Intro47", desde: 0, hasta: 144, C: Intro47 },
  { nombre: "Cancion", desde: 144, hasta: 341, C: Cancion },
  { nombre: "Persona", desde: 341, hasta: 598, C: Persona },
  { nombre: "Lugar", desde: 598, hasta: 836, C: Lugar },
  { nombre: "Minutos", desde: 836, hasta: 1012, C: Minutos },
  { nombre: "Velas47", desde: 1012, hasta: 1260, C: Velas47 },
  { nombre: "Momento", desde: 1260, hasta: 1438, C: Momento },
  { nombre: "Estilo", desde: 1438, hasta: 1580, C: Estilo },
  { nombre: "Aura", desde: 1580, hasta: 1707, C: Aura },
  { nombre: "LunesResumen", desde: 1707, hasta: DURACION_RESUMEN2026, C: LunesResumen },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 0.3, 0.2],
  ["campanilla", 3.1, 0.25],
  ["pagina", 4.8, 0.2],
  ["campanilla", 7.3, 0.2],
  ["pagina", 11.4, 0.2],
  ["campanilla", 14.3, 0.2],
  ["pagina", 19.9, 0.2],
  ["campana", 21.9, 0.15, 2],
  ["pagina", 27.9, 0.2],
  ["stinger", 30.1, 0.2],
  ["pagina", 33.7, 0.2],
  ["crepitar", 35.9, 0.15, 4],
  ["pagina", 42.0, 0.2],
  ["stinger", 44.4, 0.2],
  ["pagina", 47.9, 0.2],
  ["campanilla", 50.0, 0.2],
  ["pagina", 52.7, 0.2],
  ["viento", 55.0, 0.2, 3],
  ["pagina", 56.9, 0.2],
  ["latido", 64.1, 0.2, 1.2],
];

export const Resumen2026: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA47 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={1985}>
        <Titulo texto="Diario de Edda #47" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion47.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_RESUMEN2026).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_RESUMEN2026 - s * FPS)}>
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
