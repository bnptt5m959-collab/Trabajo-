import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA25 from "../boca25.json";
import PALABRAS25 from "../palabras25.json";
import { Abuela, Anuncio, Fachada, Flores, Guia, Lapidas, LunesVisitas, Modelos, NoDigas, Prueba, Ventas } from "./escenas25";

export const DURACION_PUERTAS = 3500;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.5: "diario.", 16.74: "cartel:", 21.14: "de guía.", 21.34: "", 22.26: "Primera", 22.7: "sala:", 24.18: "ataúdes.", 45.06: "prisa.", 45.96: "Un", 76.92: "escribió:", 80.8: "escribió", 81.3: "debajo:", 89.64: "vistas.", 90.76: "Al", 102.08: "Mamá",
};
const PALABRAS = (PALABRAS25 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Anuncio", desde: 0, hasta: 400, C: Anuncio },
  { nombre: "Fachada", desde: 400, hasta: 615, C: Fachada },
  { nombre: "Guía", desde: 615, hasta: 850, C: Guia },
  { nombre: "Modelos", desde: 850, hasta: 1375, C: Modelos },
  { nombre: "Prueba", desde: 1375, hasta: 1710, C: Prueba },
  { nombre: "Flores", desde: 1710, hasta: 2050, C: Flores },
  { nombre: "Lápidas", desde: 2050, hasta: 2505, C: Lapidas },
  { nombre: "Abuela", desde: 2505, hasta: 2720, C: Abuela },
  { nombre: "Ventas", desde: 2720, hasta: 3060, C: Ventas },
  { nombre: "NoDigas", desde: 3060, hasta: 3175, C: NoDigas },
  { nombre: "Lunes", desde: 3175, hasta: DURACION_PUERTAS, C: LunesVisitas },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.3, 0.25],
  ["globo", 13.7, 0.35],
  ["globo", 14.4, 0.3],
  ["pagina", 16.7, 0.3],
  ["pasos", 20.6, 0.3, 1.2],
  ["campanilla", 26.6, 0.3],
  ["golpe", 28.5, 0.25],
  ["golpe", 33.3, 0.25],
  ["campanilla", 38.5, 0.3],
  ["silbido", 40.6, 0.25],
  ["arrastre", 51.0, 0.3, 1],
  ["respiracion", 52.5, 0.3],
  ["pasos", 57.1, 0.3, 1.2],
  ["stinger", 64.6, 0.25],
  ["pasos", 68.4, 0.3, 1.2],
  ["garabato", 78.3, 0.35, 1.5],
  ["garabato", 82.5, 0.35, 1],
  ["sorbo", 84.7, 0.35],
  ["campanilla", 89.3, 0.3],
  ["timbre", 92.7, 0.2],
  ["timbre", 94.3, 0.2],
  ["timbre", 96.7, 0.2],
  ["aplausos", 99.0, 0.15, 1.5],
  ["pito", 103.4, 0.15],
  ["grillos", 105.9, 0.15, 4],
  ["stinger", 111.4, 0.3],
];

export const Puertas: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA25 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3420}>
        <Titulo texto="Diario de Edda #25" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion25.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_PUERTAS).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_PUERTAS - s * FPS)}>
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
