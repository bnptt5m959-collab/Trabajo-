import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Bocadillo, Cartel, Cielo, CocheFunebre, Cuarto, Guardia, Nota, aparece, entre } from "../serie2/piezas";

const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;

// Señal de tráfico redonda
const Senal: React.FC<{ x: number; y: number; k: number; children: React.ReactNode; azul?: boolean }> = ({ x, y, k, children, azul = false }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x="-10" y="100" width="20" height="260" fill="#8a8a94" stroke="#000" strokeWidth="4" />
      <circle r="120" fill={azul ? "#2a5aaa" : "#f4efe0"} stroke={azul ? "#f4efe0" : "#c8142c"} strokeWidth="26" />
      <circle r="133" fill="none" stroke="#000" strokeWidth="4" />
      {children}
    </g>
  );

// Interior del coche visto desde el capó
const Interior: React.FC<{ frame: number; noche?: boolean; izquierda?: React.ReactNode; derecha?: React.ReactNode; volante?: "izq" | "der" }> = ({ frame, noche = false, izquierda, derecha, volante = "izq" }) => (
  <g>
    <rect width="1080" height="1920" fill={noche ? "#0b0b18" : "#7a8a98"} />
    <rect y="1100" width="1080" height="820" fill="#1b1824" />
    {izquierda}
    {derecha}
    <path d="M-20,260 L1100,260 L1100,330 L-20,330 Z M-20,260 L80,1300 L0,1300 Z M1100,260 L1000,1300 L1100,1300 Z" fill="#0d0c12" />
    <path d="M-20,1180 C300,1120 780,1120 1100,1180 L1100,1940 L-20,1940 Z" fill="#14121a" stroke="#000" strokeWidth="6" />
    <g transform={`translate(${volante === "izq" ? 320 : 760} 1270) rotate(${Math.sin(frame * 0.05) * 4})`}>
      <ellipse rx="210" ry="120" fill="none" stroke="#050507" strokeWidth="34" />
      <path d="M-200,0 L200,0 M0,0 L0,110" stroke="#050507" strokeWidth="26" />
      <circle r="40" fill="#2a2834" />
    </g>
    <path d="M500,1220 L580,1220 L570,1260 L510,1260 Z" fill="#c9b04a" />
  </g>
);

const Paloma: React.FC<{ x: number; y: number; vuela: number }> = ({ x, y, vuela }) => (
  <g transform={`translate(${x} ${y - vuela * 300})`}>
    <ellipse rx="34" ry="22" fill="#d8d4dc" stroke="#000" strokeWidth="3" />
    <circle cx="30" cy="-20" r="14" fill="#d8d4dc" stroke="#000" strokeWidth="3" />
    <path d="M42,-20 L54,-16 L42,-12 Z" fill="#c8842a" />
    {vuela > 0 && <path d={`M-10,-10 L-40,${-50 + Math.sin(vuela * 40) * 20} L20,-14 Z`} fill="#c8c4cc" stroke="#000" strokeWidth="3" />}
  </g>
);

const CocheGuardia: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <path d="M-300,-40 L-300,-160 L-160,-170 L-100,-250 L140,-250 L200,-170 L300,-150 L300,-40 Z" fill="#f4efe0" stroke="#000" strokeWidth="6" />
    <rect x="-300" y="-120" width="600" height="36" fill="#3a6a3a" />
    <rect x="-40" y="-290" width="80" height="40" rx="8" fill={Math.floor(frame / 6) % 2 ? "#3a7aff" : "#1a2a6a"} stroke="#000" strokeWidth="4" />
    {[-180, 180].map((x) => <circle key={x} cx={x} cy="-30" r="55" fill="#141418" stroke="#000" strokeWidth="5" />)}
  </g>
);

// 1. El acuerdo
export const Acuerdo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const niega = entre(g, 179, 240) ? Math.sin(frame * 0.5) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="acuerdo21">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <g transform="translate(320 1720) scale(0.85)"><Fermin cierre={cierreAuto(frame, 0.45, 2)} mx={20} habla={entre(g, 50, 170) ? 1 : 0} /></g>
          <g transform="translate(760 1720)"><Mama niega={niega} /></g>
          <Cartel x={540} y={300} w={500} k={aparece(g, 302)} texto="parking vacío" fs={50} />
          <Cartel x={540} y={460} w={400} k={aparece(g, 359)} texto="domingo" fs={50} r={2} />
          <Cartel x={540} y={620} w={600} k={aparece(g, 406)} texto="el coche de Fermín" fs={50} />
          <Nota x={760} y={880} k={entre(g, 179, 300) ? aparece(g, 179) : 0} fs={60}>no.</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. El coche fúnebre y las normas
