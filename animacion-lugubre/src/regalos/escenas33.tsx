import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Remedios } from "../abuela/escenas8";
import { Cuervo } from "../cita/escenas2";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Arbol, Baron, Regalo, cabeza } from "../serie3/piezas3";

const luz = (frame: number, i = 0) => 0.85 + 0.15 * Math.sin(frame * 0.3 + i);

const Reloj: React.FC<{ x: number; y: number; hora: number; texto: string }> = ({ x, y, hora, texto }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="90" fill="#efe8d8" stroke="#000" strokeWidth="7" />
    <path d="M0,0 L0,-45" stroke="#000" strokeWidth="8" transform={`rotate(${hora * 30})`} />
    <path d="M0,0 L0,-70" stroke="#000" strokeWidth="5" />
    <text y="150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#e9e4d4">{texto}</text>
  </g>
);

const Jersey: React.FC<{ s?: number; espalda?: boolean }> = ({ s = 1, espalda = false }) => (
  <g transform={`scale(${s})`}>
    <path d="M-150,-200 L-60,-230 C-30,-200 30,-200 60,-230 L150,-200 L230,-40 L170,0 L130,-90 L130,150 L-130,150 L-130,-90 L-170,0 L-230,-40 Z" fill="#f6a6c8" stroke="#000" strokeWidth="6" />
    {!espalda && (
      <g transform="translate(0 -10)">
        <path d="M-40,-80 L-70,-140 M-55,-110 L-85,-115 M40,-80 L70,-140 M55,-110 L85,-115" stroke="#6a3a1a" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="0" cy="-30" rx="55" ry="60" fill="#a0683a" stroke="#000" strokeWidth="5" />
        <circle cx="-20" cy="-45" r="7" fill="#1b1424" />
        <circle cx="20" cy="-45" r="7" fill="#1b1424" />
        <circle cx="0" cy="5" r="16" fill="#e8142c" stroke="#000" strokeWidth="3" />
        <path d="M-25,20 C-10,40 10,40 25,20" stroke="#1b1424" strokeWidth="5" fill="none" />
      </g>
    )}
  </g>
);

const Bombones: React.FC<{ quedan: number }> = ({ quedan }) => (
  <g>
    <path d="M-150,-30 L150,-30 L130,30 L-130,30 Z" fill="#c8142c" stroke="#000" strokeWidth="5" />
    {Array.from({ length: 8 }).map((_, i) => i < quedan && <circle key={i} cx={-105 + (i % 4) * 70} cy={-10 + Math.floor(i / 4) * 0} r="20" fill={i % 2 ? "#5a3018" : "#8a5a2a"} stroke="#000" strokeWidth="3" transform={`translate(0 ${Math.floor(i / 4) * 0}) translate(${Math.floor(i / 4) * 30} ${Math.floor(i / 4) * -26})`} />)}
  </g>
);

const Pluma: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = "#141218" }) => (
  <g transform={`scale(${s})`}>
    <rect x="-200" y="-22" width="330" height="44" rx="20" fill={color} stroke="#000" strokeWidth="4" />
    <rect x="-80" y="-24" width="16" height="48" fill="#c9b04a" />
    <path d="M130,-18 L220,0 L130,18 Z" fill="#c9b04a" stroke="#000" strokeWidth="4" />
    <path d="M150,0 L210,0" stroke="#000" strokeWidth="3" />
  </g>
);

const PlumaCuervo: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-160,40 C-60,-20 60,-60 170,-50 C80,-10 -40,30 -160,40 Z" fill="#0b0a10" stroke="#3a3448" strokeWidth="4" />
    <path d="M-160,40 C-40,0 80,-30 170,-50" stroke="#5a5468" strokeWidth="3" fill="none" />
  </g>
);

const Armario: React.FC<{ children?: React.ReactNode; abierto?: boolean }> = ({ children, abierto = true }) => (
  <g>
    <rect x="200" y="500" width="680" height="1150" fill="#3a2418" stroke="#000" strokeWidth="8" />
    <rect x="230" y="530" width="620" height="1090" fill={abierto ? "#141018" : "#4a3020"} />
    {abierto && children}
    {!abierto && <path d="M540,530 L540,1620" stroke="#000" strokeWidth="6" />}
  </g>
);

