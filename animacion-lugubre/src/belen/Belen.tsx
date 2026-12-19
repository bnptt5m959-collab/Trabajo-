import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA31 from "../boca31.json";
import PALABRAS31 from "../palabras31.json";
import { Angel, Cementerio, Encargo, Estrella, Gargolas, Monta, Paisaje, Pastores, PortalTal, Sabana } from "./escenas31";

export const DURACION_BELEN = 3405;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 1.8: "Mamá", 3.3: "belén", 3.96: "yo.", 5.08: "Que", 6.5: "Navidad.", 7.7: "Le", 10.24: "principio.", 10.82: "Empecé", 12.3: "portal.", 13.7: "Lo", 16.7: "toca.", 18.0: "Eso", 18.68: "claro.", 19.5: "Luego", 21.8: "belenes", 31.12: "gris.", 32.04: "El", 32.8: "cambié", 41.76: "Edad", 42.04: "Media.", 48.16: "qué", 49.84: "belén.", 62.82: "Belén.", 63.82: "La", 69.92: "luna.", 71.22: "Que", 99.52: "belén", 103.4: "belén.",
};
const PALABRAS = (PALABRAS31 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Monta", desde: 0, hasta: 325, C: Monta },
  { nombre: "Portal", desde: 325, hasta: 585, C: PortalTal },
  { nombre: "Paisaje", desde: 585, hasta: 961, C: Paisaje },
  { nombre: "Gargolas", desde: 961, hasta: 1290, C: Gargolas },
  { nombre: "Cementerio", desde: 1290, hasta: 1718, C: Cementerio },
  { nombre: "Pastores", desde: 1718, hasta: 1915, C: Pastores },
  { nombre: "Estrella", desde: 1915, hasta: 2255, C: Estrella },
  { nombre: "Encargo", desde: 2255, hasta: 2608, C: Encargo },
  { nombre: "Sabana", desde: 2608, hasta: 3062, C: Sabana },
  { nombre: "Angel", desde: 3062, hasta: DURACION_BELEN, C: Angel },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["arrastre", 3.5, 0.2, 1.2],
  ["stinger", 10.0, 0.25],
  ["cincel", 15.8, 0.2],
  ["campana", 16.0, 0.2],
  ["pagina", 21.6, 0.25],
  ["garabato", 23.0, 0.2],
  ["viento", 27.9, 0.2, 3],
  ["cincel", 33.3, 0.3],
  ["cuervo", 37.5, 0.15],
  ["latido", 38.2, 0.2, 2],
  ["arrastre", 43.8, 0.2, 1],
  ["cincel", 44.5, 0.2],
  ["crujido", 47.0, 0.2],
  ["garabato", 51.3, 0.2],
  ["viento", 60.0, 0.15, 2.5],
  ["campanilla", 64.0, 0.2],
  ["perchas", 65.0, 0.15, 1.2],
  ["tictac", 77.4, 0.25, 2.5],
  ["garabato", 84.8, 0.3],
  ["arrastre", 87.0, 0.25, 1.5],
  ["perchas", 91.4, 0.2, 1.2],
  ["stinger", 92.8, 0.25],
  ["latido", 99.0, 0.2, 2],
  ["campana", 101.0, 0.2],
  ["aleteo", 104.0, 0.2, 1.5],
  ["grillos", 106.0, 0.15, 4],
];

export const Belen: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA31 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3320}>
        <Titulo texto="Diario de Edda #31" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion31.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_BELEN).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_BELEN - s * FPS)}>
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
