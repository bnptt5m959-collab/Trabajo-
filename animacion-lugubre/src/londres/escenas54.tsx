import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Cuervo, Lapida } from "../cita/escenas2";
import { Ataud, Bocadillo, Cartel, Cuarto, Emily, Nota, aparece, entre } from "../serie2/piezas";
import { Boca, Senor, Senora, cabeza } from "../serie3/piezas3";

const E = 0.52; // escala de Emily

const Escena: React.FC<{ id: string; dur: number; z?: [number, number]; y?: number; children: React.ReactNode }> = ({ id, dur, z = [1, 1.05], y = 960, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lienzo id={id}>
        <g transform={camara(frame, [[0, 540, y, z[0]], [dur, 540, y, z[1]]])}>{children}</g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Billete: React.FC<{ k: number; r?: number }> = ({ k, r = 0 }) =>
  k <= 0 ? null : (
    <g transform={`rotate(${r}) scale(${k})`}>
      <rect x="-170" y="-80" width="340" height="160" rx="12" fill="#f4f0e6" stroke="#000" strokeWidth="5" />
      <path d="M90,-80 L90,80" stroke="#1b1424" strokeWidth="3" strokeDasharray="10 8" />
      <text x="-150" y="-30" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#1b1424">MAD → LON</text>
      <text x="-150" y="20" fontFamily={fuenteTitulo} fontSize="26" fill="#5a2a5a">ida y vuelta</text>
      <path d="M115,-10 l40,0 l-10,-14 M155,-10 l-10,14" stroke="#1b1424" strokeWidth="4" fill="none" />
    </g>
  );

const Guardia: React.FC<{ id: string; frame: number; boca?: Boca }> = ({ id, frame, boca = "linea" }) => (
  <Senor id={id} frame={frame} ropa="#b01c2c" pelo="#2a1a14" boca={boca}
    extra={<ellipse cx="0" cy="-150" rx="115" ry="150" fill="#0d0c12" stroke="#000" strokeWidth="4" />} />
);

const CajaNueva: React.FC<{ letras?: number }> = ({ letras = 1 }) => (
  <g>
    <rect x="-150" y="-100" width="300" height="190" rx="10" fill="#0d0c12" stroke="#5a4a6a" strokeWidth="5" />
    <path d="M-150,-60 L150,-60" stroke="#2a2434" strokeWidth="4" />
    <text y="30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#e0b84a" opacity={letras}>LUNES</text>
  </g>
);

const Lluvia: React.FC<{ frame: number; k: number }> = ({ frame, k }) =>
  k <= 0 ? null : (
    <g opacity={k}>
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={`M${(i * 97) % 1100},${((frame * 22 + i * 211) % 2000) - 80} l-12,50`} stroke="#c8d4e4" strokeWidth="3" opacity="0.6" />
      ))}
    </g>
  );

const Niebla: React.FC<{ frame: number; k: number; y?: number }> = ({ frame, k, y = 1000 }) =>
  k <= 0 ? null : (
    <g opacity={k}>
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((frame * (1.5 + i * 0.5) + i * 380) % 1600) - 250} cy={y + i * 170} rx="460" ry="80" fill="#d8dce4" opacity="0.3" />)}
    </g>
  );

