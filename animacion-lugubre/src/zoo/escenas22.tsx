import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Ojo, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Cuervo } from "../cita/escenas2";
import { Bocadillo, Cartel, Cielo, Leon, MurcielagoColgado, Nota, aparece, entre } from "../serie2/piezas";

const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;
const COLORES = ["#e8445a", "#f2c23a", "#3a8aca", "#3aaa6a", "#9a6aca"];

const Profe: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "sonrisa", brazos = "abajo" }) => (
  <Adulto id="profe22" frame={frame} ropa="#c87a3a" pantalon="#3a3448" boca={boca} brazos={brazos}
    pelo={<g><path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#6a3a22" stroke="#000" strokeWidth="5" /><circle cx="0" cy="-130" r="40" fill="#6a3a22" stroke="#000" strokeWidth="5" /></g>} />
);

const Cuidador: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; cierre?: number }> = ({ frame, boca = "linea", cierre }) => (
  <Adulto id="cuidador22" frame={frame} ropa="#5a6a3a" pantalon="#4a3a2a" boca={boca} cierre={cierre}
    pelo={<g><path d="M-110,-50 C-110,-150 110,-150 110,-50 Z" fill="#8a7a4a" stroke="#000" strokeWidth="5" /><path d="M60,-60 L170,-50 L110,-80 Z" fill="#8a7a4a" stroke="#000" strokeWidth="5" /></g>}
    extra={<path d="M-40,80 C-20,110 20,110 40,80" stroke="#6a4a2a" strokeWidth="14" fill="none" />} />
);

const Nino: React.FC<{ i: number; frame: number; s?: number; boca?: "o" | "linea" | "sonrisa" | "nervios" }> = ({ i, frame, s = 0.5, boca = "sonrisa" }) => (
  <g transform={`scale(${s})`}>
    <Adulto id={`nino22${i}`} frame={frame} ropa={COLORES[i % 5]} boca={boca}
      pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i % 4]} stroke="#000" strokeWidth="5" />} />
  </g>
);

const Roca: React.FC = () => <path d="M-260,0 C-280,-160 -160,-300 0,-300 C180,-300 280,-160 260,0 Z" fill="#8a7a6a" stroke="#000" strokeWidth="7" />;

const Fosa: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#d8b87a" />
    <rect y="0" width="1080" height="500" fill="#c8a06a" />
    <path d="M-20,1500 L1100,1500 L1100,1940 L-20,1940 Z" fill="#7a6a5a" stroke="#000" strokeWidth="6" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 95} y="1440" width="14" height="80" fill="#3a3a3e" />)}
    <rect x="-20" y="1430" width="1120" height="14" fill="#3a3a3e" />
  </g>
);

