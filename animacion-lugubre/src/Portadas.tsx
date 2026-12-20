import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { GranoYViñeta, fuenteTitulo } from "./comun";
import { PropsEscena } from "./lunes/escenas";
import * as E30 from "./amigo/escenas30";
import * as E31 from "./belen/escenas31";
import * as E32 from "./nochebuena/escenas32";
import * as E33 from "./regalos/escenas33";
import * as E34 from "./reyes/escenas34";
import * as E35 from "./paris/escenas35";
import * as E36 from "./foto/escenas36";
import * as E37 from "./actuacion/escenas37";
import * as E38 from "./dentista/escenas38";
import * as E39 from "./nieve/escenas39";
import * as E40 from "./movil/escenas40";
import * as E41 from "./baron/escenas41";

type P = { C: React.FC<PropsEscena>; desde: number; hasta: number; f: number; titulo: string[] };

export const PORTADAS: Record<string, P> = {
  "30": { C: E30.Unicornios, desde: 2374, hasta: 2757, f: 2560, titulo: ["EL AMIGO", "INVISIBLE"] },
  "31": { C: E31.Gargolas, desde: 961, hasta: 1290, f: 1150, titulo: ["EL BELÉN"] },
  "32": { C: E32.GambaDuelo, desde: 1043, hasta: 1342, f: 1250, titulo: ["CENA DE", "NOCHEBUENA"] },
  "33": { C: E33.BaronCapa, desde: 3305, hasta: 3528, f: 3460, titulo: ["REGALOS", "DE NAVIDAD"] },
  "34": { C: E34.Lacre, desde: 375, hasta: 440, f: 430, titulo: ["CARTA A", "LOS REYES"] },
  "35": { C: E35.Catacumbas, desde: 1024, hasta: 1367, f: 1250, titulo: ["CATACUMBAS", "DE PARÍS"] },
  "36": { C: E36.Intento4, desde: 2234, hasta: 2575, f: 2450, titulo: ["MAMÁ SALIÓ", "EN UNA FOTO"] },
  "37": { C: E37.Requiem, desde: 1583, hasta: 1960, f: 1850, titulo: ["LA ACTUACIÓN", "DEL COLEGIO"] },
  "38": { C: E38.Torno, desde: 1944, hasta: 2359, f: 2200, titulo: ["EL DENTISTA"] },
  "39": { C: E39.Guerra, desde: 1492, hasta: 1816, f: 1700, titulo: ["EXCURSIÓN", "A LA NIEVE"] },
  "40": { C: E40.Selfie, desde: 2599, hasta: 3059, f: 2850, titulo: ["MI PRIMER", "MÓVIL"] },
  "41": { C: E41.DiaSeis, desde: 2554, hasta: 3017, f: 2700, titulo: ["EDDA CUIDA", "A BARÓN"] },
};

export const Portada: React.FC<{ ep: string }> = ({ ep }) => {
  const p = PORTADAS[ep];
  const { C } = p;
  const n = p.titulo.length;
  const fs = 118;
  const y0 = 330, alto = 90 + n * 130;
  return (
    <AbsoluteFill>
      <Sequence from={p.desde} durationInFrames={p.hasta - p.desde}>
        <C desde={p.desde} dur={p.hasta - p.desde} />
      </Sequence>
      <GranoYViñeta />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <rect x="0" y={y0} width="1080" height={alto} fill="#0c0a10" opacity="0.86" />
        <path d={`M0,${y0} L1080,${y0} M0,${y0 + alto} L1080,${y0 + alto}`} stroke="#8a6a9a" strokeWidth="6" />
        {p.titulo.map((t, i) => (
          <text key={i} x="540" y={y0 + 150 + i * 130} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize={fs}
            fill="#efe8d8" stroke="#000" strokeWidth="6" paintOrder="stroke">{t}</text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
