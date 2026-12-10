import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta } from "../comun";
import { Subtitulos } from "./Subtitulos";
import {
  BuenasNoches, Caja, Clase, Cocina, Consulta, Funeral, Lectura, Limonero, Nota, Pasillo, PropsEscena, Retrato, Vacia, Ventana,
} from "./escenas";

export const FPS = 30;
export const DURACION_LUNES = 3090;

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const PLANOS: Plano[] = [
  { nombre: "Gancho", desde: 0, hasta: 135, C: (p) => <Retrato {...p} conCaja zoom={[1.08, 1]} /> },
  { nombre: "Ventana", desde: 135, hasta: 288, C: Ventana },
  { nombre: "Nombres", desde: 288, hasta: 378, C: (p) => <Retrato {...p} zoom={[1.15, 1.2]} cejas={0.25} /> },
  { nombre: "Funeral", desde: 378, hasta: 804, C: Funeral },
  { nombre: "Caja", desde: 804, hasta: 1011, C: Caja },
  { nombre: "Limonero", desde: 1011, hasta: 1290, C: Limonero },
  { nombre: "Pasillo", desde: 1290, hasta: 1524, C: Pasillo },
  { nombre: "Por eso lo quiero", desde: 1524, hasta: 1602, C: (p) => <Retrato {...p} sinParpadeo zoom={[1.2, 1.32]} /> },
  { nombre: "Clase", desde: 1602, hasta: 1899, C: Clase },
  { nombre: "Nota", desde: 1899, hasta: 2079, C: Nota },
  { nombre: "Consulta", desde: 2079, hasta: 2268, C: Consulta },
  { nombre: "Lectura", desde: 2268, hasta: 2622, C: Lectura },
  { nombre: "Buenas noches", desde: 2622, hasta: 2718, C: BuenasNoches },
  { nombre: "Caja vacía", desde: 2718, hasta: 2811, C: Vacia },
  { nombre: "Cocina", desde: 2811, hasta: 2997, C: Cocina },
  {
    nombre: "Final", desde: 2997, hasta: DURACION_LUNES,
    C: (p) => <RetratoFinal {...p} />,
  },
];

const RetratoFinal: React.FC<PropsEscena> = (p) => {
  // La media sonrisa llega justo al terminar la frase
  return <Retrato {...p} sinParpadeo zoom={[1.1, 1.22]} mueca={1} titulo={60} />;
};

// [archivo, segundo de inicio, volumen, duración máx. en s (opcional)]
const EFECTOS: [string, number, number, number?][] = [
  ["golpe", 2.55, 0.8],
  ["lluvia", 4.5, 0.45, 5.2],
  ["trueno", 4.95, 0.6],
  ["viento", 12.6, 0.4],
  ["campana", 15.2, 0.45],
  ["campana", 17.0, 0.35],
  ["pajaros", 33.7, 0.45],
  ["pajaros", 37.9, 0.45, 2.55],
  ["golpe", 40.45, 0.6],
  ["arrastre", 43.0, 0.45],
  ["arrastre", 47.0, 0.45, 3.8],
  ["tictac", 43.0, 0.25],
  ["perro", 56.9, 0.55],
  ["loro", 60.75, 0.9],
  ["golpe", 64.45, 0.5],
  ["pagina", 66.5, 0.5],
  ["tictac", 69.3, 0.3, 6.3],
  ["viento", 75.6, 0.25, 14],
  ["crepitar", 75.6, 0.4],
  ["crepitar", 83.5, 0.4, 5.6],
  ["pagina", 78.6, 0.45],
  ["pagina", 82.5, 0.45],
  ["soplido", 89.1, 0.9],
  ["aleteo", 89.9, 1],
  ["latido", 90.0, 0.8],
  ["pajaros", 90.7, 0.25, 3],
  ["tension", 91.0, 0.45],
  ["grito", 93.75, 0.5],
  ["taza", 97.35, 0.8],
  ["stinger", 101.6, 0.6],
];

export const Lunes: React.FC<{ narracion: boolean }> = ({ narracion }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos />
      <GranoYViñeta />

      {narracion && <Audio src={staticFile("narracion.mp3")} />}
      {/* Zumbido de fondo continuo, en tramos que se solapan */}
      {[0, 19, 38, 57, 76, 95].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={20 * FPS}>
          <Audio src={staticFile("sfx/zumbido.wav")} volume={0.22} />
        </Sequence>
      ))}
      {EFECTOS.map(([archivo, s, vol, max], i) => (
        <Sequence key={i} name={archivo} from={Math.round(s * FPS)} durationInFrames={max ? Math.round(max * FPS) : undefined}>
          <Audio src={staticFile(`sfx/${archivo}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