// 1. La excursión: un mapa con 40 animales; vi tres
export const Excursion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mapa = aparece(g, 166);
  return (
    <AbsoluteFill>
      <Lienzo id="excursion22">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cielo dia suelo="#7a8a4a" />
          <path d="M140,1660 L140,700 L940,700 L940,1660" fill="none" stroke="#3a2a1a" strokeWidth="40" />
          <Cartel x={540} y={700} w={600} k={1} texto="ZOO" fs={110} h={180} fondo="#3a6a3a" color="#f4efe0" r={0} />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${220 + i * 120} 1720)`}><Nino i={i} frame={frame} s={0.42} /></g>)}
          <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edEx22" brazos={mapa > 0 ? "libro" : "juntas"} cierre={0.5} mx={-20} /></g>
          {mapa > 0 && (
            <g transform={`translate(540 1060) scale(${mapa})`}>
              <rect x="-300" y="-220" width="600" height="440" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              {Array.from({ length: 40 }).map((_, i) => {
                const x = -260 + (i % 8) * 74;
                const y = -180 + Math.floor(i / 8) * 80;
                const visto = g >= 287 && [3, 17, 30].includes(i);
                return <circle key={i} cx={x} cy={y} r="20" fill={visto ? "#7a3a9a" : "#c8c0b0"} stroke="#000" strokeWidth="3" />;
              })}
            </g>
          )}
          <Cartel x={540} y={330} w={300} k={aparece(g, 287)} texto="3 / 40" fs={70} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Los murciélagos
export const Murcielagos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const horas = interpolate(g, [500, 590], [0, 90], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="murcielagos22">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.04]])}>
          <rect width="1080" height="1920" fill="#0b0b14" />
          <rect x="60" y="180" width="960" height="860" fill="#1b2030" stroke="#3a3448" strokeWidth="20" />
          <path d="M60,250 L1020,250" stroke="#3a2a1a" strokeWidth="24" />
          {[230, 540, 850].map((x, i) => (
            <g key={x} transform={`translate(${x} 262)`}><MurcielagoColgado s={2.6} respira={Math.sin(frame * 0.05 + i)} /></g>
          ))}
          <path d="M60,250 L400,1150" stroke="#ffffff" strokeWidth="6" opacity="0.08" />
          <g transform={cabeza(540, 1450, 0.95)}><EddaCabeza id="edMu22" cierre={0.5} mx={0} my={-12} /></g>
          <path d="M300,1900 C310,1700 400,1640 540,1630 C680,1640 770,1700 780,1900 Z" fill="#4a1f3a" stroke="#000" strokeWidth="6" />
          {horas > 0 && <Cartel x={800} y={1110} w={300} k={1} texto={`${Math.floor(horas / 60)}h ${String(Math.round(horas % 60)).padStart(2, "0")}m`} fs={54} fondo={PALETA.noche} color="#e9e4d4" />}
          <Nota x={300} y={820} k={aparece(g, 599)} fs={36}>no se movieron</Nota>
          <Nota x={780} y={900} k={aparece(g, 649)} fs={36}>yo tampoco</Nota>
          <Cartel x={280} y={1110} w={500} k={aparece(g, 697)} texto="mejor conversación" fs={44} r={1} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. La profesora y los delfines
export const Delfines: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cartel = aparece(g, 900);
  return (
    <AbsoluteFill>
      <Lienzo id="delfines22">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cielo dia suelo="#9a8a6a" />
          {cartel > 0 && (
            <g transform={`translate(540 600) scale(${cartel})`}>
              <rect x="-330" y="-230" width="660" height="460" fill="#7ac6ff" stroke="#000" strokeWidth="6" />
              <path d="M-200,60 C-150,-120 150,-140 220,10 L260,-20 L250,60 Z" fill="#6a8aaa" stroke="#000" strokeWidth="6" />
              <circle cx="120" cy="-40" r="10" fill="#000" />
              <path d="M150,10 Q200,40 240,10" stroke="#000" strokeWidth="6" fill="none" />
              <text y="190" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">¡DELFINES!</text>
            </g>
          )}
          <g transform="translate(300 1720)"><Profe frame={frame} brazos={entre(g, 860, 1000) ? "arriba" : "abajo"} boca={g >= 1030 ? "o" : "sonrisa"} /></g>
          <g transform="translate(780 1720) scale(0.62)"><EddaCuerpo id="edDe22" brazos="juntas" cierre={g >= 1060 ? 0.65 : 0.5} mx={30} /></g>
          <Bocadillo x={780} y={1100} w={360} k={aparece(g, 1068)} oscuro>«No me fío.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Los cuervos
export const Cuervos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const asiente = entre(g, 1270, 1310) ? Math.sin((g - 1270) * 0.5) * 12 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="cuervos22">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [170, 540, 900, 1.15], [dur, 540, 1050, 1.02]])}>
          <rect width="1080" height="1920" fill="#5a5a68" />
          <path d="M-20,620 L1100,580" stroke="#2a1d1e" strokeWidth="34" />
          {[180, 380, 600, 820].map((x, i) => (
            <g key={x} transform={`translate(${x} ${610 - x * 0.035}) scale(${i === 1 ? 2 : 1.6}) ${i === 1 && g >= 1178 ? "" : "scale(1 1)"}`}>
              <g transform={i === 1 ? `rotate(${asiente})` : ""}><Cuervo graznido={0} /></g>
            </g>
          ))}
          {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 110} y="900" width="12" height="800" fill="#2a2a30" />)}
          <g transform="translate(540 1720) scale(0.85)"><EddaCuerpo id="edCu22" brazos="juntas" cierre={g >= 1222 ? 0.55 : 0.45} mx={-20} my={-15} /></g>
          <g transform="translate(900 1720) scale(0.8)"><Cuidador frame={frame} /></g>
          <Bocadillo x={700} y={900} w={560} k={entre(g, 1316, 1440) ? aparece(g, 1316) : 0} fs={28}>«Recuerdan una cara durante años.»</Bocadillo>
          {g >= 1440 && (
            <g transform={`translate(260 1100) rotate(-4) scale(${aparece(g, 1440)})`}>
              <rect x="-170" y="-120" width="340" height="240" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="-60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">CONTACTOS</text>
              <g transform="translate(-90 40) scale(0.9)"><Cuervo graznido={0} /></g>
              <text x="40" y="40" fontFamily={fuenteTitulo} fontSize="34" fill="#1b1424">+1</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Cabras para ellos, leones para mí
export const Cabras: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ellos = interpolate(g, [1540, 1640], [0, -500], clamp);
  const yo = interpolate(g, [1640, 1700], [0, 400], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="cabras22">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cielo dia suelo="#9a8a6a" />
          <g transform="translate(540 1650)">
            <rect x="-14" y="-800" width="28" height="800" fill="#6a4a2a" stroke="#000" strokeWidth="4" />
            <g transform="translate(-190 -700)"><path d="M190,-50 L-160,-50 L-220,0 L-160,50 L190,50 Z" fill="#f4efe0" stroke="#000" strokeWidth="5" /><text x="0" y="18" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#1b1424">CABRAS</text></g>
            <g transform="translate(190 -560)"><path d="M-190,-50 L160,-50 L220,0 L160,50 L-190,50 Z" fill="#1b1424" stroke="#000" strokeWidth="5" /><text x="0" y="18" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#e9e4d4">LEONES</text></g>
          </g>
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${180 + i * 90 + ellos} 1720)`}><Nino i={i + 1} frame={frame} s={0.42} /></g>)}
          <g transform={`translate(${760 + yo} 1720) scale(0.62)`}><EddaCuerpo id="edCa22" brazos="juntas" cierre={0.5} mx={30} paso={yo > 0 ? frame * 0.3 : 0} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El león: el rey de la selva
