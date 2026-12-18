import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Lapida } from "../cita/escenas2";
import { Bocadillo, Cartel, Cielo, Cuarto, Nota, aparece, entre } from "../serie2/piezas";

type Boca = "o" | "linea" | "sonrisa" | "nervios";
const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;
const COLORES = ["#e8a03a", "#4a9ae8", "#e84a6a", "#5ac85a", "#c86ae8", "#f2d04a"];

const Nino: React.FC<{ i: number; frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel"; s?: number }> = ({ i, frame, boca = "sonrisa", brazos = "abajo", s = 0.5 }) => (
  <g transform={`scale(${s})`}>
    <Adulto id={`nino29${i}`} frame={frame} ropa={COLORES[i % 6]} boca={boca} brazos={brazos}
      pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i % 4]} stroke="#000" strokeWidth="5" />} />
  </g>
);

const Profe: React.FC<{ frame: number; boca?: Boca }> = ({ frame, boca = "sonrisa" }) => (
  <Adulto id="profe29" frame={frame} ropa="#3a8a7a" pantalon="#2a2a3a" boca={boca} brazos="abajo"
    pelo={<g><path d="M-110,-10 C-130,-160 130,-160 110,-10 C130,60 120,120 100,140 L80,40 C60,-60 -60,-60 -80,40 L-100,140 C-120,120 -130,60 -110,-10 Z" fill="#8a3a5a" stroke="#000" strokeWidth="5" /></g>}
    extra={<g><circle cx="-40" cy="-10" r="38" fill="none" stroke="#c8542a" strokeWidth="6" /><circle cx="40" cy="-10" r="38" fill="none" stroke="#c8542a" strokeWidth="6" /></g>} />
);

// Encabezado «Propósito N»
const Encabezado: React.FC<{ g: number; desde: number; n: string }> = ({ g, desde, n }) => (
  <g transform={`translate(540 300) rotate(-2) scale(${aparece(g, desde + 2, 8)})`}>
    <rect x="-330" y="-80" width="660" height="160" fill="#efe8d8" stroke="#000" strokeWidth="6" />
    <path d="M-290,-80 L-290,80" stroke="#c8142c" strokeWidth="4" />
    <text y="28" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="78" fill="#1b1424">Propósito {n}</text>
  </g>
);

const Mesa: React.FC = () => (
  <g>
    <rect x="80" y="1290" width="920" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
    <rect x="110" y="1330" width="30" height="320" fill="#3a2418" />
    <rect x="940" y="1330" width="30" height="320" fill="#3a2418" />
  </g>
);

// 1. Mamá dice que todo el mundo hace propósitos. He hecho una lista. Mamá ya se ha arrepentido.
export const Lista: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const larga = interpolate(g, [232, 290], [0, 1], clamp);
  const arrepentida = g >= 302;
  return (
    <AbsoluteFill>
      <Lienzo id="lista29">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.08]])}>
          <Cuarto />
          <g transform="translate(250 1720) scale(0.95)"><Mama niega={arrepentida ? Math.sin(frame * 0.35) * 0.6 : 0} /></g>
          <Bocadillo x={290} y={560} w={480} k={entre(g, 57, 230) ? aparece(g, 57) : 0} fs={32}>«Te haría bien, hija.»</Bocadillo>
          <g transform="translate(780 1760) scale(0.8)"><EddaCuerpo id="edLi29" brazos="libro" cierre={cierreAuto(g, 0.5)} mx={-30} /></g>
          {larga > 0 && (
            <g transform="translate(520 980)">
              <rect x="-120" y="0" width="240" height={40 + 560 * larga} fill="#efe8d8" stroke="#000" strokeWidth="4" />
              {Array.from({ length: Math.floor(larga * 9) }).map((_, i) => <path key={i} d={`M-90,${50 + i * 60} L${60 - (i % 3) * 30},${50 + i * 60}`} stroke="#1b1424" strokeWidth="5" />)}
            </g>
          )}
          <Nota x={250} y={740} k={arrepentida ? aparece(g, 302) : 0} fs={44}>(arrepentida)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Hablar menos con la gente. Practicando con Lunes. Va ganando él.
