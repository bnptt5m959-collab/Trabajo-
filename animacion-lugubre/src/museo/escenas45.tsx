import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Lucia, Marcos, Senora } from "../serie3/piezas3";

const Sala: React.FC<{ pared?: string; suelo?: string }> = ({ pared = "#e4dccb", suelo = "#a88a6a" }) => (
  <g>
    <rect width="1080" height="1920" fill={pared} />
    <rect x="-20" y="1560" width="1120" height="400" fill={suelo} />
    <path d="M-20,1560 L1100,1560" stroke="#000" strokeWidth="5" />
  </g>
);

const Cuadro: React.FC<{ w: number; h: number; children: React.ReactNode; marco?: string }> = ({ w, h, children, marco = "#c8a040" }) => (
  <g>
    <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} fill={marco} stroke="#000" strokeWidth="5" />
    <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{children}</svg>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke="#000" strokeWidth="4" />
  </g>
);

const Guia: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios" }> = ({ frame, boca = "sonrisa" }) => (
  <Senora id="guia45" frame={frame} ropa="#c8542a" pelo="#3a2418" boca={boca}
    extra={<rect x="-40" y="230" width="80" height="50" rx="6" fill="#f4f0e6" stroke="#000" strokeWidth="3" />} />
);

const Momia: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <ellipse cx="0" cy="-310" rx="70" ry="80" fill="#d8ccb0" stroke="#000" strokeWidth="5" />
    <path d="M-80,-240 L80,-240 L60,280 L-60,280 Z" fill="#d8ccb0" stroke="#000" strokeWidth="5" />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-78 + i * 0.6},${-370 + i * 40} L${78 - i * 1.2},${-350 + i * 40}`} stroke="#a89a7a" strokeWidth="4" />)}
    <rect x="-40" y={-325 + Math.sin(frame * 0.01) * 0} width="80" height="12" fill="#1b1424" opacity="0.7" />
  </g>
);

const Sarcofago: React.FC<{ s?: number; children?: React.ReactNode }> = ({ s = 1, children }) => (
  <g transform={`scale(${s})`}>
    <path d="M-150,-420 C-160,-460 160,-460 150,-420 L130,360 L-130,360 Z" fill="#c8942a" stroke="#000" strokeWidth="6" />
    <path d="M-120,-400 C-120,-440 120,-440 120,-400 L105,340 L-105,340 Z" fill="#2a4a8a" stroke="#000" strokeWidth="4" />
    {children}
    {!children && (
      <g>
        <ellipse cy="-300" rx="80" ry="90" fill="#e0b050" stroke="#000" strokeWidth="4" />
        <path d="M-40,-310 l30,0 M10,-310 l30,0" stroke="#000" strokeWidth="8" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-100,${-120 + i * 100} L100,${-120 + i * 100}`} stroke="#c8942a" strokeWidth="10" />)}
      </g>
    )}
  </g>
);

const Cipres: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M0,-300 C40,-200 60,-60 40,0 L-40,0 C-60,-60 -40,-200 0,-300 Z" fill="#1e3a24" stroke="#000" strokeWidth="4" />
    <rect x="-8" y="0" width="16" height="40" fill="#3a2418" />
  </g>
);

// 1. Excursión al museo. Toda la semana sin dormir; esta vez por ilusión
export const Intro45: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="intro45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(540 1790) scale(0.82)"><EddaCuerpo id="edIn45" brazos="libro" cierre={cierreAuto(g, 0.4)} /></g>
          <Cartel x={540} y={380} w={580} k={aparece(g, 80)} texto="EXCURSIÓN AL MUSEO" fs={48} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={600} k={aparece(g, 184)} fs={42}>(sin dormir)</Nota>
          <Nota x={540} y={680} k={aparece(g, 322)} fs={42}>(esta vez, por ilusión)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Autobús: todos cantan. Yo cuento cipreses. Cuarenta y dos. Buen día
