import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena, Retrato } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import BOCA5 from "../boca5.json";
import PALABRAS5 from "../palabras5.json";
import { Amigos, Bonito, DibujoFamilia, Espera, Floristeria, LloraElla, Manchas, Sudor, Viuda } from "./escenas5";

export const DURACION_PSICO = 2790;
const FPS = 30;

// Correcciones de la transcripción (por segundo de inicio); "" elimina la palabra
const ARREGLOS: Record<number, string> = {
  1.56: "psicóloga.", 2.68: "Dice", 4.3: "oportunidad.", 5.82: "Para", 56.1: "ir.", 56.4: "Con",
  66.86: "dije:", 74.7: "negro.", 75.8: "Para", 82.92: "vende", 83.12: "",
};
const PALABRAS = (PALABRAS5 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Espera", desde: 0, hasta: 240, C: Espera },
  { nombre: "Manchas", desde: 240, hasta: 690, C: Manchas },
  { nombre: "Dibujo", desde: 690, hasta: 930, C: DibujoFamilia },
  { nombre: "Viuda", desde: 930, hasta: 1170, C: Viuda },
  { nombre: "Amigos", desde: 1170, hasta: 1480, C: Amigos },
  { nombre: "Bonito", desde: 1480, hasta: 1770, C: Bonito },
  { nombre: "Sudor", desde: 1770, hasta: 2080, C: Sudor },
  { nombre: "Llora", desde: 2080, hasta: 2330, C: LloraElla },
  { nombre: "Floristería", desde: 2330, hasta: 2600, C: Floristeria },
  {
    nombre: "Final", desde: 2600, hasta: DURACION_PSICO,
    C: (p) => <Retrato {...p} zoom={[1.1, 1.25]} mueca={0.5} textoTitulo="Diario de Edda #5" titulo={88} cierreBase={() => 0.45} />,
  },
];

const EFECTOS: [string, number, number, number?][] = [
  ["arrastre", 0.2, 0.55],
  ["arrastre", 2.6, 0.45],
  ["golpe", 5.8, 0.4],
  ["tension", 6.0, 0.3, 2],
  ["pagina", 9.0, 0.5],
  ["stinger", 12.0, 0.3],
  ["pagina", 13.3, 0.5],
  ["pagina", 16.55, 0.5],
  ["trompetilla", 18.4, 0.45],
  ["pito", 20.5, 0.5],
  ["garabato", 26.15, 0.55],
  ["garabato", 26.55, 0.55],
  ["garabato", 26.95, 0.55],
  ["lluvia", 31.2, 0.3, 7.8],
  ["campana", 36.95, 0.4],
  ["campana", 37.55, 0.3],
  ["grillos", 39.5, 0.45],
  ["cuervo", 45.6, 0.45],
  ["campana", 52.9, 0.3],
  ["latido", 59.8, 0.5],
  ["latido", 61.2, 0.6],
  ["latido", 62.5, 0.7],
  ["latido", 63.6, 0.8],
  ["golpe", 67.9, 0.8],
  ["stinger", 67.9, 0.55],
  ["sollozo", 71.9, 0.6],
  ["sollozo", 74.0, 0.55],
  ["campanilla", 84.45, 0.5],
  ["golpe", 85.55, 0.6],
  ["rotura", 85.6, 0.35],
  ["golpe", 89.3, 0.8],
  ["stinger", 89.3, 0.5],
];

export const Psico: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA5 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion5.mp3")} />}
      {[0, 19, 38, 57, 76].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_PSICO - s * FPS)}>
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
