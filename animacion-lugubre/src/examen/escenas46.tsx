import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Cuervo } from "../cita/escenas2";
import { Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Aula, Lucia, Marcos, Mesa, Nino, Profe } from "../serie3/piezas3";

const Folio: React.FC<{ w?: number; h?: number; r?: number; children?: React.ReactNode }> = ({ w = 640, h = 820, r = 0, children }) => (
  <g transform={`rotate(${r})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#f8f6ee" stroke="#000" strokeWidth="5" />
    {Array.from({ length: Math.floor(h / 60) - 1 }).map((_, i) => <path key={i} d={`M${-w / 2 + 30},${-h / 2 + 70 + i * 60} L${w / 2 - 30},${-h / 2 + 70 + i * 60}`} stroke="#c8d4e8" strokeWidth="2" />)}
    <path d={`M${-w / 2 + 70},${-h / 2} L${-w / 2 + 70},${h / 2}`} stroke="#e8a0a0" strokeWidth="3" />
    {children}
  </g>
);

const Linea: React.FC<{ y: number; t: string; k?: number; color?: string; fs?: number; x?: number }> = ({ y, t, k = 1, color = "#1b1424", fs = 38, x = -230 }) => (
  <text x={x} y={y} fontFamily={fuenteMano} fontSize={fs} fill={color} opacity={k}>{t}</text>
);

// 1. Examen sorpresa. Para todos fue sorpresa. Para mí no. Yo siempre espero lo peor
export const Intro46: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="intro46">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(540 1790) scale(0.82)"><EddaCuerpo id="edIn46" brazos="libro" cierre={cierreAuto(g, 0.55)} /></g>
          <Cartel x={540} y={380} w={560} k={aparece(g, 69)} texto="EXAMEN SORPRESA" fs={52} fondo="#c8142c" color="#f4f0e6" />
          <Nota x={540} y={600} k={aparece(g, 201)} fs={42}>(para mí, no)</Nota>
          <Nota x={540} y={680} k={aparece(g, 260)} fs={42}>(siempre espero lo peor)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. La profesora entra con folios. «Guardad los libros». La clase se queda blanca. Por fin todos se parecen a mí
export const Folios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [334, 380], [-200, 220], clamp);
  const blanco = interpolate(g, [530, 570], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="folios46">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1100, 1.06]])}>
          <Aula texto={g >= 457 ? "Guardad los libros" : undefined} />
          <g transform={`translate(${entra} 1820) scale(0.8)`}>
            <Profe frame={frame} boca={entre(g, 424, 500) ? "o" : "linea"} />
            <rect x="60" y="-380" width="160" height="120" fill="#f8f6ee" stroke="#000" strokeWidth="4" />
            <rect x="70" y="-395" width="160" height="120" fill="#f8f6ee" stroke="#000" strokeWidth="4" />
          </g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${480 + i * 150} 1700)`}>
              <g opacity={1 - blanco * 0.55}><Nino i={i} frame={frame} s={0.38} boca={blanco > 0.5 ? "nervios" : "sonrisa"} /></g>
            </g>
          ))}
          <g transform="translate(940 1800) scale(0.6)"><EddaCuerpo id="edFo46" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Cartel x={540} y={820} w={480} k={aparece(g, 556)} texto="TODOS BLANCOS" fs={46} fondo="#efe8d8" color="#1b1424" />
          <Nota x={700} y={960} k={aparece(g, 629)} fs={42}>(por fin, como yo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Lucía tiembla (y su pandereta también). Marcos hace malabares con bolígrafos: se le caen todos
export const Nervios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tiembla = g >= 728 ? Math.sin(frame * 2.2) * 6 : 0;
  const caen = g >= 1049;
  return (
    <AbsoluteFill>
      <Lienzo id="nervios46">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Aula />
          <g transform={`translate(${250 + tiembla} 1820)`}><Lucia frame={frame} boca="nervios" /></g>
          <g transform={`translate(${130 + (g >= 836 ? Math.sin(frame * 2.5) * 5 : 0)} 1640)`} opacity={aparece(g, 777)}>
            <rect x="-60" y="-80" width="120" height="140" rx="20" fill="#f27ab8" stroke="#000" strokeWidth="4" />
            <circle cy="-90" r="34" fill="#f2d04a" stroke="#000" strokeWidth="4" />
          </g>
          <g transform="translate(760 1840)"><Marcos frame={frame} boca="nervios" brazos={caen ? "abajo" : "arriba"} /></g>
          {g >= 918 && [0, 1, 2, 3].map((i) => {
            const t = frame * 0.18 + i * 1.6;
            const x = caen ? 680 + i * 50 : 760 + Math.cos(t) * 90;
            const y = caen ? interpolate(g, [1049 + i * 4, 1065 + i * 4], [1100, 1810], clamp) : 1120 - Math.abs(Math.sin(t)) * 160;
            return <rect key={i} x={x - 6} y={y - 40} width="12" height="80" rx="4" fill={["#2a4ae8", "#e82a2a", "#1b1424", "#2ac84a"][i]} stroke="#000" strokeWidth="2" transform={`rotate(${caen ? 80 : frame * 15 + i * 40} ${x} ${y})`} />;
          })}
          <Cartel x={540} y={820} w={360} k={aparece(g, 998)} texto="NERVIOS" fs={56} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Yo saqué mi pluma de Navidad. Tinta negra. De luto, por mis compañeros
export const Pluma: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="pluma46">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1000, 1.08]])}>
          <rect width="1080" height="1920" fill="#2a2234" />
          <g transform="translate(540 700) rotate(-30)" opacity={aparece(g, 1144)}>
            <path d="M-40,-380 L40,-380 L40,200 L0,320 L-40,200 Z" fill="#0d0c12" stroke="#8a7a9a" strokeWidth="6" />
            <rect x="-44" y="-200" width="88" height="20" fill="#c8a040" />
            <path d="M-16,200 L16,200 L0,320 Z" fill="#c8a040" stroke="#000" strokeWidth="3" />
            <circle cy="-300" r="16" fill="#c8142c" />
          </g>
          {g >= 1242 && [0, 1, 2].map((i) => <circle key={i} cx={720 + i * 8} cy={940 + ((frame * 4 + i * 40) % 160)} r={10 - i * 2} fill="#0d0c12" />)}
          <g transform="translate(540 1820) scale(0.6)"><EddaCuerpo id="edPl46" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <Cartel x={540} y={260} w={480} k={aparece(g, 1196)} texto="LA DE NAVIDAD" fs={48} fondo="#efe8d8" color="#1b1424" />
          <Cartel x={540} y={1150} w={420} k={aparece(g, 1283)} texto="DE LUTO" fs={56} fondo="#0d0c12" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Pregunta 1: la fotosíntesis. Lo que hacen las plantas para no marchitarse. Las mías no: secas, por estética
