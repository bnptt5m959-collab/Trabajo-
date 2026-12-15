import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, Dedo, EddaCuerpo, Mama, Ojo, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
const ROSA = "#f7b6d2";
const RUBIO = "#f2d04a";

// ---------- Piezas ----------

// Cabeza de Edda con peinado variable (coordenadas de EddaCabeza, centro ~ (960,430))
const CabezaSalon: React.FC<{
  id: string; cierre: number; mx?: number; color?: string; recto?: number; rizos?: number; caidos?: number; mechon?: string; cejas?: number;
}> = ({ id, cierre, mx = 0, color = PALETA.pelo, recto = 0, rizos = 0, caidos = 0, mechon = "#e7e5ee", cejas = 0 }) => {
  const r = recto; // 0 = picos, 1 = recto
  const pico = (y: number, base: number) => base + (y - base) * (1 - r);
  return (
    <g>
      <path d="M720,360 C700,150 1220,150 1200,360 L1215,660 L1180,620 L1160,680 L1130,630 L1100,690 L1070,650 L850,650 L820,690 L790,630 L760,680 L740,620 L705,660 Z" fill={color} stroke="#000" strokeWidth="5" />
      {rizos > 0 &&
        [700, 740, 1180, 1220].flatMap((x) =>
          [420, 520, 620].map((y) => (
            <g key={`${x}-${y}`} opacity={rizos} transform={`translate(${x} ${y + caidos * 80}) scale(1 ${1 + caidos * 1.6})`}>
              <circle r={caidos > 0.5 ? 18 : 36} fill={color} stroke="#000" strokeWidth="5" />
              <path d={caidos > 0.5 ? "M0,-14 L0,14" : "M-16,0 A16,16 0 1 1 0,16"} stroke="#000" strokeWidth="4" fill="none" />
            </g>
          )),
        )}
      <path d="M928,600 L926,740 L994,740 L992,600 Z" fill={PALETA.piel} stroke="#000" strokeWidth="5" />
      <path d="M760,380 C755,230 1165,230 1160,380 C1158,500 1060,620 960,640 C860,620 762,500 760,380 Z" fill={PALETA.piel} stroke="#000" strokeWidth="6" />
      <Ojo cx={880} cy={430} id={`${id}oi`} cierre={cierre} mx={mx} />
      <Ojo cx={1040} cy={430} id={`${id}od`} cierre={cierre} mx={mx} />
      <path d={`M800,${348 - cejas * 20} C830,${336 - cejas * 24} 880,${326 - cejas * 26} 930,${316 - cejas * 30}`} stroke="#000" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d={`M1120,${348 - cejas * 20} C1090,${336 - cejas * 24} 1040,${326 - cejas * 26} 990,${316 - cejas * 30}`} stroke="#000" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M962,480 C954,510 952,522 968,526" stroke="#4d4b63" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M930,578 Q960,578 990,578" stroke="#1a0d18" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path
        d={`M752,400 C735,190 1185,190 1168,400 L1150,${pico(330, 345)} L1120,${pico(372, 345)} L1090,${pico(326, 345)} L1060,${pico(368, 345)} L1030,${pico(322, 345)} L1000,${pico(364, 345)} L970,${pico(320, 345)} L940,${pico(362, 345)} L910,${pico(322, 345)} L880,${pico(366, 345)} L850,${pico(326, 345)} L820,${pico(372, 345)} L790,${pico(330, 345)} Z`}
        fill={color}
        stroke="#000"
        strokeWidth="5"
      />
      <path d={`M1080,212 C1110,240 1120,290 1120,${pico(372, 345)} L1090,${pico(326, 345)} C1092,280 1080,240 1060,214 Z`} fill={mechon} stroke="#000" strokeWidth="4" />
    </g>
  );
};

const PeloVanessa: React.FC<{ color?: string }> = ({ color = RUBIO }) => (
  <g>
    <path d="M-120,10 C-170,-60 -150,-170 -60,-180 C-20,-230 60,-220 90,-170 C170,-150 170,-40 120,10 C100,-60 60,-100 0,-100 C-60,-100 -100,-60 -120,10 Z" fill={color} stroke="#000" strokeWidth="5" />
    <circle cx="0" cy="-200" r="40" fill={color} stroke="#000" strokeWidth="5" />
    <path d="M-30,-238 L-10,-262 L10,-238 L30,-262" stroke="#e8445a" strokeWidth="10" fill="none" />
  </g>
);