export const Hablar: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const marcador = g >= 672;
  return (
    <AbsoluteFill>
      <Lienzo id="hablar29">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1100, 1.06]])}>
          <Cuarto />
          <Encabezado g={g} desde={desde} n="uno" />
          {g >= 411 && g < 600 && (
            <g transform="translate(540 560)">
              <text textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#e9e4d4" opacity={aparece(g, 411)}>hablar con la gente</text>
              <rect x={-220} y={-14} width={interpolate(g, [475, 540], [0, 440], clamp)} height="16" fill="#c8142c" opacity="0.85" transform="translate(0 -8)" />
            </g>
          )}
          <Mesa />
          <g transform="translate(330 1200) scale(0.8)"><CajaLunes abierta /></g>
          <g transform="translate(780 1770) scale(0.8)"><EddaCuerpo id="edHa29" brazos="juntas" cierre={cierreAuto(g, 0.55)} mx={-50} /></g>
          {g >= 600 && g < 672 && <Nota x={540} y={600} k={aparece(g, 600)} fs={56}>(silencio)</Nota>}
          {marcador && (
            <g transform={`translate(540 620) scale(${aparece(g, 672)})`}>
              <rect x="-280" y="-90" width="560" height="180" fill="#1b1424" stroke="#c9b04a" strokeWidth="6" />
              <text x="-130" y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#c9b04a">LUNES</text>
              <text x="130" y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#c9b04a">EDDA</text>
              <text x="-130" y="60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4">1</text>
              <text x="130" y="60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4">0</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Paciencia con los que sonríen: contar hasta diez; si siguen, Fermín les toma medidas
export const Paciencia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cuenta = Math.min(10, Math.max(0, Math.floor((g - 881) / 3.4) + 1));
  const fermin = g >= 1010;
  const nervios = g >= 1091;
  const x = interpolate(g, [1010, 1050], [1300, 840], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const cinta = interpolate(g, [1050, 1085], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="paciencia29">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <rect width="1080" height="1920" fill="#9ac8e8" />
          <rect y="1100" width="1080" height="860" fill="#c8a878" />
          <Encabezado g={g} desde={desde} n="dos" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${380 + i * 170} 1640) translate(0 ${nervios && i === 1 ? Math.sin(frame * 2) * 3 : 0})`}>
              <Nino i={i} frame={frame} boca={nervios ? "nervios" : "sonrisa"} s={0.55} />
            </g>
          ))}
          <g transform="translate(160 1780) scale(0.8)"><EddaCuerpo id="edPa29" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={30} /></g>
          {g >= 881 && g < 1010 && (
            <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="160" fill="#1b1424" stroke="#e9e4d4" strokeWidth="4">{cuenta}</text>
          )}
          {fermin && <g transform={`translate(${x} 1780) scale(0.8)`}><Fermin cierre={0.5} mx={-30} /></g>}
          {cinta > 0 && <path d={`M550,${1640 - 0.55 * 760 * cinta} L550,1640`} stroke="#e8c84a" strokeWidth="14" />}
          <Nota x={540} y={760} k={nervios ? aparece(g, 1091) : 0} fs={46} color="#1b1424">(nerviosos)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. No decir lo que pienso: el perfume de la profesora. Fermín ofendido.
export const Perfume: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fermin = g >= 1480;
  return (
    <AbsoluteFill>
      <Lienzo id="perfume29">
        {!fermin ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [310, 540, 1050, 1.06]])}>
            <rect width="1080" height="1920" fill="#2a3a34" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#4a3a2a" />
            <Encabezado g={g} desde={desde} n="tres" />
            <g transform="translate(300 1720) scale(0.95)"><Profe frame={frame} /></g>
            {[0, 1, 2, 3, 4].map((i) => {
              const t = (frame * 2 + i * 60) % 300;
              return <path key={i} d={`M${420 + t * 0.9},${1050 - t * 0.6} q20,-20 0,-40 q-20,-20 0,-40`} stroke="#c8a6e8" strokeWidth="8" fill="none" opacity={1 - t / 300} />;
            })}
            <g transform="translate(800 1770) scale(0.8)"><EddaCuerpo id="edPe29" brazos="juntas" cierre={0.6} mx={-40} mueca={g >= 1400 ? 0.4 : 0} /></g>
            {g >= 1330 && (
              <g opacity={aparece(g, 1330)}>
                <circle cx="770" cy="1010" r="14" fill="#e9e4d4" />
                <circle cx="740" cy="960" r="22" fill="#e9e4d4" />
                <rect x="460" y="700" width="580" height="220" rx="80" fill="#e9e4d4" stroke="#000" strokeWidth="5" />
                <text x="750" y="790" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">huele a tanatorio</text>
                <text x="750" y="850" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">barato</text>
                <path d="M520,820 L980,780" stroke="#c8142c" strokeWidth="10" opacity={g >= 1420 ? 1 : 0} />
              </g>
            )}
          </g>
        ) : (
          <g transform={camara(frame, [[310, 540, 1050, 1.02], [dur, 540, 1000, 1.1]])}>
            <rect width="1080" height="1920" fill="#2a1418" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#3a2418" />
            {[200, 880].map((x) => (
              <g key={x} transform={`translate(${x} 1650)`}>
                <rect x="-60" y="-200" width="120" height="200" fill="#c9b04a" stroke="#000" strokeWidth="5" />
                {[-40, 0, 40].map((dx, i) => <circle key={i} cx={dx} cy={-250 - (i % 2) * 30} r="40" fill={["#e8e4dc", "#c8142c", "#e8e4dc"][i]} stroke="#000" strokeWidth="4" />)}
              </g>
            ))}
            <g transform="translate(540 1800) scale(0.95)"><Fermin cierre={0.25} mx={0} /></g>
            <Nota x={540} y={560} k={aparece(g, 1480)} fs={50}>(ofendido)</Nota>
            <Bocadillo x={540} y={420} w={720} k={aparece(g, 1544)} fs={36}>«En mi tanatorio huele bien.»</Bocadillo>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Hacer amigos nuevos: requisitos; solo los cumplen los del cementerio
export const Amigos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cementerio = g >= 2009;
  const movil = g >= 2096;
  const req = [["no sonreír", 1790], ["no hablar por las mañanas", 1841], ["silencio de dos horas", 1907]] as const;
  return (
    <AbsoluteFill>
      <Lienzo id="amigos29">
        {!cementerio ? (
          <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.05]])}>
            <rect width="1080" height="1920" fill="#1b1826" />
            <Encabezado g={g} desde={desde} n="cuatro" />
            <g transform="translate(540 1000) rotate(-1)">
              <rect x="-400" y="-420" width="800" height="760" fill="#efe8d8" stroke="#000" strokeWidth="6" />
              <text y="-300" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#1b1424" opacity={aparece(g, 1745)}>Requisitos:</text>
              {req.map(([t, a], i) => (
                <g key={t} opacity={aparece(g, a)} transform={`translate(-330 ${-160 + i * 150})`}>
                  <rect x="0" y="-40" width="56" height="56" fill="none" stroke="#1b1424" strokeWidth="5" />
                  <text x="90" y="4" fontFamily={fuenteMano} fontSize="42" fill="#1b1424">{t}</text>
                </g>
              ))}
            </g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.05]])}>
            <Cielo suelo="#2a2a2e" />
            {[[150, 1500, 0.85, -3], [420, 1480, 0.8, 2], [690, 1510, 0.85, -2], [950, 1490, 0.8, 4]].map(([x, y, s, r], i) => (
              <g key={i}>
                <Lapida x={x} y={y} s={s} r={r} />
                <path d={`M${x - 30},${y - 330} l20,24 l44,-54`} stroke="#5ac85a" strokeWidth="12" fill="none" opacity={aparece(g, 2020 + i * 12)} />
              </g>
            ))}
            {!movil && <g transform="translate(540 1780) scale(0.8)"><EddaCuerpo id="edAm29" brazos="juntas" cierre={cierreAuto(g, 0.5)} /></g>}
            {movil && (
              <g transform={`translate(540 1000) scale(${aparece(g, 2096)})`}>
                <rect x="-220" y="-380" width="440" height="760" rx="40" fill="#141418" stroke="#000" strokeWidth="8" />
                <rect x="-195" y="-330" width="390" height="660" fill="#e9e4d4" />
                {["¿Hola?", "¿Hay alguien?", "Vale."].map((t, i) => (
                  <g key={t} transform={`translate(60 ${-220 + i * 150})`} opacity={aparece(g, 2100 + i * 12)}>
                    <rect x="-110" y="-40" width="220" height="80" rx="20" fill="#7a3a9a" />
                    <text y="12" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#fff">{t}</text>
                  </g>
                ))}
                <text x="140" y="290" textAnchor="end" fontFamily={fuenteMano} fontSize="26" fill="#6a6470">sin leer</text>
              </g>
            )}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Felicitar las fiestas: esquelas con purpurina
export const Esquelas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abre = g >= 2417;
  const brilla = g >= 2471;
  return (
    <AbsoluteFill>
      <Lienzo id="esquelas29">
        {!abre ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
            <rect width="1080" height="1920" fill="#2a3a34" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#4a3a2a" />
            <Encabezado g={g} desde={desde} n="cinco" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${170 + i * 170} 1640)`}><Nino i={i + 3} frame={frame} s={0.55} /></g>
            ))}
            <g transform="translate(820 1770) scale(0.8)"><EddaCuerpo id="edEs29" brazos="libro" cierre={0.5} mx={-40} /></g>
            {g >= 2335 && <g transform={`translate(700 1150) rotate(-8) scale(${aparece(g, 2335)})`}>
              {[0, 1, 2].map((i) => <rect key={i} x={-80 + i * 12} y={-50 - i * 10} width="160" height="110" fill="#f4efe0" stroke="#000" strokeWidth="4" />)}
            </g>}
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.06]])}>
            <rect width="1080" height="1920" fill="#1b1826" />
            <g transform={`translate(540 800) rotate(-3) scale(${0.85 * aparece(g, 2417)})`}>
              <rect x="-380" y="-480" width="760" height="960" fill="#f4efe0" stroke="#000" strokeWidth="8" />
              <rect x="-340" y="-440" width="680" height="880" fill="none" stroke="#1b1424" strokeWidth="14" />
              <path d="M0,-370 L0,-250 M-45,-325 L45,-325" stroke="#1b1424" strokeWidth="12" />
              <text y="-140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="72" fill="#1b1424">Felices</text>
              <text y="-50" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="72" fill="#1b1424">Fiestas</text>
              <text y="60" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">Tu compañera, Edda,</text>
              <text y="120" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">te desea paz.</text>
              <text y="200" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">Mucha paz.</text>
              <text y="330" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">D.E.P.</text>
              {brilla && Array.from({ length: 26 }).map((_, i) => {
                const x = ((i * 157) % 700) - 350;
                const y = ((i * 263) % 900) - 450;
                const o = Math.abs(Math.sin(frame * 0.4 + i));
                return <path key={i} d={`M${x},${y - 16} L${x + 5},${y - 5} L${x + 16},${y} L${x + 5},${y + 5} L${x},${y + 16} L${x - 5},${y + 5} L${x - 16},${y} L${x - 5},${y - 5} Z`} fill={["#c9b04a", "#c8a6ff", "#e9e4d4"][i % 3]} opacity={o} />;
              })}
            </g>
            <Nota x={540} y={1520} k={brilla ? aparece(g, 2471) : 0} fs={52}>(con purpurina)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Ahorrar para una lápida de mármol para Lunes. Se merece un ascenso.