// 1. Mamá dijo que no. Fermín compró cuatro billetes. El plan de Fermín
export const Billetes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Escena id="bi54" dur={dur} y={1050} z={[1.02, 1.06]}>
      <Cuarto />
      <g transform="translate(220 1720)"><Mama niega={entre(g, 83, 136) ? Math.sin(frame * 0.5) : 0} /></g>
      <g transform="translate(540 1720) scale(0.55)"><EddaCuerpo id="edBi54" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
      <g transform="translate(830 1760) scale(0.8)"><Fermin cierre={g >= 377 ? 0.6 : 0.45} /></g>
      <Bocadillo x={260} y={640} w={240} k={entre(g, 70, 140) ? 1 : 0}>«No.»</Bocadillo>
      {g >= 147 && g < 377 && (
        <g transform="translate(560 640)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${(i - 1.5) * 50} ${Math.abs(i - 1.5) * 18})`}><Billete k={aparece(g, 160 + i * 14)} r={(i - 1.5) * 9} /></g>
          ))}
          <text x="0" y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#f4f0e6" stroke="#000" strokeWidth="8" paintOrder="stroke fill" opacity={aparece(g, 213)}>×4</text>
        </g>
      )}
      {g >= 377 && (
        <g transform="translate(560 650) rotate(-3)" opacity={aparece(g, 377)}>
          <rect x="-280" y="-180" width="560" height="360" fill="#f4f0e6" stroke="#000" strokeWidth="6" />
          <text y="-110" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">PLAN</text>
          <text x="-230" y="-20" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">1. Comprar 4 billetes.</text>
          <text x="-230" y="50" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">2. Esperar.</text>
          <path d="M150,90 l20,25 l45,-60" stroke="#2a8a3a" strokeWidth="10" fill="none" opacity={aparece(g, 413)} />
        </g>
      )}
    </Escena>
  );
};

// 2. Aeropuerto: Lunes por los rayos, el guardia mira, la tarjeta de Fermín
export const RayosX: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [526, 574], [130, 560], clamp);
  const sale = interpolate(g, [848, 900], [560, 960], clamp);
  const tarjeta = g >= 782 && g < 842;
  return (
    <Escena id="ra54" dur={dur}>
      <rect width="1080" height="1920" fill="#c8ccd4" />
      <rect x="-20" y="1500" width="1120" height="440" fill="#8a8e98" />
      <rect x="-20" y="1130" width="1120" height="40" fill="#3a3e48" />
      {g < 848 && <g transform={`translate(${x} 1080) scale(0.55)`}><CajaLunes abierta={false} /></g>}
      {g >= 848 && <g transform={`translate(${sale} 1080) scale(0.55)`}><CajaLunes abierta={false} /></g>}
      <rect x="420" y="880" width="280" height="250" rx="16" fill="#9aa4b4" stroke="#000" strokeWidth="6" />
      <rect x="450" y="980" width="220" height="150" fill="#2a2e38" />
      <circle cx="560" cy="920" r="16" fill={g >= 842 ? "#3ac84a" : "#c8142c"} stroke="#000" strokeWidth="3" />
      {!tarjeta && (
        <g transform="translate(540 560)">
          <rect x="-230" y="-150" width="460" height="300" rx="14" fill="#1a2a4a" stroke="#000" strokeWidth="6" />
          {g >= 574 && (
            <g opacity={aparece(g, 574)} stroke="#8ae8f4" strokeWidth="4" fill="none">
              <path d="M0,-80 L0,80" />
              <path d="M0,-40 C-120,-140 -190,-40 -150,20 C-110,60 -40,20 0,0" />
              <path d="M0,-40 C120,-140 190,-40 150,20 C110,60 40,20 0,0" />
              <path d="M0,10 C-80,40 -110,110 -60,120 C-30,120 -10,60 0,30" />
              <path d="M0,10 C80,40 110,110 60,120 C30,120 10,60 0,30" />
              <path d="M0,-80 C-20,-120 -40,-130 -60,-130 M0,-80 C20,-120 40,-130 60,-130" />
            </g>
          )}
        </g>
      )}
      {tarjeta && (
        <g transform="translate(540 600) rotate(-4)" opacity={aparece(g, 782)}>
          <rect x="-300" y="-170" width="600" height="340" rx="20" fill="#1b1424" stroke="#c8a040" strokeWidth="8" />
          <text y="-60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="58" fill="#e0b84a">FUNERARIA</text>
          <text y="20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="58" fill="#f4f0e6">FERMÍN</text>
          <text y="100" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#c8b8d8">Servicio internacional</text>
        </g>
      )}
      <g transform="translate(860 1840) scale(0.8)">
        <Senor id="guardia54" frame={frame} ropa="#2a3a5a" pelo="#2a1a14" boca={entre(g, 782, 842) ? "o" : "linea"} cierre={g >= 703 && g < 842 ? 0.6 : undefined}
          extra={<path d="M-110,-110 C-110,-190 110,-190 110,-110 Z M-130,-110 L130,-110 L130,-90 L-130,-90 Z" fill="#1a2a4a" stroke="#000" strokeWidth="4" />} />
      </g>
      <g transform="translate(210 1830) scale(0.78)"><Fermin cierre={0.45} /></g>
      <g transform="translate(420 1840) scale(0.5)"><EddaCuerpo id="edRa54" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
    </Escena>
  );
};