export const Fotosintesis: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const plantas = g >= 1626;
  return (
    <AbsoluteFill>
      <Lienzo id="foto46">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1000, 1.04]])}>
          <rect width="1080" height="1920" fill="#3a3448" />
          {!plantas && (
            <g transform="translate(540 1000)">
              <Folio>
                <Linea y={-300} t="1. ¿Qué es la fotosíntesis?" fs={36} />
                <Linea y={-200} t="Lo que hacen las plantas" k={aparece(g, 1533)} />
                <Linea y={-140} t="para no marchitarse." k={aparece(g, 1566)} />
              </Folio>
            </g>
          )}
          {plantas && (
            <g>
              <Cuarto />
              <rect x="140" y="1360" width="800" height="30" fill="#3a2418" stroke="#000" strokeWidth="5" />
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${280 + i * 260} 1360)`}>
                  <path d="M-50,-90 L50,-90 L40,0 L-40,0 Z" fill="#5a3a2a" stroke="#000" strokeWidth="4" />
                  <path d={`M0,-90 C${-10 + i * 5},-170 ${30 - i * 10},-210 ${50 - i * 30},-180`} stroke="#6a5a3a" strokeWidth="6" fill="none" />
                  <path d={`M0,-120 C-30,-150 -60,-140 -70,-110`} stroke="#6a5a3a" strokeWidth="5" fill="none" />
                  <ellipse cx={50 - i * 30} cy={-176} rx="14" ry="6" fill="#8a6a3a" transform={`rotate(60 ${50 - i * 30} -176)`} />
                </g>
              ))}
              <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edFt46" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
              <Cartel x={540} y={420} w={380} k={aparece(g, 1706)} texto="SECAS" fs={60} fondo="#1b1424" color="#e9e4d4" />
              <Nota x={540} y={640} k={aparece(g, 1742)} fs={42}>(por estética)</Nota>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Pregunta 2: tres ríos de España. Tajo, Duero y Estigia. Ese no está en España, pero tendría que estarlo
export const Rios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="rios46">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1000, 1.05]])}>
          <rect width="1080" height="1920" fill="#3a3448" />
          <g transform="translate(540 960)">
            <Folio>
              <Linea y={-300} t="2. Tres ríos de España:" fs={36} />
              <Linea y={-180} t="– El Tajo." k={aparece(g, 1949)} />
              <Linea y={-100} t="– El Duero." k={aparece(g, 1989)} />
              <Linea y={-20} t="– Y el Estigia." k={aparece(g, 2035)} color="#5a2a7a" />
              {g >= 2047 && (
                <g transform={`translate(${-40 + ((frame * 2) % 200)} 120)`} opacity={aparece(g, 2047)}>
                  <path d="M-60,0 Q0,30 60,0 L50,20 L-50,20 Z" fill="#1b1424" />
                  <path d="M0,0 L0,-70" stroke="#1b1424" strokeWidth="4" />
                  <path d="M-280,30 C-150,10 -50,50 340,30" stroke="#5a2a7a" strokeWidth="6" fill="none" transform={`translate(${40 - ((frame * 2) % 200)} 0)`} />
                </g>
              )}
            </Folio>
          </g>
          <Nota x={540} y={1500} k={aparece(g, 2147)} fs={44}>(tendría que estarlo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Pregunta 3: redacción, tu verano ideal. Una casa con niebla. Lejos del mar. Sin sol
export const Redaccion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const niebla = interpolate(g, [2446, 2480], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="redaccion46">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1000, 1.05]])}>
          <rect width="1080" height="1920" fill="#3a3448" />
          <g transform="translate(540 880)">
            <Folio>
              <Linea y={-300} t="3. Mi verano ideal" fs={38} />
              <g transform="translate(0 20)" opacity={aparece(g, 2429)}>
                <rect x="-260" y="-200" width="520" height="380" fill="#c8c4d0" stroke="#000" strokeWidth="3" />
                <path d="M-80,100 L-80,-20 L0,-90 L80,-20 L80,100 Z" fill="#1b1424" stroke="#000" strokeWidth="3" />
                <rect x="-20" y="40" width="40" height="60" fill="#5a2a5a" />
                <rect x="-260" y="100" width="520" height="80" fill="#3a3a3a" />
                {[0, 1, 2].map((i) => <ellipse key={i} cx={-140 + ((frame * (1 + i * 0.4) + i * 180) % 520) - 120} cy={60 + i * 30} rx="160" ry="30" fill="#f4f0f8" opacity={0.6 * niebla} />)}
                {g >= 2527 && <g><circle cx="190" cy="-130" r="40" fill="#f8d84a" stroke="#000" strokeWidth="3" /><path d="M140,-180 L240,-80" stroke="#c8142c" strokeWidth="10" /></g>}
              </g>
              <Linea y={260} t="Lejos del mar. Sin sol." k={aparece(g, 2482)} />
            </Folio>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Me sobraron diez minutos mirando la ventana. Había un cuervo. Creo que era el mío
export const CuervoVentana: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="cuervo46">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 800, 1.15]])}>
          <rect width="1080" height="1920" fill="#d8d0b8" />
          <rect x="200" y="360" width="680" height="760" fill="#8a9aaa" stroke="#6a4a30" strokeWidth="24" />
          <path d="M540,360 L540,1120 M200,740 L880,740" stroke="#6a4a30" strokeWidth="16" />
          <path d="M210,980 L870,980" stroke="#5a3a2a" strokeWidth="10" />
          {g >= 2723 && <g transform="translate(700 975) scale(1.6)" opacity={aparece(g, 2723)}><Cuervo graznido={0} /></g>}
          <g transform="translate(400 1800) scale(0.74)"><EddaCuerpo id="edCu46" brazos="juntas" cierre={cierreAuto(g, 0.5)} /></g>
          <Mesa y={1560} mantel="#8a6a4a" x1={140} x2={680} />
          <Cartel x={540} y={240} w={360} k={aparece(g, 2591)} texto="10 MINUTOS" fs={50} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Suena el timbre, la clase suspira. Parecía un velatorio. Me sentí en casa
export const Suspiro: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const suspiro = g >= 2935;
  return (
    <AbsoluteFill>
      <Lienzo id="suspiro46">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Aula />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${160 + i * 190} ${1720 + (suspiro ? 30 : 0)})`}>
              <Nino i={i + 1} frame={frame} s={0.4} boca={suspiro ? "o" : "nervios"} cierre={suspiro ? 0.8 : undefined} />
              {suspiro && <path d={`M30,-250 q30,-10 40,-30`} stroke="#c8c4d0" strokeWidth="4" fill="none" opacity={aparece(g, 2935 + i * 3)} />}
            </g>
          ))}
          <g transform="translate(940 1800) scale(0.6)"><EddaCuerpo id="edSu46" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          {entre(g, 2857, 2935) && <g transform="translate(540 600)">{[0, 1, 2].map((i) => <path key={i} d={`M${-90 - i * 30},${-60 - i * 20} q-20,60 0,120 M${90 + i * 30},${-60 - i * 20} q20,60 0,120`} stroke="#1b1424" strokeWidth="6" fill="none" opacity={(frame + i * 5) % 15 < 8 ? 1 : 0.3} />)}<circle r="60" fill="#c8a040" stroke="#000" strokeWidth="5" /></g>}
          <Cartel x={540} y={820} w={420} k={aparece(g, 3001)} texto="UN VELATORIO" fs={50} fondo="#0d0c12" color="#e9e4d4" />
          <Nota x={760} y={1020} k={aparece(g, 3062)} fs={42}>(como en casa)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Las notas: un ocho. Dos puntos menos por el Estigia. «Original, pero preocupante». Lo he enmarcado
