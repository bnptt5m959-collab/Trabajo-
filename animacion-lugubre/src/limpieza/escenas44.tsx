import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Ataud, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";

const Telarana: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke="#c8c4d0" strokeWidth="3" fill="none" opacity="0.7">
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0,0 L${Math.cos((i * Math.PI) / 8) * 200},${Math.sin((i * Math.PI) / 8) * 200}`} />)}
    {[60, 110, 160].map((rr) => <path key={rr} d={`M${rr},0 ${[1, 2, 3, 4].map((i) => `L${Math.cos((i * Math.PI) / 8) * rr},${Math.sin((i * Math.PI) / 8) * rr}`).join(" ")}`} />)}
  </g>
);

const Caja: React.FC<{ texto: string; nuevo?: string; t?: number; color?: string }> = ({ texto, nuevo, t = 0, color = "#b08a5a" }) => (
  <g>
    <path d="M-110,-120 L110,-120 L100,0 L-100,0 Z" fill={color} stroke="#000" strokeWidth="5" />
    <path d="M-110,-120 L-140,-160 M110,-120 L140,-160" stroke="#000" strokeWidth="5" />
    <text y="-50" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="30" fill="#1b1424" opacity={nuevo ? 1 - t * 0.6 : 1}>{texto}</text>
    {nuevo && <path d={`M-90,-58 L${-90 + t * 180},-62`} stroke="#c8142c" strokeWidth="6" />}
    {nuevo && t > 0.9 && <text y="-14" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#f4f0e6">{nuevo}</text>}
  </g>
);

const Arana: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <circle r="18" fill="#1b1424" stroke="#c8b8d8" strokeWidth="3" />
    <circle cy="-20" r="11" fill="#1b1424" stroke="#c8b8d8" strokeWidth="3" />
    {[-1, 1].map((sx) => [0, 1, 2, 3].map((i) => <path key={`${sx}${i}`} d={`M0,0 q${sx * 24},${-20 + i * 12} ${sx * 34},${-6 + i * 14 + Math.sin(frame * 0.3 + i) * 3}`} stroke="#c8b8d8" strokeWidth="4" fill="none" />))}
    <circle cx="-5" cy="-22" r="3" fill="#e9e4d4" /><circle cx="5" cy="-22" r="3" fill="#e9e4d4" />
  </g>
);

const Osito: React.FC = () => (
  <g>
    <circle cy="-60" r="38" fill="#f4a8c8" stroke="#000" strokeWidth="4" />
    {[-1, 1].map((s) => <circle key={s} cx={s * 30} cy="-92" r="14" fill="#f4a8c8" stroke="#000" strokeWidth="4" />)}
    <ellipse cy="10" rx="44" ry="52" fill="#f4a8c8" stroke="#000" strokeWidth="4" />
    <circle cx="-12" cy="-64" r="4" fill="#000" /><circle cx="12" cy="-64" r="4" fill="#000" />
    <path d="M-8,-46 Q0,-40 8,-46" stroke="#000" strokeWidth="3" fill="none" />
  </g>
);

// 1. Mamá entra en mi cuarto. Una palabra: «Limpieza». Dice que da miedo. Llevo años trabajando en ello
export const Entra: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [52, 90], [1300, 280], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="entra44">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <Telarana x={0} y={0} s={1.2} />
          <Telarana x={1080} y={0} s={1} r={90} />
          {[700, 800, 900].map((x, i) => <g key={x} transform={`translate(${x} 1560) scale(0.6)`}><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3 + i)} /></g>)}
          <g transform={`translate(${entra} 1800) scale(0.95)`}><Mama susto={entre(g, 134, 195) ? 0.5 : 0} /></g>
          <g transform="translate(560 1800) scale(0.76)"><EddaCuerpo id="edEn44" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-30} /></g>
          <Cartel x={540} y={380} w={460} k={aparece(g, 288)} texto="LIMPIEZA" fs={60} fondo="#efe8d8" color="#1b1424" />
          <Nota x={280} y={980} k={aparece(g, 355)} fs={42}>(da miedo)</Nota>
          <Nota x={600} y={1100} k={aparece(g, 421)} fs={42}>(años de trabajo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Tres cajas: guardar, tirar, regalar. Ahora son: muerto, casi muerto y de Lunes
export const Cajas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const t = (a: number) => interpolate(g, [a, a + 20], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="cajas44">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          {[["GUARDAR", "muerto", 562, 758], ["TIRAR", "casi muerto", 588, 799], ["REGALAR", "de Lunes", 612, 835]].map(([a, b, ap, nu], i) => (
            <g key={i} transform={`translate(${220 + i * 320} 1640) scale(1.1)`} opacity={aparece(g, ap as number)}>
              <Caja texto={a as string} nuevo={b as string} t={t(nu as number)} />
            </g>
          ))}
          <Cartel x={540} y={380} w={440} k={aparece(g, 506)} texto="TRES CAJAS" fs={54} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. El armario: doce vestidos negros. Mamá: todos iguales. No: uno tiene un botón menos
export const Armario: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const zoom = g >= 1174;
  return (
    <AbsoluteFill>
      <Lienzo id="armario44">
        <g transform={camara(frame, zoom ? [[0, 540, 960, 1.0], [dur, 760, 820, 1.6]] : [[0, 540, 960, 1.0], [dur, 540, 960, 1.04]])}>
          <Cuarto />
          <rect x="140" y="320" width="800" height="900" fill="#3a2418" stroke="#000" strokeWidth="10" />
          <path d="M160,400 L920,400" stroke="#8a8a8a" strokeWidth="8" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`translate(${200 + i * 62} 400)`} opacity={aparece(g, 961 + i * 2)}>
              <path d="M0,0 L0,30" stroke="#8a8a8a" strokeWidth="4" />
              <path d="M-24,30 L24,30 L34,300 L-34,300 Z" fill="#0d0c12" stroke="#000" strokeWidth="3" />
              {[0, 1, 2].map((b) => (i === 9 && b === 2 ? null : <circle key={b} cx="0" cy={70 + b * 50} r="5" fill="#8a7a9a" />))}
            </g>
          ))}
          {zoom && <circle cx={758} cy={570} r={26} fill="none" stroke="#c8142c" strokeWidth="5" opacity={aparece(g, 1192)} />}
          <g transform="translate(260 1800) scale(0.9)"><Mama /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edAr44" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Cartel x={540} y={1360} w={440} k={zoom ? 0 : aparece(g, 1067)} texto="¿TODOS IGUALES?" fs={44} fondo="#efe8d8" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Un calcetín debajo de la cama desde octubre. Pequeño funeral. Fermín me prestó una caja de su talla más pequeña
export const Calcetin: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const funeral = g >= 1441;
  return (
    <AbsoluteFill>
      <Lienzo id="calcetin44">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1150, 1.08]])}>
          <Cuarto />
          {!funeral && (
            <g>
              <rect x="100" y="1300" width="880" height="240" fill="#5c1628" stroke="#000" strokeWidth="6" />
              <rect x="100" y="1540" width="880" height="160" fill="#14101a" />
              <g transform="translate(540 1650)" opacity={aparece(g, 1313)}>
                <path d="M-60,-40 L0,-40 L0,10 L40,10 C70,10 70,50 40,50 L-60,50 Z" fill="#e4e0ea" stroke="#000" strokeWidth="4" />
                {[0, 1, 2].map((i) => <path key={i} d={`M-60,${-30 + i * 25} L0,${-30 + i * 25}`} stroke="#1b1424" strokeWidth="8" />)}
              </g>
              <Cartel x={540} y={420} w={420} k={aparece(g, 1385)} texto="DESDE OCTUBRE" fs={48} fondo="#1b1424" color="#e9e4d4" />
            </g>
          )}
          {funeral && (
            <g>
              <g transform="translate(540 1080) scale(0.6)" opacity={aparece(g, 1526)}><Ataud s={1} /></g>
              {[330, 750].map((x, i) => <g key={x} transform={`translate(${x} 1120) scale(0.5)`}><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3 + i)} /></g>)}
              <g transform="translate(260 1800) scale(0.85)"><Fermin sombrero cierre={0.7} /></g>
              <g transform="translate(820 1800) scale(0.72)"><EddaCuerpo id="edCl44" brazos="juntas" cierre={0.7} mx={-40} /></g>
              <Cartel x={540} y={420} w={500} k={aparece(g, 1595)} texto="TALLA MÁS PEQUEÑA" fs={44} fondo="#efe8d8" color="#1b1424" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Cuarenta velas. Mamá dice que con dos basta. Negociamos: me quedo treinta y ocho
export const Velas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const apagadas = g >= 1905 ? 2 : 0;
  const n = g >= 1905 ? 38 : 40;
  return (
    <AbsoluteFill>
      <Lienzo id="velas44">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <rect x="80" y="1300" width="920" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
          {Array.from({ length: 40 }).map((_, i) => {
            const c = i % 10, f = Math.floor(i / 10);
            const off = i < apagadas;
            return (
              <g key={i} transform={`translate(${140 + c * 90 + (f % 2) * 40} ${1300 - f * 4}) scale(${0.32 + f * 0.02})`} opacity={off ? 0.5 : 1}>
                <Vela luz={off ? 0 : 0.85 + 0.15 * Math.sin(frame * 0.3 + i)} llama={off ? 0 : 1} />
              </g>
            );
          })}
          <g transform="translate(260 1800) scale(0.9)"><Mama /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edVe44" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Cartel x={540} y={420} w={300} k={aparece(g, 1709)} texto={`${n}`} fs={80} fondo="#1b1424" color="#f2d04a" />
          <Nota x={260} y={980} k={entre(g, 1787, 1905) ? aparece(g, 1787) : 0} fs={42}>(con dos basta)</Nota>
          <Nota x={540} y={600} k={aparece(g, 1853)} fs={42}>(negociación)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Las telarañas. Mamá con la escoba. La araña Doña Paca lleva aquí más que yo; paga en mosquitos. La escoba volvió al armario
export const AranaEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const retira = interpolate(g, [2405, 2440], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="arana44">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <Telarana x={1080} y={300} s={2.2} r={90} />
          <g transform={`translate(900 ${560 + Math.sin(frame * 0.05) * 10})`}><path d="M0,-260 L0,-20" stroke="#c8c4d0" strokeWidth="2" /><g transform="scale(3)"><Arana frame={frame} /></g></g>
          <Cartel x={720} y={360} w={360} k={aparece(g, 2194)} texto="DOÑA PACA" fs={46} fondo="#efe8d8" color="#1b1424" />
          {g >= 2320 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${780 + i * 40} ${760 + i * 10})`} opacity={aparece(g, 2320 + i * 6)}><circle r="5" fill="#1b1424" /><path d="M-8,-4 l-8,-6 M8,-4 l8,-6" stroke="#8a8a9a" strokeWidth="2" /></g>)}
          <g transform={`translate(${300 - retira * 400} 1800) scale(0.92)`}><Mama /></g>
          <g transform={`translate(${400 - retira * 400} 1640) rotate(${20 - retira * 20})`}>
            <path d="M0,0 L0,-480" stroke="#8a5a2a" strokeWidth="12" />
            <path d="M-50,0 L50,0 L70,90 L-70,90 Z" fill="#c8a040" stroke="#000" strokeWidth="4" />
          </g>
          <g transform="translate(720 1800) scale(0.72)"><EddaCuerpo id="edAa44" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={30} /></g>
          <Nota x={720} y={980} k={aparece(g, 2252)} fs={40}>(veterana)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Encontré mi diario del año pasado. Lo leí entero. Igual de alegre que este