// 3. Llegadas: Emily con uñas negras; su madre sonríe hasta que ve a Fermín
export const Llegadas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fx = interpolate(g, [1250, 1286], [-260, 170], clamp);
  return (
    <Escena id="ll54" dur={dur} y={1050} z={[1, 1.04]}>
      <rect width="1080" height="1920" fill="#d8d4cc" />
      <rect x="-20" y="1620" width="1120" height="320" fill="#9a948a" />
      <g transform="translate(540 330)" opacity={aparece(g, 945)}>
        <rect x="-300" y="-70" width="600" height="140" rx="10" fill="#f2d04a" stroke="#000" strokeWidth="5" />
        <text y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">ARRIVALS</text>
        <text y="50" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="32" fill="#1b1424">LLEGADAS</text>
      </g>
      <g transform={`translate(560 1720) scale(${E})`}><Emily frame={frame} unas brazos={entre(g, 950, 1080) ? "arriba" : "abajo"} boca="linea" /></g>
      <Nota x={560} y={1110} k={aparece(g, 1040)} fs={34} color="#1b1424">(negras)</Nota>
      {g >= 1085 && (
        <g transform="translate(860 1840) scale(0.8)" opacity={aparece(g, 1085)}>
          <Senora id="madreEm54" frame={frame} ropa="#e89ab8" pelo="#c8542a" boca={g >= 1272 ? "o" : "sonrisa"} brazos={g < 1272 ? "arriba" : "abajo"} />
        </g>
      )}
      {g >= 1180 && g < 1272 && <Nota x={860} y={700} k={aparece(g, 1188)} fs={36} color="#1b1424">(muy grande)</Nota>}
      {g >= 1250 && <g transform={`translate(${fx} 1820) scale(0.78)`}><Fermin cierre={0.45} /></g>}
      <g transform={`translate(${g >= 1250 ? 330 : 280} 1720) scale(0.55)`}><EddaCuerpo id="edLl54" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
    </Escena>
  );
};

// 4. Londres: llueve sin avisar, niebla gratis, nadie pregunta
export const Calle: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const bus = 1200 - frame * 6;
  return (
    <Escena id="ca54" dur={dur} z={[1.04, 1]}>
      <rect width="1080" height="1920" fill="#8a929c" />
      <g fill="#4a4e58" stroke="#000" strokeWidth="4">
        <rect x="-20" y="900" width="300" height="800" />
        <rect x="260" y="1000" width="260" height="700" />
        <rect x="920" y="950" width="200" height="750" />
        <rect x="700" y="560" width="160" height="1140" />
        <path d="M700,560 L780,420 L860,560 Z" />
      </g>
      <circle cx="780" cy="660" r="60" fill="#e8e0c8" stroke="#000" strokeWidth="5" />
      <path d="M780,660 L780,620 M780,660 L810,670" stroke="#000" strokeWidth="5" />
      <rect x="-20" y="1700" width="1120" height="240" fill="#3a3e44" />
      <g transform={`translate(${bus} 1560)`}>
        <rect x="0" y="-260" width="560" height="380" rx="20" fill="#c8142c" stroke="#000" strokeWidth="6" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 130} y="-230" width="100" height="80" fill="#c8d8e8" stroke="#000" strokeWidth="3" />)}
        {[0, 1, 2, 3].map((i) => <rect key={`b${i}`} x={30 + i * 130} y="-100" width="100" height="80" fill="#c8d8e8" stroke="#000" strokeWidth="3" />)}
        <circle cx="110" cy="130" r="44" fill="#1b1424" /><circle cx="450" cy="130" r="44" fill="#1b1424" />
      </g>
      <Cartel x={540} y={330} w={420} k={aparece(g, 1345)} texto="LONDRES" fs={70} fondo="#1a3a8a" color="#fff" />
      <Lluvia frame={frame} k={aparece(g, 1417)} />
      <Niebla frame={frame} k={aparece(g, 1466)} y={1150} />
      <g transform="translate(540 1800) scale(0.6)"><EddaCuerpo id="edCa54" brazos="colgando" paso={frame * 0.3} cierre={cierreAuto(g, 0.55)} /></g>
      <Nota x={540} y={600} k={aparece(g, 1484)} fs={44} color="#f4f0e6">(gratis)</Nota>
    </Escena>
  );
};

