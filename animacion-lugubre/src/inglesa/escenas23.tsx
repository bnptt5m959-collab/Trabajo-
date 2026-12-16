import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Cuervo, Lapida } from "../cita/escenas2";
import { Ataud, Bocadillo, Cartel, Cielo, Cuarto, Emily, Nota, aparece, entre } from "../serie2/piezas";

const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;
const E = 0.52; // escala de Emily

const Senora: React.FC<{ frame: number; i: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; cierre?: number }> = ({ frame, i, boca = "linea", cierre }) => (
  <Adulto id={`senora23${i}`} frame={frame} ropa="#1b1424" pantalon="#1b1424" boca={boca} cierre={cierre}
    pelo={<g><path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#c8c4cc" stroke="#000" strokeWidth="5" /><circle cx="0" cy="-125" r="38" fill="#c8c4cc" stroke="#000" strokeWidth="5" /></g>}
    extra={<path d="M-110,-40 C-110,-160 110,-160 110,-40 C120,40 90,120 60,140 L-60,140 C-90,120 -120,40 -110,-40 Z" fill="none" stroke="#1b1424" strokeWidth="14" opacity="0.8" />} />
);

const Portatil: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x="-400" y="-300" width="800" height="520" rx="20" fill="#2a2834" stroke="#000" strokeWidth="8" />
    <rect x="-370" y="-270" width="740" height="460" fill="#f4efe0" />
    <path d="M-460,220 L460,220 L500,280 L-500,280 Z" fill="#3a3844" stroke="#000" strokeWidth="6" />
    {children}
  </g>
);

const Bandera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-90" y="-60" width="180" height="120" fill="#1a3a8a" stroke="#000" strokeWidth="4" />
    <path d="M-90,-60 L90,60 M90,-60 L-90,60" stroke="#fff" strokeWidth="20" />
    <path d="M0,-60 L0,60 M-90,0 L90,0" stroke="#fff" strokeWidth="30" />
    <path d="M0,-60 L0,60 M-90,0 L90,0" stroke="#c8142c" strokeWidth="16" />
  </g>
);