const Salon: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <Cuarto />
    <g transform="translate(260 1660)"><Arbol frame={frame} s={1.1} /></g>
  </g>
);

// 1. Mañana de Navidad: Mamá nos despertó a las ocho; yo estaba despierta desde las tres. Pensando.
export const Despierta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tres = g >= 254;
  return (
    <AbsoluteFill>
      <Lienzo id="despierta33">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.08]])}>
          <Cuarto />
          <g transform="translate(540 1380)">
            <rect x="-340" y="-40" width="680" height="90" fill="#3a2418" stroke="#000" strokeWidth="5" />
            <rect x="-360" y="-220" width="40" height="300" fill="#2a1a10" stroke="#000" strokeWidth="5" />
            <rect x="320" y="-160" width="40" height="240" fill="#2a1a10" stroke="#000" strokeWidth="5" />
            <path d="M-300,-40 L320,-40 L320,40 L-300,40 Z" fill="#3a2a4a" stroke="#000" strokeWidth="4" />
          </g>
          <g transform={cabeza(330, 1120, 0.9)}><EddaCabeza id="cabDe33" cierre={0} mx={20} /></g>
          <Reloj x={800} y={520} hora={tres ? 3 : 8} texto={tres ? "3:00" : "8:00"} />
          <Cartel x={340} y={330} w={560} k={aparece(g, 55)} texto="MAÑANA DE NAVIDAD" fs={40} fondo="#1b1424" color="#c9b04a" />
          <Nota x={330} y={860} k={aparece(g, 361)} fs={50}>(pensando)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Seis paquetes, cuatro para mí. Mamá no aprende.
