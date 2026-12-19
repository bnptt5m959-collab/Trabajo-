import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { EddaCabeza, EddaCuerpo, Mama, Polilla, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Bocadillo, Cartel, Nota, aparece, entre } from "../serie2/piezas";
import { Nino, Senor, Senora, cabeza } from "../serie3/piezas3";

type Boca = "o" | "linea" | "sonrisa" | "nervios";

const Clinica: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#dceae8" />
    <rect x="0" y="1100" width="1080" height="550" fill="#c4d8d4" />
    <rect x="-20" y="1650" width="1120" height="300" fill="#9ab0ac" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 100},1650 L${i * 100},1950`} stroke="#8aa09c" strokeWidth="3" />)}
  </g>
);

const Ernesto: React.FC<{ frame: number; boca?: Boca; cierre?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "sonrisa", cierre, brazos = "abajo" }) => (
  <Senor id="ernesto38" frame={frame} ropa="#f4f4f4" pelo="#6a4a2a" boca={boca} cierre={cierre} brazos={brazos}
    extra={<g><circle cx="0" cy="-110" r="34" fill="#d8dce8" stroke="#000" strokeWidth="4" /><circle cx="0" cy="-110" r="14" fill="#9ac8e8" /></g>} />
);

const Sillon: React.FC = () => (
  <g>
    <path d="M-260,-200 L120,-200 L180,-420 L240,-410 L190,-160 L-260,-150 Z" fill="#4a9a9a" stroke="#000" strokeWidth="6" />
    <rect x="-40" y="-150" width="80" height="150" fill="#8a8a8a" stroke="#000" strokeWidth="5" />
    <rect x="-200" y="-20" width="400" height="20" fill="#6a6a6a" stroke="#000" strokeWidth="4" />
  </g>
);

const Lampara: React.FC<{ on: boolean }> = ({ on }) => (
  <g>
    <path d="M0,0 L0,-120 L-180,-120" stroke="#8a8a8a" strokeWidth="12" fill="none" />
    <ellipse cx="-200" cy="-110" rx="70" ry="40" fill={on ? "#fffbe8" : "#c8c8c8"} stroke="#000" strokeWidth="5" />
    {on && <path d="M-240,-90 L-420,300 L-40,300 L-160,-90 Z" fill="#fffbe8" opacity="0.35" />}
  </g>
);

// Diente (centro, ~100 alto)
const Diente: React.FC<{ s?: number; sonrie?: boolean }> = ({ s = 1, sonrie = false }) => (
  <g transform={`scale(${s})`}>
    <path d="M-50,-50 C-60,-90 -10,-80 0,-60 C10,-80 60,-90 50,-50 C46,0 40,40 30,60 C20,70 10,30 0,20 C-10,30 -20,70 -30,60 C-40,40 -46,0 -50,-50 Z" fill="#f8f8f4" stroke="#000" strokeWidth="5" />
    <circle cx="-16" cy="-30" r="6" fill="#1b1424" />
    <circle cx="16" cy="-30" r="6" fill="#1b1424" />
    {sonrie ? <path d="M-22,-10 C-10,8 10,8 22,-10" stroke="#1b1424" strokeWidth="5" fill="none" /> : <path d="M-14,-6 L14,-6" stroke="#1b1424" strokeWidth="5" />}
  </g>
);

// 1. Revisión en el dentista: Mamá nerviosa; yo no; el dentista tampoco. Todavía.
export const Revision: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="revision38">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Clinica />
          <Cartel x={540} y={340} w={560} k={aparece(g, 72)} texto="CLÍNICA DENTAL" fs={50} fondo="#f4f4f4" color="#2a6a6a" />
          <g transform={`translate(${260 + Math.sin(frame * 1.5) * 4} 1740) scale(0.95)`}><Mama /></g>
          <Nota x={260} y={760} k={aparece(g, 165)} fs={44}>(nerviosa)</Nota>
          <g transform="translate(560 1790) scale(0.78)"><EddaCuerpo id="edRe38" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          {g >= 253 && <g transform="translate(880 1800) scale(0.82)"><Ernesto frame={frame} /></g>}
          <Nota x={860} y={1100} k={g >= 325 ? aparece(g, 325) : 0} fs={44}>(todavía)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Sala de espera: un niño llorando; el dolor es pasajero, como todo; se fue a casa sin entrar
export const Espera: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const calla = g >= 655;
  const sale = interpolate(g, [721, 790], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="espera38">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Clinica />
          <Cartel x={540} y={340} w={520} k={aparece(g, 367)} texto="SALA DE ESPERA" fs={44} fondo="#f4f4f4" color="#2a6a6a" />
          <rect x="60" y="1420" width="960" height="40" fill="#6a8a8a" stroke="#000" strokeWidth="4" />
          <g transform={`translate(${380 + sale * 800} 0)`}>
            <g transform="translate(0 1760) scale(0.9)"><Senora id="madre38" frame={frame} ropa="#c86a4a" pelo="#4a2a1a" /></g>
            <g transform="translate(170 1760)"><Nino i={2} frame={frame} s={0.55} boca={calla ? "linea" : "o"} llora={!calla} cierre={calla ? undefined : 0.8} /></g>
          </g>
          <g transform="translate(860 1790) scale(0.78)"><EddaCuerpo id="edEs38" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={600} y={620} w={700} k={entre(g, 461, 595) ? aparece(g, 461) : 0} fs={32}>«El dolor es pasajero.»</Bocadillo>
          <Bocadillo x={720} y={620} w={420} k={entre(g, 599, 680) ? aparece(g, 599) : 0} fs={36}>«Como todo.»</Bocadillo>
          <Nota x={540} y={760} k={g >= 781 ? aparece(g, 781) : 0} fs={48}>(sin entrar)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Don Ernesto, muy sonriente; le enseño los dientes: así se sonríe en mi familia; deja de sonreír
export const Ernestito: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const dientes = g >= 1031;
  const serio = g >= 1187;
  return (
    <AbsoluteFill>
      <Lienzo id="ernesto38">
        {!dientes ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.1]])}>
            <Clinica />
            <g transform="translate(540 1820)"><Ernesto frame={frame} /></g>
            <Cartel x={540} y={340} w={480} k={aparece(g, 923)} texto="DON ERNESTO" fs={50} fondo="#f4f4f4" color="#2a6a6a" />
            <Nota x={540} y={480} k={aparece(g, 968)} fs={44}>(muy sonriente)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[1031 - desde, 540, 960, 1.0], [dur, 540, 960, 1.04]])}>
            <rect width="1080" height="1920" fill="#dceae8" />
            <g transform={cabeza(300, 900, 1.05)}><EddaCabeza id="cabEr38" cierre={0.45} mx={30} mueca={1} /></g>
            <g transform="translate(330 1020)">
              <rect x="-70" y="-14" width="140" height="28" rx="8" fill="#f8f8f4" stroke="#000" strokeWidth="4" />
              {[-46, -16, 14, 44].map((x) => <path key={x} d={`M${x},-14 L${x},14`} stroke="#000" strokeWidth="3" />)}
            </g>
            <g transform="translate(830 1900) scale(1.25)"><Ernesto frame={frame} boca={serio ? "linea" : "sonrisa"} cierre={serio ? 0 : undefined} /></g>
            <Bocadillo x={420} y={1520} w={760} k={entre(g, 1095, 1187) ? aparece(g, 1095) : 0} fs={32}>«Así se sonríe en mi familia.»</Bocadillo>
            <Nota x={830} y={720} k={serio ? aparece(g, 1187) : 0} fs={44}>(dejó de sonreír)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Si te duele, levanta la mano. No hace falta: yo el dolor lo apunto en el diario.
export const Mano: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="mano38">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Clinica />
          <g transform="translate(460 1650)"><Sillon /></g>
          <g transform="translate(380 1470) scale(0.64)"><EddaCuerpo id="edMa38" brazos="libro" cierre={cierreAuto(g, 0.55)} /></g>
          <g transform="translate(880 1800) scale(0.85)"><Ernesto frame={frame} brazos={entre(g, 1246, 1340) ? "arriba" : "abajo"} /></g>
          <Bocadillo x={600} y={560} w={720} k={entre(g, 1246, 1345) ? aparece(g, 1246) : 0} fs={32}>«Si te duele, levanta la mano.»</Bocadillo>
          <Bocadillo x={460} y={560} w={760} k={g >= 1417 ? aparece(g, 1417) : 0} fs={30}>«Yo el dolor lo apunto en el diario.»</Bocadillo>
          <Nota x={460} y={700} k={entre(g, 1353, 1417) ? aparece(g, 1353) : 0} fs={44}>(no hace falta)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. La lámpara; ¿comes cosas oscuras? Moras, regaliz, arroz negro; lengua morada: es mi color
export const Oscuras: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lengua = g >= 1799;
  return (
    <AbsoluteFill>
      <Lienzo id="oscuras38">
        {!lengua ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
            <Clinica />
            <g transform="translate(460 1650)"><Sillon /></g>
            <g transform="translate(860 1000)"><Lampara on={g >= 1508} /></g>
            <g transform="translate(380 1470) scale(0.64)"><EddaCuerpo id="edOs38" brazos="juntas" cierre={0.6} /></g>
            <Bocadillo x={540} y={460} w={780} k={entre(g, 1552, 1700) ? aparece(g, 1552) : 0} fs={32}>«¿Comes muchas cosas oscuras?»</Bocadillo>
            {([["moras", 1708, 260], ["regaliz", 1736, 540], ["arroz negro", 1756, 820]] as [string, number, number][]).map(([t, d, x], i) => g >= d && (
              <g key={t} transform={`translate(${x} 640)`} opacity={aparece(g, d)}>
                {i === 0 && [-20, 0, 20, -10, 10].map((dx, k) => <circle key={k} cx={dx} cy={(k % 2) * 20 - 10} r="16" fill="#2a1a3a" stroke="#000" strokeWidth="2" />)}
                {i === 1 && <path d="M-60,0 C-20,-40 20,40 60,0" stroke="#1b1424" strokeWidth="16" fill="none" strokeLinecap="round" />}
                {i === 2 && <ellipse cx="0" cy="0" rx="70" ry="24" fill="#1b1424" stroke="#000" strokeWidth="3" />}
                <text y="80" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">{t}</text>
              </g>
            ))}
          </g>
        ) : (
          <g transform={camara(frame, [[1799 - desde, 540, 960, 1.0], [dur, 540, 960, 1.05]])}>
            <rect width="1080" height="1920" fill="#dceae8" />
            <g transform={cabeza(540, 860, 1.6)}><EddaCabeza id="cabOs38" cierre={0.4} voz={0.9} /></g>
            <ellipse cx="540" cy="1055" rx="40" ry="26" fill="#7a3aa8" opacity={0.9} />
            <Cartel x={540} y={340} w={460} k={aparece(g, 1836)} texto="LENGUA MORADA" fs={46} fondo="#7a3aa8" color="#f4efe0" />
            <Bocadillo x={540} y={1420} w={500} k={g >= 1896 ? aparece(g, 1896) : 0} fs={36}>«Es mi color.»</Bocadillo>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El torno: ¿algo más grave? Solo tiene una nota. Entonces es un instrumento muy triste.
export const Torno: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const on = g >= 1972;
  const vib = on ? Math.sin(frame * 3) * 3 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="torno38">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Clinica />
          <g transform="translate(460 1650)"><Sillon /></g>
          <g transform="translate(380 1470) scale(0.64)"><EddaCuerpo id="edTo38" brazos="juntas" cierre={0.6} /></g>
          <g transform="translate(860 1800) scale(0.85)"><Ernesto frame={frame} boca="linea" cierre={g >= 2311 ? 0.6 : undefined} /></g>
          <g transform={`translate(${640 + vib} 1100) rotate(-30)`}>
            <rect x="-14" y="-160" width="28" height="160" rx="10" fill="#d8dce8" stroke="#000" strokeWidth="4" />
            <path d="M0,-160 L0,-200" stroke="#000" strokeWidth="5" />
          </g>
          {on && <text x="620" y="900" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="60" fill="#1b1424">♪</text>}
          <Bocadillo x={460} y={520} w={720} k={entre(g, 2011, 2110) ? aparece(g, 2011) : 0} fs={32}>«¿No puede tocar algo más grave?»</Bocadillo>
          <Bocadillo x={600} y={520} w={680} k={entre(g, 2110, 2204) ? aparece(g, 2110) : 0} fs={32}>«El torno solo tiene una nota.»</Bocadillo>
          <Bocadillo x={460} y={520} w={760} k={entre(g, 2204, 2311) ? aparece(g, 2204) : 0} fs={32}>«Qué instrumento tan triste.»</Bocadillo>
          <Nota x={860} y={720} k={g >= 2311 ? aparece(g, 2311) : 0} fs={44}>(pensando)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Dientes perfectos, ni una caries: casi no los uso para sonreír; se gastan menos
export const Perfectos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="perfectos38">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.05]])}>
          <rect width="1080" height="1920" fill="#1b2428" />
          <g transform="translate(540 820)">
            <rect x="-420" y="-260" width="840" height="520" rx="20" fill="#0b1014" stroke="#8aa0a8" strokeWidth="6" />
            {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${-330 + i * 94} -90)`}><Diente s={0.7} /></g>)}
            {Array.from({ length: 8 }).map((_, i) => <g key={"b" + i} transform={`translate(${-330 + i * 94} 120) scale(1 -1)`}><Diente s={0.7} /></g>)}
          </g>
          <Cartel x={540} y={340} w={460} k={aparece(g, 2402)} texto="PERFECTOS" fs={56} fondo="#f4f4f4" color="#2a6a6a" />
          <Cartel x={540} y={1180} w={380} k={aparece(g, 2465)} texto="CARIES: 0" fs={52} fondo="#5ac85a" color="#1b1424" />
          <Nota x={540} y={1420} k={g >= 2634 ? aparece(g, 2634) : 0} fs={46}>(se gastan menos)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Pegatina: diente sonriente, la devuelvo; diente normal, me la quedo
