import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { GranoYViñeta, clamp } from "../comun";
import { Subtitulos } from "../lunes/Subtitulos";
import { PropsEscena, Retrato } from "../lunes/escenas";
import { GorroFiesta, VozContexto } from "../lunes/personajes";
import { Gato } from "../lunes/personajes";
import BOCA3 from "../boca3.json";
import PALABRAS3 from "../palabras3.json";
import {
  ClasePesame, Deseo, Globos, Invitacion, Lagrima, MamaFiesta, Matasuegras, Pared, Regalo, Reloj, Sofa, TartaEscena, Timbre,
} from "./escenas3";

export const DURACION_CUMPLE = 4170;
const FPS = 30;

// Correcciones de la transcripción (por segundo de inicio de la palabra)
const ARREGLOS: Record<number, string> = {
  23.44: "negro,", 24.7: "lazo", 24.88: "negro", 25.98: "y", 26.74: "sencilla:",
  28.3: "«Con", 29.18: "pesar,", 32.06: "años».",
  57.04: "siete,", 57.34: "mamá se", 70.6: "en glaseado.", 80.78: "Soplé", 81.5: "velas",
  81.98: "y", 93.64: "vestido", 94.12: "rosa.", 112.3: "crisantemos.",
  119.62: "silencio,", 121.0: "mirando", 121.76: "pared,", 122.84: "durante",
};
const PALABRAS = (PALABRAS3 as { w: string; s: number; e: number }[]).map((p) => (ARREGLOS[p.s] ? { ...p, w: ARREGLOS[p.s] } : p));

type Plano = { nombre: string; desde: number; hasta: number; C: React.FC<PropsEscena> };

const Gancho: React.FC<PropsEscena> = (p) => (
  <Retrato
    {...p}
    zoom={[1.1, 1.22]}
    cierreBase={() => 0.45}
    sobreCabeza={(f) => (
      <>
        <GorroFiesta />
        <Matasuegras largo={interpolate(f, [256, 266, 280], [0, 1, 0.75], clamp)} caida={interpolate(f, [266, 284], [0, 1], clamp)} />
      </>
    )}
    encima={(f) =>
      f >= 110 && f < 230 ? (
        <g transform={`translate(${interpolate(f, [110, 230], [-260, 1340])} 1790) scale(1.3)`}>
          <Gato fase={f * 0.5} />
        </g>
      ) : null
    }
  />
);

const PLANOS: Plano[] = [
  { nombre: "Gancho", desde: 0, hasta: 290, C: Gancho },
  { nombre: "Mamá fiesta", desde: 290, hasta: 600, C: MamaFiesta },
  { nombre: "Invitación", desde: 600, hasta: 1000, C: Invitacion },
  { nombre: "Clase", desde: 1000, hasta: 1160, C: ClasePesame },
  { nombre: "Globos", desde: 1160, hasta: 1500, C: Globos },
  { nombre: "Reloj", desde: 1500, hasta: 1965, C: Reloj },
  { nombre: "Tarta", desde: 1965, hasta: 2245, C: TartaEscena },
  {
    nombre: "Emoción", desde: 2245, hasta: 2330,
    C: (p) => (
      <Retrato {...p} zoom={[1.25, 1.35]} cierreBase={() => 0.5} cejas={0.3}
        sobreCabeza={(f) => (<><GorroFiesta /><Lagrima t={interpolate(f, [12, 70], [0, 1], clamp)} /></>)} />
    ),
  },
  { nombre: "Deseo", desde: 2330, hasta: 2755, C: Deseo },
  { nombre: "Regalo", desde: 2755, hasta: 2985, C: Regalo },
  {
    nombre: "Lunes", desde: 2985, hasta: 3185,
    C: (p) => <Retrato {...p} conCaja zoom={[1.05, 1.2]} cierreBase={() => 0.5} sobreCabeza={() => <GorroFiesta caido={0.4} />} />,
  },
  { nombre: "Timbre", desde: 3185, hasta: 3530, C: Timbre },
  { nombre: "Pared", desde: 3530, hasta: 3740, C: Pared },
  { nombre: "Sofá", desde: 3740, hasta: 3870, C: Sofa },
  {
    nombre: "Final", desde: 3870, hasta: DURACION_CUMPLE,
    C: (p) => (
      <Retrato
        {...p}
        zoom={[1.05, 1.25]}
        textoTitulo="Diario de Edda #3"
        titulo={215}
        mirada={(f) => interpolate(f, [100, 108, 150, 158], [0, -26, -26, 0], clamp)}
        cierreBase={(f) => interpolate(f, [170, 178], [0.42, 0.6], clamp)}
        sobreCabeza={(f) => <GorroFiesta caido={interpolate(f, [222, 232], [0, 1.6], clamp)} />}
      />
    ),
  },
];

const EFECTOS: [string, number, number, number?][] = [
  ["campana", 2.5, 0.35],
  ["trompetilla", 8.55, 0.55],
  ["pagina", 22.9, 0.6],
  ["pagina", 24.65, 0.5],
  ["sollozo", 33.7, 0.55],
  ["golpe", 36.1, 0.35],
  ["globo", 41.87, 0.6],
  ["globo", 42.27, 0.6],
  ["globo", 42.67, 0.6],
  ["globo", 43.07, 0.6],
  ["globo", 49.27, 0.75],
  ["tictac", 50.3, 0.35, 13.5],
  ["campana", 53.4, 0.25],
  ["campana", 56.2, 0.25],
  ["crujido", 57.6, 0.5],
  ["crujido", 58.8, 0.5],
  ["crujido", 59.9, 0.5],
  ["crujido", 61.1, 0.45],
  ["arrastre", 65.9, 0.4],
  ["trueno", 72.45, 0.55],
  ["stinger", 72.5, 0.4],
  ["crepitar", 77.8, 0.3, 3.2],
  ["soplido", 80.75, 0.8],
  ["golpe", 84.65, 0.55],
  ["pagina", 92.4, 0.5],
  ["golpe", 98.2, 0.45],
  ["aleteo", 102.2, 0.45],
  ["timbre", 108.05, 0.7],
  ["arrastre", 109.4, 0.5],
  ["viento", 109.6, 0.3, 4],
  ["cuervo", 112.6, 0.35],
  ["tictac", 117.7, 0.3, 7.3],
  ["grillos", 125.0, 0.75],
  ["grillos", 126.7, 0.75],
  ["golpe", 135.9, 0.8],
  ["stinger", 135.9, 0.5],
  ["trompetilla", 137.6, 0.35],
];

export const Cumple: React.FC<{ narracion: boolean }> = ({ narracion }) => (
  <VozContexto.Provider value={BOCA3 as number[]}>
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {PLANOS.map(({ nombre, desde, hasta, C }) => (
        <Sequence key={nombre} name={nombre} from={desde} durationInFrames={hasta - desde}>
          <C desde={desde} dur={hasta - desde} />
        </Sequence>
      ))}
      <Subtitulos palabras={PALABRAS} />
      <GranoYViñeta />
      {narracion && <Audio src={staticFile("narracion3.mp3")} />}
      {[0, 19, 38, 57, 76, 95, 114, 133].map((s) => (
        <Sequence key={`z${s}`} name="zumbido" from={s * FPS} durationInFrames={Math.min(20 * FPS, DURACION_CUMPLE - s * FPS)}>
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
