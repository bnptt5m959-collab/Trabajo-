import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Cuervo, Lapida } from "../cita/escenas2";
import { Bocadillo, Cartel, Cielo, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Conserje, Mesa, Rotulo } from "../serie3/piezas3";

const luz = (frame: number, i = 0) => 0.85 + 0.15 * Math.sin(frame * 0.3 + i);

// Pergamino con líneas que aparecen
const Pergamino: React.FC<{ g: number; lineas: [string, number][]; fs?: number; elegante?: boolean; w?: number; h?: number; y0?: number }> = ({ g, lineas, fs = 50, elegante = false, w = 840, h = 1100, y0 }) => (
  <g>
    <path d={`M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2 - 10},${h / 2} L${-w / 2 + 10},${h / 2} Z`} fill={elegante ? "#f4ecd8" : "#e8d8b0"} stroke="#000" strokeWidth="6" />
    {!elegante && [-1, 1].map((d) => <ellipse key={d} cx="0" cy={(d * h) / 2} rx={w / 2 + 10} ry="24" fill="#d8c498" stroke="#000" strokeWidth="5" />)}
    {elegante && <rect x={-w / 2 + 24} y={-h / 2 + 24} width={w - 48} height={h - 48} fill="none" stroke="#c9b04a" strokeWidth="4" />}
    {lineas.map(([t, d], i) => g >= d && (
      <text key={i} x={-w / 2 + 60} y={(y0 ?? -h / 2 + 110) + i * fs * 1.5} fontFamily={fuenteMano} fontSize={fs} fill={elegante ? "#3a2a6a" : "#1b1424"} fontStyle={elegante ? "italic" : undefined} opacity={aparece(g, d, 6)}>{t}</text>
    ))}
  </g>
);

const Escritorio: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <Cuarto />
    <Mesa y={1260} />
    <g transform="translate(860 1260) scale(0.55)"><Vela luz={luz(frame)} alto={200} /></g>
  </g>
);

const Numero: React.FC<{ g: number; desde: number; n: string }> = ({ g, desde, n }) => <Rotulo k={aparece(g, desde)} texto={n} y={260} fs={70} />;

// 1. Mamá dice que escriba la carta; con la pluma de Fermín en pergamino
export const Escribe: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const edda = g >= 245;
  return (
    <AbsoluteFill>
      <Lienzo id="escribe34">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
          <Escritorio frame={frame} />
          {!edda && <g transform="translate(240 1730) scale(0.92)"><Mama /></g>}
          {!edda && <Bocadillo x={330} y={560} w={600} k={aparece(g, 172)} fs={32}>«Todavía estás a tiempo.»</Bocadillo>}
          <g transform="translate(520 1240)" opacity={edda ? 1 : 0.5}>
            <rect x="-180" y="-30" width="360" height="30" fill="#e8d8b0" stroke="#000" strokeWidth="4" />
            {edda && <path d="M60,-40 L190,-140" stroke="#141218" strokeWidth="12" strokeLinecap="round" />}
          </g>
          <g transform="translate(700 1780) scale(0.8)"><EddaCuerpo id="edEs34" brazos="libro" cierre={cierreAuto(g, 0.55)} mx={-40} /></g>
          <Cartel x={540} y={330} w={680} k={aparece(g, 97)} texto="CARTA A LOS REYES MAGOS" fs={40} fondo="#1b1424" color="#c9b04a" />
          <Nota x={420} y={1140} k={edda ? aparece(g, 319) : 0} fs={38}>(pergamino)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. La cerré con lacre negro
export const Lacre: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sello = interpolate(g, [403, 420], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="lacre34">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.1]])}>
          <rect width="1080" height="1920" fill="#1b1424" />
          <g transform="translate(540 960)">
            <rect x="-380" y="-250" width="760" height="500" fill="#e8d8b0" stroke="#000" strokeWidth="6" />
            <path d="M-380,-250 L0,60 L380,-250" fill="none" stroke="#000" strokeWidth="5" />
            {sello > 0 && (
              <g transform={`translate(0 60) scale(${0.6 + sello * 0.4})`}>
                <circle r="90" fill="#141218" stroke="#000" strokeWidth="5" />
                <circle r="62" fill="none" stroke="#3a3448" strokeWidth="5" />
                <text y="24" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#3a3448">E</text>
              </g>
            )}
          </g>
          <Cartel x={540} y={520} w={440} k={aparece(g, 409)} texto="LACRE NEGRO" fs={48} fondo="#efe8d8" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Queridos Reyes Magos. Este año me he portado como siempre. Ustedes sabrán.