export const Funebre: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tacha = interpolate(g, [872, 885], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="funebre21">
        <g transform={camara(frame, [[0, 540, 1300, 1.25], [45, 540, 1150, 1.02], [dur, 540, 1100, 1.06]])}>
          <Cielo dia suelo="#4a4a52" />
          {[100, 400, 700, 1000].map((x) => <rect key={x} x={x} y="1700" width="20" height="200" fill="#e9e4d4" />)}
          <g transform="translate(540 1680) scale(0.95)"><CocheFunebre /></g>
          <g transform="translate(960 1680) scale(0.6)"><Fermin cierre={0.45} mx={-20} habla={entre(g, 533, 700) ? 1 : 0} /></g>
          <Senal x={250} y={480} k={aparece(g, 621)}>
            <text y="26" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1424">{g >= 679 ? "20" : "?"}</text>
          </Senal>
          <Senal x={540} y={480} k={aparece(g, 725)}>
            <path d="M-60,-20 L-20,-20 L-20,40 L-60,40 Z" fill="#c8142c" />
            <path d="M20,-20 L60,-20 L60,40 L20,40 Z" fill="#1b1424" />
          </Senal>
          <Senal x={830} y={480} k={aparece(g, 783)}>
            <rect x="-60" y="-40" width="120" height="80" rx="10" fill="#6a5a4a" stroke="#000" strokeWidth="4" />
            <circle cx="-25" cy="0" r="20" fill="#1b1424" />
            <path d="M10,-20 L45,-20 M10,0 L45,0 M10,20 L45,20" stroke="#1b1424" strokeWidth="6" />
            {tacha > 0 && <path d={`M-85,-85 L${-85 + 170 * tacha},${-85 + 170 * tacha}`} stroke="#c8142c" strokeWidth="22" strokeLinecap="round" />}
          </Senal>
          <Nota x={830} y={860} k={aparece(g, 783)} fs={30} color="#1b1424">si alguien llora detrás</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Arranqué: la cara adecuada
export const Arranque: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tiembla = g < 960 ? Math.sin(frame * 2) * 3 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="arranque21">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.05]])}>
          <g transform={`translate(0 ${tiembla})`}>
            <Interior frame={frame}
              izquierda={<g><path d="M130,1300 C140,1080 200,1000 320,990 C440,1000 500,1080 510,1300 Z" fill="#4a1f3a" stroke="#000" strokeWidth="6" /><g transform={cabeza(320, 820, 0.85)}><EddaCabeza id="edAr21" cierre={0.55} mx={0} /></g></g>}
              derecha={<g transform="translate(770 2380) scale(1.5)"><Fermin cierre={cierreAuto(frame, 0.45, 3)} mx={-25} habla={entre(g, 975, 1140) ? 1 : 0} /></g>} />
          </g>
          <Nota x={540} y={180} k={entre(g, 922, 970) ? 1 : 0} fs={50}>brrrm.</Nota>
          <Bocadillo x={700} y={540} w={520} k={aparece(g, 1050)} fs={30}>«Por fin, la cara adecuada.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Treinta vueltas al parking
export const Vueltas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = -600 + ((frame * 6) % 2400);
  const vuelta = Math.min(30, 1 + Math.floor(frame / 12));
  const vuela = interpolate(g, [1363, 1400], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="vueltas21">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.06]])}>
          <Cielo dia suelo="#4a4a52" />
          {[100, 400, 700, 1000].map((xx) => <rect key={xx} x={xx} y="1700" width="20" height="200" fill="#e9e4d4" />)}
          <Cartel x={540} y={300} w={460} k={1} texto={`vuelta ${vuelta}`} fs={60} />
          {g >= 1363 && [0, 1, 2, 3].map((i) => <Paloma key={i} x={300 + i * 160} y={1640} vuela={Math.max(0, vuela - i * 0.1)} />)}
          <g transform={`translate(${x} 1680) scale(0.7)`}><CocheFunebre rueda={frame * 4} /></g>
          <Nota x={200} y={560} k={aparece(g, 1220)} color="#1b1424">sin música</Nota>
          <Nota x={540} y={620} k={aparece(g, 1271)} color="#1b1424">sin prisa</Nota>
          <Nota x={860} y={560} k={aparece(g, 1313)} color="#1b1424">sin hablar</Nota>
          <Bocadillo x={540} y={900} w={460} k={aparece(g, 1457)}>«Tienes un don.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. La carretera de atrás
