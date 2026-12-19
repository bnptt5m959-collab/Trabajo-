import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Lapida } from "../cita/escenas2";
import { Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Baron, Rotulo, Senor } from "../serie3/piezas3";

type Boca = "o" | "linea" | "sonrisa" | "nervios";

const Vecino: React.FC<{ frame: number; boca?: Boca; cierre?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "linea", cierre, brazos = "abajo" }) => (
  <Senor id="vecino41" frame={frame} ropa="#4a5a4a" pelo="#8a8478" bigote boca={boca} cierre={cierre} brazos={brazos} />
);

const Ventana41: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-170" y="-420" width="340" height="420" fill="#2a3450" stroke="#0b0a0e" strokeWidth="16" />
    <circle cx="70" cy="-320" r="40" fill="#e9e4d4" opacity="0.8" />
    <path d="M0,-420 L0,0 M-170,-210 L170,-210" stroke="#0b0a0e" strokeWidth="10" />
    <rect x="-200" y="0" width="400" height="30" fill="#3a2a24" stroke="#000" strokeWidth="5" />
  </g>
);

const Cama: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-260" y="-160" width="40" height="200" fill="#1b1424" stroke="#000" strokeWidth="5" />
    <rect x="-240" y="-80" width="500" height="90" fill="#5c1628" stroke="#000" strokeWidth="5" />
    <rect x="110" y="-120" width="120" height="50" rx="20" fill="#e9e4d4" stroke="#000" strokeWidth="4" />
  </g>
);

const Dia: React.FC<{ g: number; a: number; n: string }> = ({ g, a, n }) => <Rotulo k={aparece(g, a)} texto={`DÍA ${n}`} y={300} fs={60} fondo="#1b1424" color="#e9e4d4" />;

// Perro sencillo (patas en 0)
const Perro: React.FC<{ frame: number; ladra: boolean; sentado: boolean }> = ({ frame, ladra, sentado }) => (
  <g>
    <ellipse cx="0" cy={sentado ? -90 : -110} rx={sentado ? 70 : 110} ry="55" fill="#b08a5a" stroke="#000" strokeWidth="5" />
    {!sentado && [-70, -30, 30, 70].map((x) => <rect key={x} x={x - 10} y="-70" width="20" height="70" fill="#b08a5a" stroke="#000" strokeWidth="4" />)}
    {sentado && [-30, 30].map((x) => <rect key={x} x={x - 10} y="-60" width="20" height="60" fill="#b08a5a" stroke="#000" strokeWidth="4" />)}
    <g transform={`translate(${sentado ? -60 : -110} ${sentado ? -170 : -150})`}>
      <circle r="50" fill="#b08a5a" stroke="#000" strokeWidth="5" />
      <ellipse cx="-30" cy="-30" rx="20" ry="36" fill="#7a5a3a" stroke="#000" strokeWidth="4" transform="rotate(-20 -30 -30)" />
      <circle cx="-14" cy="-6" r="6" fill="#000" />
      <ellipse cx="-46" cy="10" rx="12" ry="9" fill="#000" />
      {ladra ? <ellipse cx="-30" cy="32" rx="14" ry={8 + Math.abs(Math.sin(frame * 0.8)) * 10} fill="#3a0a0a" /> : <path d="M-40,28 L-16,28" stroke="#000" strokeWidth="4" />}
    </g>
    <path d={`M${sentado ? 60 : 105},${sentado ? -90 : -120} q30,-${sentado ? 10 : 40 + Math.sin(frame * 0.6) * 20} 40,-30`} stroke="#b08a5a" strokeWidth="14" fill="none" strokeLinecap="round" />
  </g>
);

// 1. El vecino se va una semana; me deja a Barón; soy la única persona en la que confía
export const Encargo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="encargo41">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(260 1790) scale(0.85)"><Vecino frame={frame} boca={g >= 218 ? "sonrisa" : "linea"} /></g>
          <g transform="translate(220 1660)"><rect x="-90" y="-80" width="180" height="120" rx="14" fill="#c86a3a" stroke="#000" strokeWidth="5" /><path d="M-40,-80 C-40,-120 40,-120 40,-80" stroke="#000" strokeWidth="8" fill="none" /></g>
          <g transform="translate(560 1800)"><Baron frame={frame} s={1.1} /></g>
          <g transform="translate(860 1790) scale(0.78)"><EddaCuerpo id="edEn41" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Cartel x={540} y={360} w={520} k={aparece(g, 107)} texto="VACACIONES" fs={54} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={560} k={aparece(g, 247)} fs={44}>(la única)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. La lista: comer, cepillar, jugar con el ovillo. Barón ya no juega con ovillos. El vecino suspiró
