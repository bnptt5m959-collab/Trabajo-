import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Lapida } from "../cita/escenas2";
import { Remedios } from "../abuela/escenas8";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Senor } from "../serie3/piezas3";

// Tono sepia para los recuerdos
const Sepia: React.FC = () => <rect width="1080" height="1920" fill="#b08a50" opacity="0.22" />;

const CementerioDia: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#6a6a78" />
    <rect x="-20" y="1450" width="1120" height="500" fill="#4a5a42" />
    <Lapida x={130} y={1480} s={0.6} r={-3} />
    <Lapida x={960} y={1470} s={0.65} r={4} />
  </g>
);

const Pañuelo: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-60,-50 L60,-50 L55,50 L-55,50 Z" fill="#0b0a0e" stroke="#3a3448" strokeWidth="4" />
    <text x="30" y="38" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#c8b8d8">F.</text>
  </g>
);

// 1. He investigado cómo se conocieron mamá y Fermín. Me daba miedo la respuesta
export const Investiga: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="investiga42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(540 1790) scale(0.82)"><EddaCuerpo id="edIn42" brazos="libro" cierre={cierreAuto(g, 0.55)} /></g>
          <Cartel x={540} y={360} w={560} k={aparece(g, 71)} texto="INVESTIGACIÓN" fs={52} fondo="#1b1424" color="#e9e4d4" />
          <g transform="translate(250 1060) scale(0.5)" opacity={aparece(g, 130)}><Mama /></g>
          <g transform="translate(830 1060) scale(0.45)" opacity={aparece(g, 148)}><Fermin sombrero cierre={0.7} /></g>
          <Nota x={540} y={1100} k={aparece(g, 280)} fs={44}>(miedo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Le pregunté a mamá. Se le iluminaron los ojos: es lo único que se le ve
export const Ojos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const brillo = aparece(g, 416, 20);
  return (
    <AbsoluteFill>
      <Lienzo id="ojos42">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 900, 1.5]])}>
          <Cuarto />
          <g transform="translate(540 1800) scale(1.1)"><Mama susto={brillo * 0.6} /></g>
          {brillo > 0 && [-1, 1].map((s) => (
            <g key={s} transform={`translate(${540 + s * 20} ${1800 - 706 * 1.1})`} opacity={brillo}>
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i / 8) * Math.PI * 2 + frame * 0.03;
                return <path key={i} d={`M${Math.cos(a) * 22},${Math.sin(a) * 22} L${Math.cos(a) * 42},${Math.sin(a) * 42}`} stroke="#f2d04a" strokeWidth="4" />;
              })}
            </g>
          ))}
          <Nota x={540} y={600} k={aparece(g, 494)} fs={44}>(lo único que se le ve)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Fue en un funeral, el de su tía Encarna. Ella lloraba; él le ofreció un pañuelo negro, planchado, con sus iniciales
