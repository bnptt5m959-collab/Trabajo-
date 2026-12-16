import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Remedios } from "../abuela/escenas8";
import { Lapida } from "../cita/escenas2";
import { Ataud, Bocadillo, Cartel, Cielo, Nota, aparece, entre } from "../serie2/piezas";

type Boca = "o" | "linea" | "sonrisa" | "nervios";

const Senor: React.FC<{ frame: number; boca?: Boca; cierre?: number }> = ({ frame, boca = "linea", cierre }) => (
  <Adulto id="senor25" frame={frame} ropa="#6a5a4a" pantalon="#3a3a3a" boca={boca} cierre={cierre}
    pelo={<path d="M-105,-30 C-100,-80 -80,-100 -60,-90 M105,-30 C100,-80 80,-100 60,-90" stroke="#c8c4cc" strokeWidth="14" fill="none" />}
    extra={<g><circle cx="-40" cy="-10" r="34" fill="none" stroke="#000" strokeWidth="5" /><circle cx="40" cy="-10" r="34" fill="none" stroke="#000" strokeWidth="5" /></g>} />
);

const Senora: React.FC<{ frame: number; id: string; boca?: Boca; ropa?: string; cierre?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, id, boca = "sonrisa", ropa = "#8a4a6a", cierre, brazos = "abajo" }) => (
  <Adulto id={id} frame={frame} ropa={ropa} boca={boca} cierre={cierre} brazos={brazos}
    pelo={<g><path d="M-110,-10 C-130,-150 130,-150 110,-10 C90,-60 -90,-60 -110,-10 Z" fill="#a8a4ac" stroke="#000" strokeWidth="5" />{[-80, -30, 20, 70].map((x) => <circle key={x} cx={x} cy={-105 + Math.abs(x) * 0.2} r="30" fill="#a8a4ac" stroke="#000" strokeWidth="4" />)}</g>} />
);

const Nina: React.FC<{ frame: number; boca?: Boca }> = ({ frame, boca = "o" }) => (
  <g transform="scale(0.5)">
    <Adulto id="nina25" frame={frame} ropa="#f2c23a" boca={boca}
      pelo={<g><path d="M-105,-20 C-115,-150 115,-150 105,-20 C70,-90 -70,-90 -105,-20 Z" fill="#6a3a22" stroke="#000" strokeWidth="5" /><circle cx="-110" cy="-60" r="34" fill="#6a3a22" stroke="#000" strokeWidth="4" /><circle cx="110" cy="-60" r="34" fill="#6a3a22" stroke="#000" strokeWidth="4" /></g>} />
  </g>
);

const Interior: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#2a2234" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 130} y="0" width="60" height="1650" fill="#241d2e" />)}
    <rect x="-20" y="1650" width="1120" height="300" fill="#4a2a22" />
  </g>
);

const Globo: React.FC<{ x: number; y: number; frame: number; i: number }> = ({ x, y, frame, i }) => (
  <g transform={`translate(${x + Math.sin(frame * 0.05 + i) * 10} ${y})`}>
    <path d={`M0,60 C${10 + i * 5},150 -10,220 ${i * 8},300`} stroke="#000" strokeWidth="3" fill="none" />
    <ellipse rx="56" ry="66" fill="#0d0c12" stroke="#000" strokeWidth="4" />
    <ellipse cx="-18" cy="-24" rx="10" ry="16" fill="#4a4458" />
  </g>
);