// 1. Llega Emily
export const LlegaEmily: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const brilla = g >= 256 && g < 320;
  return (
    <AbsoluteFill>
      <Lienzo id="llega23">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <Bandera x={540} y={420} s={aparece(g, 150)} />
          <g transform="translate(180 1720)"><Mama sonrisa={1} /></g>
          <g transform={`translate(480 1720) scale(${E})`}><Emily frame={frame} brazos={entre(g, 100, 180) ? "arriba" : "abajo"} /></g>
          {brilla && [[-60, -400], [60, -380], [0, -470]].map(([x, y], i) => (
            <path key={i} transform={`translate(${480 + x} ${1720 + y + -300}) scale(${0.7 + 0.4 * Math.abs(Math.sin(frame * 0.3 + i))})`} d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5 Z" fill="#fff6a8" />
          ))}
          <g transform="translate(560 1720) scale(1)"><rect x="40" y="-160" width="120" height="160" rx="10" fill="#3a6aaa" stroke="#000" strokeWidth="5" /><Bandera x={100} y={-80} s={0.4} /></g>
          <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edLl23" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Nota x={480} y={1150} k={aparece(g, 256)} fs={34} color="#e9e4d4">(sonrisa de serie)</Nota>
          <Bocadillo x={300} y={720} w={520} k={aparece(g, 320)} fs={30}>«¡Lo más típico de España!»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. El cementerio: nichos, «like a hotel», sin recepción
export const Nichos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const apila = g >= 640;
  const tacha = interpolate(g, [870, 885], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="nichos23">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cielo dia suelo="#8a8070" />
          <rect x="60" y="440" width="960" height="1220" fill="#d8d0c0" stroke="#000" strokeWidth="8" />
          {Array.from({ length: 20 }).map((_, i) => {
            const x = 100 + (i % 4) * 230;
            const y = 480 + Math.floor(i / 4) * 230;
            const k = apila ? 1 : g >= 539 ? (i < 4 ? 1 : 0.3) : 0.3;
            return <rect key={i} x={x} y={y} width="200" height="200" fill="#8a8494" stroke="#000" strokeWidth="5" opacity={k} />;
          })}
          {g >= 587 && !apila && <Cartel x={540} y={340} w={520} k={aparece(g, 587)} texto="Inglaterra: suelo" fs={44} />}
          {apila && <Cartel x={540} y={340} w={400} k={aparece(g, 640)} texto="España: apilar" fs={44} />}
          <g transform={`translate(330 1760) scale(${E})`}><Emily frame={frame} boca={entre(g, 763, 863) ? "o" : "sonrisa"} brazos={entre(g, 763, 863) ? "arriba" : "abajo"} /></g>
          <g transform="translate(760 1760) scale(0.62)"><EddaCuerpo id="edNi23" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Bocadillo x={330} y={1180} w={360} k={entre(g, 763, 863) ? aparece(g, 763) : 0}>«Like a hotel!»</Bocadillo>
          {g >= 863 && (
            <g transform={`translate(640 1180) scale(${aparece(g, 863)})`}>
              <rect x="-200" y="-60" width="400" height="110" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <text y="18" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#1b1424">RECEPCIÓN</text>
              {tacha > 0 && <path d={`M-200,40 L${-200 + 400 * tacha},-40`} stroke="#c8142c" strokeWidth="14" />}
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Misa de siete
export const Misa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const giran = g >= 1000;
  return (
    <AbsoluteFill>
      <Lienzo id="misa23">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#3a3040" />
          <path d="M340,200 L340,700 C340,500 740,500 740,700 L740,200 Z" fill="#6a4a8a" opacity="0.4" />
          <path d="M540,520 C440,520 380,600 380,700 L700,700 C700,600 640,520 540,520 Z" fill="#c9b04a" opacity="0.25" />
          <Cartel x={860} y={240} w={180} k={1} texto="7:00" fs={50} fondo="#1b1424" color="#e9e4d4" r={0} h={90} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${260 + i * 280} 1300) scale(0.7)`}>
              <g transform={giran ? "scale(-1 1)" : ""}><Senora frame={frame} i={i} cierre={giran ? 0 : undefined} boca={giran ? "o" : "linea"} /></g>
            </g>
          ))}
          <rect x="-20" y="1260" width="1120" height="70" fill="#5a3a22" stroke="#000" strokeWidth="6" />
          <g transform={`translate(330 1800) scale(${E})`}><Emily frame={frame} boca="nervios" /></g>
          <g transform="translate(720 1800) scale(0.62)"><EddaCuerpo id="edMi23" brazos="juntas" cierre={0.5} mx={-20} /></g>
          <rect x="-20" y="1740" width="1120" height="70" fill="#5a3a22" stroke="#000" strokeWidth="6" />
          <Nota x={330} y={1200} k={entre(g, 1000, 1127) ? aparece(g, 1000) : 0} fs={40}>¿un fantasma?</Nota>
          <Bocadillo x={600} y={700} w={420} k={aparece(g, 1127)}>«¡Hola, Edda!»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Los toros: no. El toro no se apuntó.
export const Toros: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 1342 ? 0 : g < 1538 ? 1 : 2;
  return (
    <AbsoluteFill>
      <Lienzo id="toros23">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          {fase === 0 && (
            <g>
              <Cartel x={540} y={480} w={480} k={aparece(g, 1192)} texto="¿LOS TOROS?" fs={64} h={150} fondo="#f2c23a" />
              <g transform="translate(220 1720)"><Mama sonrisa={1} /></g>
              <g transform="translate(700 1720) scale(0.75)"><EddaCuerpo id="edTo23" brazos="juntas" cierre={0.5} mx={-30} /></g>
              <Bocadillo x={700} y={900} w={240} k={aparece(g, 1285)} oscuro>«No.»</Bocadillo>
            </g>
          )}
          {fase === 1 && (
            <g>
              <Cartel x={540} y={360} w={760} k={aparece(g, 1342)} texto="funerales de toreros: sí" fs={50} fondo="#1b1424" color="#e9e4d4" />
              <g transform="translate(540 1200)"><Ataud /></g>
              <g transform="translate(540 1010)">
                <path d="M-120,0 C-120,-90 120,-90 120,0 Z" fill="#0d0c12" stroke="#000" strokeWidth="5" />
                <circle cx="-120" cy="-10" r="34" fill="#0d0c12" stroke="#000" strokeWidth="5" />
                <circle cx="120" cy="-10" r="34" fill="#0d0c12" stroke="#000" strokeWidth="5" />
              </g>
              <Cartel x={540} y={1500} w={560} k={aparece(g, 1459)} texto="de toros: no" fs={50} />
            </g>
          )}
          {fase === 2 && (
            <g>
              <g transform={`translate(540 780) rotate(-2) scale(${aparece(g, 1538)})`}>
                <rect x="-330" y="-300" width="660" height="560" fill="#f4efe0" stroke="#000" strokeWidth="6" />
                <text y="-200" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">INSCRIPCIÓN</text>
                {["torero", "toro"].map((t, i) => (
                  <g key={t} transform={`translate(-220 ${-60 + i * 150})`}>
                    <rect x="-40" y="-40" width="80" height="80" fill="#fff" stroke="#000" strokeWidth="5" />
                    {i === 0 && <path d="M-25,0 L-5,25 L30,-30" stroke="#1b1424" strokeWidth="10" fill="none" />}
                    <text x="80" y="18" fontFamily={fuenteMano} fontSize="48" fill="#1b1424">{t}</text>
                  </g>
                ))}
              </g>
              <g transform={`translate(330 1760) scale(${E})`}><Emily frame={frame} boca={g >= 1594 ? "linea" : "sonrisa"} /></g>
              <g transform="translate(760 1760) scale(0.62)"><EddaCuerpo id="edTo23b" brazos="juntas" cierre={0.5} mx={-30} /></g>
              <Nota x={540} y={1130} k={entre(g, 1594, 1699) ? aparece(g, 1594) : 0} fs={44}>de acuerdo.</Nota>
              <Cartel x={540} y={1120} w={460} k={aparece(g, 1699)} texto="primera vez" fs={44} fondo="#1b1424" color="#c9b04a" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. La funeraria: «very comfortable»
export const Comoda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tumbada = g >= 1850;
  const flash = entre(g, 1930, 1936);
  const llora = g >= 2064;
  return (
    <AbsoluteFill>
      <Lienzo id="comoda23">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#2a2234" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#1b1424" />
          <g transform="translate(820 1700) scale(0.8)"><Fermin cierre={llora ? 0.6 : 0.45} mx={-30} habla={entre(g, 1744, 1840) ? 1 : 0} /></g>
          {llora && [0, 1].map((i) => <ellipse key={i} cx={800 + i * 40} cy={950 + ((frame * 5 + i * 30) % 90)} rx="9" ry="13" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}
          <g transform="translate(400 1500)">
            <Ataud abierto={tumbada}>
              {tumbada && (
                <g transform="translate(170 -135) rotate(-90) scale(0.5)">
                  <Emily frame={frame} boca={g >= 2010 ? "sonrisa" : "linea"} cierre={0.4} brazos="papel" />
                </g>
              )}
            </Ataud>
          </g>
          {!tumbada && <g transform={`translate(400 1720) scale(${E})`}><Emily frame={frame} /></g>}
          {flash && <rect width="1080" height="1920" fill="#fff" opacity="0.7" />}
          <Bocadillo x={400} y={1050} w={480} k={entre(g, 2010, 2132) ? aparece(g, 2010) : 0}>«Very comfortable.»</Bocadillo>
          <Cartel x={540} y={480} w={700} k={aparece(g, 2132)} texto="nadie se lo había dicho" fs={44} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El viernes: sonríe solo cuando quiere
export const Viernes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sonrie = entre(g, 2330, 2360);
  return (
    <AbsoluteFill>
      <Lienzo id="viernes23">
        <g transform={camara(frame, [[0, 540, 900, 1.3], [dur, 540, 900, 1.4]])}>
          <Cuarto />
          <g transform="translate(540 1900) scale(1.1)"><Emily frame={frame} boca={sonrie ? "sonrisa" : "linea"} cierre={0.4} /></g>
          <Nota x={540} y={560} k={aparece(g, 2298)} fs={40}>sonrisa: bajo demanda</Nota>
          <Cartel x={540} y={1450} w={360} k={aparece(g, 2392)} texto="un avance" fs={50} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Se va con uñas negras y una postal
export const Sabado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const postal = aparece(g, 2573);
  return (
    <AbsoluteFill>
      <Lienzo id="sabado23">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <rect width="1080" height="1920" fill="#8a9aa8" />
          <g transform="translate(540 1100) rotate(-10)">
            <path d="M-120,500 L-100,40 C-100,-40 100,-40 100,40 L120,500 Z" fill="#3a6aaa" stroke="#000" strokeWidth="6" />
            {[-75, -25, 25, 75].map((x, i) => (
              <g key={x}>
                <rect x={x - 22} y={-260 - (i === 0 || i === 3 ? 0 : 40)} width="44" height={280 + (i === 0 || i === 3 ? 0 : 40)} rx="22" fill="#f6dcc8" stroke="#000" strokeWidth="5" />
                <rect x={x - 16} y={-252 - (i === 0 || i === 3 ? 0 : 40)} width="32" height="40" rx="14" fill={g >= 2497 ? "#0d0c12" : "#f29ab8"} />
              </g>
            ))}
            <rect x="-110" y="-30" width="220" height="200" rx="60" fill="#f6dcc8" stroke="#000" strokeWidth="6" />
          </g>
          {postal > 0 && (
            <g transform={`translate(540 520) rotate(4) scale(${postal})`}>
              <rect x="-260" y="-170" width="520" height="340" fill="#c8c0b0" stroke="#000" strokeWidth="6" />
              <Lapida x={-120} y={110} s={0.5} />
              <Lapida x={20} y={110} s={0.6} />
              <Lapida x={160} y={110} s={0.45} />
              <text y="-110" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">Recuerdos del cementerio</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. El email de su madre: why
export const Email: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const n = Math.max(0, Math.floor((g - 2700) / 8));
  return (
    <AbsoluteFill>
      <Lienzo id="email23">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.05]])}>
          <Cuarto />
          <g transform="translate(540 900)">
            <Portatil>
              <text x="-340" y="-210" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">De: Mrs. Brown</text>
              <path d="M-340,-180 L340,-180" stroke="#1b1424" strokeWidth="3" />
              {Array.from({ length: 6 }).map((_, i) => <rect key={i} x="-340" y={-150 + i * 50} width={500 + ((i * 97) % 180)} height="16" rx="8" fill="#c8c0b0" />)}
              {Array.from({ length: Math.min(n, 14) }).map((_, i) => (
                <text key={i} x={-300 + (i * 173) % 600} y={-130 + ((i * 61) % 300)} fontFamily={fuenteTitulo} fontWeight="700" fontSize={44 + (i % 3) * 10} fill="#c8142c">WHY</text>
              ))}
            </Portatil>
          </g>
          <g transform={cabeza(540, 1560, 0.7)}><EddaCabeza id="edEm23" cierre={0.5} mx={0} my={-20} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Londres: niebla y cuervos; mamá dice no; Fermín mira vuelos
export const Londres: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 3211 ? 0 : g < 3284 ? 1 : 2;
  return (
    <AbsoluteFill>
      <Lienzo id="londres23">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          {fase === 0 && (
            <g>
              <rect width="1080" height="1920" fill="#5a6068" />
              {[[200, 1400, 0.9], [520, 1450, 1.1], [850, 1400, 0.8], [360, 1200, 0.6], [700, 1200, 0.7]].map(([x, y, s], i) => <Lapida key={i} x={x} y={y} s={s} />)}
              <rect x="-20" y="1400" width="1120" height="540" fill="#3a3e44" />
              {[0, 1, 2].map((i) => <ellipse key={i} cx={(frame * (2 + i) + i * 400) % 1400 - 200} cy={1000 + i * 180} rx="420" ry="70" fill="#c8ccd4" opacity="0.35" />)}
              {g >= 3093 && [[220, 1050], [560, 1010], [860, 1080]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - 300}) scale(1.6)`}><Cuervo graznido={Math.abs(Math.sin(frame * 0.2 + i)) > 0.9 ? 1 : 0} /></g>)}
              <Cartel x={540} y={360} w={420} k={aparece(g, 2990)} texto="LONDRES" fs={70} fondo="#1a3a8a" color="#fff" />
              <Cartel x={540} y={540} w={540} k={aparece(g, 3149)} texto="¿en verano?" fs={50} r={2} />
            </g>
          )}
          {fase === 1 && (
            <g>
              <Cuarto />
              <g transform="translate(540 1720) scale(1.1)"><Mama niega={Math.sin(frame * 0.5)} /></g>
              <Bocadillo x={540} y={600} w={260} k={aparece(g, 3211)}>«No.»</Bocadillo>
            </g>
          )}
          {fase === 2 && (
            <g>
              <Cuarto />
              <g transform="translate(540 880) scale(0.85)">
                <Portatil>
                  <text y="-160" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">VUELOS · LONDRES</text>
                  {[0, 1, 2].map((i) => <rect key={i} x="-320" y={-100 + i * 90} width="640" height="70" rx="12" fill="#dfe8f4" stroke="#000" strokeWidth="3" />)}
                </Portatil>
              </g>
              <g transform="translate(540 2550) scale(1.2)"><Fermin cierre={0.35} mx={0} /></g>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Goodbye, Lunes
export const Goodbye: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const vaciaEmily = g >= 3461;
  return (
    <AbsoluteFill>
      <Lienzo id="goodbye23">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1200, 1.3]])}>
          <Cuarto />
          <rect x="300" y="1300" width="480" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
          <g transform="translate(540 1210) scale(0.8)"><CajaLunes abierta /></g>
          {!vaciaEmily && <g transform={`translate(230 1720) scale(${E})`}><Emily frame={frame} brazos="arriba" /></g>}
          <Bocadillo x={260} y={900} w={340} k={entre(g, 3380, 3461) ? aparece(g, 3380) : 0}>«Goodbye!»</Bocadillo>
          <Nota x={540} y={1040} k={entre(g, 3461, 3573) ? aparece(g, 3461) : 0} fs={36}>…</Nota>
          <Cartel x={540} y={760} w={420} k={aparece(g, 3573)} texto="Lunes se queda" fs={48} fondo={PALETA.noche} color="#e9e4d4" />
          <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edGo23" brazos="juntas" cierre={cierreAuto(frame, 0.5, 3)} mx={-30} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