export const Queridos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="queridos34">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 880, 1.05]])}>
          <rect width="1080" height="1920" fill="#2a1d1e" />
          <g transform="translate(540 820) rotate(-2)">
            <Pergamino g={g} fs={50} lineas={[["Queridos Reyes Magos:", 448], ["Este año me he portado", 510], ["como siempre.", 554], ["Ustedes sabrán si eso", 607], ["es bien o mal.", 645]]} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Primero: niebla, para que los vecinos no me vean salir de casa
export const Niebla: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const niebla = interpolate(g, [723, 820], [0, 1], clamp);
  const sale = interpolate(g, [883, 930], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="niebla34">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cielo suelo="#2a2a30" />
          {[120, 420, 720].map((x, i) => (
            <g key={x}>
              <rect x={x} y="700" width="260" height="950" fill={["#3a3448", "#4a3a3a", "#3a4448"][i]} stroke="#000" strokeWidth="5" />
              {[0, 1].map((k) => <rect key={k} x={x + 40 + k * 110} y="820" width="70" height="100" fill="#f2d070" stroke="#000" strokeWidth="4" />)}
              {i !== 1 && <circle cx={x + 75} cy="860" r="18" fill="#e6c7a8" stroke="#000" strokeWidth="3" opacity={1 - niebla} />}
            </g>
          ))}
          <rect x="510" y="1420" width="80" height="230" fill="#1b1424" stroke="#000" strokeWidth="4" />
          <g transform={`translate(${550 + sale * 300} 1690) scale(0.55)`} opacity={sale > 0 ? 1 : 0}><EddaCuerpo id="edNi34" brazos="colgando" cierre={0.5} paso={frame * 0.4} mx={30} /></g>
          {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={(i * 230 + frame * (0.8 + i * 0.1)) % 1400 - 160} cy={900 + i * 130} rx="320" ry="110" fill="#b8b8c4" opacity={0.6 * niebla} />)}
          <Numero g={g} desde={679} n="1. Niebla" />
          <Nota x={540} y={430} k={aparece(g, 763)} fs={42}>(no mucha)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Segundo: un cuervo con carné, para que el conserje no se desmaye
