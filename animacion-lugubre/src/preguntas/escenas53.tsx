import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { PropsEscena } from "../lunes/escenas";
import { Nota, aparece } from "../serie2/piezas";
import { Baron } from "../serie3/piezas3";
import { PlanoLista } from "../cortos/lista";

// Comentario tipo red social de «@nadie»
const Pregunta: React.FC<{ g: number; a: number; texto: string }> = ({ g, a, texto }) => {
  const k = aparece(g, a);
  return (
    <g transform={`translate(540 ${300 - (1 - k) * 30})`} opacity={k}>
      <rect x="-440" y="-90" width="880" height="190" rx="30" fill="#f4f0e6" stroke="#000" strokeWidth="5" />
      <circle cx="-370" cy="-20" r="40" fill="#8a7a9a" stroke="#000" strokeWidth="3" />
      <text x="-310" y="-30" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#5a2a5a">@nadie</text>
      <text x="-310" y="30" fontFamily={fuenteTitulo} fontSize={texto.length > 26 ? 38 : 46} fill="#1b1424">{texto}</text>
    </g>
  );
};

const P: React.FC<PropsEscena & { id: string; q: string; aQ: number; fondo?: string; edda?: boolean; children?: React.ReactNode }> = ({ id, q, aQ, fondo, edda, children, desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <PlanoLista id={id} desde={desde} dur={dur} fondo={fondo ?? "#241c30"} edda={edda}>
      <Pregunta g={g} a={aQ} texto={q} />
      {children}
    </PlanoLista>
  );
};

export const Intro53: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <PlanoLista id="in53" desde={desde} dur={dur} edda={false} fondo="#241c30">
      <text x="540" y="520" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#c8b8d8" opacity={aparece(g, 59)}>PREGUNTAS</text>
      <text x="540" y="660" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="96" fill="#f4f0e6" stroke="#000" strokeWidth="8" paintOrder="stroke fill" opacity={aparece(g, 95)}>QUE NADIE</text>
      <text x="540" y="790" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="96" fill="#f4f0e6" stroke="#000" strokeWidth="8" paintOrder="stroke fill" opacity={aparece(g, 115)}>ME HA HECHO</text>
      <g transform="translate(540 1880) scale(0.6)"><EddaCuerpo id="edIn53" brazos="libro" cierre={cierreAuto(g, 0.6)} /></g>
    </PlanoLista>
  );
};

// ¿Duermes en un ataúd? Solo los domingos. Entre semana, la cama
export const Ataud53: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  const cama = g >= 298;
  return (
    <P {...p} id="at53" q="¿Duermes en un ataúd?" aQ={178}>
      <g transform="translate(540 960)" opacity={aparece(g, 238)}>
        {!cama ? (
          <g>
            <path d="M-300,-80 L300,-80 L280,80 L-280,80 Z" fill="#3a2418" stroke="#000" strokeWidth="6" />
            <path d="M-260,-60 L260,-60 L245,60 L-245,60 Z" fill="#efe9f2" />
            <text y="-130" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#e9e4d4">DOMINGOS</text>
          </g>
        ) : (
          <g>
            <rect x="-300" y="-40" width="600" height="120" fill="#5c1628" stroke="#000" strokeWidth="6" />
            <rect x="-300" y="-110" width="40" height="190" fill="#2a1a14" /><rect x="260" y="-150" width="40" height="230" fill="#2a1a14" />
            <ellipse cx="190" cy="-60" rx="70" ry="30" fill="#e9e4d4" stroke="#000" strokeWidth="4" />
            <text y="-180" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#e9e4d4">LUNES A SÁBADO</text>
          </g>
        )}
      </g>
    </P>
  );
};