export const Paquetes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mios = g >= 497;
  const cols = ["#c8142c", "#2a6a3a", "#c8142c", "#c9b04a", "#2a6a3a", "#4a7ac8"];
  return (
    <AbsoluteFill>
      <Lienzo id="paquetes33">
        <g transform={camara(frame, [[0, 540, 1150, 1.1], [dur, 540, 1200, 1.2]])}>
          <Salon frame={frame} />
          {cols.map((c, i) => (
            <g key={i} transform={`translate(${450 + (i % 3) * 190} ${1660 - Math.floor(i / 3) * 0}) translate(${Math.floor(i / 3) * 90} ${Math.floor(i / 3) * -170})`}>
              <Regalo w={150} h={i % 2 ? 140 : 110} color={c} etiqueta={mios && i < 4 ? "Edda" : undefined} />
            </g>
          ))}
          <Cartel x={540} y={560} w={380} k={aparece(g, 437)} texto="6 PAQUETES" fs={48} />
          <Cartel x={540} y={700} w={460} k={mios ? aparece(g, 497) : 0} texto="4 PARA MÍ" fs={48} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={840} k={aparece(g, 557)} fs={44}>(Mamá no aprende)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. El de Mamá: jersey rosa con reno sonriente; al fondo del armario, mirando a la pared
export const JerseyEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const armario = g >= 843;
  return (
    <AbsoluteFill>
      <Lienzo id="jersey33">
        {!armario ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.1]])}>
            <Cuarto />
            <g transform="translate(230 1730) scale(0.92)"><Mama sonrisa={1} /></g>
            <g transform={`translate(640 ${900 - (1 - aparece(g, 674)) * 60}) scale(${aparece(g, 674)})`}><Jersey s={1.1} /></g>
            <g transform="translate(880 1790) scale(0.75)"><EddaCuerpo id="edJe33" brazos="juntas" cierre={cierreAuto(g, 0.65)} mx={-30} /></g>
            <Nota x={640} y={560} k={aparece(g, 785)} fs={48}>(sonreía)</Nota>
          </g>
        ) : (
          <g>
            <Cuarto />
            <Armario>
              <path d="M260,620 L820,620" stroke="#5a3a22" strokeWidth="10" />
              {[320, 420, 700, 780].map((x) => <path key={x} d={`M${x},620 L${x},650 L${x - 60},700 L${x + 60},700 L${x},650`} stroke="#8a8a8a" strokeWidth="5" fill="none" />)}
              {[300, 420, 680, 790].map((x, i) => <path key={i} d={`M${x - 50},700 L${x + 50},700 L${x + 60},1300 L${x - 60},1300 Z`} fill="#0b0a10" stroke="#2a2434" strokeWidth="4" />)}
              <g transform="translate(560 1450) scale(0.6)"><Jersey espalda /></g>
            </Armario>
            <Nota x={540} y={400} k={aparece(g, 945)} fs={44}>(mirando a la pared)</Nota>
            <Cartel x={540} y={1750} w={760} k={aparece(g, 1005)} texto="QUE PIENSE EN LO QUE HA HECHO" fs={34} fondo="#1b1424" color="#e9e4d4" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. La abuela: bombones para compartir. ¿Con quién? Se quedó pensando. Se comió dos.
export const BombonesEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const quedan = g >= 1459 ? 6 : g >= 1450 ? 7 : 8;
  return (
    <AbsoluteFill>
      <Lienzo id="bombones33">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Salon frame={frame} />
          <g transform="translate(400 1730) scale(0.82)"><Remedios cierre={entre(g, 1367, 1430) ? 0.7 : cierreAuto(g, 0.45, 2)} mx={entre(g, 1367, 1430) ? 30 : 10} sonrisa={g >= 1450 ? 0.5 : 0} /></g>
          <g transform="translate(500 1470) scale(0.65)"><Bombones quedan={quedan} /></g>
          <g transform="translate(860 1790) scale(0.76)"><EddaCuerpo id="edBo33" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={380} y={560} w={500} k={entre(g, 1233, 1300) ? aparece(g, 1233) : 0} fs={32}>«Son para compartir.»</Bocadillo>
          <Bocadillo x={760} y={560} w={380} k={entre(g, 1309, 1367) ? aparece(g, 1309) : 0} fs={36}>«¿Con quién?»</Bocadillo>
          <Nota x={380} y={640} k={entre(g, 1367, 1430) ? aparece(g, 1367) : 0} fs={44}>(pensando)</Nota>
          <Cartel x={540} y={480} w={360} k={g >= 1450 ? aparece(g, 1450) : 0} texto="−2" fs={70} fondo="#c8142c" color="#f4efe0" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Fermín: pluma estilográfica negra, la de las actas de defunción; se quitó el sombrero
export const PlumaEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const gracias = g >= 1842;
  return (
    <AbsoluteFill>
      <Lienzo id="pluma33">
        {!gracias ? (
          <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.06]])}>
            <rect width="1080" height="1920" fill="#1b1424" />
            <g transform="translate(540 1150) rotate(-4)">
              <rect x="-330" y="-230" width="660" height="460" fill="#efe8d8" stroke="#000" strokeWidth="6" opacity={aparece(g, 1674)} />
              <g opacity={aparece(g, 1674)}>
                <text y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">ACTA DE DEFUNCIÓN</text>
                {[0, 1, 2, 3].map((i) => <path key={i} d={`M-260,${-70 + i * 60} L260,${-70 + i * 60}`} stroke="#8a8478" strokeWidth="3" />)}
                <path d="M60,160 C100,120 120,180 160,140 C190,110 200,170 250,150" stroke="#1b1424" strokeWidth="5" fill="none" />
              </g>
            </g>
            <g transform={`translate(540 ${760 - (1 - aparece(g, 1551)) * 80}) rotate(-20) scale(${aparece(g, 1551) * 1.5})`}><Pluma /></g>
            <Cartel x={540} y={360} w={640} k={aparece(g, 1488)} texto="REGALO DE FERMÍN" fs={44} fondo="#efe8d8" color="#1b1424" />
            <Nota x={540} y={1520} k={aparece(g, 1741)} fs={46}>(el mejor regalo)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 600, 1000, 1.12]])}>
            <Salon frame={frame} />
            <g transform="translate(360 1780) scale(0.76)"><EddaCuerpo id="edPl33" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={40} /></g>
            <g transform="translate(780 1800) scale(0.85)"><Fermin cierre={0.4} mx={-40} sombrero={g < 1925} /></g>
            {g >= 1925 && <g transform="translate(900 1300) rotate(20)"><rect x="-40" y="-110" width="80" height="110" fill="#0b0a10" stroke="#000" strokeWidth="4" /><rect x="-70" y="-10" width="140" height="18" fill="#0b0a10" /></g>}
            <Nota x={780} y={720} k={g >= 1987 ? aparece(g, 1987) : 0} fs={44}>(eso es un abrazo)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El cuarto no tenía nombre: una pluma de cuervo. La ventana estaba cerrada.
