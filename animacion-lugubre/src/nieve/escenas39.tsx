import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Lucia, Mesa, Nieve, Nino, Notas, Senor } from "../serie3/piezas3";

type Boca = "o" | "linea" | "sonrisa" | "nervios";

const Monte: React.FC<{ frame: number; nieva?: boolean; cielo?: string }> = ({ frame, nieva = false, cielo = "#dfe6ee" }) => (
  <g>
    <rect width="1080" height="1920" fill={cielo} />
    <path d="M-100,1000 L250,560 L520,900 L760,500 L1180,1000 Z" fill="#f4f6fa" stroke="#c8d0dc" strokeWidth="6" />
    <path d="M250,560 L200,640 L300,640 Z M760,500 L700,600 L820,600 Z" fill="#c8d0dc" />
    <rect x="-20" y="1000" width="1120" height="950" fill="#fafcff" />
    <path d="M-20,1650 C300,1630 700,1670 1100,1640" stroke="#dfe6ee" strokeWidth="8" fill="none" />
    {nieva && <Nieve frame={frame} n={50} vel={1.2} grande />}
  </g>
);

const Monitor: React.FC<{ frame: number; boca?: Boca; cierre?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "sonrisa", cierre, brazos = "abajo" }) => (
  <Senor id="monitor39" frame={frame} ropa="#c8342a" pelo="#3a2418" boca={boca} cierre={cierre} brazos={brazos}
    extra={<g><path d="M-110,-70 C-110,-170 110,-170 110,-70 Z" fill="#2a6ac8" stroke="#000" strokeWidth="5" /><circle cx="0" cy="-170" r="24" fill="#f4f4f4" stroke="#000" strokeWidth="4" /></g>} />
);

const NinoAbrigo: React.FC<{ i: number; frame: number; boca?: Boca; s?: number; brazos?: "abajo" | "arriba" | "papel" }> = ({ i, frame, boca = "sonrisa", s = 0.5, brazos = "abajo" }) => (
  <g>
    <Nino i={i} frame={frame} s={s} boca={boca} brazos={brazos} />
    <path transform={`scale(${s})`} d="M-110,-760 C-110,-860 110,-860 110,-760 Z" fill={["#f2d04a", "#5ac85a", "#4a9ae8", "#e84a6a"][i % 4]} stroke="#000" strokeWidth="5" />
  </g>
);

// Interior de autobús con ventanilla por la que pasan quitamiedos
const Autobus: React.FC<{ frame: number; noche?: boolean; children?: React.ReactNode }> = ({ frame, noche = false, children }) => (
  <g>
    <rect width="1080" height="1920" fill="#5a6a7a" />
    <rect x="80" y="400" width="920" height="560" rx="40" fill={noche ? "#1b1f2e" : "#c8d8e8"} stroke="#3a4a5a" strokeWidth="24" />
    <path d={`M80,820 L1000,820`} stroke="#8a8a8a" strokeWidth="14" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={((i * 200 - frame * 12) % 1200 + 1200) % 1200 - 60} y="790" width="14" height="80" fill="#6a6a6a" />)}
    <rect x="-20" y="1100" width="1120" height="900" fill="#3a4a6a" />
    {children}
  </g>
);

const Contador: React.FC<{ n: number; k: number; y?: number }> = ({ n, k, y = 300 }) =>
  k <= 0 ? null : (
    <g transform={`translate(540 ${y}) scale(${k})`}>
      <rect x="-200" y="-80" width="400" height="160" fill="#1b1424" stroke="#c9b04a" strokeWidth="6" />
      <text y="30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#e9e4d4">{n}</text>
    </g>
  );