export const FuneralTia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ofrece = interpolate(g, [790, 820], [0, 1], clamp);
  const cerca = g >= 896;
  return (
    <AbsoluteFill>
      <Lienzo id="funeral42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <CementerioDia />
          <Lapida x={540} y={1460} s={0.9} texto={["ENCARNA", "R.I.P."]} />
          <g transform="translate(320 1800) scale(0.9)"><Mama llora={g >= 710 && g < 900 ? frame : -1} /></g>
          <g transform={`translate(${interpolate(ofrece, [0, 1], [900, 720])} 1800) scale(0.9)`}><Fermin sombrero cierre={0.7} /></g>
          {g >= 790 && !cerca && <g transform={`translate(${interpolate(ofrece, [0, 1], [820, 520])} 1300)`}><Pañuelo s={0.8} /></g>}
          {cerca && (
            <g transform="translate(540 560)" opacity={aparece(g, 896)}>
              <rect x="-280" y="-200" width="560" height="400" rx="20" fill="#efe8d8" stroke="#000" strokeWidth="6" />
              <Pañuelo s={2.6} />
              {["NEGRO", "PLANCHADO", "INICIALES"].map((t, i) => (
                <text key={t} x={-240} y={-140 + i * 50} fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#1b1424" opacity={aparece(g, [854, 896, 947][i])}>✓ {t}</text>
              ))}
            </g>
          )}
          <Cartel x={540} y={340} w={460} k={cerca ? 0 : aparece(g, 592)} texto="UN FUNERAL" fs={52} fondo="#1b1424" color="#e9e4d4" />
          <Sepia />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Dice que fue amor a primera vista
export const PrimeraVista: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="vista42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.08]])}>
          <CementerioDia />
          <g transform="translate(360 1800) scale(0.9)"><Mama sonrisa={1} /></g>
          <g transform="translate(720 1800) scale(0.9)"><Fermin sombrero cierre={0.7} /></g>
          {[0, 1, 2, 3].map((i) => {
            const t = ((frame + i * 12) % 50) / 50;
            return <path key={i} transform={`translate(${330 + i * 30} ${1100 - t * 260}) scale(2.2)`} d="M0,8 C-14,-4 -10,-16 0,-8 C10,-16 14,-4 0,8 Z" fill="#0b0a0e" stroke="#c8142c" strokeWidth="1.5" opacity={1 - t} />;
          })}
          <Nota x={720} y={1060} k={aparece(g, 1052)} fs={44}>(primera vista)</Nota>
          <Sepia />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Luego le pregunté a Fermín. Tardó un minuto. Tres palabras: «Pagó al contado»
export const Contado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const aguja = interpolate(g, [1205, 1290], [0, 360], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="contado42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(330 1790) scale(0.95)"><Fermin sombrero cierre={0.7} habla={g >= 1337 && g < 1400 ? Math.abs(Math.sin(frame * 0.6)) : 0} /></g>
          <g transform="translate(800 1790) scale(0.76)"><EddaCuerpo id="edCo42" brazos="libro" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <g transform="translate(800 560)" opacity={entre(g, 1200, 1337) ? 1 : 0}>
            <circle r="110" fill="#e9e4d4" stroke="#000" strokeWidth="6" />
            <path d={`M0,0 L${Math.sin((aguja * Math.PI) / 180) * 90},${-Math.cos((aguja * Math.PI) / 180) * 90}`} stroke="#c8142c" strokeWidth="8" strokeLinecap="round" />
            <text y="170" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e9e4d4">1 minuto</text>
          </g>
          <Bocadillo x={400} y={560} w={560} k={g >= 1337 ? aparece(g, 1337) : 0} fs={40}>«Pagó al contado.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. La invitó a un café en el tanatorio, de la máquina. Nadie la había tratado con tanto respeto
export const Cafe: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const inclina = g >= 1685 ? 18 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="cafe42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#c8c4b8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a867c" />
          <g transform="translate(540 1650)">
            <rect x="-150" y="-620" width="300" height="620" rx="16" fill="#5a2a2a" stroke="#000" strokeWidth="6" />
            <rect x="-110" y="-560" width="220" height="200" fill="#2a2a34" stroke="#000" strokeWidth="4" />
            <text y="-440" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#f2d04a">CAFÉ</text>
            <rect x="-60" y="-220" width="120" height="100" fill="#14121a" />
            {g >= 1592 && <path d="M-15,-140 L15,-140 L12,-120 L-12,-120 Z" fill="#f4f0e6" stroke="#000" strokeWidth="3" />}
          </g>
          <g transform="translate(240 1800) scale(0.9)"><Mama sonrisa={g >= 1700 ? 1 : 0} /></g>
          <g transform={`translate(840 1800) scale(0.9) rotate(${-inclina} 0 -300)`}><Fermin sombrero cierre={0.7} /></g>
          <Cartel x={540} y={360} w={460} k={aparece(g, 1539)} texto="TANATORIO" fs={52} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={540} k={aparece(g, 1592)} fs={40}>(de la máquina)</Nota>
          <Nota x={240} y={980} k={aparece(g, 1694)} fs={40}>(respeto)</Nota>
          <Sepia />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Fermín habla así a todo el mundo. A los vivos también
export const Vivos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="vivos42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <g transform="translate(360 1790) scale(0.95) rotate(-12 0 -300)"><Fermin sombrero cierre={0.7} /></g>
          <g transform="translate(780 1800) scale(0.8)"><Senor id="cartero42" frame={frame} ropa="#3a5a8a" boca="o" /></g>
          <Bocadillo x={420} y={560} w={600} k={aparece(g, 1756)} fs={34}>«Le acompaño en el sentimiento.»</Bocadillo>
          <Nota x={780} y={1000} k={aparece(g, 1826)} fs={40}>(está vivo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Primera cita: domingo, en el cementerio. Le enseñó sus mejores trabajos. Una visita guiada
export const Cita: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const señala = Math.floor(Math.max(0, g - 2045) / 40) % 3;
  return (
    <AbsoluteFill>
      <Lienzo id="cita42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <CementerioDia />
          <Lapida x={540} y={1440} s={0.6} r={-2} />
          {g >= 2045 && [130, 540, 960].map((x, i) => i === señala ? <path key={i} d={`M${x},1060 l-20,-40 l40,0 Z`} fill="#f2d04a" stroke="#000" strokeWidth="3" /> : null)}
          <g transform="translate(320 1810) scale(0.85)"><Fermin sombrero cierre={0.7} /></g>
          {g >= 2045 && <g transform="translate(400 1200)"><path d="M0,0 L0,-220" stroke="#3a2a24" strokeWidth="8" /><path d="M0,-220 L80,-200 L0,-180 Z" fill="#c8142c" stroke="#000" strokeWidth="3" /></g>}
          <g transform="translate(760 1810) scale(0.85)"><Mama sonrisa={1} /></g>
          <Cartel x={540} y={340} w={420} k={aparece(g, 1921)} texto="DOMINGO" fs={52} fondo="#1b1424" color="#e9e4d4" />
          <Cartel x={540} y={520} w={540} k={aparece(g, 2234)} texto="VISITA GUIADA" fs={50} fondo="#efe8d8" color="#1b1424" />
          <Sepia />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Le pidió matrimonio con un anillo. Y un catálogo. Por si cambiaba de opinión sobre las flores
export const Anillo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="anillo42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1100, 1.08]])}>
          <CementerioDia />
          <g transform="translate(320 1810) scale(0.85)"><Mama sonrisa={1} susto={entre(g, 2305, 2367) ? 0.5 : 0} /></g>
          <g transform="translate(740 1860) scale(0.8)"><Fermin sombrero cierre={0.7} /></g>
          <g transform="translate(560 1300)" opacity={aparece(g, 2337)}>
            <rect x="-50" y="-30" width="100" height="60" fill="#1b1424" stroke="#000" strokeWidth="4" />
            <circle cy="-40" r="22" fill="none" stroke="#c8a02a" strokeWidth="8" />
            <path d="M-8,-66 L8,-66 L0,-54 Z" fill="#d8e8f8" stroke="#000" strokeWidth="2" />
          </g>
          {g >= 2377 && (
            <g transform="translate(560 620) rotate(-4)" opacity={aparece(g, 2377)}>
              <rect x="-200" y="-140" width="400" height="280" fill="#efe8d8" stroke="#000" strokeWidth="6" />
              <text y="-70" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="42" fill="#1b1424">CATÁLOGO</text>
              <text y="-20" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#6a6470">coronas y ramos</text>
              {[0, 1, 2].map((i) => <circle key={i} cx={-110 + i * 110} cy="70" r="36" fill={["#c8142c", "#efe8d8", "#5c1628"][i]} stroke="#000" strokeWidth="4" />)}
            </g>
          )}
          <Nota x={560} y={880} k={aparece(g, 2465)} fs={40}>(flores, a elegir)</Nota>
          <Sepia />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. A la abuela no le gustaba: demasiado serio. Ahora sí. Le ha prometido el mejor sitio, con vistas al limonero
export const AbuelaOpina: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ahora = g >= 2732;
  return (
    <AbsoluteFill>
      <Lienzo id="abuela42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          {!ahora ? <Cuarto /> : <CementerioDia />}
          <g transform="translate(300 1760) scale(0.85)"><Remedios cierre={cierreAuto(g, 0.5, 4)} sonrisa={ahora ? 1 : 0} /></g>
          <g transform="translate(780 1800) scale(0.88)"><Fermin sombrero cierre={0.7} /></g>
          {!ahora && <Cartel x={540} y={420} w={600} k={aparece(g, 2671)} texto="DEMASIADO SERIO" fs={48} fondo="#1b1424" color="#e9e4d4" />}
          {g >= 2872 && (
            <g transform="translate(560 1300)" opacity={aparece(g, 2872)}>
              <rect x="-10" y="-220" width="20" height="220" fill="#5a3a1a" stroke="#000" strokeWidth="3" />
              <circle cy="-300" r="120" fill="#4a8a3a" stroke="#000" strokeWidth="5" />
              {[[-60, -320], [40, -280], [-10, -360], [70, -340]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="14" ry="18" fill="#f2d04a" stroke="#000" strokeWidth="3" />)}
            </g>
          )}
          {ahora && <Cartel x={540} y={420} w={460} k={aparece(g, 2821)} texto="MEJOR SITIO" fs={50} fondo="#efe8d8" color="#1b1424" />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lo primero que pensaron: «Qué hombre tan elegante» / «Talla cuarenta»
export const Primero: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cinta = interpolate(g, [3235, 3265], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="primero42">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Cuarto />
          <g transform="translate(300 1800) scale(0.9)"><Mama sonrisa={1} /></g>
          <g transform="translate(780 1800) scale(0.9)"><Fermin sombrero cierre={0.7} habla={g >= 3235 && g < 3290 ? Math.abs(Math.sin(frame * 0.6)) : 0} /></g>
          <Bocadillo x={330} y={520} w={560} k={g >= 3094 ? aparece(g, 3094) : 0} fs={34}>«¡Qué hombre tan elegante!»</Bocadillo>
          <Bocadillo x={760} y={760} w={420} k={g >= 3214 ? aparece(g, 3214) : 0} fs={36}>«Talla cuarenta.»</Bocadillo>
          {g >= 3235 && <path d={`M200,1420 L${200 + cinta * 200},1420`} stroke="#f2d04a" strokeWidth="16" />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Lunes no ha opinado. Pero ha escuchado toda la historia sin moverse. Como en los funerales
export const LunesEscucha: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes42">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 950, 1.1]])}>
          <Cuarto />
          <rect x="120" y="1560" width="840" height="40" fill="#3a2a24" stroke="#000" strokeWidth="5" />
          <g transform="translate(380 1480)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.3} /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edLu42" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Nota x={380} y={1200} k={aparece(g, 3356)} fs={42}>(sin opinión)</Nota>
          <Cartel x={540} y={480} w={460} k={aparece(g, 3492)} texto="NI SE MOVIÓ" fs={50} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
