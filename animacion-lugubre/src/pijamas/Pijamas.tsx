import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA7 from "../boca7.json";
import PALABRAS7 from "../palabras7.json";
import { Historias, InvitaMarta, LlegaEdda, Manana, Medianoche, Unas, Verdad } from "./escenas7";

export const DURACION_PIJAMAS = 2340;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = { 4.52: "apuesta.", 37.96: "verdad.", 39.04: "Pero" };
const PALABRAS = (PALABRAS7 as { w: string; s: number; e: number }[]).map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p));

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Invitación", desde: 0, hasta: 180, C: InvitaMarta },
  { nombre: "Llegada", desde: 180, hasta: 550, C: LlegaEdda },
  { nombre: "Uñas", desde: 550, hasta: 840, C: Unas },
  { nombre: "Verdad", desde: 840, hasta: 1250, C: Verdad },
  { nombre: "Historias", desde: 1250, hasta: 1600, C: Historias },
  { nombre: "Medianoche", desde: 1600, hasta: 1920, C: Medianoche },
  { nombre: "Mañana", desde: 1920, hasta: DURACION_PIJAMAS, C: Manana },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 0.2, 0.3],
  ["pagina", 0.6, 0.5],
  ["timbre", 6.2, 0.5],
  ["arrastre", 6.6, 0.4],
  ["golpe", 8.75, 0.35],
  ["golpe", 10.6, 0.55],
  ["golpe", 16.2, 0.5],
  ["grillos", 24.6, 0.45],
  ["garabato", 25.7, 0.3],
  ["garabato", 26.3, 0.3],
  ["garabato", 26.9, 0.3],
  ["garabato", 27.5, 0.3],
  ["tension", 33.0, 0.45, 3.5],
  ["trueno", 35.9, 0.45],
  ["latido", 39.5, 0.55],
  ["latido", 40.3, 0.55],
  ["viento", 45.0, 0.35, 2.5],
  ["pagina", 47.2, 0.5],
  ["sollozo", 52.2, 0.6],
  ["campana", 53.3, 0.4],
  ["campana", 54.2, 0.35],
  ["arrastre", 55.3, 0.55],
  ["arrastre", 56.2, 0.5],
  ["latido", 61.2, 0.6],
  ["latido", 61.9, 0.6],
  ["latido", 62.6, 0.6],
  ["pajaros", 64.0, 0.5],
  ["golpe", 74.0, 0.8],
  ["stinger", 74.0, 0.5],
];

export const Pijamas: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA7 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={2222}>
        <Titulo texto="Diario de Edda #7" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion7.mp3")} />}
      {[0, 19, 38, 57].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_PIJAMAS - s * FPS)}>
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