export const Rey: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corona = aparece(g, 1779);
  return (
    <AbsoluteFill>
      <Lienzo id="rey22">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.06]])}>
          <Fosa />
          <g transform="translate(560 1250) scale(1.5)">
            <Leon frame={frame} cierre={g >= 1838 ? 0.15 : 0.4} />
            {corona > 0 && <path transform={`translate(-60 ${-345 - (1 - corona) * 60})`} d="M-60,0 L-60,-60 L-30,-30 L0,-70 L30,-30 L60,-60 L60,0 Z" fill="#f2c23a" stroke="#000" strokeWidth="5" opacity={corona} />}
          </g>
          <g transform={cabeza(540, 1760, 0.8)}><EddaCabeza id="edRe22" cierre={g >= 1889 ? 0.6 : 0.5} mx={0} my={-15} /></g>
          <Cartel x={540} y={280} w={460} k={aparece(g, 1939)} texto="DUELO" fs={100} h={170} fondo="#5c1628" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. El duelo de miradas
export const Duelo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const minuto = g >= 2348 ? "5:00" : g >= 2105 ? "3:00" : "1:00";
  const bostezo = entre(g, 2028, 2070) ? Math.sin(((g - 2028) / 42) * Math.PI) : 0;
  const leona = interpolate(g, [2156, 2200], [700, 0], clamp);
  const parpadeo = g >= 2413 && g < 2425 ? 0.95 : g >= 2425 ? 0.4 : 0.15;
  return (
    <AbsoluteFill>
      <Lienzo id="duelo22">
        <rect width="1080" height="960" fill="#c8a06a" />
        <rect y="960" width="1080" height="960" fill="#1b1424" />
        <g transform="translate(540 520) scale(2.0)">
          <g transform="translate(60 200)"><Leon frame={frame} cierre={parpadeo} bostezo={bostezo} /></g>
          {leona < 700 && <g transform={`translate(${220 + leona} 220) scale(0.8)`}><Leon frame={frame} cierre={parpadeo} hembra /></g>}
        </g>
        <g transform={cabeza(540, 1420, 1.3)}><EddaCabeza id="edDu22" cierre={0.6} mx={0} my={-20} /></g>
        <path d="M0,960 L1080,960" stroke="#000" strokeWidth="14" />
        <Cartel x={540} y={960} w={260} k={1} texto={minuto} fs={64} h={110} r={0} />
        <Nota x={860} y={1180} k={entre(g, 2070, 2156) ? aparece(g, 2070) : 0} fs={50}>yo no.</Nota>
        <Cartel x={800} y={160} w={300} k={entre(g, 2212, 2340) ? aparece(g, 2212) : 0} texto="2 contra 1" fs={50} />
        <Nota x={540} y={1840} k={g >= 2413 ? aparece(g, 2413) : 0} fs={50}>parpadearon.</Nota>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Se esconden detrás de una roca
export const Esconden: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [2470, 2560], [0, 520], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <Lienzo id="esconden22">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.04]])}>
          <Fosa />
          <g transform="translate(300 1200)">
            <g transform={`translate(${x} 0) scale(-1.1 1.1)`}><Leon frame={frame} cierre={0.1} susto={1} /></g>
            <g transform={`translate(${x * 0.9 + 60} 60) scale(-0.9 0.9)`}><Leon frame={frame} cierre={0.1} susto={1} hembra /></g>
          </g>
          <g transform="translate(860 1240) scale(1.3)"><Roca /></g>
          {g >= 2560 && [0, 1].map((i) => <ellipse key={i} cx={780 + i * 110} cy="900" rx="16" ry="20" fill="#f2e6a0" stroke="#000" strokeWidth="4" />)}
          <g transform={cabeza(260, 1760, 0.7)}><EddaCabeza id="edEs22" cierre={0.6} mx={30} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. El cuidador también se esconde
