import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, espiral, fuenteMano, fuenteTitulo, parpadeoVela } from "../comun";
import { Dedo, EddaCuerpo, GorroFiesta, Mama, cierreAuto } from "../lunes/personajes";
import { Marta, Pablo } from "../lunes/secundarios";
import { PabloCuerpo } from "../cita/escenas2";
import { Fundir, Lienzo, LuzVela, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

const COLORES = ["#ff8fc0", "#f2d04a", "#7ac6ff", "#9be07a", "#ff9a3a"];

// ---------- Piezas ----------

export const Guirnalda: React.FC<{ y: number; texto?: string; caida?: number }> = ({ y, texto = "FELIZ CUMPLE", caida = 0 }) => {
  const letras = texto.split("");
  const n = letras.length;
  return (
    <g>
      <path d={`M0,${y} Q540,${y + 140 + caida * 120} 1080,${y}`} stroke="#d8d0c0" strokeWidth="4" fill="none" />
      {letras.map((l, i) => {
        const t = (i + 0.5) / n;
        const x = t * 1080;
        const yy = y + 2 * t * (1 - t) * (140 + caida * 120) * 2;
        const r = (t - 0.5) * 20 + (i === n - 2 ? caida * 50 : 0);
        return (
          <g key={i} transform={`translate(${x} ${yy}) rotate(${r})`}>
            <path d="M-36,0 L36,0 L0,80 Z" fill={COLORES[i % COLORES.length]} stroke="#000" strokeWidth="4" />
            <text x="0" y="38" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#1b1424">{l}</text>
          </g>
        );
      })}
    </g>
  );
};

const Globo: React.FC<{ x: number; y: number; color: string; s?: number; hilo?: [number, number] }> = ({ x, y, color, s = 1, hilo }) => (
  <g>
    {hilo && <path d={`M${x},${y + 95 * s} Q${(x + hilo[0]) / 2 + 20},${(y + hilo[1]) / 2} ${hilo[0]},${hilo[1]}`} stroke="#cfc9d6" strokeWidth="3" fill="none" />}
    <ellipse cx={x} cy={y} rx={70 * s} ry={88 * s} fill={color} stroke="#000" strokeWidth="5" />
    <ellipse cx={x - 24 * s} cy={y - 34 * s} rx={12 * s} ry={22 * s} fill="#fff" opacity="0.5" />
    <path d={`M${x - 10 * s},${y + 98 * s} L${x},${y + 86 * s} L${x + 10 * s},${y + 98 * s} Z`} fill={color} stroke="#000" strokeWidth="3" />
  </g>
);

const Estallido: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) =>
  t <= 0 || t >= 1 ? null : (
    <g transform={`translate(${x} ${y}) scale(${0.6 + t * 0.8})`} opacity={1 - t}>
      <path d="M0,-90 L20,-30 L80,-60 L40,-5 L95,25 L30,30 L40,90 L0,45 L-40,90 L-30,30 L-95,25 L-40,-5 L-80,-60 L-20,-30 Z" fill="#f2efe6" stroke="#000" strokeWidth="5" />
    </g>
  );