const Etiqueta: React.FC<{ x: number; y: number; k: number; lineas: string[] }> = ({ x, y, k, lineas }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(-4) scale(${k})`}>
      <rect x="-160" y="-50" width="320" height={60 + lineas.length * 52} rx="12" fill="#f2c23a" stroke="#000" strokeWidth="5" />
      {lineas.map((l, i) => <text key={i} y={i * 52} textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">{l}</text>)}
    </g>
  );

// 1. El anuncio: miedo a lo que no conoce / conoce perfectamente
export const Anuncio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="anuncio25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Interior />
          <g transform="translate(320 1720) scale(0.85)"><Fermin cierre={0.35} mx={20} habla={entre(g, 186, 280) ? 1 : 0} /></g>
          <g transform="translate(780 1720)"><Mama sonrisa={0} /></g>
          <Cartel x={540} y={300} w={720} k={aparece(g, 40)} texto="PUERTAS ABIERTAS" fs={60} fondo="#1b1424" color="#c9b04a" />
          <Bocadillo x={360} y={560} w={600} k={entre(g, 186, 292) ? aparece(g, 186) : 0} fs={28}>«Miedo a lo que no conocen.»</Bocadillo>
          <Bocadillo x={700} y={720} w={600} k={aparece(g, 292)} fs={28}>«Lo conocen perfectamente.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. La fachada con globos negros
export const Fachada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="fachada25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cielo dia suelo="#5a5a5e" />
          <rect x="120" y="500" width="840" height="1150" fill="#3a3040" stroke="#000" strokeWidth="8" />
          <path d="M80,500 L540,280 L1000,500 Z" fill="#2a2234" stroke="#000" strokeWidth="8" />
          <text x="540" y="620" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#c9b04a">FUNERARIA</text>
          <rect x="400" y="1150" width="280" height="500" fill="#5a3a22" stroke="#000" strokeWidth="8" />
          {[[230, 980], [300, 900], [780, 960], [860, 900], [820, 1040]].map(([x, y], i) => <Globo key={i} x={x} y={y} frame={frame} i={i} />)}
          {g >= 539 && (
            <g transform={`translate(540 860) rotate(-2) scale(${aparece(g, 539)})`}>
              <rect x="-330" y="-90" width="660" height="180" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <text y="-15" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">Ven a conocernos</text>
              <text y="45" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#5c1628">antes de que haga falta</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Edda, guía
export const Guia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="guia25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.08]])}>
          <Interior />
          <g transform="translate(540 1720) scale(0.85)">
            <EddaCuerpo id="edGu25" brazos="juntas" cierre={0.5} mx={0} />
            <g transform="translate(50 -480)">
              <rect x="-50" y="-26" width="100" height="52" rx="8" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <text y="12" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="30" fill="#1b1424">GUÍA</text>
            </g>
          </g>
          <Cartel x={540} y={380} w={560} k={aparece(g, 668)} texto="Sala 1: ataúdes" fs={52} />
          {g >= 806 && (
            <g transform={`translate(540 580) scale(${aparece(g, 806)})`}>
              {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-330 + i * 110},-40 L${-275 + i * 110},40 L${-220 + i * 110},-40 Z`} fill={["#e8445a", "#f2c23a", "#3a8aca"][i % 3]} stroke="#000" strokeWidth="3" />)}
              <text y="120" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#e9e4d4">¡CONCESIONARIO!</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Los modelos: básico, gama alta, deportivo
export const Modelos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const foco = g < 998 ? 0 : g < 1216 ? 1 : 2;
  const modelos = [
    { y: 640, color: "#d8b27a", t: 856, et: ["Básico", "pino · sin extras"], extra: [925] },
    { y: 1080, color: "#5a2a1a", t: 998, et: ["Gama alta", "acolchado de serie", "asas cromadas"], extra: [1061, 1145] },
    { y: 1500, color: "#8a1a2a", t: 1216, et: ["Deportivo", "más estrecho"], extra: [1284] },
  ];
  return (
    <AbsoluteFill>
      <Lienzo id="modelos25">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.03]])}>
          <Interior />
          {modelos.map((m, i) => (
            <g key={i} opacity={foco === i ? 1 : 0.45}>
              {foco === i && <path d={`M540,0 L${300},${m.y + 20} L${780},${m.y + 20} Z`} fill="#f4efe0" opacity="0.08" />}
              <g transform={`translate(${i === 2 ? 430 : 400} ${m.y}) scale(${i === 2 ? 0.75 : 0.85} ${i === 2 ? 0.7 : 0.85})`}>
                <Ataud color={m.color} />
                {i === 1 && [-200, 200].map((x) => <rect key={x} x={x - 30} y="-70" width="60" height="18" rx="6" fill="#e8e8f0" stroke="#000" strokeWidth="3" />)}
                {i === 2 && <g><path d="M-300,-120 L300,-120" stroke="#f4efe0" strokeWidth="14" /><path d="M-300,-150 L300,-150" stroke="#f4efe0" strokeWidth="6" /></g>}
              </g>
              <Etiqueta x={850} y={m.y - 130} k={aparece(g, m.t)} lineas={m.et.slice(0, 1 + m.extra.filter((t) => g >= t).length)} />
            </g>
          ))}
          <Cartel x={540} y={260} w={500} k={aparece(g, 1328)} texto="para gente con prisa" fs={42} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Un señor lo prueba y se duerme