export const CuidadorEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const huye = interpolate(g, [2896, 2930], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="cuidador22">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cielo dia suelo="#9a8a6a" />
          <g transform="translate(860 1700) scale(1.4)"><path d="M-200,0 C-230,-200 -100,-320 0,-320 C120,-320 230,-200 200,0 Z" fill="#3a6a3a" stroke="#000" strokeWidth="6" /></g>
          <g transform="translate(170 1720)"><Nino i={2} frame={frame} s={0.45} boca="o" /></g>
          <g transform={`translate(${540 + huye * 330} ${1720 + huye * 100}) scale(0.95)`} opacity={1 - huye * 0.9}>
            <Cuidador frame={frame} boca={g >= 2822 ? "o" : "linea"} cierre={g >= 2822 ? 0 : undefined} />
          </g>
          {g >= 2930 && <g transform="translate(880 1180)"><ellipse cx="-30" cy="0" rx="20" ry="24" fill="#fff" stroke="#000" strokeWidth="4" /><ellipse cx="30" cy="0" rx="20" ry="24" fill="#fff" stroke="#000" strokeWidth="4" /><circle cx="-36" cy="4" r="8" /><circle cx="24" cy="4" r="8" /></g>}
          <g transform="translate(320 1720) scale(0.6)"><EddaCuerpo id="edCd22" brazos="juntas" cierre={0.55} mx={20} /></g>
          <Bocadillo x={380} y={1220} w={440} k={entre(g, 2612, 2723) ? aparece(g, 2612) : 0} fs={30}>«¿Qué les pasa?»</Bocadillo>
          <Bocadillo x={600} y={560} w={600} k={entre(g, 2723, 2822) ? aparece(g, 2723) : 0} fs={30}>«Nunca los había visto así.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. El autobús: sale uno de más
export const Autobus: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cuenta = Math.min(25, Math.floor(interpolate(g, [2960, 3030], [1, 25], clamp)));
  const cuidador = interpolate(g, [3221, 3260], [400, 0], clamp);
  const sinCuervo = g >= 3270;
  return (
    <AbsoluteFill>
      <Lienzo id="autobus22">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#c8c0b0" />
          {[0, 1, 2].map((i) => <rect key={i} x={60 + i * 340} y="300" width="300" height="420" rx="30" fill="#9ab8d4" stroke="#000" strokeWidth="8" />)}
          <rect x="-20" y="1300" width="1120" height="640" fill="#5a5060" />
          {[0, 1].map((i) => <rect key={i} x={140 + i * 460} y="880" width="360" height="460" rx="30" fill="#2a4a8a" stroke="#000" strokeWidth="6" />)}
          <g transform={cabeza(320, 900, 0.7)}><EddaCabeza id="edAu22" cierre={0.5} mx={30} /></g>
          <path d="M160,1340 C170,1180 230,1130 320,1120 C410,1130 470,1180 480,1340 Z" fill="#4a1f3a" stroke="#000" strokeWidth="6" />
          {g >= 3104 && !sinCuervo && <g transform="translate(700 1100) scale(3)"><Cuervo graznido={0} /></g>}
          {sinCuervo && <g transform="translate(1000 1100) scale(3)" opacity={1 - aparece(g, 3270, 20)}><Cuervo graznido={1} /></g>}
          <g transform={`translate(${960 + cuidador} 1900) scale(0.9)`} opacity={g >= 3221 ? 1 : 0}><Cuidador frame={frame} /></g>
          <Cartel x={540} y={230} w={380} k={1} texto={g >= 3038 ? "26 de 25" : `${cuenta} de 25`} fs={60} color={g >= 3038 ? "#c8142c" : "#1b1424"} />
          <Bocadillo x={540} y={560} w={620} k={entre(g, 3294, 3420) ? aparece(g, 3294) : 0} fs={28}>«Nunca uno se había ido con una visita.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lunes: tres años aguantándome la mirada
export const LunesMirada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes22">
        <g transform={camara(frame, [[0, 540, 1100, 1.2], [dur, 540, 1100, 1.4]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <g transform="translate(540 1320) scale(1.2)"><CajaLunes abierta /></g>
          <g transform={cabeza(540, 780, 0.8)}><EddaCabeza id="edLu22" cierre={cierreAuto(frame, 0.55, 4)} mx={0} my={20} /></g>
          <Nota x={540} y={1600} k={aparece(g, 3517)} fs={44}>(nada impresionado)</Nota>
          <Cartel x={540} y={560} w={400} k={aparece(g, 3590)} texto="3 años" fs={70} fondo={PALETA.noche} color="#c9b04a" r={0} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { Ojo };
