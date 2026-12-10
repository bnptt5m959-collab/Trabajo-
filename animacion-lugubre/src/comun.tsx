import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";

export const fuenteTitulo = "Mountains of Christmas";
export const fuenteMano = "Homemade Apple";
loadFont({ family: fuenteTitulo, url: staticFile("fuentes/MountainsofChristmas.woff2"), weight: "700" });
loadFont({ family: fuenteMano, url: staticFile("fuentes/HomemadeApple.woff2") });

export const PALETA = {
  noche: "#0b0b14",
  indigo: "#1d1b33",
  luna: "#ece6cf",
  piel: "#d7dbe2",
  sombraPiel: "#9a9cb3",
  ojera: "#4a3b5c",
  pelo: "#0d0c10",
  ciruela: "#2c1f33",
  vela: "#ffcf6b",
};

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Parpadeo pseudoaleatorio pero determinista para la luz de la vela
export const parpadeoVela = (frame: number) =>
  0.82 +
  0.1 * Math.sin(frame * 0.9) +
  0.06 * Math.sin(frame * 2.3 + 1.7) +
  0.04 * Math.sin(frame * 5.1 + 0.3);

// Espiral de Arquímedes (firma visual "burtoniana")
export const espiral = (
  cx: number,
  cy: number,
  vueltas: number,
  radio: number,
  sentido = 1,
) => {
  const pasos = Math.round(vueltas * 60);
  let d = "";
  for (let i = 0; i <= pasos; i++) {
    const t = i / pasos;
    const ang = sentido * t * vueltas * Math.PI * 2;
    const r = radio * t;
    const x = cx + Math.cos(ang) * r;
    const y = cy + Math.sin(ang) * r;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)} `;
  }
  return d;
};

// Filtro de "línea que hierve": da el temblor de animación hecha a mano / stop-motion
export const FiltroHervir: React.FC<{ id: string; fuerza?: number }> = ({
  id,
  fuerza = 3,
}) => {
  const frame = useCurrentFrame();
  const semilla = Math.floor(frame / 4);
  return (
    <defs>
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.018"
          numOctaves={2}
          seed={semilla}
          result="ruido"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="ruido"
          scale={fuerza}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  );
};

export const GranoYViñeta: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ mixBlendMode: "overlay", opacity: 0.18 }}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          <filter id="grano">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={2}
              seed={frame % 30}
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="1920" height="1080" filter="url(#grano)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%)",
        }}
      />
    </>
  );
};

// Fundido desde y hacia negro dentro de una escena
export const Fundido: React.FC<{
  duracion: number;
  entrada?: number;
  salida?: number;
}> = ({ duracion, entrada = 12, salida = 12 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        opacity: interpolate(
          frame,
          [0, entrada, duracion - salida, duracion],
          [1, 0, 0, 1],
          clamp,
        ),
      }}
    />
  );
};

export const Subtitulo: React.FC<{
  texto: string;
  desde: number;
  hasta: number;
}> = ({ texto, desde, hasta }) => {
  const frame = useCurrentFrame();
  const letras = Math.floor(
    interpolate(frame, [desde, desde + texto.length * 1.2], [0, texto.length], clamp),
  );
  const opacidad = interpolate(frame, [hasta - 8, hasta], [1, 0], clamp);
  if (frame < desde || frame > hasta) return null;
  return (
    <AbsoluteFill
      style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70 }}
    >
      <div
        style={{
          fontFamily: fuenteTitulo,
          fontWeight: 700,
          fontSize: 58,
          color: "#e9e4d4",
          textShadow: "0 3px 0 #000, 0 0 18px rgba(0,0,0,0.9)",
          opacity: opacidad,
          maxWidth: 1500,
          textAlign: "center",
          lineHeight: 1.2,
        }}
      >
        {texto.slice(0, letras)}
      </div>
    </AbsoluteFill>
  );
};
