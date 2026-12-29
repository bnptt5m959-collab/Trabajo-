import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../comun";
import { EddaCuerpo, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, camara } from "../lunes/escenas";
import { aparece } from "../serie2/piezas";

// Plano de lista numerada: número grande arriba, dibujo en el centro, Edda pequeña abajo
export const PlanoLista: React.FC<{
  id: string; desde: number; dur: number; num?: string; aNum?: number; fondo?: string; titulo?: string; aTit?: number;
  edda?: boolean; eddaX?: number; children?: React.ReactNode; marca?: React.ReactNode;
}> = ({ id, desde, dur, num, aNum = 0, fondo = "#2a2234", titulo, aTit = 0, edda = true, eddaX = 870, children, marca }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id={id}>
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.03]])}>
          <rect width="1080" height="1920" fill={fondo} />
          <rect x="-20" y="1640" width="1120" height="300" fill="#000" opacity="0.25" />
          {num && (
            <g transform="translate(540 280)" opacity={aparece(g, aNum)}>
              {marca}
              <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="150" fill="#f4f0e6" stroke="#000" strokeWidth="10" paintOrder="stroke fill">{num}</text>
            </g>
          )}
          {titulo && <text x="540" y="470" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="58" fill="#e9e4d4" opacity={aparece(g, aTit)}>{titulo}</text>}
          {children}
          {edda && <g transform={`translate(${eddaX} 1900) scale(0.5)`}><EddaCuerpo id={`ed${id}`} brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