// ¿Tienes miedo a algo? A los payasos. Y a que mamá abra las cortinas
export const Miedo: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  const cortina = g >= 557;
  const abre = interpolate(g, [574, 600], [0, 1], clamp);
  return (
    <P {...p} id="mi53" q="¿Tienes miedo a algo?" aQ={436}>
      {!cortina ? (
        <g transform="translate(540 900)" opacity={aparece(g, 502)}>
          <circle r="140" fill="#f4f0e6" stroke="#000" strokeWidth="6" />
          <circle cx="-150" cy="-60" r="70" fill="#e84a4a" stroke="#000" strokeWidth="5" />
          <circle cx="150" cy="-60" r="70" fill="#e84a4a" stroke="#000" strokeWidth="5" />
          <circle cy="10" r="34" fill="#e84a4a" stroke="#000" strokeWidth="4" />
          <path d="M-80,60 Q0,130 80,60" stroke="#c8142c" strokeWidth="12" fill="none" />
          <circle cx="-50" cy="-40" r="10" fill="#000" /><circle cx="50" cy="-40" r="10" fill="#000" />
        </g>
      ) : (
        <g>
          <rect x="260" y="620" width="560" height="620" fill="#f8e8a0" />
          <path d={`M260,620 L${540 - 280 * abre},620 L${540 - 280 * abre},1240 L260,1240 Z`} fill="#5c1628" stroke="#000" strokeWidth="5" />
          <path d={`M820,620 L${540 + 280 * abre},620 L${540 + 280 * abre},1240 L820,1240 Z`} fill="#5c1628" stroke="#000" strokeWidth="5" />
          <rect x="240" y="600" width="600" height="30" fill="#3a2418" />
          <g transform="translate(200 1880) scale(0.7)"><Mama /></g>
        </g>
      )}
    </P>
  );
};

// ¿Color favorito? El negro. Mate. El brillante, solo para ocasiones especiales
export const Color: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  return (
    <P {...p} id="co53" q="¿Cuál es tu color favorito?" aQ={640}>
      {[["MATE", 755, false], ["BRILLANTE", 799, true]].map(([n, a, b], i) => (
        <g key={i} transform={`translate(${320 + i * 440} 900)`} opacity={aparece(g, a as number)}>
          <rect x="-160" y="-160" width="320" height="320" rx="20" fill="#0d0c12" stroke="#8a7a9a" strokeWidth="5" />
          {b && <path d={`M${-120 + ((frame * 6) % 300)},-140 l60,0 l-120,280 l-60,0 Z`} fill="#ffffff" opacity="0.2" />}
          <text y="220" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#e9e4d4">{n as string}</text>
        </g>
      ))}
      <Nota x={760} y={1200} k={aparece(g, 833)} fs={36}>(ocasiones especiales)</Nota>
    </P>
  );
};

// ¿Lunes duerme? Lunes descansa. Que no es lo mismo
export const Descansa: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  return (
    <P {...p} id="de53" q="¿Lunes duerme?" aQ={909}>
      <g transform="translate(540 960) scale(1.3)"><CajaLunes abierta antena={Math.sin(frame * 0.03) * 0.2} /></g>
      <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#e9e4d4" opacity={aparece(g, 980)}>DESCANSA</text>
    </P>
  );
};