export const Ahorrar: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lapida = g >= 2612;
  const caja = g >= 2703;
  const ascenso = g >= 2782;
  const moneda = (frame % 20) / 20;
  return (
    <AbsoluteFill>
      <Lienzo id="ahorrar29">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <Encabezado g={g} desde={desde} n="seis" />
          <Mesa />
          {!lapida && (
            <g transform="translate(540 1290)">
              <path d="M-150,0 L-170,-130 L-110,-200 L110,-200 L170,-130 L150,0 Z" fill="#5c1628" stroke="#000" strokeWidth="6" />
              <rect x="-50" y="-185" width="100" height="14" fill="#000" />
              <circle cx="0" cy={-420 + moneda * 230} r="30" fill="#c9b04a" stroke="#000" strokeWidth="4" opacity={moneda < 0.95 ? 1 : 0} />
              <text y="-80" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#e9e4d4">hucha</text>
            </g>
          )}
          {lapida && (
            <g transform={`translate(${caja ? 700 : 540} 1290) scale(${aparece(g, 2612)})`}>
              <path d="M-150,0 L-150,-300 C-150,-460 150,-460 150,-300 L150,0 Z" fill="#e8e4e8" stroke="#000" strokeWidth="7" />
              <path d="M-110,-260 C-60,-240 -40,-300 20,-280 M40,-150 C80,-170 100,-120 130,-140" stroke="#b8b0c0" strokeWidth="4" fill="none" />
              <text y="-250" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#1b1424">LUNES</text>
              <text y="-180" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">polilla ejemplar</text>
            </g>
          )}
          {caja && <g transform={`translate(310 1210) scale(${0.7 * aparece(g, 2703)})`}><CajaLunes abierta /></g>}
          {ascenso && (
            <g transform={`translate(500 ${interpolate(g, [2782, 2810], [1100, 900], clamp)})`} opacity={aparece(g, 2782)}>
              <path d="M0,-120 L70,-20 L30,-20 L30,80 L-30,80 L-30,-20 L-70,-20 Z" fill="#c9b04a" stroke="#000" strokeWidth="5" />
            </g>
          )}
          <g transform="translate(900 1790) scale(0.7)"><EddaCuerpo id="edAh29" brazos="juntas" cierre={cierreAuto(g, 0.5)} mx={-40} /></g>
          <Cartel x={540} y={560} w={420} k={ascenso ? aparece(g, 2790) : 0} texto="ascenso" fs={64} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Dejar de asustar a los niños del parque. Tachado.
export const Parque: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const huyen = g >= 2925;
  const tacha = interpolate(g, [3035, 3065], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="parque29">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cielo dia suelo="#6a8a4a" />
          <path d="M140,1650 L140,1150 L420,1150 L420,1650 M140,1250 L420,1250" stroke="#c8142c" strokeWidth="14" fill="none" />
          <path d="M280,1250 L280,1450 M240,1450 L320,1450" stroke="#3a3a3a" strokeWidth="6" />
          {[0, 1, 2].map((i) => {
            const x = huyen ? interpolate(g, [2925 + i * 4, 2965 + i * 4], [260 + i * 170, -300], clamp) : 260 + i * 170;
            return (
              <g key={i} transform={`translate(${x} ${1640 + (huyen ? -Math.abs(Math.sin(frame * 0.8 + i)) * 20 : 0)}) scale(${huyen ? -1 : 1} 1)`}>
                <Nino i={i + 1} frame={frame} s={0.5} boca={huyen ? "o" : "sonrisa"} brazos={huyen ? "arriba" : "abajo"} />
              </g>
            );
          })}
          <g transform={`translate(${interpolate(g, [2843, 2920], [1250, 820], clamp)} 1780) scale(0.8)`}><EddaCuerpo id="edPq29" brazos="juntas" cierre={0.5} mx={-40} /></g>
          <Encabezado g={g} desde={desde} n="siete" />
          {g >= 2980 && (
            <g transform={`translate(540 560) scale(${aparece(g, 2980)})`}>
              <rect x="-400" y="-70" width="800" height="140" fill="#efe8d8" stroke="#000" strokeWidth="5" />
              <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">dejar de asustar a los niños</text>
              <path d={`M-370,0 L${-370 + 740 * tacha},0`} stroke="#c8142c" strokeWidth="12" />
            </g>
          )}
          <Cartel x={540} y={760} w={480} k={aparece(g, 3095)} texto="a la primera" fs={56} fondo="#1b1424" color="#c9b04a" r={3} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Mamá añade «sonreír más» con mi letra. Lo tacho con tinta roja.
export const Tinta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const hoja = g >= 3255;
  const tacha = interpolate(g, [3370, 3400], [0, 1], clamp);
  const roja = g >= 3418;
  return (
    <AbsoluteFill>
      <Lienzo id="tinta29">
        {!hoja ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
            <Cuarto />
            <Mesa />
            <rect x="380" y="1270" width="320" height="24" fill="#efe8d8" stroke="#000" strokeWidth="3" />
            <g transform="translate(250 1720) scale(0.95)"><Mama /></g>
            <Nota x={540} y={760} k={aparece(g, 3168)} fs={46}>(a escondidas)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.08]])}>
            <rect width="1080" height="1920" fill="#2a1d1e" />
            <g transform="translate(540 700) rotate(-2) scale(0.9)">
              <rect x="-380" y="-560" width="760" height="1120" fill="#efe8d8" stroke="#000" strokeWidth="6" />
              <path d="M-320,-560 L-320,560" stroke="#c8142c" strokeWidth="4" />
              <text x="0" y="-460" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">Propósitos</text>
              {["1. hablar menos", "2. paciencia", "3. no decir nada", "4. amigos nuevos", "5. esquelas", "6. lápida", "7. ~~parque~~"].map((t, i) => (
                <text key={i} x="-290" y={-370 + i * 80} fontFamily={fuenteMano} fontSize="36" fill="#1b1424">{t.replace(/~/g, "")}</text>
              ))}
              <path d="M-270,98 L-150,98" stroke="#c8142c" strokeWidth="8" />
              <text x="-290" y="250" fontFamily={fuenteMano} fontSize="40" fill="#3a3448" opacity={aparece(g, 3290)} transform="rotate(-2)">8. sonreír más</text>
              {tacha > 0 && <path d={`M-300,236 L${-300 + 380 * tacha},${236 - 6 * tacha}`} stroke="#c8142c" strokeWidth="18" strokeLinecap="round" />}
            </g>
            {roja && g < 3472 && <Nota x={540} y={1620} k={aparece(g, 3418)} fs={52}>(tinta roja)</Nota>}
            {g >= 3472 && <g transform="translate(160 1900) scale(0.7)" opacity={aparece(g, 3472)}><Mama niega={0} /></g>}
            <Nota x={600} y={1730} k={g >= 3472 ? aparece(g, 3480) : 0} fs={40}>(mensaje recibido)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes solo tiene un propósito: seguir igual. Es mi ejemplo.