export const CuervoEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ventana = g >= 2394;
  const abre = interpolate(g, [2150, 2185], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="cuervo33">
        {!ventana ? (
          <g transform={camara(frame, [[0, 540, 1150, 1.3], [dur, 540, 1150, 1.5]])}>
            <Salon frame={frame} />
            <g transform="translate(600 1660)"><Regalo w={170} h={110} color="#141218" lazo="#3a3448" abierto={abre} etiqueta="?" /></g>
            {g >= 2210 && <g transform={`translate(600 ${1540 - aparece(g, 2210) * 160}) rotate(-15)`}><PlumaCuervo s={0.8} /></g>}
            <Cartel x={540} y={760} w={420} k={entre(g, 2069, 2197) ? aparece(g, 2069) : 0} texto="SIN NOMBRE" fs={46} fondo="#efe8d8" color="#1b1424" />
            <Nota x={540} y={900} k={g >= 2284 ? aparece(g, 2284) : 0} fs={46}>(de cuervo)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
            <Cuarto />
            <rect x="520" y="420" width="420" height="560" fill="#9aa8b4" stroke="#3a2418" strokeWidth="20" />
            <path d="M730,420 L730,980 M520,700 L940,700" stroke="#3a2418" strokeWidth="14" />
            <g transform="translate(760 960) scale(1.3)"><Cuervo graznido={0} /></g>
            <rect x="500" y="970" width="460" height="36" fill="#3a2418" stroke="#000" strokeWidth="5" />
            <Cartel x={730} y={330} w={360} k={aparece(g, 2413)} texto="CERRADA" fs={48} fondo="#1b1424" color="#e9e4d4" />
            <g transform="translate(240 1730) scale(0.92)"><Mama niega={g >= 2480 ? Math.sin(frame * 0.3) * 0.5 : 0} /></g>
            <Nota x={260} y={720} k={g >= 2494 ? aparece(g, 2494) : 0} fs={42}>(no pregunta)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Yo también hice regalos: vela de ciprés, pañuelo con iniciales, marco de fotos
export const MisRegalos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const paso = g >= 2900 ? 2 : g >= 2695 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="misregalos33">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Salon frame={frame} />
          <Cartel x={540} y={330} w={560} k={aparece(g, 2531)} texto="MIS REGALOS" fs={52} fondo="#1b1424" color="#c9b04a" />
          {paso === 0 && g >= 2590 && (
            <g>
              <g transform="translate(230 1730) scale(0.9)"><Mama /></g>
              <g transform="translate(600 1350) scale(0.8)"><Vela luz={luz(frame)} alto={200} /></g>
              <Nota x={600} y={980} k={aparece(g, 2645)} fs={42}>olor a ciprés</Nota>
            </g>
          )}
          {paso === 1 && (
            <g>
              <g transform="translate(820 1800) scale(0.82)"><Fermin cierre={0.4} mx={-40} /></g>
              <g transform="translate(470 1150) rotate(-6)">
                <path d="M-170,-120 L170,-120 L170,120 L-170,120 Z" fill="#141218" stroke="#3a3448" strokeWidth="5" />
                <text x="100" y="90" textAnchor="middle" fontFamily={fuenteMano} fontSize="60" fill="#c9b04a">F.</text>
              </g>
              <Nota x={470} y={900} k={g >= 2831 ? aparece(g, 2831) : 0} fs={42}>(para el trabajo)</Nota>
            </g>
          )}
          {paso === 2 && (
            <g>
              <g transform="translate(360 1740) scale(0.8)"><Remedios cierre={cierreAuto(g, 0.5, 3)} mx={20} /></g>
              <g transform="translate(720 1100)">
                <rect x="-130" y="-160" width="260" height="320" fill="#c9b04a" stroke="#000" strokeWidth="6" />
                <rect x="-100" y="-130" width="200" height="260" fill="#efe8d8" />
              </g>
            </g>
          )}
          <g transform="translate(920 1800) scale(0.7)" opacity={paso === 1 ? 0 : 1}><EddaCuerpo id="edMi33" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. ¿Qué foto pongo? La que quieras que salga en tu recordatorio. Se rió. Luego se quedó pensando.
export const Recordatorio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const rie = entre(g, 3156, 3223);
  const piensa = g >= 3223;
  return (
    <AbsoluteFill>
      <Lienzo id="recordatorio33">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [3223 - desde, 500, 1050, 1.08], [dur, 420, 1000, 1.3]])}>
          <Salon frame={frame} />
          <g transform={`translate(400 1740) scale(0.82) translate(0 ${rie ? Math.abs(Math.sin(frame * 0.6)) * -12 : 0})`}><Remedios cierre={rie ? 0.9 : piensa ? 0.6 : cierreAuto(g, 0.5, 4)} mx={piensa ? 30 : 10} sonrisa={rie ? 1 : 0} /></g>
          <g transform="translate(860 1790) scale(0.76)"><EddaCuerpo id="edRe33" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={380} y={560} w={480} k={entre(g, 2993, 3050) ? aparece(g, 2993) : 0} fs={32}>«¿Qué foto pongo?»</Bocadillo>
          <Bocadillo x={600} y={540} w={820} k={entre(g, 3061, 3150) ? aparece(g, 3061) : 0} fs={30}>«La que quieras que salga en tu recordatorio.»</Bocadillo>
          <Nota x={400} y={640} k={rie ? aparece(g, 3156) : 0} fs={48}>(ja, ja, ja)</Nota>
          <Nota x={400} y={640} k={piensa ? aparece(g, 3223) : 0} fs={48}>(pensando)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Barón vino a por su regalo: capa nueva forrada de terciopelo. No se la ha quitado.
export const BaronCapa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const capa = g >= 3385;
  return (
    <AbsoluteFill>
      <Lienzo id="baron33">
        <g transform={camara(frame, [[0, 540, 1150, 1.1], [dur, 600, 1200, 1.25]])}>
          <Salon frame={frame} />
          <g transform="translate(640 1660)"><Baron frame={frame} capa={capa} forro="#5a2a8a" s={1.8} /></g>
          {capa && [0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${560 + i * 40} ${1500 - (i % 2) * 60}) scale(${Math.abs(Math.sin(frame * 0.15 + i))})`} d="M0,-12 L4,-4 L12,0 L4,4 L0,12 L-4,4 L-12,0 L-4,-4 Z" fill="#e8d8f8" />)}
          <Cartel x={640} y={760} w={520} k={capa ? aparece(g, 3416) : 0} texto="TERCIOPELO" fs={50} fondo="#5a2a8a" color="#f4efe0" />
          <Nota x={640} y={900} k={aparece(g, 3478)} fs={44}>(no se la ha quitado)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes no ha recibido nada: ya tiene todo lo que necesita. Una caja. Y a mí.
export const UnaCaja: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const yo = g >= 3754;
  return (
    <AbsoluteFill>
      <Lienzo id="unacaja33">
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [3699 - desde, 460, 1250, 1.3], [3754 - desde, 540, 1100, 1.0], [dur, 560, 1050, 1.08]])}>
          <Salon frame={frame} />
          <g transform="translate(520 1600) scale(0.9)"><CajaLunes abierta /></g>
          <Cartel x={540} y={560} w={400} k={entre(g, 3699, 3754) ? aparece(g, 3699) : 0} texto="UNA CAJA" fs={52} fondo="#1b1424" color="#e9e4d4" />
          {yo && <g transform="translate(830 1790) scale(0.78)"><EddaCuerpo id="edUc33" brazos="juntas" cierre={0.5} mx={-60} /></g>}
          <Cartel x={540} y={560} w={360} k={yo ? aparece(g, 3754) : 0} texto="Y A MÍ" fs={56} fondo="#efe8d8" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