// 5. Torre de Londres: cuervos oficiales con nombre, el cuidador, vacantes
export const Torre: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const nombres = ["Edgar", "Matilda", "Brutus"];
  return (
    <Escena id="to54" dur={dur} y={1050} z={[1, 1.05]}>
      <rect width="1080" height="1920" fill="#9aa4ae" />
      <g fill="#c8bca0" stroke="#000" strokeWidth="5">
        <rect x="200" y="560" width="680" height="640" />
        {[200, 820].map((x) => <rect key={x} x={x - 30} y="420" width="120" height="780" />)}
        {[170, 230, 790, 850].map((x) => <rect key={x} x={x} y="390" width="40" height="40" />)}
        {[260, 340, 420, 500, 580, 660, 740].map((x) => <rect key={x} x={x} y="530" width="40" height="40" />)}
      </g>
      {[[360, 800], [540, 800], [720, 800]].map(([x, y], i) => <rect key={i} x={x - 25} y={y} width="50" height="90" rx="25" fill="#2a2434" />)}
      <rect x="-20" y="1200" width="1120" height="740" fill="#4a6a3a" />
      {g >= 1730 && [[170, 1180], [380, 1150], [610, 1190]].map(([x, y], i) => (
        <g key={i} opacity={aparece(g, 1730 + i * 6)}>
          <g transform={`translate(${x} ${y}) scale(1.3)`}><Cuervo graznido={Math.abs(Math.sin(frame * 0.15 + i * 2)) > 0.93 ? 1 : 0} /></g>
          <g transform={`translate(${x + 20} ${y - 210})`} opacity={aparece(g, 1791)}>
            <rect x="-80" y="-28" width="160" height="50" rx="8" fill="#f4f0e6" stroke="#000" strokeWidth="3" />
            <text y="10" textAnchor="middle" fontFamily={fuenteMano} fontSize="32" fill="#1b1424">{nombres[i]}</text>
          </g>
        </g>
      ))}
      {g >= 1834 && (
        <g transform="translate(880 1840) scale(0.8)" opacity={aparece(g, 1834)}>
          <Senor id="cuidador54" frame={frame} ropa="#1b1424" pelo="#8a8490" boca={entre(g, 1982, 2060) ? "o" : "linea"} bigote
            extra={<g><ellipse cx="0" cy="-120" rx="140" ry="34" fill="#1b1424" stroke="#000" strokeWidth="4" /><rect x="-80" y="-170" width="160" height="56" rx="20" fill="#1b1424" /><rect x="-80" y="-128" width="160" height="10" fill="#c8142c" /></g>} />
        </g>
      )}
      <g transform="translate(560 1830) scale(0.58)"><EddaCuerpo id="edTo54" brazos="juntas" cierre={cierreAuto(g, 0.55)} /></g>
      <Bocadillo x={430} y={640} w={380} k={entre(g, 1901, 1980) ? 1 : 0} fs={34}>«¿Hay vacantes?»</Bocadillo>
      <Bocadillo x={700} y={640} w={420} k={entre(g, 1982, 2069) ? 1 : 0} fs={34}>«In a few years.»</Bocadillo>
      {g >= 2069 && <g transform="translate(540 520)" opacity={aparece(g, 2069)}>
        <rect x="-170" y="-120" width="340" height="240" fill="#f8f6ee" stroke="#000" strokeWidth="5" />
        <rect x="-170" y="-120" width="340" height="60" fill="#1b1424" />
        <text y="-78" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="32" fill="#fff">CALENDARIO</text>
        <text y="40" textAnchor="middle" fontFamily={fuenteMano} fontSize="46" fill="#5a2a5a">Esperar ✓</text>
      </g>}
    </Escena>
  );
};