// 1. Dos horas de autobús; Lucía cantó; yo conté los quitamiedos: 214
export const Ida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const n = Math.round(interpolate(g, [307, 386], [1, 214], clamp));
  return (
    <AbsoluteFill>
      <Lienzo id="ida39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Autobus frame={frame}>
            <g transform="translate(300 1800)"><Lucia frame={frame} boca="o" s={0.75} /></g>
            <Notas frame={frame} color="#f29ac4" n={4} y={900} />
            <g transform="translate(760 1820) scale(0.8)"><EddaCuerpo id="edId39" brazos="juntas" cierre={0.5} mx={-60} my={-20} /></g>
          </Autobus>
          <Cartel x={540} y={260} w={480} k={entre(g, 143, 300) ? aparece(g, 143) : 0} texto="2 H DE AUTOBÚS" fs={46} fondo="#f2d04a" color="#1b1424" />
          <Contador n={n} k={g >= 307 ? aparece(g, 307) : 0} />
          <Nota x={540} y={1060} k={g >= 321 ? aparece(g, 321) : 0} fs={40}>(quitamiedos)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Todo blanco; demasiado blanco; una mancha de tinta en un folio; por fin destacaba
export const Blanco: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="blanco39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1300, 1.3]])}>
          <Monte frame={frame} />
          <g transform="translate(540 1700) scale(0.6)"><EddaCuerpo id="edBl39" brazos="colgando" cierre={0.5} /></g>
          {g >= 589 && <ellipse cx="540" cy="1520" rx={200 * aparece(g, 589)} ry={240 * aparece(g, 589)} fill="none" stroke="#1b1424" strokeWidth="6" strokeDasharray="20 14" />}
          <Nota x={540} y={600} k={aparece(g, 512)} fs={50} color="#1b1424">(demasiado blanco)</Nota>
          <Cartel x={540} y={900} w={460} k={g >= 680 ? aparece(g, 680) : 0} texto="POR FIN DESTACO" fs={44} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Los demás alquilaron esquís; ¿trineos con forma de ataúd? No. Una pena: bajaría muy recta.
export const Esquis: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="esquis39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Monte frame={frame} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${140 + i * 130} 1760)`}>
              <NinoAbrigo i={i} frame={frame} s={0.48} />
              <path d="M-60,4 L80,4" stroke={["#c8142c", "#2a6ac8", "#f2d04a"][i]} strokeWidth="10" strokeLinecap="round" />
            </g>
          ))}
          <g transform="translate(560 1800) scale(0.85)"><Monitor frame={frame} boca={entre(g, 903, 973) ? "linea" : "sonrisa"} /></g>
          <g transform="translate(880 1780) scale(0.76)"><EddaCuerpo id="edEq39" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={700} y={560} w={680} k={entre(g, 808, 903) ? aparece(g, 808) : 0} fs={30}>«¿Hay trineos con forma de ataúd?»</Bocadillo>
          <Bocadillo x={540} y={560} w={300} k={entre(g, 929, 973) ? aparece(g, 929) : 0} fs={40}>«No.»</Bocadillo>
          <Bocadillo x={700} y={560} w={560} k={g >= 997 ? aparece(g, 997) : 0} fs={32}>«Bajaría muy recta.»</Bocadillo>
          {g >= 1042 && (
            <g transform="translate(540 720) rotate(-25)" opacity={aparece(g, 1042)}>
              <path d="M-140,-40 L-90,-60 L150,-60 L170,0 L150,60 L-90,60 L-140,40 Z" fill="#3a2418" stroke="#000" strokeWidth="5" />
              <path d="M-170,80 L190,80" stroke="#8a8a8a" strokeWidth="10" strokeLinecap="round" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Un muñeco de nieve… bueno, una lápida de nieve: Aquí yace el verano
export const LapidaNieve: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lapida = g >= 1211;
  const texto = g >= 1369 ? (g >= 1387 ? ["AQUÍ YACE", "EL VERANO"] : ["AQUÍ YACE"]) : [];
  return (
    <AbsoluteFill>
      <Lienzo id="lapida39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 520, 1100, 1.12]])}>
          <Monte frame={frame} />
          {[0, 1].map((i) => <g key={i} transform={`translate(${120 + i * 120} ${1300 + Math.sin(frame * 0.1 + i) * 40}) scale(0.35)`}><NinoAbrigo i={i + 2} frame={frame} s={1} /></g>)}
          {!lapida ? (
            <g transform="translate(460 1650)">
              <circle cy="-110" r="110" fill="#fafcff" stroke="#b8c4d4" strokeWidth="6" />
              <circle cy="-290" r="76" fill="#fafcff" stroke="#b8c4d4" strokeWidth="6" />
            </g>
          ) : (
            <g>
              <g transform="translate(460 1650) scale(1.3)">
                <path d="M-110,0 L-110,-220 C-110,-330 110,-330 110,-220 L110,0 Z" fill="#fafcff" stroke="#b8c4d4" strokeWidth="6" />
              </g>
              {texto.map((t, i) => <text key={t} x="460" y={1430 + i * 60} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#8aa0b8">{t}</text>)}
            </g>
          )}
          <g transform="translate(830 1780) scale(0.76)"><EddaCuerpo id="edLn39" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Nota x={460} y={1000} k={g >= 1211 && g < 1314 ? aparece(g, 1211) : 0} fs={44} color="#1b1424">(bueno)</Nota>
          <Nota x={460} y={1000} k={g >= 1431 ? aparece(g, 1431) : 0} fs={40} color="#1b1424">(nadie lo echa de menos)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Guerra de bolas: una en la espalda; me di la vuelta despacio; se acabó la guerra
export const Guerra: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const vuela = interpolate(g, [1590, 1615], [0, 1], clamp);
  const gira = interpolate(g, [1678, 1760], [0, 1], clamp);
  const fin = g >= 1766;
  return (
    <AbsoluteFill>
      <Lienzo id="guerra39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [1678 - desde, 540, 1050, 1.0], [1760 - desde, 640, 1100, 1.2], [dur, 640, 1100, 1.25]])}>
          <Monte frame={frame} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${130 + i * 140} 1760)`}>
              <NinoAbrigo i={i} frame={frame} s={0.5} boca={fin ? "nervios" : "sonrisa"} brazos={!fin && (frame + i * 9) % 30 < 10 ? "arriba" : "abajo"} />
            </g>
          ))}
          {!fin && [0, 1, 2].map((i) => { const t = ((frame * 0.03 + i * 0.33) % 1); return <circle key={i} cx={200 + t * 400} cy={1200 - Math.sin(t * Math.PI) * 300} r="20" fill="#fafcff" stroke="#b8c4d4" strokeWidth="4" />; })}
          {vuela > 0 && vuela < 1 && <circle cx={400 + vuela * 420} cy={1250 - Math.sin(vuela * Math.PI) * 200} r="24" fill="#fafcff" stroke="#b8c4d4" strokeWidth="4" />}
          <g transform={`translate(840 1780) scale(${0.78 * (gira < 0.5 ? 1 - gira * 2 : (gira - 0.5) * 2) + 0.001} 0.78)`}>
            {gira < 0.5 ? (
              <g>
                <EddaCuerpo id="edGu39" brazos="juntas" cierre={0.5} mx={30} />
                <rect x="-150" y="-700" width="300" height="700" fill="#1b1424" opacity="0" />
              </g>
            ) : <EddaCuerpo id="edGu39b" brazos="juntas" cierre={0.3} mx={-60} />}
          </g>
          {g >= 1615 && g < 1680 && <circle cx="820" cy="1300" r="30" fill="#fafcff" opacity="0.8" />}
          <Nota x={840} y={900} k={entre(g, 1721, 1766) ? aparece(g, 1721) : 0} fs={46} color="#1b1424">(despacio)</Nota>
          <Cartel x={400} y={700} w={520} k={fin ? aparece(g, 1774) : 0} texto="FIN DE LA GUERRA" fs={42} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Ángeles en la nieve: yo quieta, manos cruzadas; el monitor vino corriendo; se fue a por un chocolate doble
export const Angeles: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corre = interpolate(g, [2126, 2170], [1300, 760], clamp);
  const choco = g >= 2284;
  return (
    <AbsoluteFill>
      <Lienzo id="angeles39">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.04]])}>
          <rect width="1080" height="1920" fill="#fafcff" />
          {[0, 1].map((i) => {
            const a = Math.sin(frame * 0.25 + i) * 20;
            return (
              <g key={i} transform={`translate(110 ${400 + i * 300})`}>
                <path transform="translate(150 0) rotate(90)" d={`M-150,-60 C-180,-200 -40,-160 0,-60 C40,-160 180,-200 150,-60 L120,180 L-120,180 Z`} fill="#e8eef6" />
                <g transform="rotate(90) scale(0.5)"><NinoAbrigo i={i + 1} frame={frame} s={1} brazos={a > 0 ? "arriba" : "abajo"} /></g>
              </g>
            );
          })}
          <g transform="translate(720 800)">
            <rect x="-560" y="170" width="760" height="260" rx="110" fill="#e8eef6" />
            <g transform="rotate(-90) translate(-300 0) scale(0.55)"><EddaCuerpo id="edAn39" brazos="juntas" cierre={1} /></g>
          </g>
          <Nota x={720} y={520} k={aparece(g, 2014)} fs={44} color="#1b1424">(quieta)</Nota>
          {!choco && g >= 2126 && <g transform={`translate(${corre} 1960) scale(0.8)`}><Monitor frame={frame} boca="o" cierre={0} /></g>}
          <Bocadillo x={540} y={1460} w={760} k={entre(g, 2202, 2284) ? aparece(g, 2202) : 0} fs={30}>«Es mi forma de hacer ángeles.»</Bocadillo>
          {choco && (
            <g transform="translate(860 1500)" opacity={aparece(g, 2284)}>
              <path d="M-60,-120 L60,-120 L50,0 L-50,0 Z" fill="#6a3a1a" stroke="#000" strokeWidth="5" />
              <path d="M60,-90 C100,-90 100,-30 55,-30" stroke="#000" strokeWidth="8" fill="none" />
              <text x="0" y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#6a3a1a">×2</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Termo de té negro; algo calentito; el té está caliente, la que es fría soy yo
export const Termo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="termo39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 600, 1000, 1.1]])}>
          <Monte frame={frame} />
          <g transform="translate(300 1800) scale(0.85)"><Monitor frame={frame} /></g>
          <g transform="translate(800 1790) scale(0.78)"><EddaCuerpo id="edTe39" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <g transform="translate(660 1360)" opacity={aparece(g, 2445)}>
            <rect x="-40" y="-150" width="80" height="150" rx="16" fill="#1b1424" stroke="#000" strokeWidth="5" />
            <rect x="-30" y="-180" width="60" height="30" fill="#3a3448" stroke="#000" strokeWidth="4" />
            {[0, 1].map((i) => { const t = (frame * 0.02 + i / 2) % 1; return <path key={i} d={`M${-10 + i * 20},${-200 - t * 120} q12,-12 0,-24 q-12,-12 0,-24`} stroke="#c8c8d0" strokeWidth="5" fill="none" opacity={1 - t} />; })}
          </g>
          <Cartel x={540} y={320} w={420} k={aparece(g, 2470)} texto="TÉ NEGRO" fs={52} fondo="#1b1424" color="#e9e4d4" />
          <Bocadillo x={380} y={540} w={620} k={entre(g, 2536, 2655) ? aparece(g, 2536) : 0} fs={32}>«Mejor algo calentito.»</Bocadillo>
          <Bocadillo x={680} y={540} w={540} k={entre(g, 2669, 2745) ? aparece(g, 2669) : 0} fs={32}>«El té está caliente.»</Bocadillo>
          <Bocadillo x={660} y={540} w={620} k={g >= 2749 ? aparece(g, 2749) : 0} fs={32}>«La que es fría soy yo.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Empezó a nevar: copos grandes, en silencio; todos mirando al cielo; parecía un funeral muy bonito
export const Nevada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="nevada39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 900, 1.15]])}>
          <Monte frame={frame} cielo="#9aa4b4" />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${130 + i * 150} 1780)`}><NinoAbrigo i={i} frame={frame} s={0.5} boca="o" /></g>)}
          <g transform="translate(860 1780) scale(0.78)"><EddaCuerpo id="edNe39" brazos="juntas" cierre={0.4} my={-40} /></g>
          <Nieve frame={frame} n={45} vel={1.3} grande />
          <Nota x={540} y={500} k={entre(g, 2930, 3100) ? aparece(g, 2930) : 0} fs={50} color="#1b1424">(en silencio)</Nota>
          <Cartel x={540} y={420} w={640} k={g >= 3110 ? aparece(g, 3110) : 0} texto="UN FUNERAL MUY BONITO" fs={42} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={560} k={g >= 3189 ? aparece(g, 3189) : 0} fs={42} color="#1b1424">(el mejor momento del día)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Vuelta: Lucía dormida; vuelvo a contar: 215. Alguien ha puesto uno nuevo.
export const Vuelta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const n = Math.round(interpolate(g, [3399, 3481], [1, 215], clamp));
  return (
    <AbsoluteFill>
      <Lienzo id="vuelta39">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Autobus frame={frame} noche>
            <g transform="translate(300 1800) rotate(-8)"><Lucia frame={frame} boca="linea" cierre={1} s={0.75} /></g>
            <text x="380" y="1100" fontFamily={fuenteMano} fontSize="50" fill="#e9e4d4">z z z</text>
            <g transform="translate(760 1820) scale(0.8)"><EddaCuerpo id="edVu39" brazos="juntas" cierre={0.5} mx={-60} my={-20} /></g>
          </Autobus>
          <Contador n={n} k={g >= 3399 ? aparece(g, 3399) : 0} />
          <Nota x={540} y={480} k={g >= 3524 ? aparece(g, 3524) : 0} fs={42}>(uno nuevo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes se quedó en casa; un copo en un bote; ahora es agua; no se lo he dicho
export const Copo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const agua = g >= 3831;
  return (
    <AbsoluteFill>
      <Lienzo id="copo39">
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [dur, 560, 1200, 1.35]])}>
          <Cuarto />
          <Mesa y={1300} />
          <g transform="translate(420 1240) scale(0.85)"><CajaLunes abierta /></g>
          <g transform="translate(720 1300)" opacity={aparece(g, 3767)}>
            <rect x="-60" y="-160" width="120" height="160" rx="14" fill="#c8e0f0" fillOpacity="0.5" stroke="#000" strokeWidth="5" />
            <rect x="-66" y="-184" width="132" height="28" fill="#8a6a4a" stroke="#000" strokeWidth="4" />
            {agua ? <rect x="-54" y="-40" width="108" height="36" fill="#7ab0e0" /> : <path transform="translate(0 -80)" d="M0,-30 L0,30 M-26,-15 L26,15 M-26,15 L26,-15" stroke="#fafcff" strokeWidth="8" strokeLinecap="round" />}
            <text y="40" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#e9e4d4">copo</text>
          </g>
          <Nota x={720} y={1000} k={agua ? aparece(g, 3851) : 0} fs={40}>(agua)</Nota>
          <Nota x={540} y={820} k={g >= 3892 ? aparece(g, 3892) : 0} fs={44}>(no se lo he dicho)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