export const Ejemplo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cerca = g >= 3676;
  return (
    <AbsoluteFill>
      <Lienzo id="ejemplo29">
        {!cerca ? (
          <g transform={camara(frame, [[0, 540, 1100, 1.0], [136, 540, 1100, 1.06]])}>
            <Cuarto />
            <Mesa />
            <g transform="translate(250 1290)"><Vela luz={0.85 + 0.15 * Math.sin(g * 0.3)} alto={140} /></g>
            <g transform="translate(540 1200) scale(0.9)"><CajaLunes abierta /></g>
            <Cartel x={540} y={620} w={460} k={aparece(g, 3625)} texto="seguir igual" fs={60} fondo="#1b1424" color="#c9b04a" />
            <Nota x={540} y={820} k={g >= 3625 ? aparece(g, 3650) : 0} fs={42}>(cumplido)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[136, 540, 960, 1.0], [dur, 540, 960, 1.06]])}>
            <rect width="1080" height="1920" fill="#1b1826" />
            <circle cx="540" cy="820" r="520" fill="#2a2438" />
            <g transform={cabeza(540, 820, 1.4)}><EddaCabeza id="edEj29" cierre={cierreAuto(g, 0.55)} /></g>
            <g transform="translate(540 1500) scale(0.7)"><CajaLunes abierta /></g>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { cierreAuto };