export const Bus45: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cuenta = Math.min(42, Math.max(0, Math.floor((g - 533) * 0.5)));
  return (
    <AbsoluteFill>
      <Lienzo id="bus45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#5a6a7a" />
          <g>
            <rect x="80" y="420" width="920" height="620" rx="40" fill="#a8c4d8" stroke="#2a2a2a" strokeWidth="24" />
            <svg x="92" y="432" width="896" height="596" viewBox="0 0 896 596">
              <rect width="896" height="596" fill="#b8c8d0" />
              <rect y="460" width="896" height="140" fill="#6a8a5a" />
              {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${((i * 240 - frame * 9) % 1200 + 1200) % 1200 - 150} 480)`}><Cipres s={1.1} /></g>)}
            </svg>
          </g>
          <rect x="-20" y="1100" width="1120" height="900" fill="#3a4a6a" />
          <g transform="translate(240 1820) scale(1)"><Lucia frame={frame} boca="o" brazos="arriba" /></g>
          <g transform="translate(440 1840)"><Marcos frame={frame} boca="o" brazos="arriba" /></g>
          {g < 468 && [0, 1, 2].map((i) => <text key={i} x={200 + i * 120} y={1180 - ((frame * 3 + i * 40) % 120)} fontSize="60" fill="#f4f0e6">♪</text>)}
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edBu45" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-30} /></g>
          <Cartel x={540} y={260} w={240} k={aparece(g, 533)} texto={`${cuenta}`} fs={80} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={800} y={1180} k={aparece(g, 652)} fs={44}>(buen día)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Sala de pintura: paisajes, flores, niños sonriendo. Lucía: preciosos. Yo: les falta tormenta
export const Pintura: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tormenta = g >= 1112;
  return (
    <AbsoluteFill>
      <Lienzo id="pintura45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Sala />
          <g transform="translate(540 620)" opacity={aparece(g, 827)}>
            <Cuadro w={700} h={440}>
              <rect width="700" height="440" fill={tormenta ? "#4a4a5a" : "#9ad0f0"} />
              {!tormenta && <circle cx="580" cy="90" r="50" fill="#f8d84a" />}
              <path d="M0,320 C150,240 300,300 450,230 C550,190 650,250 700,220 L700,440 L0,440 Z" fill={tormenta ? "#3a4a3a" : "#7ac05a"} />
              {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={80 + i * 120} cy={380} r="16" fill={["#f27ab8", "#f8d84a", "#e84a4a", "#ffffff", "#c88af0"][i]} opacity={g >= 868 ? 1 : 0} />)}
              {g >= 917 && [0, 1].map((i) => <g key={i} transform={`translate(${220 + i * 200} 330)`}><circle r="26" fill="#f6dcc8" stroke="#000" strokeWidth="3" /><path d="M-12,6 Q0,18 12,6" stroke="#000" strokeWidth="3" fill="none" /></g>)}
              {tormenta && <path d={`M420,0 L380,140 L430,140 L370,300`} stroke="#f8f0a0" strokeWidth="10" fill="none" opacity={frame % 20 < 10 ? 1 : 0.3} />}
              {tormenta && <ellipse cx="300" cy="60" rx="280" ry="80" fill="#2a2a3a" />}
            </Cuadro>
          </g>
          <g transform="translate(260 1820)"><Lucia frame={frame} boca={entre(g, 988, 1072) ? "o" : "sonrisa"} /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edPi45" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={300} y={1100} w={360} k={entre(g, 1003, 1072) ? aparece(g, 1003) : 0} fs={36}>«¡Preciosos!»</Bocadillo>
          <Cartel x={540} y={1060} w={440} k={aparece(g, 1112)} texto="+ TORMENTA" fs={52} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Senorito: React.FC<{ x: number; fondo: string; alegre?: boolean; sombrero?: boolean }> = ({ fondo, alegre, sombrero }) => (
  <g>
    <rect width="260" height="340" fill={fondo} />
    <path d="M30,340 C40,250 220,250 230,340 Z" fill="#1b1424" />
    <path d="M100,250 L130,290 L160,250 Z" fill="#f4f0e6" stroke="#000" strokeWidth="2" />
    <ellipse cx="130" cy="170" rx="58" ry="74" fill="#e8d4bc" stroke="#000" strokeWidth="3" />
    {sombrero && <g><rect x="80" y="40" width="100" height="70" fill="#0d0c12" /><rect x="60" y="104" width="140" height="12" fill="#0d0c12" /></g>}
    <circle cx="108" cy="160" r="6" fill="#000" /><circle cx="152" cy="160" r="6" fill="#000" />
    <path d={alegre ? "M112,205 Q130,212 148,205" : "M110,205 L150,205"} stroke="#000" strokeWidth="4" fill="none" />
  </g>
);

// 4. Sala de retratos: señores serios, cuello blanco, mirando fijo. Por fin en familia. Uno se parece a Fermín, pero más alegre
export const Retratos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const zoom = g >= 1516;
  return (
    <AbsoluteFill>
      <Lienzo id="retratos45">
        <g transform={camara(frame, zoom ? [[0, 540, 1050, 1.0], [dur, 780, 640, 1.5]] : [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Sala pared="#5a2a34" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${240 + i * 270} 650)`} opacity={aparece(g, 1263 + i * 8)}>
              <Cuadro w={200} h={262}>
                <g transform="scale(0.77)"><Senorito x={0} fondo={["#3a3a2a", "#2a3a3a", "#3a2a2a"][i]} alegre={i === 2} sombrero={i === 2} /></g>
              </Cuadro>
            </g>
          ))}
          {zoom && <Cartel x={780} y={380} w={360} k={aparece(g, 1547)} texto="¿FERMÍN?" fs={44} fondo="#efe8d8" color="#1b1424" />}
          <g transform="translate(540 1800) scale(0.74)"><EddaCuerpo id="edRt45" brazos="juntas" cierre={cierreAuto(g, 0.45)} /></g>
          <Cartel x={540} y={1100} w={460} k={!zoom ? aparece(g, 1451) : 0} texto="EN FAMILIA" fs={52} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Marcos: ¿la cafetería? Yo: ¿las momias? Guía: al final, si me porto bien. Tres horas portándome bien
