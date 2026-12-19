import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Bocadillo, Cartel, Cielo, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Aula, Calavera, Lucia, Marcos, Mesa, Nino, Profe, Regalo, cabeza } from "../serie3/piezas3";

// Vela con forma de calavera (base en 0)
const VelaCalavera: React.FC<{ s?: number; llama?: number; frame: number; humo?: number }> = ({ s = 1, llama = 0, frame, humo = 0 }) => (
  <g transform={`scale(${s})`}>
    <g transform="translate(0 -60)"><Calavera s={1} color="#d8cfe8" /></g>
    <path d="M0,-118 L0,-140" stroke="#1b1424" strokeWidth="5" />
    {llama > 0 && <path d={`M0,-140 C-14,-160 -6,-190 ${Math.sin(frame * 0.5) * 4},-205 C10,-185 14,-160 0,-140 Z`} fill="#f2c04a" stroke="#c8641a" strokeWidth="3" opacity={llama} />}
    {humo > 0 && [0, 1, 2].map((i) => <path key={i} d={`M0,${-150 - i * 40} q15,-15 0,-30 q-15,-15 0,-30`} stroke="#9a9aa8" strokeWidth="5" fill="none" opacity={humo * (1 - i * 0.3)} />)}
  </g>
);

const Pandereta: React.FC<{ frame: number }> = ({ frame }) => (
  <g transform={`rotate(${Math.sin(frame * 0.8) * 15})`}>
    <circle r="60" fill="#f4e6c8" stroke="#8a5a2a" strokeWidth="16" />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={Math.cos(i) * 60} cy={Math.sin(i) * 60} r="10" fill="#c9b04a" stroke="#000" strokeWidth="3" />)}
  </g>
);

const Purpurina: React.FC<{ frame: number; x: number; y: number }> = ({ frame, x, y }) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const t = (frame * 0.02 + i / 14) % 1;
      return <path key={i} transform={`translate(${x + Math.cos(i * 2.3) * (80 + t * 120)} ${y + Math.sin(i * 1.7) * 100 + t * 160})`} d="M0,-12 L4,-4 L12,0 L4,4 L0,12 L-4,4 L-12,0 L-4,-4 Z" fill={["#fff6a0", "#f29ac4", "#9ae8f2"][i % 3]} opacity={1 - t} />;
    })}
  </g>
);