// 6. Cambio de guardia: soldados que no sonríen. Uno casi. Le miré
export const Guardias: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const primer = g >= 2485 && g < 2522;
  if (primer) {
    return (
      <Escena id="gu54b" dur={dur} z={[1.1, 1.1]}>
        <rect width="1080" height="1920" fill="#1b1424" />
        <g transform={cabeza(540, 900, 1.25)}><EddaCabeza id="edGu54" cierre={0.62} mx={0} my={0} /></g>
      </Escena>
    );
  }
  return (
    <Escena id="gu54" dur={dur} y={1050}>
      <rect width="1080" height="1920" fill="#b8b0a0" />
      <rect x="-20" y="380" width="1120" height="120" fill="#e0d8c4" stroke="#000" strokeWidth="5" />
      {[80, 280, 480, 680, 880].map((x) => <rect key={x} x={x} y="500" width="80" height="900" fill="#e0d8c4" stroke="#000" strokeWidth="4" />)}
      <rect x="-20" y="1400" width="1120" height="540" fill="#8a8274" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${170 + i * 245} 1800) scale(0.66)`}>
          <Guardia id={`gd54${i}`} frame={0} boca={i === 2 && entre(g, 2433, 2485) ? "sonrisa" : "linea"} />
        </g>
      ))}
      {g >= 2522 && <path d="M720,1000 c-10,20 -10,36 0,40 c10,-4 10,-20 0,-40 Z" fill="#8ac8f4" stroke="#000" strokeWidth="2" opacity={aparece(g, 2522)} />}
      <Cartel x={540} y={260} w={540} k={aparece(g, 2150)} texto="CAMBIO DE GUARDIA" fs={46} fondo="#c8142c" color="#fff" />
      <Nota x={540} y={680} k={aparece(g, 2357)} fs={44} color="#1b1424">(por fin, gente seria)</Nota>
    </Escena>
  );
};

const Angel: React.FC<{ musgo: number }> = ({ musgo }) => (
  <g>
    <path d="M-30,-180 C-160,-260 -200,-120 -170,-40 C-120,-90 -70,-110 -30,-110 Z" fill="#9a9a94" stroke="#000" strokeWidth="4" />
    <path d="M30,-180 C160,-260 200,-120 170,-40 C120,-90 70,-110 30,-110 Z" fill="#9a9a94" stroke="#000" strokeWidth="4" />
    <path d="M-60,-140 L60,-140 L90,120 L-90,120 Z" fill="#a8a8a0" stroke="#000" strokeWidth="4" />
    <circle cy="-190" r="48" fill="#a8a8a0" stroke="#000" strokeWidth="4" />
    <rect x="-110" y="120" width="220" height="60" fill="#8a8a84" stroke="#000" strokeWidth="4" />
    {[[-40, -200], [20, -170], [-70, 40], [50, 80], [-120, -100], [130, -60], [0, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14 + (i % 3) * 6} fill="#4a7a3a" opacity={musgo} />)}
  </g>
);

// 7. Highgate: ángeles con musgo, lápidas torcidas, hiedra. Somos amigas
export const Highgate: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const hiedra = interpolate(g, [2817, 2880], [0, 1], clamp);
  return (
    <Escena id="hi54" dur={dur} y={1050} z={[1.02, 1.07]}>
      <rect width="1080" height="1920" fill="#3a4640" />
      {[[100, 1000, 1.4], [960, 950, 1.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0,-400 C140,-300 160,-100 0,0 C-160,-100 -140,-300 0,-400 Z" fill="#1e3a24" stroke="#000" strokeWidth="4" /></g>
      ))}
      <rect x="-20" y="1300" width="1120" height="640" fill="#2a3a24" />
      {[[180, 1330, -12], [400, 1300, 8], [880, 1340, -7], [700, 1290, 14]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`} opacity={aparece(g, 2761 + i * 4)}><Lapida x={x} y={y} s={0.7} texto={["", ""]} /></g>
      ))}
      <g transform="translate(540 960)" opacity={aparece(g, 2698)}><Angel musgo={aparece(g, 2726)} /></g>
      {hiedra > 0 && [[-20, 600], [1100, 700]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x},${y} C${x + (i ? -120 : 120)},${y + 200} ${x + (i ? -60 : 60)},${y + 400} ${x + (i ? -160 : 160)},${y + 700 * hiedra}`} stroke="#2a6a2a" strokeWidth="8" fill="none" />
          {Array.from({ length: Math.floor(10 * hiedra) }).map((_, j) => <ellipse key={j} cx={x + (i ? -1 : 1) * (60 + (j % 3) * 40)} cy={y + j * 70} rx="22" ry="14" fill="#3a8a3a" stroke="#000" strokeWidth="2" />)}
        </g>
      ))}
      <Cartel x={540} y={300} w={440} k={aparece(g, 2640)} texto="HIGHGATE" fs={64} fondo="#1b1424" color="#e9e4d4" />
      {g >= 2885 && <g transform={`translate(720 1760) scale(${E})`} opacity={aparece(g, 2885)}><Emily frame={frame} unas boca={g >= 2953 ? "sonrisa" : "linea"} /></g>}
      <g transform="translate(400 1760) scale(0.58)"><EddaCuerpo id="edHi54" brazos="juntas" cierre={cierreAuto(g, 0.55)} /></g>
      {g >= 3054 && <g transform="translate(560 1180) scale(1.1)" opacity={aparece(g, 3054)}><Cuervo graznido={0} /></g>}
      <Niebla frame={frame} k={0.8} y={1450} />
    </Escena>
  );
};

// 8. Fermín toma notas: en España enterramos demasiado ordenado
export const Apuntes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  return (
    <Escena id="ap54" dur={dur} y={1000}>
      <rect width="1080" height="1920" fill="#3a4640" />
      <rect x="-20" y="1500" width="1120" height="440" fill="#2a3a24" />
      <g transform="translate(540 680) rotate(-2)">
        <rect x="-330" y="-300" width="660" height="560" fill="#f8f6ee" stroke="#000" strokeWidth="6" />
        <text y="-230" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">NOTAS · F.</text>
        <text x="-280" y="-150" fontFamily={fuenteMano} fontSize="38" fill="#1b1424" opacity={aparece(g, 3140)}>España:</text>
        <g transform="translate(-160 -60)" opacity={aparece(g, 3208)}>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={c * 40 - 80} y={r * 34 - 50} width="34" height="28" fill="none" stroke="#1b1424" strokeWidth="3" />))}
        </g>
        <text x="20" y="-150" fontFamily={fuenteMano} fontSize="38" fill="#1b1424" opacity={aparece(g, 3140)}>Londres:</text>
        <g transform="translate(160 -60)" opacity={aparece(g, 3217)}>
          {[-60, 0, 60].map((x, i) => <rect key={x} x={x - 20} y="-50" width="40" height="70" rx="18" fill="none" stroke="#1b1424" strokeWidth="3" transform={`rotate(${(i - 1) * 14} ${x} 0)`} />)}
        </g>
        <text x="-280" y="110" fontFamily={fuenteMano} fontSize="40" fill="#c8142c" opacity={aparece(g, 3239)}>Demasiado ordenado.</text>
        <path d="M-280,130 L200,130" stroke="#c8142c" strokeWidth="4" opacity={aparece(g, 3256)} />
      </g>
      <g transform="translate(540 1900) scale(0.95)"><Fermin cierre={0.5} /></g>
    </Escena>
  );
};

const Sarcofago: React.FC = () => (
  <g>
    <path d="M-150,-420 C-160,-460 160,-460 150,-420 L130,360 L-130,360 Z" fill="#c8942a" stroke="#000" strokeWidth="6" />
    <path d="M-120,-400 C-120,-440 120,-440 120,-400 L105,340 L-105,340 Z" fill="#2a4a8a" stroke="#000" strokeWidth="4" />
    <ellipse cy="-300" rx="80" ry="90" fill="#e0b050" stroke="#000" strokeWidth="4" />
    <path d="M-40,-310 l30,0 M10,-310 l30,0" stroke="#000" strokeWidth="8" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-100,${-120 + i * 100} L100,${-120 + i * 100}`} stroke="#c8942a" strokeWidth="10" />)}
  </g>
);

