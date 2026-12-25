import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA44 from "../boca44.json";
import PALABRAS44 from "../palabras44.json";
import { AranaEscena, Armario, Cajas, Calcetin, DiarioViejo, Entra, LunesCaja, Niebla, OsitoEscena, Velas } from "./escenas44";

export const DURACION_LIMPIEZACUARTO = 3885;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  27.96: "Lunes.", 56.96: "cuarenta", 63.76: "Treinta y ocho.", 89.46: "este.", 119.44: "Lunes", 122.32: "Lunes", 125.2: "Lunes", 125.92: "Lunes.", 9.6: "«Limpieza.»", 0.42: "diario.", 1.74: "Mamá", 2.96: "cuarto.", 4.0: "Ha", 4.88: "alrededor.", 6.5: "Ha", 7.26: "palabra.", 12.06: "miedo.", 13.36: "Llevo", 17.16: "cajas.", 18.72: "Guardar,", 20.4: "regalar.", 21.98: "Les", 30.68: "armario.", 32.02: "Doce", 33.02: "negros.", 34.52: "Mamá", 38.02: "verdad.", 39.14: "Uno", 43.76: "calcetín.", 45.32: "Estaba", 46.42: "octubre.", 48.04: "Le", 48.96: "funeral.", 49.52: "Fermín", 51.42: "caja.", 52.68: "De", 53.72: "pequeña.", 55.34: "En", 57.38: "velas.", 58.74: "Mamá", 60.02: "basta.", 61.44: "Hemos", 61.76: "negociado.", 63.36: "Me", 66.98: "telarañas.", 68.52: "Mamá", 69.52: "escoba.", 70.92: "Le", 73.44: "Paca.", 74.56: "Que", 76.04: "yo.", 77.2: "Que", 81.04: "armario.", 82.44: "Encontré", 84.5: "pasado.", 85.94: "Lo", 86.58: "entero.", 88.06: "Era", 93.26: "cajas.", 94.8: "En", 96.96: "rosa.", 98.36: "Un", 99.66: "Fermín.", 100.92: "Mamá", 101.6: "sacó.", 102.8: "Lo", 102.92: "abrazó.", 104.28: "Lloró", 104.72: "poco.", 105.64: "Ahora", 106.88: "cuarto.", 108.16: "Por", 109.24: "quiere.", 110.82: "El", 111.98: "limpio.", 113.4: "Mamá", 114.9: "miedo.", 116.32: "Esta", 117.58: "niebla.", 120.9: "caja.", 123.58: "clasifica.",
};
const PALABRAS = (PALABRAS44 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Entra", desde: 0, hasta: 489, C: Entra },
  { nombre: "Cajas", desde: 489, hasta: 889, C: Cajas },
  { nombre: "Armario", desde: 889, hasta: 1251, C: Armario },
  { nombre: "Calcetin", desde: 1251, hasta: 1660, C: Calcetin },
  { nombre: "Velas", desde: 1660, hasta: 1973, C: Velas },
  { nombre: "AranaEscena", desde: 1973, hasta: 2473, C: AranaEscena },
  { nombre: "DiarioViejo", desde: 2473, hasta: 2730, C: DiarioViejo },
  { nombre: "OsitoEscena", desde: 2730, hasta: 3325, C: OsitoEscena },
  { nombre: "Niebla", desde: 3325, hasta: 3583, C: Niebla },
  { nombre: "LunesCaja", desde: 3583, hasta: DURACION_LIMPIEZACUARTO, C: LunesCaja },
];

const EFECTOS: [string, number, number, number?][] = [
  ["crujido", 1.5, 0.25],
  ["stinger", 9.6, 0.25],
  ["arrastre", 16.5, 0.2, 1],
  ["pagina", 24.0, 0.15],
  ["perchas", 30.7, 0.25, 1.5],
  ["stinger", 39.8, 0.2],
  ["arrastre", 41.7, 0.2, 1],
  ["campana", 48.9, 0.15, 2],
  ["soplido", 57.4, 0.15],
  ["soplido", 60.0, 0.15],
  ["stinger", 63.8, 0.2],
  ["arrastre", 69.5, 0.25, 1.5],
  ["stinger", 72.8, 0.2],
  ["perchas", 80.5, 0.2, 1],
  ["pagina", 83.0, 0.25],
  ["pagina", 85.6, 0.2],
  ["stinger", 91.8, 0.2],
  ["sollozo", 104.2, 0.2, 1.5],
  ["viento", 116.8, 0.2, 3],
  ["latido", 122.6, 0.2, 1.2],
];

export const LimpiezaCuarto: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA44 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3800}>
        <Titulo texto="Diario de Edda #44" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion44.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_LIMPIEZACUARTO).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_LIMPIEZACUARTO - s * FPS)}>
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