// Tarta rosa con forma de lápida. Base en (0,0), ~420 de ancho
export const Tarta: React.FC<{ piedra?: number; velas?: number; llamas?: number[]; texto?: number; frame?: number }> = ({
  piedra = 0, velas = 0, llamas = [], texto = 1, frame = 0,
}) => {
  const mezcla = (a: string, b: string) => (piedra > 0.5 ? b : a);
  return (
    <g>
      <ellipse cx="0" cy="8" rx="250" ry="34" fill="#c9c4d2" stroke="#000" strokeWidth="5" />
      <path d="M-200,0 L-200,-260 C-200,-400 200,-400 200,-260 L200,0 Z" fill={mezcla("#ff9ccc", "#7a7480")} stroke="#000" strokeWidth="6" />
      <path
        d="M-200,-250 C-200,-390 200,-390 200,-250 L200,-220 C180,-180 160,-240 140,-200 C120,-160 100,-230 80,-200 C60,-160 40,-230 20,-195 C0,-160 -20,-230 -40,-200 C-60,-160 -80,-230 -100,-200 C-120,-160 -140,-230 -160,-200 C-175,-175 -190,-220 -200,-210 Z"
        fill={mezcla("#fff0f6", "#9a94a0")} stroke="#000" strokeWidth="5"
      />
      {[-150, -75, 0, 75, 150].map((x) => (
        <circle key={x} cx={x} cy={-40} r="14" fill={mezcla("#e8445a", "#5a5560")} stroke="#000" strokeWidth="3" />
      ))}
      <defs>
        <clipPath id="tartaTexto">
          <rect x="-200" y="-200" width={400 * texto} height="160" />
        </clipPath>
      </defs>
      <text x="0" y="-100" textAnchor="middle" fontFamily={fuenteMano} fontSize="74" fill={mezcla("#b0124a", "#2a2630")} clipPath="url(#tartaTexto)">Edda</text>
      {piedra > 0.5 && (
        <g stroke="#2a2630" strokeWidth="4" fill="none">
          <path d="M-160,-300 L-120,-250 L-140,-200" />
          <path d="M150,-120 L120,-80 L140,-40" />
          <text x="0" y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#2a2630" stroke="none">R.I.P.</text>
        </g>
      )}
      {Array.from({ length: velas }).map((_, i) => {
        const x = -170 + (i * 340) / Math.max(1, velas - 1);
        const y = -310 - Math.sqrt(Math.max(0, 1 - (x / 200) ** 2)) * 50;
        const llama = llamas[i] ?? 0;
        return (
          <g key={i} transform={`translate(${x} ${y + 40})`}>
            <rect x="-7" y="-60" width="14" height="60" fill={i % 2 ? "#7ac6ff" : "#ff8fc0"} stroke="#000" strokeWidth="3" />
            <path d="M0,-60 L0,-70" stroke="#000" strokeWidth="3" />
            {llama > 0.02 && (
              <path
                transform={`translate(0 -70) scale(${llama * (0.9 + 0.2 * Math.sin(frame * 0.7 + i))})`}
                d="M0,0 C-10,-12 -4,-28 1,-40 C6,-28 11,-12 0,0 Z" fill={PALETA.vela} stroke="#000" strokeWidth="2"
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

const Crisantemos: React.FC = () => (
  <g>
    {[[-60, -150, "#f2efe6"], [0, -190, "#e9e0a8"], [60, -150, "#f2efe6"], [-30, -100, "#e9e0a8"], [35, -105, "#f2efe6"]].map(([x, y, c], i) => (
      <g key={i}>
        <path d={`M0,0 Q${(x as number) * 0.5},${(y as number) * 0.5} ${x},${y}`} stroke="#3d6a2a" strokeWidth="6" fill="none" />
        {Array.from({ length: 14 }).map((_, k) => {
          const a = (k / 14) * Math.PI * 2;
          return (
            <ellipse key={k} cx={(x as number) + Math.cos(a) * 22} cy={(y as number) + Math.sin(a) * 22} rx="20" ry="7"
              transform={`rotate(${(a * 180) / Math.PI} ${(x as number) + Math.cos(a) * 22} ${(y as number) + Math.sin(a) * 22})`}
              fill={c as string} stroke="#000" strokeWidth="2" />
          );
        })}
        <circle cx={x as number} cy={y as number} r="14" fill={c as string} stroke="#000" strokeWidth="2" />
      </g>
    ))}
    <path d="M-34,0 L34,0 L18,90 L-18,90 Z" fill="#1b1826" stroke="#000" strokeWidth="4" />
    <path d="M-30,20 L30,20" stroke="#5a1d2e" strokeWidth="10" />
  </g>
);

const Mesa: React.FC<{ y: number; mantel?: string }> = ({ y, mantel = "#ff9ccc" }) => (
  <g>
    <rect x="-20" y={y} width="1120" height={1920 - y} fill="#2a1d1e" />
    <path d={`M-20,${y} L1100,${y} L1100,${y + 110} ${Array.from({ length: 23 }).map((_, i) => `L${1100 - (i + 0.5) * 49},${y + 110 + (i % 2 ? 0 : 26)}`).join(" ")} L-20,${y + 110} Z`} fill={mantel} stroke="#000" strokeWidth="5" />
    {[80, 260, 440, 620, 800, 980].map((x) => (
      <circle key={x} cx={x} cy={y + 50} r="12" fill="#fff0f6" opacity="0.8" />
    ))}
  </g>
);

const Silla: React.FC<{ x: number; y: number; gorro?: boolean }> = ({ x, y, gorro = false }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-80,0 L-80,-300 C-80,-340 80,-340 80,-300 L80,0 Z" fill="#3a2a2a" stroke="#000" strokeWidth="6" />
    <path d="M-50,-60 L-50,-270 M0,-60 L0,-290 M50,-60 L50,-270" stroke="#241818" strokeWidth="12" />
    {gorro && (
      <g transform="translate(0 -330) scale(0.45) translate(-975 -225)">
        <GorroFiesta />
      </g>
    )}
  </g>
);

// ---------- Escenas ----------

// 2. Mamá y la fiesta (globo en mano, salta de ilusión)
export const MamaFiesta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const salto = Math.abs(Math.sin(frame * 0.25)) * 40 * interpolate(g, [480, 500], [1, 0.3], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="mfiesta">
        <g transform={camara(frame, [[0, 420, 1000, 1.15], [185, 420, 1000, 1.2], [205, 700, 1050, 1.25], [dur, 720, 1050, 1.3]])}>
          <PapelPintado color="#3e3a4c" raya="#373344" />
          <Guirnalda y={300} />
          <g transform={`translate(330 ${1650 - salto})`}>
            <Globo x={150} y={-1000} color="#ff8fc0" s={1.3} hilo={[130, -780]} />
            <Mama globo />
          </g>
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(800 1700) scale(0.95)">
            <EddaCuerpo id="edMF" sombrero brazos="colgando" cierre={cierreAuto(frame, 0.5, 4)} mx={interpolate(g, [490, 505], [-26, 0], clamp)} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. La invitación negra
export const Invitacion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [683, 698], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const lazo = interpolate(g, [738, 746], [0, 1], clamp);
  const linea = (a: number, b: number) => interpolate(g, [a, b], [0, 1], clamp);
  const lineas: [string, number, number][] = [
    ["Con profundo pesar,", 848, 884],
    ["os comunicamos que", 886, 930],
    ["Edda cumple", 930, 950],
    ["13 años", 950, 972],
  ];
  return (
    <AbsoluteFill>
      <Lienzo id="invit" fondo="#2a1d1e">
        <g transform={camara(frame, [[0, 540, 760, 1], [dur, 540, 760, 1.08]])}>
          <rect width="1080" height="1920" fill="#3a2a28" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M0,${i * 170 + 40} C300,${i * 170 + 20} 700,${i * 170 + 70} 1080,${i * 170 + 40}`} stroke="#33241f" strokeWidth="10" fill="none" />
          ))}
          <g transform={`translate(${interpolate(entra, [0, 1], [-700, 540])} 760) rotate(${interpolate(entra, [0, 1], [-25, -3])})`}>
            <rect x="-380" y="-470" width="760" height="940" fill="#0b090d" stroke="#000" strokeWidth="8" />
            <rect x="-350" y="-440" width="700" height="880" fill="none" stroke="#8f8aa3" strokeWidth="3" />
            <path d={espiral(-300, -390, 1.5, 22)} stroke="#8f8aa3" strokeWidth="3" fill="none" />
            <path d={espiral(300, 390, 1.5, 22)} stroke="#8f8aa3" strokeWidth="3" fill="none" />
            {lineas.map(([t, a, b], i) => (
              <g key={i}>
                <defs>
                  <clipPath id={`inv${i}`}>
                    <rect x="-330" y={-240 + i * 130 - 70} width={660 * linea(a, b)} height="110" />
                  </clipPath>
                </defs>
                <text x="0" y={-240 + i * 130} textAnchor="middle" fontFamily={fuenteMano} fontSize={i >= 2 ? 60 : 48} fill="#d9d4e6" clipPath={`url(#inv${i})`}>{t}</text>
              </g>
            ))}
            <g transform={`translate(0 -470) scale(${lazo})`} opacity={lazo}>
              <path d="M0,0 C-90,-80 -150,-10 -120,40 C-80,70 -30,20 0,0 Z M0,0 C90,-80 150,-10 120,40 C80,70 30,20 0,0 Z" fill="#050507" stroke="#4a4458" strokeWidth="4" />
              <path d="M-10,10 L-60,120 L-30,110 L-20,140 Z M10,10 L60,120 L30,110 L20,140 Z" fill="#050507" stroke="#4a4458" strokeWidth="4" />
              <circle r="20" fill="#050507" stroke="#4a4458" strokeWidth="4" />
            </g>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. En clase: Marta llora y Pablo da el pésame
export const ClasePesame: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const reverencia = interpolate(g, [1078, 1092, 1140, 1150], [0, 1, 1, 0.6], clamp);
  const sollozo = Math.sin(frame * 0.9) * 5;
  return (
    <AbsoluteFill>
      <Lienzo id="clasep">
        <g transform={camara(frame, [[0, 330, 980, 1.35], [62, 330, 980, 1.4], [80, 760, 980, 1.35], [dur, 760, 960, 1.42]])}>
          <rect width="1080" height="1920" fill="#2c3a34" />
          <rect x="80" y="240" width="920" height="440" fill="#1d2a22" stroke="#4a3a28" strokeWidth="20" />
          <text x="540" y="470" textAnchor="middle" fontFamily={fuenteMano} fontSize="60" fill="#d8dcd0" opacity="0.8">Hoy: los volcanes</text>
          <g transform={`translate(320 ${1320 + sollozo}) scale(1.05)`}>
            <Marta susto={0.6} />
            {[-1, 1].map((s) =>
              [0, 1, 2, 3].map((k) => {
                const t = (frame * 0.06 + k / 4) % 1;
                return <circle key={`${s}${k}`} cx={s * (40 + t * 110)} cy={-430 + t * 30 + t * t * 240} r={8 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
              }),
            )}
          </g>
          <g transform={`translate(780 1320) rotate(${reverencia * 14} 0 0)`}>
            <Pablo />
            <Dedo d={`M90,-240 C40,-200 10,-${200 - reverencia * 10} -20,-${220 - reverencia * 20}`} grosor={24} color="#5e6a4a" />
          </g>
          <rect x="-20" y="1300" width="1120" height="70" fill="#6a4a30" stroke="#000" strokeWidth="6" />
          <rect x="-20" y="1370" width="1120" height="600" fill="#3a2a1e" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Los globos: Edda los pincha uno a uno
const PINCHAZOS = [1256, 1268, 1280, 1292, 1478];
export const Globos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const pos: [number, number, string][] = [
    [640, 930, COLORES[0]], [790, 890, COLORES[1]], [700, 770, COLORES[2]], [850, 740, COLORES[3]], [600, 700, COLORES[4]],
  ];
  // la mano con el alfiler se acerca al globo que toca
  const siguiente = PINCHAZOS.findIndex((p) => g < p + 2);
  const objetivo = siguiente >= 0 ? pos[siguiente] : pos[4];
  const anterior = siguiente > 0 ? pos[siguiente - 1] : [560, 1000];
  const k = siguiente >= 0 ? interpolate(g, [PINCHAZOS[siguiente] - 8, PINCHAZOS[siguiente]], [0, 1], clamp) : 1;
  const mx = interpolate(k, [0, 1], [anterior[0] as number, objetivo[0] as number]) - 590;
  const my = interpolate(k, [0, 1], [anterior[1] as number, objetivo[1] as number]) - 800;
  return (
    <AbsoluteFill>
      <Lienzo id="globos">
        <g transform={camara(frame, [[0, 600, 1050, 1.05], [140, 600, 1050, 1.05], [175, 450, 1020, 1.5], [290, 450, 1020, 1.6], [305, 600, 1000, 1.15], [dur, 600, 1000, 1.2]])}>
          <PapelPintado color="#3e3a4c" raya="#373344" />
          <Guirnalda y={160} />
          {pos.map(([x, y, c], i) =>
            g < PINCHAZOS[i] ? (
              <Globo key={i} x={x} y={y + Math.sin(frame * 0.07 + i) * 8} color={c} hilo={[760, 1640]} />
            ) : (
              <Estallido key={i} x={x} y={y} t={(g - PINCHAZOS[i]) / 7} />
            ),
          )}
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a1d1e" />
          {pos.map(([, , c], i) =>
            g >= PINCHAZOS[i] + 6 ? <path key={i} d={`M${560 + i * 60},1650 c10,-20 30,-20 40,0 c-10,10 -30,10 -40,0 Z`} fill={c} stroke="#000" strokeWidth="3" /> : null,
          )}
          <g transform="translate(420 1700) scale(1.1)">
            <EddaCuerpo id="edGl" sombrero brazos="izquierdo" cierre={cierreAuto(frame, 0.5, 1)} mx={14} my={-20} />
          </g>
          {/* brazo con alfiler que persigue los globos */}
          <g>
            <Dedo d={`M488,1106 C560,1060 ${560 + mx * 0.5},${980 + my * 0.5} ${590 + mx},${840 + my}`} grosor={22} color={PALETA.ciruela} />
            <circle cx={590 + mx} cy={832 + my} r="16" fill={PALETA.piel} stroke="#000" strokeWidth="4" />
            <path d={`M${590 + mx},${818 + my} L${590 + mx},${760 + my}`} stroke="#c9ccd6" strokeWidth="5" />
            <circle cx={590 + mx} cy={818 + my} r="7" fill="#b01c2e" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Nadie viene: el reloj avanza y mamá come ganchitos
export const Reloj: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const hora = 5 + interpolate(g, [1600, 1612], [0, 1], clamp) + interpolate(g, [1684, 1696], [0, 1], clamp);
  const minutos = (hora - 5) * 360;
  const come = g >= 1690 ? g - 1690 : -1;
  return (
    <AbsoluteFill>
      <Lienzo id="reloj">
        <g transform={camara(frame, [[0, 540, 820, 1.25], [80, 540, 800, 1.25], [100, 540, 1000, 1], [338, 540, 1000, 1.02], [360, 770, 900, 1.6], [dur, 770, 900, 1.7]])}>
          <PapelPintado color="#3e3a4c" raya="#373344" />
          <Guirnalda y={160} caida={interpolate(g, [1690, 1720], [0, 1], clamp)} />
          <g transform="translate(540 560)">
            <circle r="150" fill="#e8e1cc" stroke="#000" strokeWidth="10" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d="M0,-128 L0,-108" stroke="#000" strokeWidth="6" transform={`rotate(${i * 30})`} />
            ))}
            <path d="M0,0 L0,-70" stroke="#000" strokeWidth="12" strokeLinecap="round" transform={`rotate(${hora * 30})`} />
            <path d="M0,0 L0,-115" stroke="#000" strokeWidth="7" strokeLinecap="round" transform={`rotate(${minutos})`} />
            <circle r="10" fill="#000" />
          </g>
          <Silla x={560} y={1300} gorro />
          <Silla x={1010} y={1300} gorro />
          <Silla x={70} y={1300} gorro />
          <g transform="translate(290 1620)">
            <Mama come={come} />
          </g>
          <g transform="translate(790 1640)">
            <EddaCuerpo id="edRe" sombrero brazos="juntas" cierre={cierreAuto(frame, 0.5, 5)} />
          </g>
          <Mesa y={1320} />
          <g transform="translate(400 1320)">
            <path d="M-90,0 C-90,-70 90,-70 90,0 Z" fill="#e9e6ee" stroke="#000" strokeWidth="5" transform="scale(1 -0.6)" />
            {Array.from({ length: Math.max(0, 9 - Math.floor(Math.max(0, come) / 18)) }).map((_, i) => (
              <path key={i} d={`M${-60 + i * 15},${-10 - (i % 3) * 10} c8,-14 20,-4 28,-12`} stroke="#f08a1c" strokeWidth="11" fill="none" strokeLinecap="round" />
            ))}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La tarta: una lápida comestible
export const TartaEscena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [1985, 2010], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const texto = interpolate(g, [2096, 2128], [0, 1], clamp);
  const piedra = g >= 2176 && g < 2232 ? 1 : 0;
  const rayo = interpolate(g, [2174, 2176, 2180, 2183, 2188], [0, 1, 0.2, 0.8, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="tarta">
        <g transform={camara(frame, [[0, 540, 1000, 1], [190, 540, 1000, 1.1], [215, 540, 980, 1.35], [dur, 540, 980, 1.4]])}>
          <PapelPintado color={piedra ? "#22202c" : "#3e3a4c"} raya={piedra ? "#1c1a24" : "#373344"} />
          <Guirnalda y={160} caida={1} />
          <Mesa y={1300} mantel={piedra ? "#5a5560" : "#ff9ccc"} />
          <g transform={`translate(${interpolate(entra, [0, 1], [-400, 540])} 1300) scale(1.25)`}>
            <Tarta piedra={piedra} texto={texto} />
          </g>
          {entra < 1 && (
            <>
              <path d={`M-40,1250 L${interpolate(entra, [0, 1], [-400, 540]) - 230},1260`} stroke="#08070b" strokeWidth="26" strokeLinecap="round" />
              <path d={`M-40,1330 L${interpolate(entra, [0, 1], [-400, 540]) + 240},1290`} stroke="#08070b" strokeWidth="26" strokeLinecap="round" />
            </>
          )}
        </g>
        <rect width="1080" height="1920" fill="#e8e6ff" opacity={rayo * 0.6} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// Lágrima de emoción (coordenadas de la cabeza)
export const Lagrima: React.FC<{ t: number }> = ({ t }) =>
  t <= 0 ? null : (
    <path
      d={`M${878 - t * 8},${505 + t * 140} c-12,18 -12,30 0,30 c12,0 12,-12 0,-30 Z`}
      fill="#bfe3f2" stroke="#000" strokeWidth="3" opacity={t > 0.95 ? 0 : 1}
    />
  );

// Matasuegras (coordenadas de la cabeza, sale de la boca)
export const Matasuegras: React.FC<{ largo: number; caida: number }> = ({ largo, caida }) =>
  largo <= 0 ? null : (
    <g transform={`translate(975 578) rotate(${caida * 60})`}>
      <rect x="0" y="-10" width="40" height="20" fill="#f2d04a" stroke="#000" strokeWidth="4" />
      <path d={`M40,-14 L${40 + largo * 300},-14 ${largo > 0.6 ? "" : `C${40 + largo * 330},-14 ${40 + largo * 330},14 ${40 + largo * 300},14`} L40,14 Z`} fill="#ff8fc0" stroke="#000" strokeWidth="5" />
      {largo > 0.6 && <path d={`M${40 + largo * 300},-14 C${70 + largo * 300},-14 ${70 + largo * 300},14 ${40 + largo * 300},14`} fill="#ff8fc0" stroke="#000" strokeWidth="5" />}
      {[0.3, 0.55, 0.8].map((p) => (
        <path key={p} d={`M${40 + largo * 300 * p},-14 L${40 + largo * 300 * p},14`} stroke="#c0507a" strokeWidth="4" />
      ))}
    </g>
  );

// 8. El deseo: sopla las velas, mamá se santigua
export const Deseo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const luz = parpadeoVela(g);
  const soplo = interpolate(g, [2420, 2426, 2440, 2446], [0, 1, 1, 0], clamp);
  const llamas = Array.from({ length: 13 }).map((_, i) => interpolate(g, [2426 + i * 1.2, 2430 + i * 1.2], [1, 0], clamp));
  const apagadas = g > 2445;
  const susto = interpolate(g, [2538, 2544, 2586, 2592], [0, 1, 1, 0], clamp);
  const santigua = g >= 2592 ? (g - 2592) / 22 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="deseo">
        <g transform={camara(frame, [[0, 450, 1080, 1.55], [200, 450, 1080, 1.6], [214, 600, 1000, 1.05], [dur, 600, 1000, 1.1]])}>
          <PapelPintado color="#2e2a3a" raya="#29253a" />
          <Guirnalda y={160} caida={1} />
          <g transform="translate(860 1640)">
            <Mama susto={susto} santiguarse={santigua} />
          </g>
          <g transform="translate(420 1560) scale(1.15)">
            <EddaCuerpo id="edDe" sombrero brazos="juntas" cierre={soplo > 0 ? 0.75 : cierreAuto(frame, 0.48, 2)} voz={soplo * 0.5} mx={0} my={10} />
          </g>
          <Mesa y={1320} />
          <g transform="translate(420 1330) scale(0.65)">
            <Tarta velas={13} llamas={llamas} frame={frame} />
          </g>
          {soplo > 0 &&
            [0, 1, 2].map((i) => (
              <path key={i} d={`M${400 + i * 20},${960 + i * 8} q${30 + i * 10},${30 + soplo * 20} ${10 - i * 10},${60 + soplo * 20}`} stroke="#d8d0e8" strokeWidth="7" fill="none" strokeLinecap="round" opacity={soplo} />
            ))}
          {apagadas &&
            Array.from({ length: 13 }).map((_, i) => {
              const x = 420 + (-170 + (i * 340) / 12) * 0.65;
              const t = Math.min(1, (g - 2445) / 60);
              return <path key={i} d={`M${x},${1040} c${-10 - t * 10},${-30} ${20 + t * 10},${-50} 0,${-90 - t * 60}`} stroke="#9a97a8" strokeWidth="4" fill="none" opacity={(1 - t) * 0.7} />;
            })}
        </g>
        <LuzVela cx="40%" cy="55%" luz={luz * (apagadas ? 0 : 1)} id="lvDe" fuerza={0.35} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. El regalo: un vestido rosa
export const Regalo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mira = interpolate(g, [2862, 2870], [26, 0], clamp);
  const balanceo = Math.sin(frame * 0.12) * 4;
  return (
    <AbsoluteFill>
      <Lienzo id="regalo">
        <g transform={camara(frame, [[0, 560, 1080, 1.15], [100, 560, 1080, 1.2], [118, 450, 1060, 1.7], [dur, 450, 1050, 1.8]])}>
          <PapelPintado color="#3e3a4c" raya="#373344" />
          <Guirnalda y={160} caida={1} />
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(200 1700) scale(0.9)">
            <Mama />
          </g>
          <g transform="translate(440 1720) scale(1.1)">
            <EddaCuerpo id="edRg" sombrero brazos="percha" cierre={cierreAuto(frame, 0.55, 6)} mx={mira} my={4} mueca={-1.2} cejas={-0.4} />
          </g>
          {/* Vestido rosa colgando de la percha */}
          <g transform={`translate(${440 + 262 * 1.1} ${1720 - 566 * 1.1}) rotate(${balanceo})`}>
            <path d="M0,0 L0,-30 C0,-46 22,-46 22,-30" stroke="#8a8278" strokeWidth="5" fill="none" />
            <path d="M-80,40 L0,0 L80,40" stroke="#8a8278" strokeWidth="6" fill="none" />
            <path d="M-60,40 L60,40 L70,140 L150,420 L-150,420 L-70,140 Z" fill="#ff9ccc" stroke="#000" strokeWidth="5" />
            {Array.from({ length: 10 }).map((_, i) => (
              <circle key={i} cx={-135 + i * 30} cy={420} r="18" fill="#ffc2de" stroke="#000" strokeWidth="3" />
            ))}
            <path d="M-70,140 L70,140" stroke="#ff6fa8" strokeWidth="14" />
            <path d="M0,140 C-40,110 -60,150 -30,165 Z M0,140 C40,110 60,150 30,165 Z" fill="#ff6fa8" stroke="#000" strokeWidth="3" />
            {[[-40, 230], [40, 260], [-80, 340], [60, 360], [0, 310]].map(([x, y], i) => (
              <path key={i} d={`M${x},${y} m0,8 c-12,-10 -8,-20 0,-12 c8,-8 12,2 0,12 Z`} fill="#fff" stroke="#000" strokeWidth="2" />
            ))}
          </g>
          {/* Caja de regalo abierta */}
          <g transform="translate(860 1660)">
            <path d="M-110,0 L-100,-160 L100,-160 L110,0 Z" fill="#7ac6ff" stroke="#000" strokeWidth="5" />
            <path d="M-12,-160 L-12,0 M12,-160 L12,0" stroke="#f2d04a" strokeWidth="10" />
            <path d="M-120,-170 L-40,-240 L80,-260 L120,-200 Z" fill="#7ac6ff" stroke="#000" strokeWidth="5" />
            <path d="M-150,-10 C-120,-60 -80,-20 -60,-60 C-30,-20 0,-50 20,-10" fill="#ffe08a" stroke="#000" strokeWidth="3" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Ding dong: Pablo con crisantemos
export const Timbre: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const vibra = g >= 3242 && g < 3275 ? Math.sin(g * 2.2) * 6 : 0;
  const abre = interpolate(g, [3284, 3300], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const asiente = interpolate(g, [3445, 3452, 3460, 3467], [0, 1, 0, 1], clamp) * (g < 3470 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Lienzo id="timbre">
        <g transform={camara(frame, [[0, 540, 1000, 1], [150, 540, 1000, 1.05], [170, 580, 1140, 1.7], [240, 580, 1140, 1.75], [258, 600, 1000, 1.08], [dur, 600, 1000, 1.12]])}>
          <PapelPintado />
          {/* Marco y exterior nocturno */}
          <rect x="190" y="560" width="520" height="1100" fill="#14122a" />
          <circle cx="600" cy="700" r="70" fill={PALETA.luna} opacity={abre} />
          <g opacity={abre}>
            <g transform="translate(450 1650) scale(0.95)">
              <PabloCuerpo frame={frame} traje ramo={<g transform="translate(150 -380)"><Crisantemos /></g>} />
            </g>
          </g>
          <rect x="190" y="560" width="520" height="1100" fill="none" stroke="#000" strokeWidth="14" />
          <rect x="170" y="540" width="560" height="30" fill="#2b1f1a" stroke="#000" strokeWidth="6" />
          {/* Puerta */}
          <g transform={`translate(${190 + vibra} 560) scale(${1 - abre * 0.82} 1)`}>
            <rect width="520" height="1100" fill="#3a2418" stroke="#000" strokeWidth="8" />
            <rect x="60" y="80" width="400" height="380" fill="#2e1c12" stroke="#000" strokeWidth="5" />
            <rect x="60" y="560" width="400" height="440" fill="#2e1c12" stroke="#000" strokeWidth="5" />
            <circle cx="450" cy="560" r="22" fill="#b8a079" stroke="#000" strokeWidth="4" />
          </g>
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          {g >= 3242 && g < 3280 && (
            <g opacity={interpolate(g, [3242, 3246, 3272, 3280], [0, 1, 1, 0], clamp)}>
              <text x="540" y="420" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="96" fill="#f2efe6" stroke="#000" strokeWidth="8" paintOrder="stroke fill">ding… dong</text>
            </g>
          )}
          <g transform="translate(880 1720)">
            <EddaCuerpo id="edTi" sombrero brazos="colgando" cierre={cierreAuto(frame, 0.45, 3) + asiente * 0.3} mx={-26} my={asiente * 10} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11a. De espaldas, mirando la pared
export const Pared: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const masca = (fase: number) => Math.max(0, Math.sin(frame * 0.3 + fase)) * 6;
  return (
    <AbsoluteFill>
      <Lienzo id="pared">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 1000, 1.12]])}>
          <PapelPintado color="#2a2636" raya="#252131" />
          <g transform="translate(540 520)">
            <circle r="90" fill="#e8e1cc" stroke="#000" strokeWidth="8" />
            <path d="M0,0 L0,-45" stroke="#000" strokeWidth="9" transform="rotate(240)" strokeLinecap="round" />
            <path d="M0,0 L0,-70" stroke="#000" strokeWidth="5" transform={`rotate(${frame * 0.4})`} strokeLinecap="round" />
          </g>
          {/* Edda de espaldas */}
          <g transform={`translate(390 ${1040 + masca(0)})`}>
            <path d="M-170,420 C-170,250 -120,190 0,180 C120,190 170,250 170,420 Z" fill={PALETA.ciruela} stroke="#000" strokeWidth="6" />
            <path d="M-150,40 C-160,-170 160,-170 150,40 L150,220 L120,190 L95,240 L65,195 L35,245 L5,195 L-25,245 L-55,195 L-85,240 L-115,190 L-150,220 Z" fill={PALETA.pelo} stroke="#000" strokeWidth="6" />
            <path d="M-110,-90 C-130,-40 -130,40 -120,180 L-95,170 C-100,60 -100,-40 -80,-110 Z" fill="#e7e5ee" stroke="#000" strokeWidth="4" />
            <g transform="translate(10 -100) scale(0.6) translate(-975 -225)">
              <GorroFiesta />
            </g>
          </g>
          {/* Pablo de espaldas */}
          <g transform={`translate(720 ${1070 + masca(1.5)})`}>
            <path d="M-170,390 C-170,230 -120,170 0,160 C120,170 170,230 170,390 Z" fill="#16141c" stroke="#000" strokeWidth="6" />
            <ellipse cx="0" cy="40" rx="120" ry="135" fill="#e0c8b4" stroke="#000" strokeWidth="6" />
            <path d="M-125,40 C-140,-130 140,-130 125,40 C110,90 -110,90 -125,40 Z" fill="#6b3d22" stroke="#000" strokeWidth="6" />
            <ellipse cx="-122" cy="50" rx="16" ry="28" fill="#e0c8b4" stroke="#000" strokeWidth="4" />
            <ellipse cx="122" cy="50" rx="16" ry="28" fill="#e0c8b4" stroke="#000" strokeWidth="4" />
          </g>
          {/* Respaldo del sofá */}
          <path d="M60,1380 C60,1300 1020,1300 1020,1380 L1040,1920 L40,1920 Z" fill="#4a1c26" stroke="#000" strokeWidth="8" />
          <path d="M540,1330 L540,1920" stroke="#2e0f16" strokeWidth="8" />
          {[200, 380, 700, 880].map((x) => (
            <circle key={x} cx={x} cy={1420} r="10" fill="#2e0f16" />
          ))}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11b. De frente: nadie sonríe
export const Sofa: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lienzo id="sofa">
        <g transform={camara(frame, [[0, 540, 1000, 1.2], [dur, 540, 1000, 1.3]])}>
          <rect width="1080" height="1920" fill="#191622" />
          <path d="M40,900 C40,820 1040,820 1040,900 L1060,1700 L20,1700 Z" fill="#4a1c26" stroke="#000" strokeWidth="8" />
          <g transform="translate(360 1500)">
            <EddaCuerpo id="edSo" sombrero brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} />
          </g>
          <g transform="translate(720 1560) scale(0.95)">
            <PabloCuerpo frame={frame} traje />
          </g>
          <circle cx="738" cy="1032" r="5" fill="#ff9ccc" stroke="#000" strokeWidth="1" />
          <circle cx="712" cy="1044" r="4" fill="#ff9ccc" stroke="#000" strokeWidth="1" />
          <rect x="20" y="1270" width="1040" height="460" rx="40" fill="#5a2230" stroke="#000" strokeWidth="8" />
          <rect x="-20" y="1700" width="1120" height="260" fill="#2a1d1e" />
          <g transform="translate(540 1420)">
            <ellipse rx="110" ry="24" fill="#e9e6ee" stroke="#000" strokeWidth="4" />
            <path d="M-50,-10 L40,-10 L40,-60 C0,-80 -50,-60 -50,-10 Z" fill="#ff9ccc" stroke="#000" strokeWidth="4" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