// 9. Museo Británico: sala egipcia, muchas momias, ninguna como Nefer
export const Britanico: React.FC<PropsEscena> = ({ desde, dur }) => {
  const g = useCurrentFrame() + desde;
  const n = Math.min(9, Math.max(3, Math.floor((g - 3478) / 6) + 3));
  const pos = [[540, 900, 0.5], [270, 900, 0.5], [810, 900, 0.5], [130, 760, 0.35], [400, 740, 0.35], [680, 740, 0.35], [950, 760, 0.35], [270, 640, 0.25], [810, 640, 0.25]];
  return (
    <Escena id="bm54" dur={dur} y={1050} z={[1.05, 1]}>
      <rect width="1080" height="1920" fill="#d8c8a4" />
      <rect x="-20" y="1180" width="1120" height="760" fill="#a8885a" />
      {pos.slice(0, n).reverse().map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Sarcofago /></g>)}
      <Cartel x={540} y={300} w={560} k={aparece(g, 3365)} texto="MUSEO BRITÁNICO" fs={48} fondo="#1b1424" color="#e9e4d4" />
      <g transform="translate(540 1820) scale(0.6)"><EddaCuerpo id="edBm54" brazos={g >= 3623 ? "libro" : "juntas"} cierre={cierreAuto(g, 0.55)} /></g>
      {g >= 3640 && (
        <g transform="translate(810 1620) rotate(6)" opacity={aparece(g, 3640)}>
          <rect x="-170" y="-100" width="340" height="200" fill="#f4f0e6" stroke="#000" strokeWidth="5" />
          <text y="-30" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">Recuerdos</text>
          <text y="30" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">de Nefer</text>
        </g>
      )}
    </Escena>
  );
};