// ¿Te gusta el verano? Me gusta cuando se acaba
export const Verano: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  const acaba = interpolate(g, [1157, 1190], [0, 1], clamp);
  return (
    <P {...p} id="ve53" q="¿Te gusta el verano?" aQ={1081} fondo={acaba > 0.5 ? "#3a3a4a" : "#c88a2a"}>
      <g transform={`translate(540 ${800 + acaba * 500})`}>
        <circle r="110" fill="#f8d84a" stroke="#000" strokeWidth="5" />
      </g>
      <rect x="-20" y="1180" width="1120" height="500" fill={acaba > 0.5 ? "#2a2a34" : "#a86a2a"} />
      {acaba > 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 300},${600 + ((frame * 6 + i * 200) % 500)} l-10,40`} stroke="#a8b8d8" strokeWidth="4" />)}
    </P>
  );
};

// ¿Fermín se ríe alguna vez? Una vez, en 2019. Mamá tiene la foto. No la enseña
export const FerminRie: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  const foto = g >= 1378;
  return (
    <P {...p} id="fr53" q="¿Fermín se ríe alguna vez?" aQ={1217} edda={false}>
      {!foto ? (
        <g>
          <g transform="translate(540 1830) scale(0.8)"><Fermin sombrero /></g>
          <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4" opacity={aparece(g, 1321)}>2019</text>
        </g>
      ) : (
        <g>
          <g transform="translate(400 1850) scale(0.9)"><Mama /></g>
          <g transform="translate(560 900) rotate(8)" opacity={aparece(g, 1400)}>
            <rect x="-140" y="-110" width="280" height="200" fill="#f8f6ee" stroke="#000" strokeWidth="5" />
            <rect x="-140" y="-110" width="280" height="200" fill="#1b1424" opacity={aparece(g, 1442)} />
            <text y="10" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#c8142c" opacity={aparece(g, 1442)}>CENSURADO</text>
          </g>
        </g>
      )}
    </P>
  );
};

// ¿Qué quieres ser de mayor? Guía de museo. Solo de la sala egipcia
export const Mayor: React.FC<PropsEscena> = (p) => {
  const g = useCurrentFrame() + p.desde;
  return (
    <P {...p} id="ma53" q="¿Qué quieres ser de mayor?" aQ={1498} fondo="#3a3024">
      <g transform="translate(300 1050) scale(0.7)" opacity={aparece(g, 1636)}>
        <path d="M-150,-420 C-160,-460 160,-460 150,-420 L130,360 L-130,360 Z" fill="#c8942a" stroke="#000" strokeWidth="6" />
        <path d="M-120,-400 C-120,-440 120,-440 120,-400 L105,340 L-105,340 Z" fill="#2a4a8a" stroke="#000" strokeWidth="4" />
        <ellipse cy="-300" rx="80" ry="90" fill="#e0b050" stroke="#000" strokeWidth="4" />
      </g>
      <g transform="translate(760 760)" opacity={aparece(g, 1566)}>
        <rect x="-160" y="-50" width="320" height="100" rx="12" fill="#f4f0e6" stroke="#000" strokeWidth="4" />
        <text y="15" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">GUÍA · EDDA</text>
      </g>
    </P>
  );
};

// ¿Por qué Barón lleva capa? Eso no lo sabe nadie. Ni Barón
export const CapaBaron: React.FC<PropsEscena> = (p) => {
  const frame = useCurrentFrame();
  const g = frame + p.desde;
  return (
    <P {...p} id="cb53" q="¿Por qué Barón lleva capa?" aQ={1690} edda={false}>
      <g transform="translate(540 1050)"><Baron frame={frame} s={2.2} fijo /></g>
      <text x="540" y="620" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#c8b8d8" opacity={aparece(g, 1774)}>???</text>
    </P>
  );
};

// Ahora os toca a vosotros: preguntas en los comentarios
export const TuTurno: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const bote = Math.abs(Math.sin(frame * 0.15)) * 30;
  return (
    <PlanoLista id="tt53" desde={desde} dur={dur} fondo="#241c30" edda={false}>
      <text x="540" y="380" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="88" fill="#f4f0e6" stroke="#000" strokeWidth="8" paintOrder="stroke fill" opacity={aparece(g, 1955)}>OS TOCA</text>
      <g transform="translate(540 760)" opacity={aparece(g, 2029)}>
        <rect x="-380" y="-130" width="760" height="230" rx="40" fill="#f4f0e6" stroke="#000" strokeWidth="6" />
        <path d="M-200,100 L-240,180 L-130,100 Z" fill="#f4f0e6" stroke="#000" strokeWidth="6" />
        <rect x="-205" y="88" width="80" height="20" fill="#f4f0e6" />
        <text y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">Tu pregunta</text>
        <text y="50" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#5a2a5a">en los comentarios</text>
      </g>
      <g transform={`translate(540 ${1060 + bote})`} opacity={aparece(g, 2086)}>
        <path d="M-50,-60 L50,-60 L50,20 L100,20 L0,110 L-100,20 L-50,20 Z" fill="#c8b8d8" stroke="#000" strokeWidth="5" />
      </g>
      <g transform="translate(540 1910) scale(0.5)"><EddaCuerpo id="edTt53" brazos="libro" cierre={cierreAuto(g, 0.6)} /></g>
      <Nota x={540} y={1440} k={aparece(g, 2202)} fs={40}>(despacio, con dignidad)</Nota>
    </PlanoLista>
  );
};
