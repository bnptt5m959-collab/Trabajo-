import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA41 from "../boca41.json";
import PALABRAS41 from "../palabras41.json";
import { Cambiado, DiaCinco, DiaCuatro, DiaDos, DiaSeis, DiaSiete, DiaTres, DiaUno, Encargo, Lista, Martes, Supervisa } from "./escenas41";

export const DURACION_CUIDOBARON = 4070;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  0.4: "diario.", 1.8: "El", 25.2: "suspiró.", 46.24: "Ronroneó.", 46.74: "", 99.3: "ronroneos.", 99.56: "", 6.06: "Barón.", 10.64: "Barón", 21.96: "Barón", 28.84: "Barón", 31.56: "Barón", 77.12: "Barón", 81.54: "Barón", 92.96: "Barón", 104.1: "Barón", 117.12: "Barón.", 129.74: "Barón",
};
const PALABRAS = (PALABRAS41 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Encargo", desde: 0, hasta: 319, C: Encargo },
  { nombre: "Lista", desde: 319, hasta: 796, C: Lista },
  { nombre: "Cambiado", desde: 796, hasta: 908, C: Cambiado },
  { nombre: "DiaUno", desde: 908, hasta: 1277, C: DiaUno },
  { nombre: "DiaDos", desde: 1277, hasta: 1534, C: DiaDos },
  { nombre: "DiaTres", desde: 1534, hasta: 1781, C: DiaTres },
  { nombre: "DiaCuatro", desde: 1781, hasta: 2202, C: DiaCuatro },
  { nombre: "DiaCinco", desde: 2202, hasta: 2554, C: DiaCinco },
  { nombre: "DiaSeis", desde: 2554, hasta: 3017, C: DiaSeis },
  { nombre: "DiaSiete", desde: 3017, hasta: 3537, C: DiaSiete },
  { nombre: "Martes", desde: 3537, hasta: 3767, C: Martes },
  { nombre: "Supervisa", desde: 3767, hasta: DURACION_CUIDOBARON, C: Supervisa },
];

const EFECTOS: [string, number, number, number?][] = [
  ["timbre", 0.6, 0.2, 1.2],
  ["stinger", 3.6, 0.2],
  ["pagina", 12.6, 0.25],
  ["garabato", 22.5, 0.3],
  ["crujido", 25.0, 0.15],
  ["soplido", 25.2, 0.25],
  ["stinger", 29.2, 0.2],
  ["campana", 30.3, 0.15],
  ["grillos", 34.0, 0.1, 6],
  ["stinger", 41.4, 0.2],
  ["campana", 42.6, 0.15],
  ["arrastre", 44.2, 0.2, 2],
  ["respiracion", 46.3, 0.15, 2],
  ["campana", 51.1, 0.15],
  ["pagina", 53.1, 0.25],
  ["pagina", 56.0, 0.2],
  ["campana", 59.4, 0.15],
  ["crujido", 61.3, 0.25],
  ["tension", 63.5, 0.15, 2.5],
  ["pasos", 69.5, 0.25, 1.5],
  ["campana", 73.4, 0.15],
  ["pasos", 75.0, 0.3, 4],
  ["perro", 79.7, 0.25, 1.5],
  ["stinger", 81.5, 0.25],
  ["campana", 85.1, 0.15],
  ["arrastre", 87.5, 0.15, 1],
  ["aleteo", 91.0, 0.15],
  ["campana", 100.6, 0.15],
  ["pasos", 102.3, 0.3, 1.5],
  ["crujido", 111.6, 0.2],
  ["stinger", 116.5, 0.2],
  ["garabato", 123.8, 0.25],
  ["garabato", 131.8, 0.3],
  ["latido", 131.6, 0.2, 1.2],
];

export const CuidoBaron: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA41 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={3985}>
        <Titulo texto="Diario de Edda #41" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion41.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_CUIDOBARON).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_CUIDOBARON - s * FPS)}>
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