// 10. Mamá prueba el té con leche. Con miedo
export const Te: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Escena id="te54" dur={dur} y={1050}>
      <rect width="1080" height="1920" fill="#e8d4c4" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={(i % 4) * 300 + 90} cy={Math.floor(i / 4) * 300 + 300} r="40" fill="#d8b4a4" />)}
      <rect x="-20" y="1560" width="1120" height="380" fill="#8a5a4a" />
      <g transform="translate(400 1740)"><Mama susto={g >= 3869 ? 0.6 : 0} sonrisa={entre(g, 3803, 3869) ? 0.4 : 0} /></g>
      <rect x="520" y="1380" width="420" height="30" fill="#5a3a2a" stroke="#000" strokeWidth="4" />
      <g transform="translate(720 1330)">
        <path d="M-70,-60 L70,-60 L55,40 L-55,40 Z" fill="#f4f0e6" stroke="#000" strokeWidth="5" />
        <path d="M70,-40 C110,-40 110,10 62,10" stroke="#000" strokeWidth="5" fill="none" />
        <ellipse cx="0" cy="-60" rx="70" ry="14" fill="#c89a6a" stroke="#000" strokeWidth="4" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 30},-90 c-15,-30 15,-50 0,-80`} stroke="#fff" strokeWidth="5" fill="none" opacity={0.4 + 0.3 * Math.sin(frame * 0.2 + i)} />)}
      </g>
      <Nota x={720} y={1060} k={aparece(g, 3759)} fs={40} color="#1b1424">(con leche)</Nota>
      <Nota x={400} y={600} k={aparece(g, 3877)} fs={48} color="#1b1424">(con miedo)</Nota>
    </Escena>
  );
};

// 11. Despedida: caja nueva para Lunes, negra, letras doradas
export const Despedida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <Escena id="de54" dur={dur} y={1050} z={[1, 1.06]}>
      <rect width="1080" height="1920" fill="#d8d4cc" />
      <rect x="-20" y="1620" width="1120" height="320" fill="#9a948a" />
      <g transform="translate(540 330)">
        <rect x="-300" y="-70" width="600" height="140" rx="10" fill="#f2d04a" stroke="#000" strokeWidth="5" />
        <text y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">DEPARTURES</text>
        <text y="50" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="32" fill="#1b1424">SALIDAS</text>
      </g>
      <g transform={`translate(740 1720) scale(${E})`}><Emily frame={frame} unas brazos={entre(g, 3990, 4060) ? "papel" : "abajo"} boca="linea" /></g>
      <g transform="translate(330 1720) scale(0.6)"><EddaCuerpo id="edDe54" brazos="juntas" cierre={cierreAuto(g, 0.55)} /></g>
      {g >= 4067 && <g transform={`translate(540 820) scale(${1.3 * aparece(g, 4067)})`}><CajaNueva letras={aparece(g, 4166)} /></g>}
      {g >= 4183 && [[-200, -60], [210, -80], [0, -170]].map(([x, y], i) => (
        <path key={i} transform={`translate(${540 + x} ${820 + y}) scale(${0.8 + 0.4 * Math.abs(Math.sin(frame * 0.3 + i))})`} d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5 Z" fill="#f2d04a" />
      ))}
    </Escena>
  );
};

// 12. En casa: Lunes no estrena la caja. Pero la mira
export const LaMira: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const giro = interpolate(g, [4405, 4430], [0, 0.8], clamp);
  return (
    <Escena id="lm54" dur={dur} y={1000} z={[1.05, 1.12]}>
      <Cuarto />
      <rect x="80" y="1180" width="920" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
      <rect x="120" y="1220" width="30" height="430" fill="#3a2418" /><rect x="930" y="1220" width="30" height="430" fill="#3a2418" />
      <g transform="translate(330 1060) scale(1)"><CajaLunes abierta antena={giro + Math.sin(frame * 0.05) * 0.1} /></g>
      <g transform="translate(760 1085)"><CajaNueva /></g>
      <Nota x={760} y={880} k={aparece(g, 4288)} fs={38} color="#e9e4d4">(sin estrenar)</Nota>
    </Escena>
  );
};

// 13. Emily vendrá en verano. Mamá: no. Fermín prepara la habitación de invitados. Con tapa
export const Invitados: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 4529 ? 0 : g < 4596 ? 1 : 2;
  const tapa = interpolate(g, [4708, 4730], [-400, 0], clamp);
  return (
    <Escena id="in54" dur={dur} y={1050}>
      <Cuarto />
      {fase === 0 && (
        <g transform="translate(540 760)" opacity={aparece(g, 4462)}>
          <rect x="-260" y="-200" width="520" height="400" fill="#f8f6ee" stroke="#000" strokeWidth="6" />
          <rect x="-260" y="-200" width="520" height="90" fill="#1b1424" />
          <text y="-140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#fff">VERANO</text>
          <text y="40" textAnchor="middle" fontFamily={fuenteMano} fontSize="70" fill="#5a2a5a">Emily</text>
        </g>
      )}
      {fase === 1 && (
        <g>
          <g transform="translate(540 1720) scale(1.1)"><Mama niega={Math.sin(frame * 0.5)} /></g>
          <Bocadillo x={540} y={640} w={240} k={aparece(g, 4529)}>«No.»</Bocadillo>
        </g>
      )}
      {fase === 2 && (
        <g>
          <g transform="translate(540 300)">
            <rect x="-220" y="-60" width="440" height="120" rx="10" fill="#f4f0e6" stroke="#000" strokeWidth="5" />
            <text y="18" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#1b1424">INVITADOS</text>
          </g>
          <g transform="translate(580 1720)">
            <Ataud abierto s={0.9} color="#1b1424" />
            <ellipse cx="-200" cy="-110" rx="70" ry="34" fill="#f4f0e6" stroke="#000" strokeWidth="4" />
          </g>
          {g >= 4708 && <g transform={`translate(580 ${1560 + tapa}) rotate(-6)`}><path d="M-300,-20 L-340,-120 L-260,-200 L300,-200 L340,-110 L300,-20 Z" transform="scale(0.9)" fill="#1b1424" stroke="#000" strokeWidth="6" /></g>}
          <g transform="translate(180 1800) scale(0.8)"><Fermin cierre={0.5} /></g>
        </g>
      )}
    </Escena>
  );
};
