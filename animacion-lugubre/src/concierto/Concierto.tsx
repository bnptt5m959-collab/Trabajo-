import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA15 from "../boca15.json";
import PALABRAS15 from "../palabras15.json";
import { Apagon, Broma, Eleccion, EligeElla, LunesEdad, Madres, Mochila, Oscuras, PipoEsc, PorteroEsc, Ritual, Tiza, Tutor } from "./escenas15";

export const DURACION_CONCIERTO = 3970;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 1.86: "El", 2.52: "Princesa", 4.02: "verdad.", 4.82: "Era", 8.1: "bromas.", 18.3: "Elegí a", 25.2: "solo.", 25.98: "Preparé",
  27.0: "Velas", 28.06: "negras.", 29.18: "Tiza.", 30.28: "Un", 35.94: "Algo", 36.3: "pequeño.", 37.3: "Íntimo.", 38.92: "amigos.", 39.84: "En",
  51.92: "bastaba.", 78.9: "Amigos", 79.46: "Arcoíris.", 84.84: "pintalabios", 96.44: "vez.", 96.94: "A", 101.0: "yo.", 102.04: "Pero",
  105.48: "oscuras,", 106.76: "abrazado", 126.5: "Bueno.", 127.86: "Eso",
};
const PALABRAS = (PALABRAS15 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Broma", desde: 0, hasta: 315, C: Broma },
  { nombre: "Elección", desde: 315, hasta: 770, C: Eleccion },
  { nombre: "Mochila", desde: 770, hasta: 1190, C: Mochila },
  { nombre: "Portero", desde: 1190, hasta: 1565, C: PorteroEsc },
  { nombre: "Tutor", desde: 1565, hasta: 1920, C: Tutor },
  { nombre: "Tiza", desde: 1920, hasta: 2180, C: Tiza },
  { nombre: "Pipo", desde: 2180, hasta: 2400, C: PipoEsc },
  { nombre: "Ritual", desde: 2400, hasta: 2930, C: Ritual },
  { nombre: "Apagón", desde: 2930, hasta: 3115, C: Apagon },
  { nombre: "Oscuras", desde: 3115, hasta: 3380, C: Oscuras },
  { nombre: "Madres", desde: 3380, hasta: 3495, C: Madres },
  { nombre: "Elige ella", desde: 3495, hasta: 3680, C: EligeElla },
  { nombre: "Lunes", desde: 3680, hasta: DURACION_CONCIERTO, C: LunesEdad },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.3],
  ["perchas", 1.8, 0.25, 2],
  ["garabato", 3.4, 0.4],
  ["stinger", 9.2, 0.25],
  ["pagina", 11.0, 0.4],
  ["campanilla", 14.7, 0.35],
  ["trueno", 18.4, 0.3],
  ["golpe", 24.7, 0.35],
  ["arrastre", 26.0, 0.35],
  ["golpe", 27.0, 0.25],
  ["golpe", 29.2, 0.25],
  ["golpe", 30.3, 0.25],
  ["pagina", 32.2, 0.4],
  ["viento", 39.8, 0.3, 3],
  ["latido", 43.3, 0.4],
  ["golpe", 46.7, 0.5],
  ["stinger", 51.6, 0.3],
  ["pasos", 52.4, 0.35, 1.5],
  ["silbido", 60.2, 0.25, 1.5],
  ["rotura", 64.4, 0.3],
  ["campanilla", 67.2, 0.35],
  ["golpe", 69.1, 0.45],
  ["pajaros", 72.9, 0.25, 3],
  ["aplausos", 78.3, 0.2, 2],
  ["garabato", 82.9, 0.45],
  ["arrastre", 89.8, 0.3],
  ["respiracion", 91.8, 0.3, 4],
  ["golpe", 98.3, 0.6],
  ["soplido", 99.0, 0.3],
  ["crepitar", 100.2, 0.3, 3],
  ["sollozo", 104.5, 0.35],
  ["aplausos", 109.0, 0.3, 3],
  ["timbre", 112.9, 0.3],
  ["trueno", 120.6, 0.35],
  ["aleteo", 123.0, 0.3],
  ["golpe", 129.4, 0.8],
  ["stinger", 129.4, 0.5],
];

export const Concierto: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA15 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3880}>
        <Titulo texto="Diario de Edda #15" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion15.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_CONCIERTO - s * FPS)}>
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
