import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena } from "../lunes/escenas";
import { VozContexto } from "../lunes/personajes";
import { Titulo } from "../funeraria/escenas6";
import BOCA54 from "../boca54.json";
import PALABRAS54 from "../palabras54.json";
import { Apuntes, Billetes, Britanico, Calle, Despedida, Guardias, Highgate, Invitados, LaMira, Llegadas, RayosX, Te, Torre } from "./escenas54";

export const DURACION_VIAJELONDRES = 4855;
const FPS = 30;
const VOL_EFECTOS = 0.5;

const ARREGLOS: Record<number, string> = {
  4.52: "Fermín", 10.5: "", 12.96: "Fermín", 24.24: "Fermín.", 25.34: "Fermín", 42.88: "Fermín.", 47.22: "Llueve", 55.64: "Torre", 90.88: "musgo.", 93.9: "Hiedra", 103.84: "Fermín", 119.76: "Nefer.", 153.2: "Fermín",
};
const PALABRAS = (PALABRAS54 as { w: string; s: number; e: number }[])
  .map((p) => (p.s in ARREGLOS ? { ...p, w: ARREGLOS[p.s] } : p))
  .filter((p) => p.w !== "");

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Billetes", desde: 0, hasta: 469, C: Billetes },
  { nombre: "RayosX", desde: 469, hasta: 939, C: RayosX },
  { nombre: "Llegadas", desde: 939, hasta: 1340, C: Llegadas },
  { nombre: "Calle", desde: 1340, hasta: 1617, C: Calle },
  { nombre: "Torre", desde: 1617, hasta: 2129, C: Torre },
  { nombre: "Guardias", desde: 2129, hasta: 2587, C: Guardias },
  { nombre: "Highgate", desde: 2587, hasta: 3115, C: Highgate },
  { nombre: "Apuntes", desde: 3115, hasta: 3319, C: Apuntes },
  { nombre: "Britanico", desde: 3319, hasta: 3718, C: Britanico },
  { nombre: "Te", desde: 3718, hasta: 3923, C: Te },
  { nombre: "Despedida", desde: 3923, hasta: 4251, C: Despedida },
  { nombre: "LaMira", desde: 4251, hasta: 4462, C: LaMira },
  { nombre: "Invitados", desde: 4462, hasta: DURACION_VIAJELONDRES, C: Invitados },
];

const EFECTOS: [string, number, number, number?][] = [
  ["pagina", 0.5, 0.2],
  ["golpe", 3.0, 0.2],
  ["pagina", 5.0, 0.2],
  ["pagina", 5.5, 0.2],
  ["pagina", 6.0, 0.2],
  ["pagina", 6.5, 0.2],
  ["stinger", 7.1, 0.2],
  ["garabato", 12.6, 0.2],
  ["arrastre", 17.5, 0.2, 1.6],
  ["zumbido", 19.1, 0.15, 3],
  ["tension", 21.5, 0.15, 3],
  ["pito", 28.1, 0.2],
  ["pasos", 31.3, 0.2, 1.5],
  ["stinger", 41.9, 0.2],
  ["zumbido", 44.7, 0.12, 2],
  ["lluvia", 47.2, 0.15, 5],
  ["viento", 48.8, 0.1, 4],
  ["cuervo", 57.7, 0.25],
  ["cuervo", 59.5, 0.2],
  ["pasos", 61.3, 0.2, 1.2],
  ["stinger", 68.9, 0.2],
  ["pasos", 71.0, 0.25, 3],
  ["latido", 82.8, 0.25, 1],
  ["cuervo", 86.2, 0.15],
  ["viento", 87.0, 0.1, 4],
  ["cuervo", 101.8, 0.2],
  ["garabato", 104.5, 0.25, 2],
  ["pagina", 110.6, 0.2],
  ["stinger", 117.3, 0.2],
  ["sorbo", 125.2, 0.3],
  ["taza", 127.6, 0.2],
  ["pasos", 131.0, 0.2, 1.2],
  ["campanilla", 138.9, 0.2],
  ["campanilla", 140.0, 0.15],
  ["latido", 146.8, 0.2, 1.2],
  ["pagina", 148.7, 0.2],
  ["golpe", 157.0, 0.3],
  ["stinger", 157.4, 0.2],
];

export const ViajeLondres: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA54 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <Sequence name="Título" from={4770}>
        <Titulo texto="Diario de Edda #54" desde={0} />
      </Sequence>
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion54.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114].filter((s) => s * FPS < DURACION_VIAJELONDRES).map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_VIAJELONDRES - s * FPS)}>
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