export const Lista: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const items: [string, number][] = [["Comer: 2 veces al día", 434], ["Cepillarle", 500], ["Jugar con el ovillo", 556]];
  const tacha = interpolate(g, [674, 700], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="lista41">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.04]])}>
          <Cuarto />
          <g transform="translate(540 300)" opacity={aparece(g, 377)}>
            <rect x="-360" y="0" width="720" height="560" fill="#efe8d8" stroke="#000" strokeWidth="6" />
            <text x="0" y="90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#1b1424">LISTA</text>
            {items.map(([t, a], i) => (
              <g key={i} opacity={aparece(g, a)}>
                <text x="-310" y={210 + i * 110} fontFamily={fuenteMano} fontSize="40" fill="#1b1424">· {t}</text>
              </g>
            ))}
            <path d={`M-320,${420} L${-320 + tacha * 620},${410}`} stroke="#c8142c" strokeWidth="10" strokeLinecap="round" />
          </g>
          <g transform="translate(300 1800)"><Baron frame={frame} s={1.0} fijo={g >= 641} /></g>
          {g < 641 && <circle cx={430} cy={1770} r={30} fill="#c8142c" stroke="#000" strokeWidth="4" />}
          {g < 641 && <path d="M405,1760 C430,1790 450,1750 455,1780" stroke="#7a0a1a" strokeWidth="4" fill="none" />}
          <g transform="translate(560 1790) scale(0.72)"><EddaCuerpo id="edLi41" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          {g >= 704 && (
            <g transform="translate(860 1790) scale(0.8)" opacity={aparece(g, 704)}>
              <Vecino frame={frame} boca="linea" cierre={g >= 756 ? 0.7 : undefined} />
            </g>
          )}
          {g >= 756 && <Nota x={860} y={1060} k={aparece(g, 756)} fs={44}>(suspiro)</Nota>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Desde que me conoce, Barón ha cambiado
export const Cambiado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="cambiado41">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1150, 1.1]])}>
          <Cuarto />
          <g transform="translate(540 1780)"><Baron frame={frame} s={1.6} fijo /></g>
          <Cartel x={540} y={760} w={480} k={aparece(g, 877)} texto="HA CAMBIADO" fs={52} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Día uno: Barón en la ventana, yo en la cama. Nada en toda la tarde. Perfecto
export const DiaUno: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tarde = interpolate(g, [1150, 1230], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="dia141">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1000, 1.04]])}>
          <Cuarto />
          <rect width="1080" height="1920" fill="#c86a3a" opacity={tarde * 0.15} />
          <Ventana41 x={780} y={1000} />
          <g transform="translate(780 1000)" opacity={aparece(g, 1024)}><Baron frame={frame} s={0.9} fijo /></g>
          <Cama x={320} y={1700} />
          <g transform="translate(110 1615) rotate(90) scale(0.5)" opacity={aparece(g, 1088)}><EddaCuerpo id="edD141" brazos="juntas" cierre={0.6} /></g>
          <Dia g={g} a={908} n="1" />
          <Nota x={540} y={480} k={aparece(g, 1150)} fs={44}>(nada)</Nota>
          <Cartel x={540} y={1520} w={420} k={aparece(g, 1241)} texto="PERFECTO" fs={54} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Día dos: le cepillé despacio. Ronroneó bajito, para que no se enterara nadie