const Dientes: React.FC = () => (
  <g>
    <path d="M-50,44 Q0,100 50,44 Z" fill="#fff" stroke="#000" strokeWidth="5" />
    {[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x},46 L${x},${70 - Math.abs(x) * 0.5}`} stroke="#000" strokeWidth="3" />)}
  </g>
);

// Vanessa, peluquera. Pies en (0,0)
const Vanessa: React.FC<{ frame: number; sonrie?: boolean; triste?: number; tijeras?: boolean; ojeras?: boolean; mechon?: boolean; brazos?: "abajo" | "arriba" | "papel" }> = ({
  frame, sonrie = true, triste = 0, tijeras = false, ojeras = false, mechon = false, brazos = "abajo",
}) => (
  <g>
    <Adulto
      id="vanessa"
      frame={frame}
      ropa="#f29ac4"
      pantalon="#f4efe0"
      piel="#f0cfb2"
      pelo={
        <g>
          <PeloVanessa />
          {mechon && <path d="M50,-170 C80,-140 90,-80 100,-20 L80,-20 C70,-80 60,-130 34,-160 Z" fill="#f4f2f8" stroke="#000" strokeWidth="4" />}
        </g>
      }
      boca={sonrie ? "linea" : triste > 0.5 ? "linea" : "o"}
      brazos={brazos}
      extra={
        <g>
          {sonrie && <Dientes />}
          {ojeras && [-40, 40].map((x) => <ellipse key={x} cx={x} cy="22" rx="34" ry="16" fill={PALETA.ojera} opacity="0.9" />)}
          {[-50, 50].map((x) => <circle key={x} cx={x} cy="36" r="14" fill="#e88aa8" opacity={sonrie ? 0.7 : 0} />)}
        </g>
      }
      cierre={triste > 0.5 ? 0.55 : undefined}
    />
    {tijeras && (
      <g transform={`translate(130 -330) rotate(${Math.sin(frame * 0.9) * 12})`}>
        <Tijeras abiertas={Math.abs(Math.sin(frame * 0.9))} />
      </g>
    )}
  </g>
);

const Tijeras: React.FC<{ abiertas: number; dobladas?: number }> = ({ abiertas, dobladas = 0 }) => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s} transform={`rotate(${s * abiertas * 14})`}>
        <path d={`M0,0 L${dobladas * 30 * s},-60 L${dobladas * 50 * s},-120`} stroke="#b8bcc4" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx={s * 20} cy="34" r="20" fill="none" stroke="#e8445a" strokeWidth="8" />
      </g>
    ))}
    <circle r="5" fill="#000" />
  </g>
);

const Salon: React.FC<{ apagado?: number }> = ({ apagado = 0 }) => (
  <g>
    <rect width="1080" height="1920" fill={ROSA} />
    {Array.from({ length: 10 }).map((_, i) => (
      <path key={i} transform={`translate(${60 + (i % 5) * 230} ${260 + Math.floor(i / 5) * 260})`} d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14 Z" fill="#f27aa8" opacity="0.6" />
    ))}
    <rect x="-20" y="1650" width="1120" height="300" fill="#f4e6ee" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 100 - 20} y={1650 + (i % 2) * 50} width="50" height="50" fill="#e6c8d8" />)}
    {apagado > 0 && <rect width="1080" height="1920" fill="#0b0b14" opacity={apagado * 0.75} />}
  </g>
);

// Espejo con la cabeza de Edda reflejada
const Espejo: React.FC<{ children: React.ReactNode; fondo?: string }> = ({ children, fondo = "#fde4ef" }) => (
  <g>
    <defs>
      <clipPath id="espejo14">
        <ellipse cx="540" cy="860" rx="420" ry="560" />
      </clipPath>
    </defs>
    <ellipse cx="540" cy="860" rx="450" ry="590" fill="#e8c25a" stroke="#000" strokeWidth="8" />
    <g clipPath="url(#espejo14)">
      <rect width="1080" height="1920" fill={fondo} />
      {children}
      <path d="M260,420 L420,300 M300,500 L500,350" stroke="#fff" strokeWidth="18" opacity="0.4" />
    </g>
    <ellipse cx="540" cy="860" rx="420" ry="560" fill="none" stroke="#000" strokeWidth="6" />
  </g>
);

// Cabeza grande en el espejo: x,y centro, s escala
const enCabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;

// ---------- Escenas ----------

// 1. "Mamá dice que mi pelo es muy triste"
export const Triste: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const nube = aparece(g, 96, 14);
  return (
    <AbsoluteFill>
      <Lienzo id="triste14">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 600, 1000, 1.1]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(300 1720) scale(1.05)">
            <Mama sonrisa={0} niega={g > 60 && g < 110 ? Math.sin(frame * 0.4) : 0} />
          </g>
          <g transform="translate(720 1720)">
            <EddaCuerpo id="edTr14" brazos="colgando" cierre={cierreAuto(frame, 0.5, 4)} mx={g > 140 ? 0 : -20} my={g > 140 ? -24 : 0} cejas={g >= 140 && g < 230 ? 0.8 : 0} />
          </g>
          {nube > 0 && (
            <g transform={`translate(720 ${930 - nube * 20})`} opacity={nube}>
              <path d="M-120,0 C-150,-50 -90,-100 -40,-80 C-20,-130 60,-130 70,-80 C130,-100 160,-30 120,0 Z" fill="#5a5a6a" stroke="#000" strokeWidth="5" />
              {[-80, -30, 20, 70].map((x, i) => (
                <path key={x} d={`M${x},${20 + ((frame * 6 + i * 23) % 60)} l-6,18`} stroke="#7aa6ca" strokeWidth="6" strokeLinecap="round" />
              ))}
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Nota: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <path d="M0,0 L0,-60 L30,-50" stroke="#f27aa8" strokeWidth="8" fill="none" />
    <ellipse cx="-10" cy="0" rx="16" ry="12" fill="#f27aa8" />
  </g>
);

// 2. Fachada de Rizos Felices + despedirse de sí misma
export const Fachada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fresa = aparece(g, 412, 14);
  const musica = g >= 540;
  const adios = g >= 672;
  const saluda = adios ? Math.sin(frame * 0.3) * 20 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="fachada14">
        <g transform={camara(frame, [[0, 540, 1000, 1], [330, 540, 1000, 1.03], [360, 540, 1240, 1.6], [dur, 540, 1240, 1.65]])}>
          <rect width="1080" height="1920" fill="#7a8494" />
          <rect x="80" y="500" width="920" height="1150" fill={ROSA} stroke="#000" strokeWidth="8" />
          <rect x="120" y="540" width="840" height="190" rx="30" fill="#fff" stroke="#000" strokeWidth="6" />
          <text x="540" y="672" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="104" fill="#e8447a">Rizos Felices</text>
          {[160, 920].map((x) => <path key={x} transform={`translate(${x} 640)`} d="M0,22 C-40,-8 -26,-42 0,-20 C26,-42 40,-8 0,22 Z" fill="#e8447a" />)}
          {/* escaparate */}
          <rect x="140" y="820" width="300" height="420" fill="#fde4ef" stroke="#000" strokeWidth="6" />
          {/* puerta de cristal */}
          <rect x="540" y="980" width="340" height="670" fill="#c8e0ec" stroke="#000" strokeWidth="8" />
          <rect x="826" y="1300" width="16" height="80" fill="#e8c25a" stroke="#000" strokeWidth="3" />
          {/* reflejo de Edda en el cristal */}
          <g opacity="0.35" transform="translate(710 1650) scale(0.85)">
            <EddaCuerpo id="edRefl14" brazos={adios ? "izquierdo" : "juntas"} cierre={0.55} mx={10} />
          </g>
          {fresa > 0 &&
            [0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${620 + i * 90} ${960 - ((frame * 2 + i * 60) % 260)})`} opacity={fresa * 0.9}>
                <path d="M0,30 C-30,10 -30,-20 0,-20 C30,-20 30,10 0,30 Z" fill="#e8445a" stroke="#000" strokeWidth="3" />
                <path d="M-12,-20 L0,-34 L12,-20" stroke="#3a8a3a" strokeWidth="6" fill="none" />
              </g>
            ))}
          {musica && [0, 1, 2].map((i) => <Nota key={i} x={200 + i * 100} y={800 - ((frame * 3 + i * 50) % 200)} k={0.9} />)}
          <g transform="translate(330 1720) scale(0.85)">
            <g transform={`rotate(${saluda * 0.05})`}>
              <EddaCuerpo id="edFa14" brazos={adios ? "izquierdo" : "juntas"} cierre={adios ? 0.6 : cierreAuto(frame, 0.45, 3)} mx={adios ? 30 : 0} />
            </g>
          </g>
          {adios && (
            <text x="540" y="920" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424" opacity={aparece(g, 690)}>adiós, Edda</text>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// Sillón de peluquería (delante de Edda)
const Sillon: React.FC = () => (
  <g>
    <rect x="-180" y="-340" width="360" height="70" rx="20" fill="#e8447a" stroke="#000" strokeWidth="6" />
    <rect x="-200" y="-280" width="40" height="160" fill="#e8447a" stroke="#000" strokeWidth="5" />
    <rect x="160" y="-280" width="40" height="160" fill="#e8447a" stroke="#000" strokeWidth="5" />
    <rect x="-180" y="-130" width="360" height="60" rx="16" fill="#e8447a" stroke="#000" strokeWidth="6" />
    <rect x="-16" y="-70" width="32" height="60" fill="#b8bcc4" stroke="#000" strokeWidth="4" />
    <ellipse cx="0" cy="-6" rx="110" ry="16" fill="#b8bcc4" stroke="#000" strokeWidth="4" />
  </g>
);

// Capa de peluquería sobre Edda (en coordenadas de EddaCuerpo)
const Capa: React.FC = () => (
  <path d="M-70,-560 C-180,-460 -220,-300 -230,-180 L230,-180 C220,-300 180,-460 70,-560 C30,-575 -30,-575 -70,-560 Z" fill="#fff" stroke="#000" strokeWidth="5" opacity="0.95" />
);

// 3. Vanessa: "algo más alegre" / "déjamelo a mí" / última sonrisa
export const Vanessa14: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const foto = g >= 1108;
  const flash = interpolate(g, [1106, 1110, 1124], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="vanessa14">
        <g style={{ filter: foto ? "sepia(0.8) contrast(1.05)" : undefined }}>
          <g transform={camara(foto ? 1108 - desde : frame, [[0, 540, 1050, 1.02], [370, 540, 1000, 1.1], [dur, 540, 1000, 1.1]])}>
            <Salon />
            <g transform="translate(190 1720) scale(0.9)">
              <Mama sonrisa={0.5} />
            </g>
            <g transform="translate(560 1720) scale(0.9)">
              <Sillon />
              <g transform="translate(0 -140)">
                <EddaCuerpo id="edVa14" brazos="juntas" cierre={cierreAuto(foto ? 1108 : frame, 0.5, 2)} mx={20} />
                <Capa />
              </g>
            </g>
            <g transform="translate(870 1720)">
              <Vanessa frame={foto ? 1108 : frame} tijeras={g >= 1030} brazos={g >= 1030 ? "arriba" : "abajo"} />
            </g>
            {g >= 920 && g < 1030 && (
              <g transform="translate(360 660)" opacity={aparece(g, 920)}>
                <rect x="-200" y="-60" width="400" height="110" rx="20" fill="#f4efe0" stroke="#000" strokeWidth="5" />
                <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">«Algo más alegre»</text>
              </g>
            )}
            {g >= 1030 && (
              <g transform="translate(780 560)" opacity={aparece(g, 1030)}>
                <rect x="-260" y="-60" width="520" height="110" rx="20" fill="#fff" stroke="#000" strokeWidth="5" />
                <text y="14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#e8447a">¡Déjamelo a mí!</text>
              </g>
            )}
          </g>
        </g>
        {foto && (
          <g transform="translate(540 1500) rotate(-4)" opacity={aparece(g, 1124)}>
            <rect x="-330" y="-50" width="660" height="100" fill="#f4efe0" stroke="#000" strokeWidth="5" />
            <text y="18" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">Vanesa, última sonrisa</text>
          </g>
        )}
        <rect width="1080" height="1920" fill="#fff" opacity={flash} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// Brazo de Vanessa con tijeras dentro del espejo
const ManoTijeras: React.FC<{ frame: number; x: number; y: number; dobladas?: number }> = ({ frame, x, y, dobladas = 0 }) => (
  <g>
    <Dedo d={`M1200,${y + 300} C1060,${y + 200} ${x + 120},${y + 80} ${x + 40},${y + 20}`} grosor={50} color="#f29ac4" />
    <circle cx={x + 40} cy={y + 20} r="34" fill="#f0cfb2" stroke="#000" strokeWidth="5" />
    <g transform={`translate(${x} ${y}) rotate(-60)`}>
      <Tijeras abiertas={dobladas > 0 ? 0.2 : Math.abs(Math.sin(frame * 0.9))} dobladas={dobladas} />
    </g>
  </g>
);

// 4. El flequillo se defiende
export const Flequillo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const recto =
    g < 1222 ? interpolate(g, [1203, 1222], [0, 1], clamp) :
    g < 1290 ? 1 :
    g < 1370 ? interpolate(g, [1290, 1298], [1, 0], clamp) + interpolate(g, [1362, 1370], [0, 1], clamp) :
    g < 1414 ? 1 : interpolate(g, [1414, 1420], [1, 0], clamp);
  const boing = (g >= 1290 && g < 1310) || (g >= 1414 && g < 1434) ? Math.sin(frame * 2) * 8 : 0;
  const dobla = interpolate(g, [1540, 1556], [0, 1], clamp);
  const cortando = (g >= 1203 && g < 1225) || (g >= 1362 && g < 1372);
  return (
    <AbsoluteFill>
      <Lienzo id="flequillo14">
        <Salon />
        <Espejo>
          <g transform={`translate(${boing} 0)`}>
            <g transform={enCabeza(540, 860, 1.05)}>
              <CabezaSalon id="cs1" cierre={0.55} recto={recto} cejas={dobla * 0.4} />
            </g>
          </g>
          {cortando || dobla > 0 ? <ManoTijeras frame={frame} x={760} y={480} dobladas={dobla} /> : <ManoTijeras frame={0} x={900} y={560} />}
          {g >= 1414 && g < 1440 && <text x="540" y="380" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1424">¡boing!</text>}
        </Espejo>
        <g transform="translate(540 1600)">
          <rect x="-300" y="-50" width="600" height="100" rx="14" fill="#fff" stroke="#000" strokeWidth="5" />
          <text y="18" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#1b1424">Intentos: {g < 1222 ? 0 : g < 1370 ? 1 : 2}</text>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Rubio que se oscurece como una puesta de sol
export const Rubio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const t = interpolate(g, [1716, 1900], [0, 1], clamp);
  const pelo = g < 1612 ? PALETA.pelo : interpolateColors(t, [0, 0.4, 0.7, 1], [RUBIO, "#f29a3a", "#a03a4a", PALETA.pelo]);
  const cielo = interpolateColors(t, [0, 0.4, 0.7, 1], ["#9ad0f0", "#f6b06a", "#8a4a7a", "#141428"]);
  const sol = interpolate(t, [0, 1], [380, 1500]);
  const tinte = g >= 1600 && g < 1625;
  return (
    <AbsoluteFill>
      <Lienzo id="rubio14">
        <Salon />
        <Espejo fondo={cielo}>
          <circle cx="840" cy={sol} r="110" fill="#f6d04a" opacity={1 - t * 0.6} />
          {t > 0.7 && [[200, 400], [320, 300], [880, 520], [760, 340]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#fff" opacity={(t - 0.7) * 3} />)}
          <g transform={enCabeza(540, 900, 1.0)}>
            <CabezaSalon id="cs2" cierre={0.55} color={pelo} />
          </g>
          {tinte && (
            <g transform={`translate(760 ${430 + Math.sin(frame) * 20})`}>
              <rect x="-30" y="-80" width="60" height="120" rx="10" fill={RUBIO} stroke="#000" strokeWidth="5" />
              <path d="M-14,-80 L-14,-110 L14,-110 L14,-80" fill="#fff" stroke="#000" strokeWidth="4" />
            </g>
          )}
        </Espejo>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Los rizos aguantaron cuatro segundos
export const Rizos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const rizos = aparece(g, 1988, 12);
  const caidos = interpolate(g, [2140, 2160], [0, 1], clamp);
  const cuenta = g >= 2010 && g < 2140 ? Math.min(4, 1 + Math.floor((g - 2010) / 30)) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="rizos14">
        <Salon />
        <Espejo>
          <g transform={enCabeza(540, 880, 0.95)}>
            <CabezaSalon id="cs3" cierre={0.55} rizos={rizos} caidos={caidos} />
          </g>
        </Espejo>
        {cuenta > 0 && (
          <g transform="translate(860 300)">
            <circle r="90" fill="#fff" stroke="#000" strokeWidth="6" />
            <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="120" fill="#e8447a">{cuenta}</text>
          </g>
        )}
        {caidos > 0 && (
          <g transform="translate(540 1600)" opacity={caidos}>
            <rect x="-240" y="-50" width="480" height="100" fill="#fff" stroke="#000" strokeWidth="5" />
            <path d="M-190,-30 L-190,30 M-190,-30 L-120,-15 L-190,0" stroke="#000" strokeWidth="5" fill="#fff" />
            <text x="30" y="18" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#1b1424">se rinden</text>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. El mechón blanco vuelve tres veces
export const Mechon: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  // tres tintes: negro -> vuelve blanco
  const ciclos = [2280, 2316, 2352];
  let negro = 0;
  ciclos.forEach((c) => {
    negro = Math.max(negro, interpolate(g, [c, c + 4, c + 22, c + 30], [0, 1, 1, 0], clamp));
  });
  const color = interpolateColors(negro, [0, 1], ["#e7e5ee", PALETA.pelo]);
  const vez = ciclos.filter((c) => g >= c).length;
  const brilla = interpolate(g, [2378, 2390, 2420], [0, 1, 0.4], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="mechon14">
        <Salon />
        <Espejo>
          <g transform={enCabeza(500, 900, 1.15)}>
            <CabezaSalon id="cs4" cierre={0.55} mechon={color} mx={14} />
            {brilla > 0 && <path d="M1080,212 C1110,240 1120,290 1120,372" stroke="#fff" strokeWidth="40" opacity={brilla * 0.6} fill="none" />}
          </g>
          {negro > 0.5 && (
            <g transform="translate(760 450) rotate(30)">
              <rect x="-14" y="-120" width="28" height="120" fill="#6a4a30" stroke="#000" strokeWidth="4" />
              <path d="M-20,0 L20,0 L14,50 L-14,50 Z" fill={PALETA.pelo} stroke="#000" strokeWidth="4" />
            </g>
          )}
        </Espejo>
        {vez > 0 && (
          <g transform="translate(540 1600)">
            <rect x="-300" y="-50" width="600" height="100" rx="14" fill="#fff" stroke="#000" strokeWidth="5" />
            <text y="18" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#1b1424">Tinte negro: {vez}</text>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. "¿Es de nacimiento?" — "Salió el día del funeral de Lunes"
export const Nacimiento: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const recuerdo = aparece(g, 2540, 14);
  return (
    <AbsoluteFill>
      <Lienzo id="nacim14">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Salon />
          <g transform="translate(250 1720) scale(0.95)">
            <Mama sonrisa={0} />
          </g>
          <g transform="translate(820 1720)">
            <Vanessa frame={frame} sonrie={false} />
          </g>
          {g < 2540 && (
            <g transform="translate(760 620)" opacity={aparece(g, 2430)}>
              <rect x="-240" y="-60" width="480" height="110" rx="20" fill="#fff" stroke="#000" strokeWidth="5" />
              <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">«¿Es de nacimiento?»</text>
            </g>
          )}
          {recuerdo > 0 && (
            <g transform={`translate(560 600) scale(${recuerdo})`}>
              <circle cx="-40" cy="250" r="20" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <circle cx="-80" cy="300" r="12" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <path d="M-300,0 C-340,-160 -160,-260 0,-220 C120,-300 320,-200 300,-40 C360,80 200,220 40,180 C-80,240 -320,160 -300,0 Z" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <g transform="translate(-130 120) scale(0.4)">
                <CajaLunes lapida />
              </g>
              <g transform={enCabeza(120, -10, 0.3)}>
                <CabezaSalon id="cs5" cierre={0.7} />
              </g>
              <path d="M210,-120 l20,-30 M240,-90 l34,-10 M190,-140 l0,-34" stroke="#f2d04a" strokeWidth="6" strokeLinecap="round" opacity={Math.floor(frame / 6) % 2} />
              <text x="0" y="150" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">el funeral de Lunes</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Vanessa se rinde: cobra la mitad y cierra antes de hora
export const Rinde: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ticket = aparece(g, 2736);
  const cierra = interpolate(g, [2800, 2830], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="rinde14">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Salon apagado={cierra} />
          <g transform="translate(320 1720) scale(0.9)">
            <EddaCuerpo id="edRi14" brazos="juntas" cierre={cierreAuto(frame, 0.5, 5)} mx={30} />
          </g>
          <g transform="translate(800 1720) rotate(-6)">
            <Vanessa frame={frame} sonrie={false} triste={1} brazos={g >= 2736 ? "papel" : "abajo"} />
          </g>
          <g transform="translate(700 1640) rotate(40)">
            <Tijeras abiertas={0.3} />
          </g>
          {ticket > 0 && (
            <g transform={`translate(420 470) rotate(4) scale(${ticket})`}>
              <rect x="-200" y="-160" width="400" height="320" fill="#fff" stroke="#000" strokeWidth="5" />
              <text y="-100" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e8447a">Rizos Felices</text>
              <text x="-170" y="-30" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">Corte + tinte + rizos</text>
              <text x="-170" y="30" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">Resultado: ninguno</text>
              <text y="110" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#d0142c">−50 %</text>
            </g>
          )}
          {cierra > 0 && (
            <g transform={`translate(540 1100) rotate(${(1 - cierra) * 180} 0 0)`}>
              <path d="M-100,-140 L0,-200 L100,-140" stroke="#000" strokeWidth="5" fill="none" />
              <rect x="-170" y="-140" width="340" height="120" rx="14" fill="#fff" stroke="#000" strokeWidth="6" />
              <text y="-60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#d0142c">CERRADO</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Al día siguiente: Vanessa seria, con ojeras y mechón blanco
export const DiaSiguiente: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ojeras = g >= 3060;
  const mechon = g >= 3106;
  return (
    <AbsoluteFill>
      <Lienzo id="siguiente14">
        <g transform={camara(frame, [[0, 540, 1000, 1], [130, 540, 1000, 1.03], [150, 700, 1150, 1.55], [dur, 700, 1150, 1.62]])}>
          <rect width="1080" height="1920" fill="#5a5e6a" />
          <g style={{ filter: "saturate(0.35)" }}>
            <rect x="80" y="500" width="920" height="1150" fill={ROSA} stroke="#000" strokeWidth="8" />
            <rect x="120" y="540" width="840" height="190" rx="30" fill="#fff" stroke="#000" strokeWidth="6" />
            <text x="540" y="672" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="104" fill="#e8447a">Rizos Felices</text>
            <rect x="540" y="980" width="340" height="670" fill="#2a2a34" stroke="#000" strokeWidth="8" />
          </g>
          <g transform="translate(710 1660) scale(0.95)">
            <Vanessa frame={frame} sonrie={false} triste={1} ojeras={ojeras} mechon={mechon} />
          </g>
          <g transform="translate(220 1720) scale(0.8)">
            <EddaCuerpo id="edSi14" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={40} paso={g < 2930 ? frame * 0.3 : 0} />
          </g>
          {mechon && <path d="M760,960 l30,-30 M790,1000 l40,-10" stroke="#f2d04a" strokeWidth="6" strokeLinecap="round" opacity={Math.floor(frame / 6) % 2} />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. "Ahora dice que es contagioso"
export const Contagioso: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const aleja = interpolate(g, [3260, 3300], [0, 1], { ...clamp, easing: sale });
  const mechonMama = interpolate(g, [3304, 3316], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="contagio14">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [140, 540, 1050, 1.06], [150, 480, 1050, 1.22], [dur, 480, 1050, 1.25]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform={`translate(${380 - aleja * 140} 1720) scale(1.05)`}>
            <Mama sonrisa={g < 3260 ? 0.5 : 0} susto={aleja * 0.6} />
            {mechonMama > 0 && (
              <path d="M20,-764 C40,-740 46,-700 44,-650" stroke="#e7e5ee" strokeWidth="14" strokeLinecap="round" fill="none" opacity={mechonMama} />
            )}
          </g>
          <g transform="translate(760 1720)">
            <EddaCuerpo id="edCt14" brazos="juntas" cierre={cierreAuto(frame, 0.5, 7)} mx={-30} mueca={g >= 3320 ? 0.6 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