export const Pegatina: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const devuelta = interpolate(g, [2836, 2870], [0, 1], clamp);
  const otra = g >= 2887;
  return (
    <AbsoluteFill>
      <Lienzo id="pegatina38">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Clinica />
          <g transform="translate(300 1800) scale(0.85)"><Ernesto frame={frame} boca={otra ? "linea" : "sonrisa"} /></g>
          <g transform="translate(820 1790) scale(0.8)"><EddaCuerpo id="edPe38" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          {!otra && (
            <g transform={`translate(${interpolate(devuelta, [0, 1], [700, 380])} ${1060 - Math.sin(devuelta * Math.PI) * 100}) scale(${aparece(g, 2765)})`}>
              <circle r="110" fill="#f2d04a" stroke="#000" strokeWidth="5" />
              <Diente s={1.2} sonrie />
            </g>
          )}
          {otra && (
            <g transform={`translate(700 1060) scale(${aparece(g, 2893)})`}>
              <circle r="110" fill="#d8dce8" stroke="#000" strokeWidth="5" />
              <Diente s={1.2} />
            </g>
          )}
          <Nota x={540} y={600} k={entre(g, 2836, 2887) ? aparece(g, 2836) : 0} fs={48}>(devuelta)</Nota>
          <Nota x={700} y={820} k={g >= 2985 ? aparece(g, 2985) : 0} fs={44}>(esa sí)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. A Mamá: la paciente más tranquila; le dio un poco de miedo; Mamá: ya se acostumbrará
export const Salida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="salida38">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Clinica />
          <g transform="translate(260 1740) scale(0.95)"><Mama /></g>
          <g transform="translate(560 1790) scale(0.76)"><EddaCuerpo id="edSa38" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <g transform="translate(860 1800) scale(0.85)"><Ernesto frame={frame} boca={g >= 3193 ? "nervios" : "linea"} /></g>
          <Bocadillo x={640} y={520} w={760} k={entre(g, 3067, 3190) ? aparece(g, 3067) : 0} fs={30}>«La paciente más tranquila que he tenido.»</Bocadillo>
          <Bocadillo x={640} y={520} w={600} k={entre(g, 3193, 3290) ? aparece(g, 3193) : 0} fs={32}>«Y me ha dado un poco de miedo.»</Bocadillo>
          <Bocadillo x={380} y={520} w={600} k={g >= 3299 ? aparece(g, 3299) : 0} fs={32}>«Ya se acostumbrará.»</Bocadillo>
          <Nota x={300} y={720} k={g >= 3379 ? aparece(g, 3379) : 0} fs={40}>(ella lleva años intentándolo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes no va al dentista: no tiene dientes; tiene antenas; perfectas
export const Antenas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const brillo = g >= 3637;
  return (
    <AbsoluteFill>
      <Lienzo id="antenas38">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 900, 1.1]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <g transform="translate(540 1000) scale(2.6)"><Polilla antena={Math.sin(frame * 0.2) * 0.3} ala={Math.sin(frame * 0.1) * 0.2} /></g>
          <Cartel x={540} y={360} w={420} k={entre(g, 3509, 3565) ? aparece(g, 3509) : 0} texto="DIENTES: 0" fs={52} fondo="#efe8d8" color="#1b1424" />
          <Cartel x={540} y={360} w={420} k={g >= 3565 ? aparece(g, 3565) : 0} texto="ANTENAS: 2" fs={52} fondo="#1b1424" color="#c9b04a" />
          {brillo && [0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${440 + i * 70} ${760 - (i % 2) * 60}) scale(${Math.abs(Math.sin(frame * 0.2 + i))})`} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z" fill="#fff6a0" />)}
          <Nota x={540} y={1480} k={brillo ? aparece(g, 3658) : 0} fs={48}>(perfectas)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