export const Carne: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const conserje = g >= 1085;
  const cae = interpolate(g, [1132, 1160], [0, 85], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="carne34">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#c8c0a8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
          <Numero g={g} desde={933} n="2. Cuervo con carné" />
          <g transform={`translate(${conserje ? 340 : 540} 1100) scale(2.2)`}><Cuervo graznido={entre(g, 981, 1000) ? Math.abs(Math.sin(frame)) : 0} /></g>
          <g transform={`translate(${conserje ? 380 : 580} 1180) rotate(-6) scale(${aparece(g, 992)})`}>
            <rect x="-110" y="-70" width="220" height="140" rx="12" fill="#efe8d8" stroke="#000" strokeWidth="5" />
            <rect x="-90" y="-50" width="70" height="90" fill="#141218" />
            <text x="40" y="-14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="24" fill="#1b1424">CARNÉ</text>
            {[0, 1].map((i) => <path key={i} d={`M0,${14 + i * 24} L90,${14 + i * 24}`} stroke="#6a6a6a" strokeWidth="5" />)}
          </g>
          {conserje && (
            <g transform={`translate(900 1700) rotate(${-cae}) scale(0.85)`}><Conserje frame={frame} /></g>
          )}
          <Nota x={540} y={1450} k={g >= 1138 ? aparece(g, 1138) : 0} fs={44}>(desmayado)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Tercero: que Mamá deje de pedirme que sonría en las fotos; o que se quede sin batería
export const Fotos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const bat = interpolate(g, [1365, 1420], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="fotos34">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <Numero g={g} desde={1170} n="3. Fotos" />
          <g transform="translate(260 1740) scale(0.95)"><Mama /></g>
          <g transform="translate(400 1000)">
            <rect x="-60" y="-100" width="120" height="200" rx="14" fill="#141218" stroke="#e9e4d4" strokeWidth="4" />
            <rect x="-48" y="-80" width="96" height="150" fill={bat > 0 ? "#9ac8e8" : "#0b0a10"} />
            <g transform="translate(0 -150)">
              <rect x="-50" y="-22" width="100" height="44" fill="none" stroke="#e9e4d4" strokeWidth="5" />
              <rect x="50" y="-8" width="10" height="16" fill="#e9e4d4" />
              <rect x="-44" y="-16" width={88 * bat} height="32" fill={bat > 0.3 ? "#5ac85a" : "#c8142c"} />
            </g>
          </g>
          <g transform="translate(820 1780) scale(0.8)"><EddaCuerpo id="edFo34" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-60} /></g>
          <Bocadillo x={330} y={560} w={420} k={entre(g, 1233, 1330) ? aparece(g, 1233) : 0} fs={36}>«¡Sonríe!»</Bocadillo>
          <Nota x={400} y={720} k={bat === 0 ? aparece(g, 1412) : 0} fs={46}>(sin batería)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Cuarto: un diccionario de latín para leer las lápidas antiguas
export const Latin: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="latin34">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cielo suelo="#2a2a30" />
          <Numero g={g} desde={1444} n="4. Latín" />
          <Lapida x={360} y={1650} s={1.6} texto={["HIC IACET", "MDCCXII", "R · I · P"]} />
          <g transform="translate(800 1720) scale(0.75)"><EddaCuerpo id="edLa34" brazos="libro" cierre={cierreAuto(g, 0.6)} mx={-60} /></g>
          <g transform={`translate(640 880) rotate(-8) scale(${aparece(g, 1492)})`}>
            <rect x="-130" y="-170" width="260" height="340" fill="#5a1a2a" stroke="#000" strokeWidth="6" />
            <text y="-40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#c9b04a">LATINVM</text>
            <text y="10" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="24" fill="#c9b04a">DICCIONARIO</text>
          </g>
          <Nota x={360} y={850} k={aparece(g, 1614)} fs={40}>(sin preguntar)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Quinto: para Lunes, nada; si sobra terciopelo, no diría que no
export const Quinto: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="quinto34">
        <g transform={camara(frame, [[0, 540, 1150, 1.2], [dur, 540, 1150, 1.3]])}>
          <Cuarto />
          <Mesa y={1300} />
          <Numero g={g} desde={1654} n="5. Para Lunes" />
          <g transform="translate(500 1240) scale(0.9)"><CajaLunes abierta /></g>
          <Cartel x={540} y={700} w={320} k={entre(g, 1713, 1832) ? aparece(g, 1724) : 0} texto="NADA" fs={60} fondo="#efe8d8" color="#1b1424" />
          {g >= 1873 && <path transform={`translate(760 1290) scale(${aparece(g, 1873)})`} d="M-90,0 C-60,-50 60,-40 90,-10 L80,0 Z" fill="#5a2a8a" stroke="#000" strokeWidth="4" />}
          <Nota x={760} y={1150} k={g >= 1879 ? aparece(g, 1879) : 0} fs={36}>terciopelo</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Firmado: Edda. Posdata: tres vasos de leche y tres velas, para que no tropiecen
export const Posdata: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ventana = g >= 2070;
  return (
    <AbsoluteFill>
      <Lienzo id="posdata34">
        {!ventana ? (
          <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.04]])}>
            <rect width="1080" height="1920" fill="#2a1d1e" />
            <g transform="translate(540 820) rotate(-2)">
              <Pergamino g={g} fs={56} h={700} lineas={[["Firmado:", 1943], ["Edda.", 1985], ["", 9999], ["Posdata:", 2023]]} />
              {g >= 1985 && <path d="M-200,40 C-120,-20 -60,80 20,0 C80,-50 120,60 200,10" stroke="#1b1424" strokeWidth="5" fill="none" opacity={aparece(g, 1990)} />}
            </g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.08]])}>
            <Cuarto />
            <rect x="200" y="520" width="680" height="640" fill="#141428" stroke="#3a2418" strokeWidth="20" />
            {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={240 + ((i * 137) % 600)} cy={560 + ((i * 71) % 400)} r="3" fill="#f4efe0" />)}
            <rect x="170" y="1150" width="740" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <g transform={`translate(${300 + i * 110} 1150)`} opacity={aparece(g, 2091 + i * 4)}>
                  <path d="M-28,-120 L28,-120 L22,0 L-22,0 Z" fill="#f4f4f4" stroke="#000" strokeWidth="4" />
                </g>
                <g transform={`translate(${640 + i * 100} 1150) scale(0.4)`} opacity={aparece(g, 2119 + i * 4)}><Vela luz={luz(frame, i)} alto={200} /></g>
              </g>
            ))}
            <Nota x={540} y={430} k={g >= 2153 ? aparece(g, 2153) : 0} fs={46}>(para que no tropiecen)</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Mamá leyó la carta: los Reyes se iban a preocupar