// Unicornio de peluche (base en 0)
const Unicornio: React.FC<{ s?: number; frame: number; brillos?: number; capa?: number }> = ({ s = 1, frame, brillos = 1, capa = 0 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="0" cy="-70" rx="110" ry="70" fill="#f6a6d0" stroke="#000" strokeWidth="5" />
    {[-70, -25, 25, 70].map((x) => <rect key={x} x={x - 15} y="-40" width="30" height="40" rx="10" fill="#f6a6d0" stroke="#000" strokeWidth="4" />)}
    <ellipse cx="110" cy="-150" rx="60" ry="55" fill="#f6a6d0" stroke="#000" strokeWidth="5" />
    <path d="M115,-200 L135,-290 L145,-195 Z" fill="#f2d04a" stroke="#000" strokeWidth="4" />
    <path d="M60,-190 C40,-160 30,-120 50,-90 C20,-110 30,-170 60,-190 Z" fill="#9ae8f2" stroke="#000" strokeWidth="3" />
    <circle cx="125" cy="-155" r="7" fill="#1b1424" />
    <path d="M140,-130 C150,-125 155,-130 160,-135" stroke="#000" strokeWidth="4" fill="none" />
    <path d="M-110,-80 C-160,-70 -160,-20 -130,-10" stroke="#c86ae8" strokeWidth="18" fill="none" strokeLinecap="round" />
    {capa > 0 && <path d="M-60,-130 C-90,-60 -100,-20 -95,0 L40,0 C50,-30 40,-90 20,-135 Z" fill="#1b1424" stroke="#000" strokeWidth="4" opacity={capa} />}
    {brillos > 0 && Array.from({ length: 6 }).map((_, i) => <path key={i} transform={`translate(${Math.cos(i * 1.1) * 150} ${-110 + Math.sin(i * 1.9) * 100}) scale(${0.6 + 0.4 * Math.abs(Math.sin(frame * 0.15 + i))})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#fff6a0" stroke="#c9b04a" strokeWidth="2" opacity={brillos} />)}
  </g>
);

const Vitrina: React.FC<{ frame: number; foco: number }> = ({ frame, foco }) => (
  <g>
    <rect x="160" y="900" width="760" height="560" fill="#2a2430" stroke="#5a3a22" strokeWidth="18" />
    <path d="M170,1180 L910,1180" stroke="#5a3a22" strokeWidth="12" />
    {[260, 420].map((x) => <g key={x} transform={`translate(${x} 1170)`}><path d="M-40,0 L-50,-120 C-50,-150 50,-150 50,-120 L40,0 Z" fill="#6a5a7a" stroke="#000" strokeWidth="4" /></g>)}
    <g transform="translate(760 1170) scale(0.5)"><Vela luz={0.4} llama={0} alto={140} /></g>
    <g transform="translate(300 1440) scale(0.5)"><Vela luz={0.4} llama={0} alto={90} /></g>
    <rect x="420" y="1370" width="140" height="60" fill="#c9b04a" stroke="#000" strokeWidth="4" />
    <g transform={`translate(720 1440) scale(${0.6 + foco * 0.2})`}><VelaCalavera frame={frame} /></g>
    {foco > 0 && <circle cx="720" cy="1360" r={130} fill="none" stroke="#c8142c" strokeWidth="8" opacity={foco} />}
    <rect x="160" y="900" width="760" height="560" fill="#9ac8e8" opacity="0.12" />
    <path d="M220,960 L320,1060 M260,960 L330,1030" stroke="#e9e4d4" strokeWidth="6" opacity="0.5" />
  </g>
);

// 1. Amigo invisible en clase; yo ya estoy unida: a la pared del fondo
export const Clase: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const pared = g >= 271;
  return (
    <AbsoluteFill>
      <Lienzo id="clase30">
        {!pared ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [271, 540, 1050, 1.06]])}>
            <Aula texto={g >= 86 ? "AMIGO INVISIBLE" : undefined} />
            <g transform="translate(220 1700) scale(0.9)"><Profe frame={frame} brazos={g >= 137 ? "arriba" : "abajo"} /></g>
            {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${470 + i * 150} 1760)`}><Nino i={i} frame={frame} s={0.5} /></g>)}
            <Bocadillo x={330} y={820} w={480} k={entre(g, 160, 270) ? aparece(g, 160) : 0} fs={32}>«¡Es para unir al grupo!»</Bocadillo>
          </g>
        ) : (
          <g transform={camara(frame, [[271 - desde, 540, 1050, 1.0], [dur, 540, 1000, 1.08]])}>
            <rect width="1080" height="1920" fill="#c8c0a8" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
            <path d="M0,600 L1080,600" stroke="#b0a890" strokeWidth="6" />
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 140} 1800)`}><Nino i={i + 2} frame={frame} s={0.45} /></g>)}
            <g transform="translate(830 1700) scale(0.8)"><EddaCuerpo id="edCl30" brazos="colgando" cierre={cierreAuto(g, 0.6)} /></g>
            <Cartel x={830} y={520} w={420} k={aparece(g, 335)} texto="PARED DEL FONDO" fs={36} fondo="#efe8d8" color="#1b1424" />
            <Nota x={830} y={640} k={aparece(g, 293)} fs={44} color="#1b1424">(unida)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Me tocó Lucía: todo lo contrario que yo
export const Contrario: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const split = g >= 511;
  const filas: [string, number][] = [["sonríe sin motivo", 612], ["purpurina un martes", 668], ["canta en el recreo", 728]];
  return (
    <AbsoluteFill>
      <Lienzo id="contrario30">
        {!split ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.04], [511 - desde, 540, 1000, 1.1]])}>
            <rect width="1080" height="1920" fill="#f6d8e8" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#c8a8b8" />
            <g transform="translate(540 1720)"><Lucia frame={frame} brazos="arriba" s={0.85} /></g>
            <g transform="translate(680 1020)"><Pandereta frame={frame} /></g>
            <Purpurina frame={frame} x={540} y={900} />
            <Cartel x={540} y={360} w={560} k={aparece(g, 401)} texto="ME TOCÓ: LUCÍA" fs={44} fondo="#1b1424" color="#f29ac4" />
            <Nota x={540} y={480} k={aparece(g, 463)} fs={40} color="#1b1424">(la de la pandereta)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[511 - desde, 540, 960, 1.0], [dur, 540, 960, 1.03]])}>
            <rect width="540" height="1920" fill="#f6d8e8" />
            <rect x="540" width="540" height="1920" fill="#1b1826" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
            <path d="M540,0 L540,1920" stroke="#000" strokeWidth="10" />
            <g transform="translate(270 1700)"><Lucia frame={frame} brazos={g >= 728 ? "arriba" : "abajo"} boca={g >= 728 ? "o" : "sonrisa"} s={0.7} /></g>
            {g >= 668 && <Purpurina frame={frame} x={270} y={900} />}
            <g transform="translate(810 1720) scale(0.75)"><EddaCuerpo id="edCo30" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
            {filas.map(([t, d], i) => g >= d && (
              <g key={t} transform={`translate(0 ${260 + i * 120})`} opacity={aparece(g, d)}>
                <text x="270" y="0" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">{t} ✓</text>
                <text x="810" y="0" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#e9e4d4">{t}</text>
                <path d="M650,-12 L970,-12" stroke="#c8142c" strokeWidth="8" />
              </g>
            ))}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Presupuesto cinco euros; vitrina de Fermín; vela calavera con olor a lavanda
export const Vitrinas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const foco = interpolate(g, [1015, 1040], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="vitrina30">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [1015 - desde, 540, 1080, 1.04], [dur, 680, 1200, 1.35]])}>
          <rect width="1080" height="1920" fill="#2a1418" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#3a2418" />
          <Vitrina frame={frame} foco={foco} />
          <g transform="translate(980 1790) scale(0.6)"><Fermin cierre={0.4} mx={-40} /></g>
          <Cartel x={540} y={330} w={560} k={entre(g, 785, 1015) ? aparece(g, 785) : 0} texto="PRESUPUESTO: 5 €" fs={46} fondo="#efe8d8" color="#1b1424" />
          <Cartel x={540} y={330} w={560} k={entre(g, 869, 1015) ? aparece(g, 869) : 0} texto="FUNERARIA · RECUERDOS" fs={40} fondo="#1b1424" color="#c9b04a" />
          {g >= 1117 && (
            <g transform={`translate(560 1140) rotate(-6) scale(${aparece(g, 1117)})`}>
              <rect x="-110" y="-36" width="220" height="72" fill="#efe8d8" stroke="#000" strokeWidth="4" />
              <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#6a3aa8">lavanda</text>
            </g>
          )}
          <Nota x={720} y={1060} k={aparece(g, 1171 - 6)} fs={36}>(alegre)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. La envolví en papel negro con lazo morado; la tarjeta
export const Tarjeta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const papel = interpolate(g, [1229, 1270], [0, 1], clamp);
  const tarjeta = g >= 1340;
  const lineas: [string, number][] = [["Para Lucía.", 1376], ["Que esta vela ilumine", 1442], ["tus noches más oscuras.", 1469], ["Las tendrás.", 1544], ["Todos las tenemos.", 1595]];
  return (
    <AbsoluteFill>
      <Lienzo id="tarjeta30">
        {!tarjeta ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1100, 1.08]])}>
            <Cuarto />
            <Mesa y={1240} />
            <g transform="translate(540 1240)">
              {papel < 1 && <g transform="translate(0 0) scale(1.4)"><VelaCalavera frame={frame} /></g>}
              {papel > 0 && <g transform={`scale(${papel})`}><Regalo w={240} h={200} color="#141218" lazo={g >= 1280 ? "#7a3aa8" : "#141218"} /></g>}
            </g>
            <g transform="translate(860 1780) scale(0.8)"><EddaCuerpo id="edTa30" brazos="caja" cierre={cierreAuto(g, 0.55)} mx={-40} /></g>
          </g>
        ) : (
          <g transform={camara(frame, [[1340 - desde, 540, 900, 1.0], [dur, 540, 880, 1.04]])}>
            <rect width="1080" height="1920" fill="#2a1d1e" />
            <g transform="translate(540 820) rotate(-3)">
              <rect x="-400" y="-420" width="800" height="760" fill="#efe8d8" stroke="#000" strokeWidth="6" />
              <path d="M-400,-420 L-400,340" stroke="#7a3aa8" strokeWidth="20" />
              {lineas.map(([t, d], i) => g >= d && (
                <text key={t} x="-330" y={-280 + i * 120 + (i >= 3 ? 50 : 0)} fontFamily={fuenteMano} fontSize="46" fill="#1b1424" opacity={aparece(g, d, 6)}>{t}</text>
              ))}
              <g transform="translate(260 260)"><Calavera s={0.5} color="#1b1424" /></g>
            </g>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. El intercambio: Lucía abre; la calavera y ella se miran; ninguna parpadeó
export const Intercambio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abre = interpolate(g, [1705, 1735], [0, 1], clamp);
  const duelo = g >= 1830;
  return (
    <AbsoluteFill>
      <Lienzo id="intercambio30">
        {!duelo ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.08]])}>
            <Aula />
            <Mesa y={1300} x1={260} x2={820} />
            <g transform="translate(540 1300)">
              {abre >= 1 ? <VelaCalavera frame={frame} s={1.1} /> : <Regalo w={240} h={200} color="#141218" lazo="#7a3aa8" abierto={abre} />}
            </g>
            <g transform="translate(540 1900)"><Lucia frame={frame} boca={g >= 1761 ? "o" : "sonrisa"} cierre={g >= 1761 ? 0 : undefined} s={0.85} /></g>
            <Nota x={540} y={760} k={aparece(g, 1659)} fs={44} color="#1b1424">(el intercambio)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[1830 - desde, 540, 960, 1.0], [dur, 540, 960, 1.12]])}>
            <rect width="1080" height="1920" fill="#d8d0b8" />
            <g transform="translate(290 1650) scale(1.25)"><Lucia frame={frame} boca="linea" cierre={0} s={1} /></g>
            <g transform="translate(820 1260) scale(2.4)"><VelaCalavera frame={frame} /></g>
            <path d="M440,760 L640,760" stroke="#c8142c" strokeWidth="6" strokeDasharray="20 14" opacity={0.6 + 0.4 * Math.sin(frame * 0.4)} />
            <Cartel x={540} y={320} w={520} k={aparece(g, 1930)} texto="PARPADEOS: 0 — 0" fs={40} fondo="#1b1424" color="#e9e4d4" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El regalo más raro; la enciende en clase; la profe la apaga; en el recreo otra vez
export const Enciende: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const recreo = g >= 2286;
  const llama = recreo ? (g >= 2321 ? 1 : 0) : g >= 2127 && g < 2246 ? 1 : 0;
  const humo = !recreo && g >= 2246 ? 1 - (g - 2246) / 40 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="enciende30">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          {recreo ? <Cielo dia suelo="#b8a888" /> : <Aula />}
          {!recreo && <Mesa y={1300} x1={260} x2={820} />}
          <g transform={recreo ? "translate(720 1560)" : "translate(540 1300)"}><VelaCalavera frame={frame} s={0.9} llama={llama} humo={Math.max(0, humo)} /></g>
          {!recreo && llama > 0 && <circle cx="540" cy="1120" r="260" fill="#f2c04a" opacity="0.15" />}
          <g transform={recreo ? "translate(420 1880)" : "translate(300 1900)"}><Lucia frame={frame} brazos={recreo ? "arriba" : "abajo"} s={0.8} /></g>
          {!recreo && g >= 2212 && <g transform="translate(860 1880) scale(0.85)"><Profe frame={frame} boca="o" /></g>}
          {recreo && [0, 1].map((i) => <g key={i} transform={`translate(${880 + i * 120} 1800)`}><Nino i={i + 1} frame={frame} s={0.4} /></g>)}
          <Bocadillo x={540} y={560} w={820} k={entre(g, 2001, 2110) ? aparece(g, 2001) : 0} fs={38}>«¡Es el regalo más raro del mundo!»</Bocadillo>
          <Nota x={540} y={600} k={!recreo && g >= 2165 && g < 2212 ? aparece(g, 2165) : 0} fs={50} color="#1b1424">(en clase)</Nota>
          <Cartel x={540} y={340} w={360} k={recreo ? aparece(g, 2286) : 0} texto="RECREO" fs={50} fondo="#1b1424" color="#f2c04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. El regalo de Marcos: unicornio rosa con brillos; en la estantería; está aprendiendo
export const Unicornios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const estante = g >= 2611;
  const aprende = interpolate(g, [2726, 2760], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="unicornio30">
        {!estante ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
            <Aula />
            <g transform="translate(300 1880)"><Marcos frame={frame} brazos="papel" s={0.85} /></g>
            <g transform={`translate(560 1150) scale(${aparece(g, 2456)})`}><Unicornio s={1} frame={frame} brillos={g >= 2573 ? 1 : 0} /></g>
            <g transform="translate(860 1780) scale(0.8)"><EddaCuerpo id="edUn30" brazos="juntas" cierre={cierreAuto(g, 0.65)} mx={-40} /></g>
            <Cartel x={540} y={340} w={320} k={aparece(g, 2527)} texto="ROSA" fs={60} fondo="#f6a6d0" color="#1b1424" />
          </g>
        ) : (
          <g transform={camara(frame, [[2611 - desde, 540, 1000, 1.0], [dur, 560, 950, 1.15]])}>
            <Cuarto />
            <rect x="120" y="1060" width="840" height="34" fill="#3a2418" stroke="#000" strokeWidth="5" />
            {[220, 360, 820].map((x, i) => <g key={x} transform={`translate(${x} 1060) scale(0.6)`}><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3 + i)} alto={120 + i * 40} /></g>)}
            <g transform="translate(560 1060) scale(0.9)"><Unicornio frame={frame} brillos={1 - aprende} capa={aprende} /></g>
            <Nota x={560} y={740} k={aprende} fs={50}>(está aprendiendo)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Lucía me saluda con la mano; le devuelvo el saludo con la mirada
export const Saludo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mirada = g >= 2999;
  return (
    <AbsoluteFill>
      <Lienzo id="saludo30">
        {!mirada ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
            <rect width="1080" height="1920" fill="#c8d0c0" />
            {[150, 450, 750].map((x) => <rect key={x} x={x} y="500" width="180" height="900" fill="#8a9a7a" stroke="#000" strokeWidth="5" />)}
            <rect x="-20" y="1650" width="1120" height="300" fill="#9a8a6a" />
            <g transform={`translate(300 1880) rotate(${g >= 2873 ? Math.sin(frame * 0.5) * 3 : 0})`}><Lucia frame={frame} brazos={g >= 2873 ? "arriba" : "abajo"} s={0.85} /></g>
            <g transform="translate(820 1780) scale(0.8)"><EddaCuerpo id="edSa30" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
            <Nota x={300} y={760} k={aparece(g, 2887)} fs={44} color="#1b1424">(con la mano)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[2999 - desde, 540, 900, 1.0], [dur, 540, 880, 1.08]])}>
            <rect width="1080" height="1920" fill="#1b1826" />
            <g transform={cabeza(540, 860, 1.8)}><EddaCabeza id="cabSa30" cierre={0.45} mx={-20} /></g>
            <Nota x={540} y={1220} k={aparece(g, 3009)} fs={56}>(con la mirada)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Lunes no participa: ya es invisible para todo el mundo. Menos para mí.
export const Invisible: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const menos = g >= 3263;
  return (
    <AbsoluteFill>
      <Lienzo id="invisible30">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1100, 1.12]])}>
          <Cuarto />
          <Mesa y={1240} />
          <g transform="translate(720 1240) scale(0.5)"><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3)} alto={160} /></g>
          <g transform="translate(420 1170) scale(0.85)" opacity={menos ? 1 : 0.25 + 0.1 * Math.sin(frame * 0.2)}><CajaLunes abierta /></g>
          {!menos && <Nota x={420} y={880} k={aparece(g, 3182)} fs={44}>(invisible)</Nota>}
          {menos && <g transform="translate(860 1780) scale(0.8)"><EddaCuerpo id="edIn30" brazos="juntas" cierre={0.5} mx={-60} /></g>}
          <Nota x={540} y={640} k={menos ? aparece(g, 3263) : 0} fs={52}>(menos para mí)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