export const AlFinal: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const horas = interpolate(g, [2041, 2080], [0, 3], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="alfinal45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Sala />
          <g transform="translate(220 1840)"><Marcos frame={frame} boca={entre(g, 1647, 1750) ? "o" : "sonrisa"} /></g>
          <g transform="translate(540 1840) scale(0.8)"><Guia frame={frame} boca={entre(g, 1836, 1990) ? "o" : "sonrisa"} /></g>
          <g transform="translate(860 1800) scale(0.72)"><EddaCuerpo id="edAf45" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={260} y={760} w={420} k={entre(g, 1670, 1750) ? aparece(g, 1670) : 0} fs={34}>«¿Y la cafetería?»</Bocadillo>
          <Bocadillo x={760} y={900} w={420} k={entre(g, 1764, 1836) ? aparece(g, 1764) : 0} fs={34}>«¿Y las momias?»</Bocadillo>
          <Bocadillo x={540} y={700} w={560} k={entre(g, 1858, 2014) ? aparece(g, 1858) : 0} fs={34}>«Al final. Si te portas bien.»</Bocadillo>
          {g >= 2014 && (
            <g transform="translate(540 600)" opacity={aparece(g, 2014)}>
              <circle r="140" fill="#f4f0e6" stroke="#000" strokeWidth="8" />
              <path d={`M0,0 L0,-100`} stroke="#000" strokeWidth="10" transform={`rotate(${horas * 360})`} strokeLinecap="round" />
              <path d={`M0,0 L60,0`} stroke="#000" strokeWidth="12" transform={`rotate(${horas * 30 - 90})`} strokeLinecap="round" />
              <text y="230" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">3 HORAS</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Al fin. Sala egipcia: poca luz, silencio, sarcófagos. En casa fuera de casa
export const Egipcia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const luz = interpolate(g, [2169, 2240], [1, 0.45], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="egipcia45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.08]])}>
          <Sala pared="#3a3024" suelo="#2a2018" />
          {[0, 1].map((i) => <g key={i} transform={`translate(${250 + i * 580} 1180) scale(0.7)`} opacity={aparece(g, 2322)}><Sarcofago /></g>)}
          {[180, 900].map((x, i) => <g key={x} transform={`translate(${x} 900) scale(0.6)`}><Vela luz={0.8 + 0.2 * Math.sin(frame * 0.2 + i)} /></g>)}
          <rect width="1080" height="1920" fill="#000" opacity={1 - luz} />
          <g transform="translate(540 1800) scale(0.74)"><EddaCuerpo id="edEg45" brazos="juntas" cierre={cierreAuto(g, 0.35)} /></g>
          <Cartel x={540} y={380} w={480} k={aparece(g, 2169)} texto="SALA EGIPCIA" fs={52} fondo="#c8942a" color="#1b1424" />
          <Nota x={540} y={600} k={aparece(g, 2275)} fs={42}>(silencio)</Nota>
          <Nota x={540} y={1100} k={aparece(g, 2411)} fs={40}>(en casa, fuera de casa)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Veinte minutos delante de Nefer. Tres mil años quieta. Ni Lunes aguanta tanto. Bueno, sí, pero sin vendas
export const Nefer: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lunes = entre(g, 2743, 2931);
  const min = Math.min(20, Math.max(0, Math.floor((g - 2558) * 0.4)));
  return (
    <AbsoluteFill>
      <Lienzo id="nefer45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.06]])}>
          <Sala pared="#3a3024" suelo="#2a2018" />
          <g transform="translate(540 1040) scale(0.95)">
            <Sarcofago><g transform="translate(0 60) scale(0.95)"><Momia frame={frame} /></g></Sarcofago>
          </g>
          <rect x="300" y="580" width="480" height="900" fill="#a8d8f0" opacity="0.1" stroke="#c8d8e0" strokeWidth="4" />
          <g transform="translate(540 1820) scale(0.6)"><EddaCuerpo id="edNf45" brazos="juntas" cierre={cierreAuto(g, 0.5)} /></g>
          <Cartel x={540} y={260} w={360} k={aparece(g, 2622)} texto="NEFER" fs={60} fondo="#c8942a" color="#1b1424" />
          <Nota x={880} y={1500} k={entre(g, 2558, 2743) ? aparece(g, 2558) : 0} fs={42}>{`${min} min`}</Nota>
          <Nota x={540} y={420} k={entre(g, 2668, 2743) ? aparece(g, 2668) : 0} fs={46}>(3.000 años quieta)</Nota>
          {lunes && <g transform="translate(860 1420) scale(0.5)" opacity={aparece(g, 2743)}><CajaLunes abierta /></g>}
          {lunes && <Nota x={860} y={1250} k={aparece(g, 2855)} fs={36}>(sin vendas)</Nota>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Los egipcios guardaban sus cosas favoritas para el más allá. ¿Puedo apuntarlas? Para Fermín: ideas de negocio
export const MasAlla: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="masalla45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Sala pared="#3a3024" suelo="#2a2018" />
          {[["#c8942a", "jarra"], ["#2a4a8a", "barca"], ["#c8142c", "gato"]].map(([c], i) => (
            <g key={i} transform={`translate(${260 + i * 280} 1000)`} opacity={aparece(g, 3018 + i * 6)}>
              <rect x="-90" y="60" width="180" height="200" fill="#5a4a3a" stroke="#000" strokeWidth="4" />
              {i === 0 && <path d="M-40,60 C-70,0 -50,-80 0,-90 C50,-80 70,0 40,60 Z" fill={c} stroke="#000" strokeWidth="4" />}
              {i === 1 && <path d="M-80,30 Q0,80 80,30 L60,60 L-60,60 Z M0,30 L0,-60 L40,10 Z" fill={c} stroke="#000" strokeWidth="4" />}
              {i === 2 && <g><path d="M-30,60 L-30,-20 L-20,-60 L-5,-30 L5,-30 L20,-60 L30,-20 L30,60 Z" fill="#1b1424" stroke="#000" strokeWidth="4" /></g>}
            </g>
          ))}
          <g transform="translate(260 1840) scale(0.8)"><Guia frame={frame} boca={entre(g, 2931, 3104) ? "o" : "sonrisa"} /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edMa45" brazos="libro" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Cartel x={540} y={420} w={420} k={aparece(g, 3062)} texto="EL MÁS ALLÁ" fs={52} fondo="#c8942a" color="#1b1424" />
          <Bocadillo x={760} y={680} w={460} k={entre(g, 3104, 3203) ? aparece(g, 3104) : 0} fs={32}>«¿Puedo apuntarlas?»</Bocadillo>
          {g >= 3203 && (
            <g transform="translate(760 700) rotate(-3)" opacity={aparece(g, 3203)}>
              <rect x="-220" y="-110" width="440" height="220" fill="#f8f6ee" stroke="#000" strokeWidth="4" />
              <text y="-40" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">Para Fermín:</text>
              <text y="20" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">ideas de negocio</text>
              <text y="70" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#5a2a5a">jarras, barcas, gato</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Tienda: lápices, imanes, camisetas. Postal de un sarcófago para mamá. «Qué bonito», con miedo
export const Tienda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const casa = g >= 3556;
  return (
    <AbsoluteFill>
      <Lienzo id="tienda45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          {!casa ? (
            <g>
              <Sala pared="#f0ece0" />
              <rect x="100" y="1080" width="880" height="60" fill="#8a6a4a" stroke="#000" strokeWidth="5" />
              <rect x="100" y="760" width="880" height="40" fill="#8a6a4a" stroke="#000" strokeWidth="5" />
              {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={140 + i * 30} y={680} width="14" height="80" fill={["#e84a4a", "#4a9ae8", "#f2d04a"][i % 3]} stroke="#000" strokeWidth="2" opacity={aparece(g, 3374)} />)}
              {[0, 1, 2].map((i) => <circle key={i} cx={440 + i * 70} cy={730} r="24" fill={["#f27ab8", "#7ac05a", "#c88af0"][i]} stroke="#000" strokeWidth="3" opacity={aparece(g, 3400)} />)}
              {[0, 1].map((i) => <path key={i} d={`M${700 + i * 140},680 l40,0 l20,20 l-15,15 l-5,-5 l0,50 l-40,0 l0,-50 l-5,5 l-15,-15 z`} transform={`translate(${-20} 0)`} fill={["#f2d04a", "#4ac8c8"][i]} stroke="#000" strokeWidth="3" opacity={aparece(g, 3414)} />)}
              <g transform="translate(540 960) rotate(-4)" opacity={aparece(g, 3485)}>
                <rect x="-130" y="-100" width="260" height="190" fill="#f8f6ee" stroke="#000" strokeWidth="4" />
                <g transform="translate(0 0) scale(0.18)"><Sarcofago /></g>
              </g>
              <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edTi45" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
              <Cartel x={540} y={420} w={380} k={aparece(g, 3341)} texto="LA TIENDA" fs={52} fondo="#1b1424" color="#e9e4d4" />
            </g>
          ) : (
            <g>
              <Cuarto />
              <g transform="translate(320 1800) scale(0.95)"><Mama susto={g >= 3681 ? 0.6 : 0} sonrisa={g < 3681 ? 1 : 0} /></g>
              <g transform="translate(500 1320) rotate(-6)">
                <rect x="-130" y="-100" width="260" height="190" fill="#f8f6ee" stroke="#000" strokeWidth="4" />
                <g transform="scale(0.18)"><Sarcofago /></g>
              </g>
              <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edTj45" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
              <Bocadillo x={420} y={700} w={380} k={aparece(g, 3613)} fs={36}>«Qué bonito.»</Bocadillo>
              <Nota x={720} y={940} k={aparece(g, 3681)} fs={42}>(con miedo)</Nota>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Vuelta: todos dormían. Yo pensaba en Nefer. Tres mil años esperando. Y dicen que yo soy paciente
export const Vuelta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="vuelta45">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <rect width="1080" height="1920" fill="#1e2232" />
          <rect x="80" y="420" width="920" height="620" rx="40" fill="#14182a" stroke="#2a2a2a" strokeWidth="24" />
          <svg x="92" y="432" width="896" height="596" viewBox="0 0 896 596">
            <rect width="896" height="596" fill="#1a1e34" />
            <circle cx="700" cy="120" r="50" fill="#e9e4d4" />
            {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${((i * 240 - frame * 9) % 1200 + 1200) % 1200 - 150} 480)`}><g opacity="0.7"><Cipres s={1.1} /></g></g>)}
          </svg>
          <rect x="-20" y="1100" width="1120" height="900" fill="#262a44" />
          <g transform="translate(240 1820)"><Lucia frame={frame} cierre={1} /></g>
          <g transform="translate(440 1840)"><Marcos frame={frame} cierre={1} /></g>
          {[0, 1].map((i) => <text key={i} x={260 + i * 200} y={1260 - ((frame * 1.5 + i * 30) % 80)} fontFamily={fuenteMano} fontSize="50" fill="#c8c4d0">z</text>)}
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edVu45" brazos="juntas" cierre={0.3} mx={-30} /></g>
          {g >= 3854 && (
            <g transform="translate(800 1080)" opacity={aparece(g, 3866)}>
              <circle r="110" fill="#e9e4d4" stroke="#000" strokeWidth="4" />
              <circle cx="-70" cy="140" r="20" fill="#e9e4d4" /><circle cx="-90" cy="190" r="12" fill="#e9e4d4" />
              <g transform="translate(0 20) scale(0.2)"><Sarcofago /></g>
            </g>
          )}
          <Cartel x={540} y={260} w={500} k={aparece(g, 3926)} texto="3.000 AÑOS ESPERANDO" fs={40} fondo="#c8942a" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lunes no vino. Se lo he contado todo. Creo que tiene envidia. Nefer tiene sala propia
export const Envidia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="envidia45">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.1]])}>
          <Cuarto />
          <rect x="120" y="1560" width="840" height="40" fill="#3a2a24" stroke="#000" strokeWidth="5" />
          <g transform="translate(380 1480)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edEn45" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <g transform="translate(640 1470) rotate(-6) scale(0.6)" opacity={aparece(g, 4205)}>
            <rect x="-130" y="-100" width="260" height="190" fill="#f8f6ee" stroke="#000" strokeWidth="4" />
            <g transform="scale(0.18)"><Sarcofago /></g>
          </g>
          <Nota x={380} y={1080} k={aparece(g, 4283)} fs={42}>(envidia)</Nota>
          <Cartel x={540} y={480} w={560} k={aparece(g, 4326)} texto="NEFER: SALA PROPIA" fs={46} fondo="#c8942a" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