export const Carretera: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const guardia = aparece(g, 1783, 15);
  return (
    <AbsoluteFill>
      <Lienzo id="carretera21">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.08]])}>
          <rect width="1080" height="1920" fill="#c8a88a" />
          <rect y="900" width="1080" height="1020" fill="#6a7a4a" />
          <path d="M440,900 L640,900 L1100,1920 L-20,1920 Z" fill="#3a3a3e" />
          {[0, 1, 2, 3].map((i) => {
            const t = ((frame * 0.01 + i * 0.25) % 1);
            return <rect key={i} x={540 - 6 - t * 20} y={900 + t * t * 1000} width={12 + t * 40} height={20 + t * 120} fill="#e9e4d4" />;
          })}
          <Cartel x={800} y={760} w={300} k={aparece(g, 1568)} texto="GASOLINERA" fs={36} fondo="#e8445a" color="#fff" r={0} h={80} />
          <Nota x={540} y={500} k={entre(g, 1710, 1783) ? aparece(g, 1710) : 0} color="#1b1424" fs={50}>(nadie)</Nota>
          {guardia > 0 && <g transform={`translate(560 ${1040 + guardia * 60}) scale(${0.3 + guardia * 0.25})`}><CocheGuardia frame={frame} /></g>}
          <g transform="translate(540 2100) scale(1.2)">
            <path d="M-460,-200 C-300,-260 300,-260 460,-200 L460,0 L-460,0 Z" fill="#0d0c12" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El control