export const Nota8: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const marco = g >= 3505;
  return (
    <AbsoluteFill>
      <Lienzo id="nota46">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.05]])}>
          {marco ? <Cuarto /> : <rect width="1080" height="1920" fill="#3a3448" />}
          <g transform={marco ? "translate(540 760) scale(0.72)" : "translate(540 900)"}>
            {marco && <rect x="-370" y="-460" width="740" height="920" fill="#1b1424" stroke="#c8a040" strokeWidth="24" />}
            <Folio>
              <Linea y={-300} t="Examen de Ciencias" fs={36} />
              <text x="160" y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="220" fill="#c8142c" opacity={aparece(g, 3202)}>8</text>
              <circle cx="160" cy="-220" r="130" fill="none" stroke="#c8142c" strokeWidth="8" opacity={aparece(g, 3207)} />
              <Linea y={40} x={-230} t="Estigia  −2" k={aparece(g, 3263)} color="#c8142c" />
              <g transform="translate(-60 160) rotate(-4)" opacity={aparece(g, 3421)}>
                <text textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#c8142c">Original,</text>
                <text y="64" textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#c8142c">pero preocupante.</text>
              </g>
            </Folio>
          </g>
          {marco && <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edNo46" brazos="juntas" cierre={cierreAuto(g, 0.5)} mx={-40} /></g>}
          {marco && <Nota x={300} y={1400} k={aparece(g, 3518)} fs={44}>(enmarcado)</Nota>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Mamá, orgullosa. Fermín asintió. Una vez. Es su máximo
export const Orgullo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const asiente = interpolate(g, [3662, 3672, 3682], [0, 6, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="orgullo46">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <g transform="translate(860 560) scale(0.3)"><rect x="-370" y="-460" width="740" height="920" fill="#f8f6ee" stroke="#c8a040" strokeWidth="40" /><text y="80" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="320" fill="#c8142c">8</text></g>
          <g transform="translate(230 1800) scale(0.9)"><Mama sonrisa={g >= 3592 ? 1 : 0} /></g>
          <g transform={`translate(560 1800) scale(0.85) rotate(${asiente} 0 -700)`}><Fermin sombrero /></g>
          <g transform="translate(870 1800) scale(0.66)"><EddaCuerpo id="edOr46" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Nota x={230} y={900} k={aparece(g, 3613)} fs={42}>(orgullosa)</Nota>
          <Cartel x={560} y={1020} w={380} k={aparece(g, 3716)} texto="UNA VEZ" fs={52} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={560} y={1150} k={aparece(g, 3760)} fs={40}>(su máximo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Lunes no hizo el examen. Lunes nunca se pone nervioso. Por eso le admiro
export const LunesNervios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes46">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 950, 1.08]])}>
          <Cuarto />
          <rect x="120" y="1560" width="840" height="40" fill="#3a2a24" stroke="#000" strokeWidth="5" />
          <g transform="translate(380 1480)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edLu46" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Cartel x={540} y={460} w={460} k={aparece(g, 3914)} texto="NUNCA NERVIOSO" fs={46} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={380} y={1200} k={aparece(g, 3998)} fs={42}>(le admiro)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