export const Prueba: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tumbado = g >= 1523;
  const dormido = g >= 1574;
  return (
    <AbsoluteFill>
      <Lienzo id="prueba25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1100, 1.1]])}>
          <Interior />
          <g transform="translate(470 1500)">
            <Ataud color="#5a2a1a" abierto={tumbado}>
              {tumbado && <g transform="translate(250 -140) rotate(-90) scale(0.55)"><Senor frame={frame} cierre={dormido ? 1 : 0.4} boca={dormido ? "o" : "sonrisa"} /></g>}
            </Ataud>
          </g>
          {!tumbado && <g transform="translate(340 1720) scale(0.85)"><Senor frame={frame} boca={entre(g, 1380, 1468) ? "o" : "linea"} /></g>}
          <g transform="translate(900 1720) scale(0.62)"><EddaCuerpo id="edPr25" brazos="juntas" cierre={0.5} mx={-30} /></g>
          {dormido && [0, 1, 2].map((i) => {
            const t = ((frame * 0.02 + i / 3) % 1);
            return <text key={i} x={180 + t * 120} y={1250 - t * 300} fontFamily={fuenteTitulo} fontWeight="700" fontSize={50 + t * 40} fill="#e9e4d4" opacity={1 - t}>Z</text>;
          })}
          <Bocadillo x={360} y={720} w={460} k={entre(g, 1380, 1468) ? aparece(g, 1380) : 0} fs={30}>«¿Se puede probar?»</Bocadillo>
          <Bocadillo x={860} y={1120} w={200} k={entre(g, 1468, 1523) ? aparece(g, 1468) : 0} oscuro>«Sí.»</Bocadillo>
          <Cartel x={540} y={480} w={640} k={aparece(g, 1632)} texto="mejor que jubilarse" fs={46} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Las flores: ¿cuáles son las más alegres? Ninguna.
export const Flores: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="flores25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Interior />
          <Cartel x={540} y={300} w={500} k={aparece(g, 1714)} texto="Sala 2: flores" fs={52} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${140 + i * 200} 1000)`}>
              <path d="M-60,0 L60,0 L45,140 L-45,140 Z" fill="#3a3040" stroke="#000" strokeWidth="5" />
              {[-30, 0, 30].map((dx, k) => (
                <g key={k}>
                  <path d={`M${dx * 0.5},0 L${dx},-120`} stroke="#2a4a2a" strokeWidth="6" />
                  <circle cx={dx} cy={-130 - (k % 2) * 30} r="26" fill={["#e8e4f0", "#6a2a5a", "#2a1a3a", "#c8c4cc", "#5c1628"][i]} stroke="#000" strokeWidth="4" />
                </g>
              ))}
            </g>
          ))}
          <g transform="translate(300 1720) scale(0.9)"><Senora frame={frame} id="senora25a" boca={g >= 1930 ? "o" : "sonrisa"} cierre={g >= 1930 ? 0 : undefined} /></g>
          <g transform="translate(800 1720) scale(0.62)"><EddaCuerpo id="edFl25" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Bocadillo x={340} y={600} w={520} k={entre(g, 1826, 1930) ? aparece(g, 1826) : 0} fs={30}>«¿Las más alegres?»</Bocadillo>
          <Bocadillo x={760} y={1160} w={300} k={entre(g, 1930, 1996) ? aparece(g, 1930) : 0} oscuro>«Ninguna.»</Bocadillo>
          <Bocadillo x={680} y={1160} w={560} k={aparece(g, 1996)} fs={28} oscuro>«No es su trabajo.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Las lápidas: «Vuelvo enseguida» / «Ya era hora»
export const Lapidas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const linea1 = interpolate(g, [2349, 2400], [0, 1], clamp);
  const linea2 = interpolate(g, [2474, 2500], [0, 1], clamp);
  const t1 = "Vuelvo enseguida.";
  const t2 = "Ya era hora.";
  return (
    <AbsoluteFill>
      <Lienzo id="lapidas25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [200, 540, 900, 1.15], [dur, 540, 900, 1.2]])}>
          <Interior />
          <Cartel x={540} y={330} w={520} k={aparece(g, 2053)} texto="Sala 3: lápidas" fs={52} />
          <g transform="translate(540 1500)">
            <path d="M-280,0 L-280,-560 C-280,-800 280,-800 280,-560 L280,0 Z" fill="#8a8494" stroke="#000" strokeWidth="8" />
            <text y="-560" textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#1b1424">{t1.slice(0, Math.round(linea1 * t1.length))}</text>
            <text y="-380" textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#5c1628">{t2.slice(0, Math.round(linea2 * t2.length))}</text>
          </g>
          <g transform="translate(170 1720) scale(0.75)"><Senor frame={frame} /></g>
          <g transform="translate(920 1720) scale(0.75)"><Senora frame={frame} id="senora25b" boca={g >= 2474 ? "sonrisa" : "linea"} brazos={entre(g, 2412, 2500) ? "papel" : "abajo"} ropa="#3a5a6a" /></g>
          <Nota x={540} y={1600} k={entre(g, 2159, 2349) ? aparece(g, 2159) : 0} fs={36}>escribe tu frase</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. La abuela Remedios merienda y reserva sitio
export const Abuela: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="abuela25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Interior />
          <rect x="560" y="420" width="420" height="320" fill="#9ab8d4" stroke="#3a2418" strokeWidth="18" />
          <path d="M560,640 C700,560 840,600 980,560 L980,740 L560,740 Z" fill="#6a8a5a" />
          <g transform="translate(380 1720) scale(0.95)"><Remedios cierre={0.4} sonrisa={1} brazo={entre(g, 2509, 2590) ? 1 : 0} /></g>
          <g transform="translate(560 1500)">
            <rect x="-90" y="0" width="180" height="20" fill="#5a3a22" />
            <circle cx="0" cy="-20" r="30" fill="#c8842a" stroke="#000" strokeWidth="4" />
          </g>
          {g >= 2598 && (
            <g transform={`translate(780 1100) rotate(3) scale(${aparece(g, 2598)})`}>
              <rect x="-200" y="-70" width="400" height="140" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <text y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#5c1628">RESERVADO</text>
              <text y="50" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">{g >= 2680 ? "con vistas" : "Remedios"}</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Balance del día: 2 ataúdes, 3 seguros, una urna con forma de bota
export const Ventas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="ventas25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Interior />
          <g transform="translate(540 760) rotate(-2)">
            <rect x="-360" y="-320" width="720" height="640" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            <text y="-240" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">VENTAS DEL DÍA</text>
            {[["2 ataúdes", 2779], ["3 seguros de decesos", 2828], ["1 urna (bota)", 2907]].map(([t, a], i) => (
              <text key={i} x="-300" y={-120 + i * 110} fontFamily={fuenteMano} fontSize="44" fill="#1b1424" opacity={aparece(g, a as number)}>{t}</text>
            ))}
            {g >= 2907 && (
              <g transform={`translate(230 170) scale(${aparece(g, 2907)})`}>
                <path d="M-40,-120 L40,-120 L40,0 L110,10 C140,20 140,60 110,60 L-40,60 Z" fill="#5a4a6a" stroke="#000" strokeWidth="5" />
                <rect x="-50" y="-140" width="100" height="24" fill="#c9b04a" stroke="#000" strokeWidth="4" />
              </g>
            )}
          </g>
          <g transform="translate(820 2150) scale(0.9)"><Fermin cierre={0.2} mx={-20} habla={g >= 2971 ? 1 : 0} /></g>
          <Cartel x={380} y={1160} w={520} k={aparece(g, 2971)} texto="el mejor día de su vida" fs={42} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Mamá: no lo digas en ese edificio
export const NoDigas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="nodigas25">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Interior />
          <g transform="translate(320 1720) scale(0.85)"><Fermin cierre={0.45} mx={20} /></g>
          <g transform="translate(760 1720)"><Mama niega={Math.sin(frame * 0.4) * 0.6} /></g>
          <Bocadillo x={680} y={720} w={560} k={aparece(g, 3080)} fs={28}>«¡Aquí no lo digas!»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lunes también tuvo visitas
export const LunesVisitas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes25">
        <g transform={camara(frame, [[0, 540, 1100, 1.05], [dur, 540, 1150, 1.15]])}>
          <rect width="1080" height="1920" fill={PALETA.noche} />
          <rect x="-20" y="1650" width="1120" height="300" fill="#1b1424" />
          <rect x="320" y="1300" width="440" height="350" fill="#3a2418" stroke="#000" strokeWidth="6" />
          <g transform="translate(540 1220) scale(0.9)"><CajaLunes abierta /></g>
          <g transform="translate(220 1720)"><Nina frame={frame} /></g>
          <g transform="translate(870 1720) scale(0.62)"><EddaCuerpo id="edLu25" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={-30} /></g>
          <Bocadillo x={300} y={960} w={360} k={entre(g, 3253, 3341) ? aparece(g, 3253) : 0} fs={32}>«¿Está vivo?»</Bocadillo>
          <Bocadillo x={760} y={1100} w={380} k={aparece(g, 3341)} oscuro fs={30}>«Eso es privado.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { Lapida };