export const DiaDos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cep = Math.sin(frame * 0.12) * 60;
  return (
    <AbsoluteFill>
      <Lienzo id="dia241">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 520, 1150, 1.1]])}>
          <Cuarto />
          <g transform="translate(440 1780)"><Baron frame={frame} s={1.4} fijo ronronea={g >= 1387} /></g>
          <g transform="translate(760 1790) scale(0.78)"><EddaCuerpo id="edD241" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <g transform={`translate(${460 + cep} 1560) rotate(-15)`} opacity={aparece(g, 1319)}>
            <rect x="-60" y="-20" width="120" height="40" rx="10" fill="#6a3a1a" stroke="#000" strokeWidth="4" />
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-50 + i * 14},20 L${-50 + i * 14},40`} stroke="#1b1424" strokeWidth="4" />)}
            <path d="M60,0 L140,10" stroke="#6a3a1a" strokeWidth="16" strokeLinecap="round" />
          </g>
          <Dia g={g} a={1277} n="2" />
          <Nota x={440} y={1000} k={aparece(g, 1387)} fs={44}>(rrrr)</Nota>
          <Nota x={540} y={520} k={aparece(g, 1440)} fs={44}>(bajito)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Día tres: le leí poemas de los que acaban mal. Cerraba los ojos en las partes más tristes
export const DiaTres: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cierra = entre(g, 1709, 1781);
  return (
    <AbsoluteFill>
      <Lienzo id="dia341">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.06]])}>
          <Cuarto />
          <g transform="translate(380 1780)"><Baron frame={frame} s={1.3} fijo /></g>
          <g transform="translate(760 1790) scale(0.78)"><EddaCuerpo id="edD341" brazos="libro" cierre={cierreAuto(g, 0.55)} mx={-50} /></g>
          <Dia g={g} a={1534} n="3" />
          <Cartel x={540} y={500} w={460} k={aparece(g, 1588)} texto="POEMAS TRISTES" fs={46} fondo="#efe8d8" color="#1b1424" />
          <Nota x={380} y={1000} k={cierra ? aparece(g, 1709) : 0} fs={44}>(conmovido)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Día cuatro: Mamá entra y nos encuentra mirándola, sin parpadear. Se fue a dormir a casa de la abuela
export const DiaCuatro: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [1824, 1860], [1300, 850], clamp);
  const sale = interpolate(g, [2084, 2130], [0, 1], clamp);
  const x = entra + sale * 500;
  return (
    <AbsoluteFill>
      <Lienzo id="dia441">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <g transform="translate(200 1800)"><Baron frame={frame} s={1.2} fijo /></g>
          <g transform="translate(460 1790) scale(0.76)"><EddaCuerpo id="edD441" brazos="juntas" cierre={g >= 1895 ? 0 : cierreAuto(g, 0.6)} mx={40} /></g>
          <g transform={`translate(${x} 1780) scale(0.95)`}><Mama susto={entre(g, 1935, 2084) ? 0.6 : 0} /></g>
          {sale > 0 && <g transform={`translate(${x - 120} 1700)`}><rect x="-60" y="-80" width="120" height="100" rx="10" fill="#3a3448" stroke="#000" strokeWidth="5" /><path d="M-20,-80 C-20,-110 20,-110 20,-80" stroke="#000" strokeWidth="6" fill="none" /></g>}
          <Dia g={g} a={1781} n="4" />
          <Nota x={330} y={1000} k={aparece(g, 2025)} fs={44}>(sin parpadear)</Nota>
          <Cartel x={540} y={520} w={460} k={aparece(g, 2167)} texto="OTRA VEZ" fs={54} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Día cinco: cementerio. Un perro le ladró; Barón le miró; el perro se sentó
export const DiaCinco: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const anda = interpolate(g, [2249, 2380], [-200, 320], clamp);
  const perro = interpolate(g, [2383, 2400], [1300, 820], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="dia541">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#2a2638" />
          <circle cx="820" cy="460" r="80" fill="#e9e4d4" opacity="0.8" />
          <rect x="-20" y="1500" width="1120" height="450" fill="#24232a" />
          <Lapida x={120} y={1520} s={0.6} r={-4} />
          <Lapida x={980} y={1510} s={0.6} r={3} />
          <g transform={`translate(${anda + 160} 1800) scale(0.7)`}><EddaCuerpo id="edD541" brazos="colgando" cierre={0.6} paso={g < 2380 ? frame * 0.5 : 0} /></g>
          <g transform={`translate(${anda} 1810)`}><Baron frame={frame} s={0.9} fijo /></g>
          {g >= 2383 && <g transform={`translate(${perro} 1820) scale(-1 1) scale(0.9)`}><Perro frame={frame} ladra={entre(g, 2390, 2446)} sentado={g >= 2520} /></g>}
          {entre(g, 2390, 2446) && <Nota x={820} y={1420} k={1} fs={48}>¡GUAU!</Nota>}
          <Dia g={g} a={2202} n="5" />
          <Nota x={320} y={1450} k={g >= 2446 ? aparece(g, 2446) : 0} fs={40}>(mirada)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Día seis: Fermín le toma medidas para una capa de invierno con forro de terciopelo. Paga en ronroneos
export const DiaSeis: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cinta = interpolate(g, [2624, 2660], [0, 1], clamp);
  const nueva = g >= 2725;
  return (
    <AbsoluteFill>
      <Lienzo id="dia641">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(300 1790) scale(0.95)"><Fermin sombrero cierre={0.65} /></g>
          <g transform="translate(680 1800)"><Baron frame={frame} s={1.4} fijo forro={nueva ? "#2a1a5a" : "#5c1628"} ronronea={g >= 2979} /></g>
          <g opacity={g < 2789 ? 1 : 0}>
            <path d={`M480,1620 L${480 + cinta * 340},1620`} stroke="#f2d04a" strokeWidth="18" />
            {Array.from({ length: 12 }).map((_, i) => i / 12 < cinta ? <path key={i} d={`M${490 + i * 28},1612 l0,16`} stroke="#1b1424" strokeWidth="3" /> : null)}
          </g>
          <Dia g={g} a={2554} n="6" />
          <Nota x={680} y={1240} k={nueva ? aparece(g, 2738) : 0} fs={40}>(terciopelo)</Nota>
          <Cartel x={540} y={520} w={680} k={aparece(g, 2879)} texto="CLIENTE MÁS TRANQUILO" fs={44} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={680} k={aparece(g, 2966)} fs={40}>(paga en ronroneos)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Día siete: vuelve el vecino. Barón no quiso irse. El vecino se sentó en mi cama en silencio
export const DiaSiete: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [3069, 3110], [1300, 640], clamp);
  const sienta = g >= 3347;
  return (
    <AbsoluteFill>
      <Lienzo id="dia741">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1000, 1.04]])}>
          <Cuarto />
          <Ventana41 x={720} y={1000} />
          <g transform="translate(720 1000)"><Baron frame={frame} s={0.9} fijo /></g>
          <Cama x={320} y={1700} />
          {!sienta && <g transform={`translate(${entra} 1800) scale(0.8)`}><Vecino frame={frame} boca="o" /></g>}
          {sienta && <g transform="translate(360 1640) scale(0.72)" opacity={aparece(g, 3347)}><Vecino frame={frame} boca="linea" cierre={0.6} /></g>}
          <g transform="translate(900 1820) scale(0.66)"><EddaCuerpo id="edD741" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Dia g={g} a={3017} n="7" />
          <Nota x={720} y={480} k={aparece(g, 3142)} fs={44}>(no quiso irse)</Nota>
          <Nota x={360} y={760} k={aparece(g, 3421)} fs={44}>(silencio)</Nota>
          <Cartel x={540} y={1520} w={520} k={aparece(g, 3494)} texto="LO ENTIENDE" fs={52} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Ahora el vecino también viene los martes. No habla. Es mi segundo alumno
export const Martes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="martes41">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <g transform="translate(540 380)">
            <rect x="-360" y="0" width="720" height="380" fill="#1f2a22" stroke="#3a2a1a" strokeWidth="18" />
            <text x="0" y="110" textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#e9e4d4">Lección: silencio</text>
            <text x="0" y="220" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={aparece(g, 3613)}>Martes</text>
          </g>
          <g transform="translate(220 1800)"><Baron frame={frame} s={1.0} fijo /></g>
          <g transform="translate(480 1800) scale(0.72)"><Vecino frame={frame} boca="linea" cierre={0.55} /></g>
          <g transform="translate(860 1790) scale(0.78)"><EddaCuerpo id="edMa41" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-60} /></g>
          <Cartel x={540} y={920} w={540} k={aparece(g, 3722)} texto="2º ALUMNO" fs={56} fondo="#efe8d8" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Lunes lo ha supervisado todo desde su caja. Barón ha aprobado. Con nota
export const Supervisa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="supervisa41">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 950, 1.08]])}>
          <Cuarto />
          <rect x="120" y="1560" width="840" height="40" fill="#3a2a24" stroke="#000" strokeWidth="5" />
          <g transform="translate(360 1480) scale(1.0)"><CajaLunes abierta antena={Math.sin(frame * 0.06) * 0.4} /></g>
          <g transform="translate(760 1560)"><Baron frame={frame} s={1.0} fijo /></g>
          <g transform="translate(540 380)" opacity={aparece(g, 3874)}>
            <rect x="-330" y="0" width="660" height="420" fill="#efe8d8" stroke="#000" strokeWidth="6" />
            <text x="0" y="90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">BOLETÍN</text>
            <text x="-280" y="190" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Alumno: Barón</text>
            <text x="-280" y="280" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Silencio:</text>
            <text x="120" y="300" fontFamily={fuenteTitulo} fontWeight="700" fontSize="76" fill="#c8142c" opacity={aparece(g, 3953)}>10</text>
            <text x="-280" y="370" fontFamily={fuenteMano} fontSize="30" fill="#6a6470">Firmado: Lunes</text>
          </g>
          <Nota x={360} y={1120} k={aparece(g, 3779)} fs={40}>(supervisora)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