export const MamaLee: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="mamalee34">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <g transform="translate(420 1740) scale(1)"><Mama susto={g >= 2302 ? 0.6 : 0} /></g>
          <g transform="translate(560 1010) rotate(6)"><rect x="-110" y="-150" width="220" height="300" fill="#e8d8b0" stroke="#000" strokeWidth="5" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-80,${-100 + i * 50} L80,${-100 + i * 50}`} stroke="#6a5a4a" strokeWidth="4" />)}</g>
          <Bocadillo x={520} y={520} w={720} k={g >= 2302 ? aparece(g, 2302) : 0} fs={32}>«Los Reyes se van a preocupar.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Hoy ha llegado una respuesta, con letra muy elegante
export const Respuesta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const segunda = g >= 2902;
  return (
    <AbsoluteFill>
      <Lienzo id="respuesta34">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 880, 1.04]])}>
          <rect width="1080" height="1920" fill="#1b1424" />
          {g < 2531 ? (
            <g>
              <g transform="translate(540 900)">
                <rect x="-380" y="-250" width="760" height="500" fill="#f4ecd8" stroke="#000" strokeWidth="6" />
                <path d="M-380,-250 L0,60 L380,-250" fill="none" stroke="#000" strokeWidth="5" />
                <circle cy="60" r="70" fill="#c9b04a" stroke="#000" strokeWidth="5" />
                <path d="M-30,80 L-30,40 L-15,60 L0,30 L15,60 L30,40 L30,80 Z" fill="#8a6a1a" />
              </g>
              <Cartel x={540} y={480} w={480} k={aparece(g, 2408)} texto="RESPUESTA" fs={52} fondo="#c9b04a" color="#1b1424" />
              <Nota x={540} y={1300} k={aparece(g, 2463)} fs={48}>(letra muy elegante)</Nota>
            </g>
          ) : !segunda ? (
            <g transform="translate(540 860)">
              <Pergamino g={g} elegante fs={44} lineas={[["Querida Edda:", 2563], ["La niebla no depende", 2622], ["de nosotros.", 2644], ["Lo del cuervo,", 2708], ["lo estamos estudiando.", 2740], ["Lo de las fotos", 2820], ["lo vemos difícil:", 2845]]} />
            </g>
          ) : (
            <g transform="translate(540 860)">
              <Pergamino g={g} elegante fs={44} lineas={[["tu madre también", 2902], ["nos ha escrito.", 2923], ["Y pide justo", 2971], ["lo contrario.", 2996], ["", 9999], ["Posdata:", 3043], ["gracias por las velas.", 3090]]} />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Fermín: esa letra solo la ha visto en los libros de registro antiguos. Mamá: que no investigue.
export const Registro: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="registro34">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <Mesa y={1300} />
          <g transform="translate(520 1290)">
            <path d="M-220,0 L0,-30 L220,0 L220,-20 L0,-50 L-220,-20 Z" fill="#5a3a22" stroke="#000" strokeWidth="4" />
            <path d="M-200,-22 L-10,-46 L-10,-200 L-200,-176 Z M200,-22 L10,-46 L10,-200 L200,-176 Z" fill="#e8d8b0" stroke="#000" strokeWidth="4" />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M-180,${-150 + i * 28} L-30,${-170 + i * 28} M30,${-170 + i * 28} L180,${-150 + i * 28}`} stroke="#3a2a6a" strokeWidth="3" />)}
          </g>
          <g transform="translate(820 1800) scale(0.82)"><Fermin cierre={0.3} mx={-50} brazos="mesa" /></g>
          {g >= 3296 && <g transform="translate(220 1740) scale(0.92)"><Mama niega={Math.sin(frame * 0.35) * 0.6} /></g>}
          <Cartel x={540} y={460} w={680} k={aparece(g, 3224)} texto="LIBRO DE REGISTRO · 1823" fs={40} fondo="#1b1424" color="#c9b04a" />
          <Bocadillo x={330} y={620} w={440} k={g >= 3314 ? aparece(g, 3314) : 0} fs={34}>«No investigues.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 13. Lunes no escribe carta: los Reyes ya saben dónde vive. En la caja de siempre.
export const LunesCarta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunescarta34">
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [dur, 540, 1200, 1.4]])}>
          <Cuarto />
          <Mesa y={1300} />
          <g transform="translate(540 1240) scale(0.95)"><CajaLunes abierta /></g>
          <g transform="translate(820 1300) scale(0.45)"><Vela luz={luz(frame)} alto={180} /></g>
          <Nota x={540} y={900} k={aparece(g, 3482)} fs={42}>(ya saben dónde vive)</Nota>
          <Cartel x={540} y={760} w={520} k={g >= 3546 ? aparece(g, 3546) : 0} texto="LA CAJA DE SIEMPRE" fs={38} fondo="#efe8d8" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