export const DiarioViejo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="diario44">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <g transform="translate(540 1790) scale(0.82)"><EddaCuerpo id="edDi44" brazos="libro" cierre={cierreAuto(g, 0.5)} /></g>
          <g transform="translate(540 700)" opacity={aparece(g, 2509)}>
            <rect x="-260" y="-170" width="520" height="340" fill="#1b1424" stroke="#000" strokeWidth="6" />
            <text y="-40" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4">Diario</text>
            <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#c8b8d8">2025</text>
          </g>
          <Nota x={540} y={1060} k={aparece(g, 2653)} fs={42}>(igual de alegre)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. En «tirar» había un osito rosa, regalo de la tía de Fermín. Mamá lo sacó, lo abrazó, lloró. Ahora vive en su cuarto
export const OsitoEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abraza = g >= 3084;
  return (
    <AbsoluteFill>
      <Lienzo id="osito44">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(560 1640) scale(1.1)"><Caja texto="TIRAR" /></g>
          {!abraza && <g transform={`translate(560 ${g >= 3044 ? 1380 : 1520})`} opacity={aparece(g, 2885)}><Osito /></g>}
          <g transform="translate(260 1800) scale(0.92)"><Mama llora={entre(g, 3128, 3169) ? frame : -1} sonrisa={g >= 3245 ? 1 : 0} /></g>
          {abraza && <g transform="translate(260 1260) scale(0.9)"><Osito /></g>}
          <g transform="translate(860 1800) scale(0.7)"><EddaCuerpo id="edOs44" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Nota x={560} y={1000} k={entre(g, 2951, 3028) ? aparece(g, 2951) : 0} fs={40}>(de la tía de Fermín)</Nota>
          <Cartel x={540} y={420} w={520} k={aparece(g, 3253)} texto="POR FIN LO QUIEREN" fs={44} fondo="#efe8d8" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. El cuarto ha quedado limpio. Da menos miedo. Esta noche le pondré niebla
export const Niebla: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const niebla = interpolate(g, [3501, 3560], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="niebla44">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <g transform="translate(300 1800) scale(0.9)"><Mama sonrisa={g < 3490 ? 1 : 0} /></g>
          <g transform="translate(780 1800) scale(0.74)"><EddaCuerpo id="edNi44" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Cartel x={540} y={420} w={360} k={aparece(g, 3359)} texto="LIMPIO" fs={60} fondo="#efe8d8" color="#1b1424" />
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={((frame * (1 + i * 0.3) + i * 260) % 1500) - 200} cy={1500 + i * 70} rx="320" ry="70" fill="#d8d4e0" opacity={0.35 * niebla} />
          ))}
          <Nota x={540} y={640} k={aparece(g, 3501)} fs={42}>(niebla)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes no ha entrado en ninguna caja. Lunes no se clasifica. Lunes es Lunes
export const LunesCaja: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes44">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.1]])}>
          <Cuarto />
          {["muerto", "casi muerto", "de Lunes"].map((t, i) => <g key={t} transform={`translate(${200 + i * 340} 1780) scale(0.8)`}><Caja texto="" nuevo={t} t={1} /></g>)}
          <rect x="300" y="1440" width="480" height="30" fill="#3a2a24" stroke="#000" strokeWidth="5" />
          <g transform="translate(540 1360)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
          <Cartel x={540} y={480} w={480} k={aparece(g, 3756)} texto="LUNES ES LUNES" fs={52} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={720} k={aparece(g, 3701)} fs={42}>(no se clasifica)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
