import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA36 from "../boca36.json";
import PALABRAS36 from "../palabras36.json";
import { Boda, Calendario, Intento1, Intento2, Intento3, Intento4, LunesFoto, Misterio, NiYo, Noviembre, Rumor, Vacaciones } from "./escenas36";

export const DURACION_FOTOMAMA = 3710;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.48: "diario.", 1.92: "En", 2.94: "rumor:", 6.0: "Mamá.", 7.54: "verdad.", 8.84: "Ni", 11.08: "ella.", 15.28: "boda.", 16.38: "Dice", 19.64: "detalles.", 20.56: "Esta", 22.04: "Ayuntamiento", 28.22: "sí.", 29.16: "Que", 31.66: "cara.", 32.9: "El", 36.48: "mirar.", 36.96: "Primer", 40.06: "dijo:", 41.14: "patata.", 48.56: "negra.", 49.92: "Con", 61.08: "cuervo.", 61.96: "Tercer", 73.66: "ver.", 74.46: "Cuarto", 81.74: "Mamá", 85.0: "nube.", 85.82: "El", 88.88: "Indefinidas.", 90.08: "Mamá", 106.2: "Barón,", 108.44: "Mamá.", 111.5: "Saludando.", 112.86: "Lunes",
};
const PALABRAS = (PALABRAS36 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Rumor", desde: 0, hasta: 209, C: Rumor },
  { nombre: "NiYo", desde: 209, hasta: 356, C: NiYo },
  { nombre: "Boda", desde: 356, hasta: 617, C: Boda },
  { nombre: "Calendario", desde: 617, hasta: 1109, C: Calendario },
  { nombre: "Intento1", desde: 1109, hasta: 1554, C: Intento1 },
  { nombre: "Intento2", desde: 1554, hasta: 1859, C: Intento2 },
  { nombre: "Intento3", desde: 1859, hasta: 2234, C: Intento3 },
  { nombre: "Intento4", desde: 2234, hasta: 2575, C: Intento4 },
  { nombre: "Vacaciones", desde: 2575, hasta: 2702, C: Vacaciones },
  { nombre: "Misterio", desde: 2702, hasta: 2944, C: Misterio },
  { nombre: "Noviembre", desde: 2944, hasta: 3386, C: Noviembre },
  { nombre: "LunesFoto", desde: 3386, hasta: DURACION_FOTOMAMA, C: LunesFoto },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campanilla", 0.3, 0.25],
  ["viento", 3.0, 0.12, 3],
  ["stinger", 7.0, 0.2],
  ["latido", 10.3, 0.15, 2],
  ["campanilla", 17.1, 0.15],
  ["pagina", 22.0, 0.25],
  ["pasos", 35.3, 0.2, 2],
  ["garabato", 37.0, 0.2],
  ["camara", 45.9, 0.35],
  ["rotura", 46.1, 0.25],
  ["stinger", 47.5, 0.2],
  ["aleteo", 54.8, 0.3, 1.2],
  ["cuervo", 56.5, 0.25],
  ["camara", 58.1, 0.3],
  ["zumbido", 62.0, 0.15, 1.5],
  ["golpe", 65.3, 0.3],
  ["tension", 68.5, 0.2, 3],
  ["pagina", 78.0, 0.25],
  ["latido", 82.9, 0.25, 2],
  ["arrastre", 86.7, 0.2, 2],
  ["pasos", 87.5, 0.2, 1.5],
  ["campana", 96.9, 0.2],
  ["pagina", 98.3, 0.3],
  ["grillos", 102.0, 0.12, 3],
  ["campanilla", 112.5, 0.2],
  ["aleteo", 113.0, 0.15, 1],
  ["latido", 119.4, 0.25, 1.2],
];

export const FotoMama: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA36 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3625}>
        <Titulo texto="Diario de Edda #36" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion36.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_FOTOMAMA).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_FOTOMAMA - s * FPS)}>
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