export const Control: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [1850, 1980], [-500, 330], { ...clamp, easing: (t) => 1 - (1 - t) ** 4 });
  const ventanilla = interpolate(g, [2022, 2070], [0, 1], clamp);
  const mira = g >= 2254 ? -1 : g >= 2184 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="control21">
        <g transform={camara(frame, [[0, 540, 1250, 1.0], [300, 540, 1250, 1.0], [320, 560, 1250, 1.35], [dur, 560, 1250, 1.4]])}>
          <Cielo dia suelo="#3a3a3e" />
          <rect y="1500" width="1080" height="160" fill="#6a7a4a" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 90},1700 L${730 + i * 90},1600 L${760 + i * 90},1700 Z`} fill="#f27a2a" stroke="#000" strokeWidth="4" />)}
          <g transform="translate(960 1480) scale(0.45)"><CocheGuardia frame={frame} /></g>
          <g transform={`translate(${x} 1780) scale(0.75)`}>
            <CocheFunebre rueda={x * 0.5} ventanilla={ventanilla}
              conductor={<g transform={cabeza(100, -215, 0.17)}><EddaCabeza id="edCo21" cierre={g >= 2090 ? 0.6 : 0.5} mx={20} /></g>} />
          </g>
          <g transform="translate(830 1720) scale(0.72)">
            <g transform={`scale(${mira === 1 ? -1 : 1} 1)`}>
              <Guardia frame={frame} brazos={entre(g, 1901, 1990) ? "arriba" : "abajo"} cierre={mira === -1 ? 0.1 : undefined} boca={mira === -1 ? "o" : "linea"} />
            </g>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. ¿Lleva usted a alguien? — Hoy no.
export const Pregunta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cae = interpolate(g, [2477, 2510], [0, 1], { ...clamp, easing: (t) => t * t });
  const atras = interpolate(g, [2543, 2565], [0, 1], clamp);
  const susto = g >= 2449;
  return (
    <AbsoluteFill>
      <Lienzo id="pregunta21">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <Cielo dia suelo="#3a3a3e" />
          <rect x="-20" y="700" width="600" height="1300" fill="#0d0c12" stroke="#000" strokeWidth="8" />
          <rect x="40" y="760" width="480" height="420" fill="#2a2834" stroke="#000" strokeWidth="6" />
          <g transform={cabeza(280, 980, 0.6)}><EddaCabeza id="edPr21" cierre={0.55} mx={30} /></g>
          <rect x="40" y="1140" width="480" height="40" fill="#0d0c12" />
          <g transform={`translate(${820 + atras * 140} ${1900 + atras * 30}) scale(1.25)`}>
            <Guardia frame={frame} boca={susto ? (g >= 2645 ? "nervios" : "o") : "linea"} cierre={susto ? 0 : undefined} brazos={g < 2477 ? "papel" : "abajo"} />
          </g>
          {cae > 0 && (
            <g transform={`translate(${820 + cae * 40} ${1250 + cae * 600}) rotate(${cae * 120})`}>
              <rect x="-60" y="-80" width="120" height="160" fill="#f4efe0" stroke="#000" strokeWidth="4" />
            </g>
          )}
          {susto && [0, 1, 2].map((i) => <ellipse key={i} cx={760 + i * 70} cy={720 + ((frame * 4 + i * 30) % 80)} rx="10" ry="16" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}
          <Bocadillo x={720} y={420} w={560} k={entre(g, 2352, 2449) ? aparece(g, 2352) : 0}>«¿Lleva usted a alguien?»</Bocadillo>
          <Bocadillo x={300} y={560} w={300} k={entre(g, 2449, 2645) ? aparece(g, 2449) : 0} oscuro>«Hoy no.»</Bocadillo>
          <Bocadillo x={720} y={420} w={520} k={entre(g, 2645, 2717) ? aparece(g, 2645) : 0}>«¡Circulen, circulen!»</Bocadillo>
          <Cartel x={540} y={360} w={380} k={g >= 2717 ? aparece(g, 2717) : 0} texto="CARNET" fs={56} />
          {g >= 2831 && <path d="M380,300 L700,420 M700,300 L380,420" stroke="#c8142c" strokeWidth="20" strokeLinecap="round" />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Fermín conduce de vuelta
export const Vuelta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="vuelta21">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <Interior frame={frame} volante="der"
            izquierda={<g><path d="M130,1300 C140,1080 200,1000 320,990 C440,1000 500,1080 510,1300 Z" fill="#4a1f3a" stroke="#000" strokeWidth="6" /><g transform={cabeza(320, 820, 0.85)}><EddaCabeza id="edVu21" cierre={0.5} mx={-10} /></g></g>}
            derecha={<g transform="translate(760 2380) scale(1.5)"><Fermin cierre={cierreAuto(frame, 0.45, 5)} mx={-20} habla={entre(g, 2933, 3100) ? 1 : 0} /></g>} />
          <Cartel x={540} y={160} w={760} k={aparece(g, 3016)} texto="nunca se le hace esperar" fs={44} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Fermín duerme en el sofá
export const Sofa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const castigo = g >= 3363;
  return (
    <AbsoluteFill>
      <Lienzo id="sofa21">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          {!castigo ? (
            <g>
              <g transform="translate(220 1720)"><Mama sonrisa={g < 3272 ? 1 : 0} susto={g >= 3272 ? 1 : 0} /></g>
              <g transform="translate(540 1720) scale(0.8)"><Fermin cierre={g >= 3272 ? 0.1 : 0.45} mx={-20} habla={entre(g, 3211, 3260) ? 1 : 0} /></g>
              <g transform="translate(860 1720) scale(0.7)"><EddaCuerpo id="edSo21" brazos="juntas" cierre={0.5} mx={-30} /></g>
              <Bocadillo x={540} y={460} w={360} k={entre(g, 3211, 3272) ? aparece(g, 3211) : 0}>«Bien.»</Bocadillo>
              <Bocadillo x={720} y={620} w={600} k={aparece(g, 3272)} fs={30} oscuro>«Nos paró la Guardia Civil.»</Bocadillo>
            </g>
          ) : (
            <g>
              <g transform="translate(560 1830) scale(0.8)"><Fermin cierre={0.7} mx={0} /></g>
              <path d="M150,1300 L930,1300 L960,1680 L120,1680 Z" fill="#5c1628" stroke="#000" strokeWidth="7" />
              <path d="M100,1400 L250,1400 L250,1700 L100,1700 Z M830,1400 L980,1400 L980,1700 L830,1700 Z" fill="#4a1020" stroke="#000" strokeWidth="6" />
              <path d="M380,1150 C420,1120 700,1120 740,1150 L760,1400 L360,1400 Z" fill="#8a7a9a" stroke="#000" strokeWidth="5" />
              <Nota x={540} y={500} k={aparece(g, 3363)} fs={56}>exiliado</Nota>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes, el copiloto
export const Copiloto: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="copiloto21">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 700, 1000, 1.25]])}>
          <Interior frame={frame} noche
            izquierda={<g><path d="M130,1300 C140,1080 200,1000 320,990 C440,1000 500,1080 510,1300 Z" fill="#4a1f3a" stroke="#000" strokeWidth="6" /><g transform={cabeza(320, 820, 0.85)}><EddaCabeza id="edCp21" cierre={0.5} mx={20} /></g></g>}
            derecha={<g>
              <path d="M600,700 C620,600 920,600 940,700 L960,1200 L580,1200 Z" fill="#2a2234" stroke="#000" strokeWidth="6" />
              <g transform="translate(770 1050) scale(0.9)"><CajaLunes abierta /></g>
              <path d="M600,800 L940,1150" stroke="#3a3a3e" strokeWidth="26" />
            </g>} />
          <Nota x={770} y={620} k={aparece(g, 3523)} fs={36}>(en su caja)</Nota>
          <Cartel x={540} y={420} w={640} k={aparece(g, 3571)} texto="«frena» — nunca" fs={50} fondo={PALETA.noche} color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { fuenteMano };
