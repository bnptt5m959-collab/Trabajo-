import React, { useContext } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FiltroHervir, PALETA, clamp, espiral, fuenteMano, fuenteTitulo, parpadeoVela } from "../comun";
import { CajaLunes, Dedo, EddaBusto, EddaCabeza, EddaCuerpo, Gato, Mama, Polilla, Vela, VozContexto, cierreAuto, vozEn } from "./personajes";
import { Loro, Marta, Pablo, Perro, Psicologa } from "./secundarios";

export type PropsEscena = { desde: number; dur: number };

// Cámara: lista de [frame, cx, cy, zoom]; interpola y centra (cx,cy) en pantalla
export const camara = (frame: number, claves: [number, number, number, number][]) => {
  const fs = claves.map((c) => c[0]);
  const op = { ...clamp, easing: (x: number) => x * x * (3 - 2 * x) };
  if (claves.length === 1) {
    const [, cx, cy, z] = claves[0];
    return `translate(540 960) scale(${z}) translate(${-cx} ${-cy})`;
  }
  const cx = interpolate(frame, fs, claves.map((c) => c[1]), op);
  const cy = interpolate(frame, fs, claves.map((c) => c[2]), op);
  const z = interpolate(frame, fs, claves.map((c) => c[3]), op);
  return `translate(540 960) scale(${z}) translate(${-cx} ${-cy})`;
};

export const Lienzo: React.FC<{ id: string; children: React.ReactNode; fondo?: string; fuerza?: number }> = ({ id, children, fondo = PALETA.noche, fuerza = 2.5 }) => (
  <AbsoluteFill style={{ backgroundColor: fondo }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <FiltroHervir id={id} fuerza={fuerza} />
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  </AbsoluteFill>
);

export const Fundir: React.FC<{ dur: number; entrada?: number; salida?: number }> = ({ dur, entrada = 4, salida = 4 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#000", opacity: interpolate(frame, [0, entrada, dur - salida, dur], [1, 0, 0, 1], clamp), pointerEvents: "none" }}
    />
  );
};

export const PapelPintado: React.FC<{ color?: string; raya?: string }> = ({ color = "#1b1826", raya = "#15131e" }) => (
  <>
    <rect width="1080" height="1920" fill={color} />
    {Array.from({ length: 14 }).map((_, i) => (
      <rect key={i} x={i * 84} y="0" width="34" height="1920" fill={raya} />
    ))}
  </>
);

export const LuzVela: React.FC<{ cx: string; cy: string; luz: number; id: string; fuerza?: number }> = ({ cx, cy, luz, id, fuerza = 0.5 }) => (
  <>
    <defs>
      <radialGradient id={id} cx={cx} cy={cy} r="70%">
        <stop offset="0%" stopColor={PALETA.vela} stopOpacity={fuerza * luz} />
        <stop offset="50%" stopColor={PALETA.vela} stopOpacity={0.07 * luz} />
        <stop offset="100%" stopColor="#000" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width="1080" height="1920" fill={`url(#${id})`} />
  </>
);

// ---------- Retrato (gancho, nombres, "por eso lo quiero", final) ----------
export const Retrato: React.FC<PropsEscena & {
  conCaja?: boolean; mueca?: number; sinParpadeo?: boolean; zoom?: [number, number]; titulo?: number; cejas?: number;
  textoTitulo?: string; rubor?: (f: number) => number; cierreBase?: (f: number) => number; mirada?: (f: number) => number;
  sobreCabeza?: (f: number) => React.ReactNode; encima?: (f: number) => React.ReactNode;
}> = ({
  desde, dur, conCaja = false, mueca = 0, sinParpadeo = false, zoom = [1, 1.06], titulo = -1, cejas = 0,
  textoTitulo = "Diario de Edda #1", rubor, cierreBase, mirada, sobreCabeza, encima,
}) => {
  const frame = useCurrentFrame();
  const datosVoz = useContext(VozContexto);
  const luz = parpadeoVela(frame + desde);
  const voz = vozEn(frame + desde, datosVoz);
  const base = cierreBase ? cierreBase(frame) : 0.38;
  const cierre = sinParpadeo ? base : cierreAuto(frame, base, desde % 7);
  const z = interpolate(frame, [0, dur], zoom, clamp);
  const respira = Math.sin((frame + desde) * 0.08) * 4;
  return (
    <AbsoluteFill>
      <Lienzo id={`ret${desde}`}>
        <g transform={`translate(540 ${960}) scale(${z}) translate(-540 -960)`}>
          <PapelPintado />
          <g transform="rotate(4 220 420)">
            <path d="M70,200 L360,220 L340,640 L90,620 Z" fill="#2a2a46" stroke="#000" strokeWidth="8" />
            <circle cx="250" cy="360" r="80" fill={PALETA.luna} opacity="0.9" />
            <path d={espiral(266, 350, 2, 36)} stroke="#d4cdb3" strokeWidth="4" fill="none" />
            <path d="M215,210 L215,630 M80,420 L350,440" stroke="#000" strokeWidth="12" />
          </g>
          <g transform="rotate(-6 880 380)">
            <rect x="780" y="270" width="200" height="230" fill="#2d2a22" stroke="#000" strokeWidth="10" />
            <rect x="798" y="288" width="164" height="194" fill="#c9bea0" />
            <g transform="translate(880 385) scale(0.55)">
              <Polilla color="#8a7f70" />
            </g>
          </g>
          <g transform={`translate(-420 ${180 + respira})`}>
            <EddaBusto />
            <EddaCabeza id={`cab${desde}`} cierre={cierre} voz={voz} mueca={mueca} cejas={cejas} rubor={rubor ? rubor(frame) : 0} mx={mirada ? mirada(frame) : 0} />
            {sobreCabeza?.(frame)}
          </g>
          {conCaja && (
            <g transform={`translate(540 ${1500 + respira})`}>
              <g transform="scale(1.25)">
                <CajaLunes abierta />
              </g>
              <Dedo d="M-250,140 C-240,60 -230,20 -200,0" grosor={22} />
              <Dedo d="M-210,120 C-200,60 -196,30 -176,10" grosor={18} />
              <Dedo d="M250,140 C240,60 230,20 200,0" grosor={22} />
              <Dedo d="M210,120 C200,60 196,30 176,10" grosor={18} />
            </g>
          )}
          <g transform="translate(930 1700)">
            <Vela luz={luz} alto={220} />
          </g>
          {encima?.(frame)}
        </g>
        <LuzVela cx="86%" cy="85%" luz={luz} id={`lv${desde}`} />
      </Lienzo>
      {titulo >= 0 && frame >= titulo && (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 1250 }}>
          <div
            style={{
              fontFamily: fuenteTitulo, fontWeight: 700, fontSize: 110, color: "#e9e4d4",
              WebkitTextStroke: "12px #000", paintOrder: "stroke fill",
              opacity: interpolate(frame, [titulo, titulo + 8], [0, 1], clamp),
              scale: String(interpolate(frame, [titulo, titulo + 8], [1.2, 1], clamp)),
            }}
          >
            {textoTitulo}
          </div>
        </AbsoluteFill>
      )}
      <Fundir dur={dur} entrada={3} salida={3} />
    </AbsoluteFill>
  );
};

// ---------- Ventana con lluvia: así encontró a Lunes ----------
export const Ventana: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const relampago = interpolate(frame, [14, 16, 20, 22, 26], [0, 1, 0.2, 0.7, 0], clamp);
  const pinzaY = interpolate(frame, [70, 100, 112, 140], [-700, 1080, 1080, 600], clamp);
  const levanta = frame > 104 ? pinzaY - 1080 : 0;
  const cierrePinza = interpolate(frame, [98, 104], [0, 1], clamp);
  const circulo = interpolate(frame, [104, 122], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="ventana">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1040, 1.12]])}>
          <PapelPintado color="#211d2b" raya="#1a1722" />
          {/* Calendario */}
          <g transform="rotate(-7 170 420)">
            <rect x="60" y="300" width="220" height="250" fill="#d8d0bc" stroke="#000" strokeWidth="6" />
            <rect x="60" y="300" width="220" height="60" fill="#5c1628" stroke="#000" strokeWidth="6" />
            <text x="170" y="345" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#f0e8d8">LUNES</text>
            <text x="170" y="500" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="140" fill="#1a1420">13</text>
            <ellipse cx="170" cy="450" rx="105" ry="85" fill="none" stroke="#b3202c" strokeWidth="8" strokeDasharray="620" strokeDashoffset={620 * (1 - circulo)} />
          </g>
          {/* Ventana grande */}
          <rect x="300" y="380" width="640" height="900" fill="#262844" stroke="#000" strokeWidth="14" />
          <rect x="300" y="380" width="640" height="900" fill="#fff" opacity={relampago * 0.8} />
          {Array.from({ length: 40 }).map((_, i) => {
            const x = 310 + ((i * 97) % 620);
            const y = 380 + (((i * 173 + frame * 38) % 900) + 900) % 900;
            return <path key={i} d={`M${x},${y} l-6,40`} stroke="#8d93c4" strokeWidth="3" opacity="0.6" />;
          })}
          <path d="M620,380 L620,1280 M300,830 L940,830" stroke="#000" strokeWidth="16" />
          {/* Alféizar */}
          <rect x="260" y="1270" width="720" height="60" fill="#3a2f2a" stroke="#000" strokeWidth="8" />
          {/* Lunes tieso en el alféizar */}
          <g transform={`translate(620 ${1240 + levanta}) rotate(${frame > 104 ? 0 : 160}) scale(0.7)`}>
            <Polilla />
          </g>
          {/* Pinzas */}
          <g transform={`translate(620 ${pinzaY - 40})`}>
            <path d={`M${-30 + cierrePinza * 24},0 L-14,-700 L14,-700 L${30 - cierrePinza * 24},0`} stroke="#9a9aa8" strokeWidth="12" fill="none" strokeLinejoin="round" />
            <path d={`M${-30 + cierrePinza * 24},0 L-14,-700 L14,-700 L${30 - cierrePinza * 24},0`} stroke="#000" strokeWidth="3" fill="none" />
          </g>
          {/* Cortinas */}
          <path d="M260,360 C320,600 250,900 300,1290 L200,1290 L200,360 Z" fill="#3b2140" stroke="#000" strokeWidth="6" />
          <path d="M980,360 C920,600 990,900 940,1290 L1040,1290 L1040,360 Z" fill="#3b2140" stroke="#000" strokeWidth="6" />
        </g>
        <rect width="1080" height="1920" fill="#c8ccff" opacity={relampago * 0.25} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Funeral en el jardín ----------
export const Funeral: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const luz = parpadeoVela(frame + desde);
  // El gato llega (204), se sienta, y se va (254)
  const gatoX = interpolate(frame, [200, 236, 256, 300], [1300, 720, 720, 1350], clamp);
  const sentado = frame >= 236 && frame < 256;
  const vuelta = frame >= 256;
  const mira = interpolate(frame, [210, 226, 300, 315], [0, 22, 22, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="funeral">
        <g transform={camara(frame, [[0, 540, 1000, 1.15], [190, 540, 1100, 1], [dur, 600, 1120, 1.05]])}>
          <defs>
            <linearGradient id="cieloF" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0d0c18" />
              <stop offset="100%" stopColor="#2d2a48" />
            </linearGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#cieloF)" />
          <circle cx="820" cy="360" r="130" fill={PALETA.luna} />
          <path d={espiral(850, 340, 2, 50)} stroke="#d4cdb3" strokeWidth="5" fill="none" />
          {/* Valla torcida */}
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M${i * 95 + 10},1180 L${i * 95 + 20 + (i % 3) * 6},${880 + (i % 2) * 30} L${i * 95 + 40},${860 + (i % 2) * 30} L${i * 95 + 50},1180 Z`} fill="#141320" stroke="#000" strokeWidth="5" transform={`rotate(${(i % 3) - 1 * 4} ${i * 95} 1180)`} />
          ))}
          <rect x="0" y="960" width="1080" height="24" fill="#141320" stroke="#000" strokeWidth="4" />
          <path d="M0,1170 C300,1140 700,1200 1080,1160 L1080,1920 L0,1920 Z" fill="#17161f" />
          {/* Tumba */}
          <path d="M440,1460 C470,1380 640,1380 680,1460 Z" fill="#2a2320" stroke="#000" strokeWidth="5" />
          <g transform="translate(560 1360) rotate(-4)">
            <path d="M-6,0 L-6,-110 M-40,-80 L40,-80" stroke="#5a4a3a" strokeWidth="14" strokeLinecap="round" />
          </g>
          <g transform="translate(560 1430) scale(0.4)">
            <CajaLunes abierta={false} tapada />
          </g>
          {/* Velas y flores mustias */}
          {[380, 470, 650].map((x, i) => (
            <g key={x} transform={`translate(${x} ${1500 + (i % 2) * 20}) scale(0.45)`}>
              <Vela luz={parpadeoVela(frame + i * 9)} alto={150 + i * 30} />
            </g>
          ))}
          {[720, 760].map((x, i) => (
            <g key={x}>
              <path d={`M${x},1510 C${x + 10},1450 ${x + 30},1430 ${x + 50},${1450 + i * 10}`} stroke="#2f3a22" strokeWidth="6" fill="none" />
              <circle cx={x + 52} cy={1456 + i * 10} r="16" fill="#4d3a46" stroke="#000" strokeWidth="3" />
            </g>
          ))}
          {/* Edda */}
          <g transform="translate(250 1560) scale(0.85)">
            <EddaCuerpo id="edF" brazos="juntas" cierre={interpolate(frame, [200, 210, 300, 310], [0.72, 0.4, 0.4, 0.72], clamp)} mx={mira} />
          </g>
          {/* Gato */}
          <g transform={`translate(${gatoX} 1560) scale(${vuelta ? 0.75 : -0.75} 0.75)`}>
            <Gato fase={frame * 0.5} sentado={sentado} />
          </g>
        </g>
        <LuzVela cx="45%" cy="72%" luz={luz} id="lvF" fuerza={0.35} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- La caja: "no ladra, no come, no pide cariño" ----------
export const Caja: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const sellos = [
    { txt: "LADRA", t: 880 - desde, y: 1530 },
    { txt: "COME", t: 918 - desde, y: 1660 },
    { txt: "CARIÑO", t: 972 - desde, y: 1790 },
  ];
  return (
    <AbsoluteFill>
      <Lienzo id="caja">
        <g transform={camara(frame, [[0, 540, 900, 1.08], [dur, 540, 960, 1]])}>
          <rect width="1080" height="1920" fill="#1a1216" />
          {Array.from({ length: 22 }).map((_, i) => (
            <path key={i} d={`M0,${i * 90 + 20} C360,${i * 90 + 50} 720,${i * 90 - 10} 1080,${i * 90 + 30}`} stroke="#120c10" strokeWidth="6" fill="none" />
          ))}
          <g transform="translate(540 760) scale(2.2)">
            <CajaLunes abierta lapida />
          </g>
          {sellos.map((s) => {
            const p = interpolate(frame, [s.t, s.t + 5], [0, 1], clamp);
            return (
              <g key={s.txt} opacity={p > 0 ? 1 : 0} transform={`translate(540 ${s.y}) scale(${interpolate(p, [0, 1], [1.8, 1])}) rotate(-4)`}>
                <text x="0" y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="92" fill="#e8e0cf" stroke="#000" strokeWidth="3">
                  ¿{s.txt}?
                </text>
                <path d="M-190,-30 L190,-30" stroke="#b3202c" strokeWidth="7" strokeLinecap="round" />
                <text x="250" y="10" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="110" fill="#b3202c" stroke="#000" strokeWidth="3">✗</text>
              </g>
            );
          })}
        </g>
        <LuzVela cx="70%" cy="20%" luz={parpadeoVela(frame)} id="lvC" fuerza={0.3} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- El limonero (y el hámster) ----------
export const Limonero: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const limon = (x: number, y: number, raro = false, k = 0) => (
    <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${Math.sin(frame * 0.05 + k) * 4})`}>
      <path d="M0,-30 L0,-6" stroke="#2b3320" strokeWidth="5" />
      <ellipse cx="0" cy="20" rx="34" ry="44" fill={raro ? "#c9bd5a" : "#d9cf62"} stroke="#000" strokeWidth="5" />
      {raro && (
        <g>
          <circle cx="-22" cy="-14" r="11" fill="#c9bd5a" stroke="#000" strokeWidth="4" />
          <circle cx="22" cy="-14" r="11" fill="#c9bd5a" stroke="#000" strokeWidth="4" />
          <circle cx="-11" cy="16" r="5" fill="#000" />
          <circle cx="11" cy="16" r="5" fill="#000" />
          <path d="M-4,28 L4,28 L0,33 Z" fill="#b05a6a" />
          <path d="M-14,30 L-44,24 M-14,34 L-44,38 M14,30 L44,24 M14,34 L44,38" stroke="#000" strokeWidth="2" />
          <path d="M-4,33 L-4,40 L4,40 L4,33" fill="#fff" stroke="#000" strokeWidth="2" />
        </g>
      )}
    </g>
  );
  return (
    <AbsoluteFill>
      <Lienzo id="limon">
        <g transform={camara(frame, [[0, 540, 960, 1], [190, 540, 1000, 1.05], [208, 735, 905, 3.2], [dur, 735, 905, 3.4]])}>
          <rect width="1080" height="1920" fill="#7c7f86" />
          <rect y="1300" width="1080" height="620" fill="#3f4a35" />
          <path d="M0,1300 C300,1280 700,1320 1080,1290" stroke="#2b3320" strokeWidth="8" fill="none" />
          {/* Tronco retorcido */}
          <path d="M520,1380 C500,1200 560,1100 520,950 C500,860 540,800 540,760" stroke="#2b2118" strokeWidth="46" fill="none" strokeLinecap="round" />
          <path d="M530,900 C620,860 680,820 720,760" stroke="#2b2118" strokeWidth="20" fill="none" strokeLinecap="round" />
          <path d="M520,860 C440,820 380,800 340,740" stroke="#2b2118" strokeWidth="18" fill="none" strokeLinecap="round" />
          {/* Copa */}
          {[[540, 640, 230], [370, 720, 150], [720, 720, 160], [450, 560, 140], [640, 560, 140]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#3e5a34" stroke="#000" strokeWidth="5" />
          ))}
          {limon(420, 700, false, 1)}
          {limon(600, 560, false, 2)}
          {limon(340, 800, false, 3)}
          {limon(735, 880, true, 4)}
          {limon(520, 760, false, 5)}
          {/* Tumbita del hámster */}
          <path d="M600,1420 C620,1370 720,1370 740,1420 Z" fill="#4a3a2a" stroke="#000" strokeWidth="5" />
          <path d="M670,1400 L670,1320 M640,1345 L700,1345" stroke="#5a4a3a" strokeWidth="10" strokeLinecap="round" />
          <text x="670" y="1460" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1a1420">Bolita</text>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Pasillo: el paseo ----------
export const Pasillo: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const avance = interpolate(frame, [0, dur], [0, 1], clamp);
  const s = 0.55 + avance * 0.45;
  const pieY = 1300 + avance * 420;
  const mama = interpolate(frame, [80, 92], [0, 1], clamp);
  const santigua = frame >= 140 && frame < 200 ? ((frame - 140) / 15) % 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="pasillo">
        <rect width="1080" height="1920" fill="#16131d" />
        {/* Perspectiva de un punto */}
        <path d="M0,0 L400,620 L680,620 L1080,0 Z" fill="#100e15" stroke="#000" strokeWidth="5" />
        <path d="M0,1920 L400,1080 L680,1080 L1080,1920 Z" fill="#2a1d1e" stroke="#000" strokeWidth="5" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${400 + i * 35},1080 L${-200 + i * 185},1920`} stroke="#1c1314" strokeWidth="4" />
        ))}
        <path d="M0,0 L400,620 L400,1080 L0,1920 Z" fill="#231e30" stroke="#000" strokeWidth="5" />
        <path d="M1080,0 L680,620 L680,1080 L1080,1920 Z" fill="#1f1a2b" stroke="#000" strokeWidth="5" />
        {/* Cuadros torcidos */}
        <g transform="rotate(-8 170 760)">
          <rect x="90" y="620" width="160" height="230" fill="#2d2a22" stroke="#000" strokeWidth="8" />
          <ellipse cx="170" cy="720" rx="40" ry="55" fill="#7d7a88" />
          <rect x="130" y="760" width="80" height="70" fill="#4a3a4a" />
        </g>
        <g transform="rotate(6 900 760)">
          <rect x="830" y="640" width="150" height="200" fill="#2d2a22" stroke="#000" strokeWidth="8" />
          <path d={espiral(905, 740, 2.4, 50)} stroke="#a89e8a" strokeWidth="5" fill="none" />
        </g>
        {/* Puerta del fondo con luz */}
        <rect x="470" y="740" width="140" height="340" fill="#d9c79a" opacity="0.85" stroke="#000" strokeWidth="6" />
        <g opacity={mama} transform="translate(540 1080) scale(0.42)">
          <Mama santiguarse={santigua} />
        </g>
        {/* Reloj de pared */}
        <g transform="translate(250 500)">
          <circle r="54" fill="#d8d0bc" stroke="#000" strokeWidth="7" />
          <path d={`M0,0 L${Math.sin(frame * 0.21) * 34},${-Math.cos(frame * 0.21) * 34} M0,0 L0,-24`} stroke="#000" strokeWidth="5" />
        </g>
        {/* Caja arrastrada con cordel */}
        <g transform={`translate(${720 - avance * 60} ${pieY - 140 * s}) scale(${s * 0.45})`}>
          <CajaLunes abierta antena={0} />
        </g>
        <path d={`M${540 - 176 * s * 0.9},${pieY - 372 * s * 0.9} Q${620},${pieY - 60} ${720 - avance * 60 - 60 * s},${pieY - 160 * s}`} stroke="#d8d0bc" strokeWidth="4" fill="none" />
        {/* Edda caminando hacia cámara */}
        <g transform={`translate(540 ${pieY + Math.abs(Math.sin(frame * 0.25)) * -10}) scale(${s * 0.9})`}>
          <EddaCuerpo id="edP" brazos="cordel" paso={frame * 0.25} cierre={cierreAuto(frame, 0.4, 2)} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Clase: día de la mascota ----------
export const Clase: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ladrido = g >= 1706 && g < 1740 ? Math.abs(Math.sin((g - 1706) * 0.6)) : 0;
  const pico = g >= 1822 && g < 1840 ? Math.abs(Math.sin((g - 1822) * 0.7)) : 0;
  const susto = interpolate(frame, [250, 262], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="clase">
        <g transform={camara(frame, [[0, 540, 1000, 1], [90, 540, 1000, 1], [104, 230, 1180, 1.45], [130, 230, 1180, 1.45], [142, 540, 1120, 1.45], [232, 540, 1120, 1.45], [246, 860, 1140, 1.45], [dur, 820, 1140, 1.3]])}>
          <rect width="1080" height="1920" fill="#3a3a44" />
          <rect x="60" y="280" width="960" height="480" fill="#1f2a24" stroke="#3a2a1e" strokeWidth="22" />
          <text x="540" y="470" textAnchor="middle" fontFamily={fuenteMano} fontSize="66" fill="#e6e6dc" opacity="0.9">Día de la</text>
          <text x="540" y="590" textAnchor="middle" fontFamily={fuenteMano} fontSize="86" fill="#e6e6dc" opacity="0.9">MASCOTA</text>
          <path d="M300,640 C360,660 420,630 470,650" stroke="#e6e6dc" strokeWidth="4" fill="none" opacity="0.7" />
          <rect y="1460" width="1080" height="460" fill="#4a3a30" />
          <path d="M0,1460 L1080,1460" stroke="#000" strokeWidth="6" />
          {/* Pablo y su perro */}
          <g transform="translate(230 1520) scale(0.95)">
            <Pablo susto={susto} />
          </g>
          <g transform="translate(260 1640) scale(0.85)">
            <Perro ladrido={ladrido} />
          </g>
          {/* Marta y su loro */}
          <g transform="translate(540 1520) scale(0.95)">
            <Marta susto={susto} />
          </g>
          <g transform={`translate(${620 - susto * 30} 1230) scale(0.75)`}>
            <Loro pico={pico} />
          </g>
          {/* Edda con Lunes */}
          <g transform="translate(860 1700)">
            <EddaCuerpo id="edC" brazos="caja" cierre={cierreAuto(frame, 0.4, 4)} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Nota: aprobado + teléfono de la psicóloga ----------
export const Nota: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const sello = interpolate(frame, [1934 - desde, 1938 - desde], [0, 1], clamp);
  const postit = interpolate(frame, [1996 - desde, 2008 - desde], [700, 0], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <AbsoluteFill>
      <Lienzo id="nota">
        <g transform={camara(frame, [[0, 540, 900, 1.05], [dur, 560, 980, 1.12]])}>
          <rect width="1080" height="1920" fill="#2a1d1e" />
          <g transform="rotate(-3 540 900)">
            <rect x="120" y="300" width="840" height="1180" fill="#e2d8c0" stroke="#000" strokeWidth="6" />
            {Array.from({ length: 14 }).map((_, i) => (
              <path key={i} d={`M160,${500 + i * 70} L920,${500 + i * 70}`} stroke="#b8ad92" strokeWidth="2" />
            ))}
            <text x="170" y="420" fontFamily={fuenteMano} fontSize="50" fill="#1b1424">Mi mascota</text>
            <text x="170" y="560" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Se llama Lunes.</text>
            <text x="170" y="630" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Es una polilla.</text>
            <text x="170" y="700" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Está muerta.</text>
            <text x="170" y="770" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Es muy buena.</text>
            <g transform="translate(560 860) scale(0.6) rotate(-12)">
              <Polilla color="#8a7f70" />
            </g>
          </g>
          <g opacity={sello > 0 ? 1 : 0} transform={`translate(700 1180) rotate(-14) scale(${interpolate(sello, [0, 1], [2, 1])})`}>
            <circle r="150" fill="none" stroke="#b3202c" strokeWidth="12" />
            <text x="0" y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="150" fill="#b3202c">5</text>
            <text x="0" y="-60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#b3202c">APROBADO</text>
          </g>
          <g transform={`translate(${260 + postit} 1300) rotate(6)`}>
            <rect x="-170" y="-150" width="360" height="300" fill="#d6cf7a" stroke="#000" strokeWidth="5" />
            <text x="10" y="-70" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">Dra. Ruiz</text>
            <text x="10" y="-15" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">psicóloga infantil</text>
            <text x="10" y="50" textAnchor="middle" fontFamily={fuenteMano} fontSize="32" fill="#1b1424">¡Urgente!</text>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Consulta: la planta muerta ----------
export const Consulta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const alPlanta = interpolate(g, [2090, 2100, 2190, 2200], [0, 1, 1, 0], clamp);
  const sudor = interpolate(g, [2205, 2260], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="consulta">
        <g transform={camara(frame, [[0, 540, 1050, 1], [dur, 540, 1100, 1.1]])}>
          <rect width="1080" height="1920" fill="#4a4a3e" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x={i * 84} y="0" width="10" height="1920" fill="#424236" />
          ))}
          {[[160, 360, -5], [420, 330, 3]].map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x} ${y})`}>
              <rect x={x - 90} y={y - 70} width="180" height="140" fill="#2d2a22" stroke="#000" strokeWidth="7" />
              <rect x={x - 74} y={y - 54} width="148" height="108" fill="#e2d8c0" />
              <path d={`M${x - 50},${y - 20} L${x + 50},${y - 20} M${x - 40},${y + 10} L${x + 40},${y + 10}`} stroke="#8a7f6a" strokeWidth="5" />
            </g>
          ))}
          <g transform="translate(860 360)">
            <circle r="62" fill="#d8d0bc" stroke="#000" strokeWidth="7" />
            <path d={`M0,0 L${Math.sin(frame * 0.21) * 42},${-Math.cos(frame * 0.21) * 42} M0,0 L18,-20`} stroke="#000" strokeWidth="5" />
          </g>
          {/* Psicóloga */}
          <g transform="translate(270 1360) scale(0.95)">
            <Psicologa frame={frame} mira={interpolate(g, [2090, 2100, 2190, 2205], [0, 1, 1, 1.4], clamp)} sudor={sudor} />
          </g>
          {/* Edda sentada (oculta tras la mesa) */}
          <g transform="translate(810 1700) scale(1.05)">
            <EddaCuerpo id="edCo" brazos="colgando" cierre={cierreAuto(frame, 0.4, 5)} mx={-alPlanta * 22 - (g > 2200 ? 26 : 0)} my={alPlanta * 10} />
          </g>
          {/* Mesa */}
          <rect x="0" y="1360" width="1080" height="560" fill="#5a3e2a" stroke="#000" strokeWidth="6" />
          <path d="M0,1400 L1080,1400" stroke="#3a281a" strokeWidth="8" />
          {/* Planta muerta */}
          <g transform="translate(540 1360)">
            <path d="M-80,0 L-60,-130 L60,-130 L80,0 Z" fill="#8a4a2a" stroke="#000" strokeWidth="6" />
            <rect x="-72" y="-150" width="144" height="30" fill="#7a3e22" stroke="#000" strokeWidth="5" />
            <path d="M0,-150 C0,-260 -20,-330 -10,-380 C-60,-340 -100,-300 -120,-220" stroke="#5a4630" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M0,-200 C40,-260 90,-260 120,-200" stroke="#5a4630" strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M-120,-220 C-130,-200 -140,-190 -150,-196 C-140,-210 -128,-222 -120,-220 Z M120,-200 C126,-180 136,-170 148,-176 C138,-190 128,-202 120,-200 Z" fill="#6a5a3a" stroke="#000" strokeWidth="3" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Habitación: el cuento de buenas noches ----------
export const Lectura: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const luz = parpadeoVela(frame + desde);
  const arana = interpolate(frame, [0, 120, 200], [-40, 420, 380], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="lectura">
        <g transform={camara(frame, [[0, 540, 1000, 1], [280, 560, 1080, 1.12], [296, 760, 1420, 2.4], [dur, 760, 1420, 2.5]])}>
          <PapelPintado />
          <g transform="rotate(4 540 500)">
            <path d="M330,240 L750,260 L730,780 L350,760 Z" fill="#2a2a46" stroke="#000" strokeWidth="10" />
            <circle cx="540" cy="440" r="110" fill={PALETA.luna} opacity="0.9" />
            <path d="M540,250 L540,770 M340,510 L740,520" stroke="#000" strokeWidth="14" />
          </g>
          <path d={`M900,0 L900,${arana}`} stroke="#8c8aa3" strokeWidth="2" />
          <g transform={`translate(900 ${arana}) rotate(${Math.sin(frame * 0.1) * 6})`}>
            <circle r="14" fill="#050507" />
            {[-1, 1].map((s) => [0, 1, 2, 3].map((k) => <path key={`${s}${k}`} d={`M0,0 q${s * 20},${-14 + k * 8} ${s * 30},${4 + k * 8}`} stroke="#050507" strokeWidth="3" fill="none" />))}
          </g>
          {/* Silla */}
          <path d="M180,1100 L200,1560 M480,1100 L470,1560" stroke="#0d0b10" strokeWidth="18" />
          <path d="M160,1260 L500,1260 L500,1300 L160,1300 Z" fill="#0d0b10" />
          <path d="M190,900 C190,820 470,820 470,900 L480,1100 L180,1100 Z" fill="#2a1830" stroke="#000" strokeWidth="6" />
          <g transform="translate(330 1560) scale(0.95)">
            <EddaCuerpo id="edL" brazos="libro" cierre={cierreAuto(frame, 0.5, 6)} my={14} mx={-6} />
          </g>
          {/* Mesita con caja y vela */}
          <rect x="620" y="1460" width="320" height="30" fill="#2b1f1a" stroke="#000" strokeWidth="5" />
          <path d="M650,1490 L640,1760 M910,1490 L920,1760" stroke="#2b1f1a" strokeWidth="16" />
          <g transform="translate(760 1420) scale(0.5)">
            <CajaLunes abierta />
          </g>
          <g transform="translate(890 1460) scale(0.6)">
            <Vela luz={luz} alto={180} />
          </g>
        </g>
        <LuzVela cx="80%" cy="72%" luz={luz} id="lvL" />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Buenas noches: se apaga la vela y... algo se mueve ----------
export const BuenasNoches: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const llama = interpolate(g, [2676, 2682], [1, 0], clamp);
  const oscuro = interpolate(g, [2680, 2684], [0, 0.93], clamp);
  const antena = g > 2694 ? Math.abs(Math.sin((g - 2694) * 0.5)) : 0;
  const asoma = interpolate(g, [2692, 2700], [0, 1], clamp);
  const luz = parpadeoVela(g);
  return (
    <AbsoluteFill>
      <Lienzo id="noches">
        <g transform={camara(frame, [[0, 540, 1150, 1.6], [dur, 520, 1180, 1.8]])}>
          <PapelPintado />
          <rect x="140" y="1300" width="820" height="40" fill="#2b1f1a" stroke="#000" strokeWidth="6" />
          <g transform="translate(470 1230) scale(1)">
            <CajaLunes abierta={false} tapada />
          </g>
          <g transform="translate(800 1300) scale(0.8)">
            <Vela luz={luz} llama={llama} alto={200} />
          </g>
          <path d="M800,1100 C780,1050 830,1000 800,940 C770,880 820,840 800,780" stroke="#7d7a90" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="500" strokeDashoffset={interpolate(g, [2682, 2705], [500, 0], clamp)} opacity={llama < 1 ? 0.5 : 0} />
        </g>
        <rect width="1080" height="1920" fill="#000" opacity={oscuro} />
        <LuzVela cx="74%" cy="62%" luz={luz * llama} id="lvN" />
        {/* Antena que asoma bajo el pañuelo en la oscuridad */}
        <g transform={camara(frame, [[0, 540, 1150, 1.6], [dur, 520, 1180, 1.8]])} opacity={asoma}>
          <g transform="translate(470 1180)">
            <path d={`M30,10 C40,${-30 - antena * 20} 60,${-50 - antena * 30} ${80 + antena * 10},${-60 - antena * 30}`} stroke="#8a7f70" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d={`M10,10 C10,-20 0,-40 ${-10 - antena * 6},-54`} stroke="#8a7f70" strokeWidth="5" fill="none" strokeLinecap="round" opacity={0.7} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={3} salida={2} />
    </AbsoluteFill>
  );
};

// ---------- Por la mañana: la caja vacía ----------
export const Vacia: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lienzo id="vacia">
        <g transform={camara(frame, [[0, 520, 1150, 1.5], [dur, 470, 1200, 2.1]])}>
          <PapelPintado color="#4a4c60" raya="#424456" />
          <rect x="0" y="0" width="1080" height="1920" fill="#c9d3ff" opacity="0.08" />
          <rect x="140" y="1300" width="820" height="40" fill="#3b2f2a" stroke="#000" strokeWidth="6" />
          <g transform="translate(470 1230)">
            <CajaLunes abierta vacia />
          </g>
          <path d="M640,1300 C660,1250 740,1260 760,1230 C790,1270 720,1300 700,1300 Z" fill="#e8e2d6" stroke="#000" strokeWidth="5" />
          <g transform="translate(830 1300) scale(0.8)">
            <Vela luz={0} llama={0} alto={200} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ---------- Cocina: el café de mamá ----------
export const Cocina: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const susto = interpolate(g, [2812, 2818], [0, 1], clamp);
  const temblor = g > 2812 && g < 2850 ? Math.sin(g * 3) * 6 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="cocina">
        <g transform={camara(frame, [[0, 540, 1000, 1], [100, 560, 1060, 1.05], [116, 360, 1290, 2.6], [dur, 360, 1290, 2.8]])}>
          <rect width="1080" height="1920" fill="#5a6370" />
          {/* Azulejos */}
          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 6 }).map((_, c) => (
              <rect key={`${r}${c}`} x={c * 180 + 4} y={400 + r * 110 + 4} width="172" height="102" fill={(r + c) % 2 ? "#6a7480" : "#626b78"} />
            )),
          )}
          <rect x="0" y="300" width="1080" height="100" fill="#3a3028" stroke="#000" strokeWidth="5" />
          {/* Suelo de ajedrez */}
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 8 }).map((_, c) => (
              <rect key={`s${r}${c}`} x={c * 140} y={1500 + r * 70} width="140" height="70" fill={(r + c) % 2 ? "#111" : "#d8d0bc"} />
            )),
          )}
          {/* Mamá asustada */}
          <g transform={`translate(${780 + temblor} 1640) scale(0.95)`}>
            <Mama susto={susto} />
          </g>
          {/* Mesa */}
          <rect x="60" y="1320" width="620" height="36" fill="#4a3424" stroke="#000" strokeWidth="6" />
          <path d="M100,1356 L100,1640 M640,1356 L640,1640" stroke="#4a3424" strokeWidth="20" />
          {/* Taza con Lunes */}
          <g transform="translate(360 1320)">
            <path d="M-70,-120 L70,-120 L60,0 L-60,0 Z" fill="#e8e2d6" stroke="#000" strokeWidth="6" />
            <path d="M70,-96 C120,-96 120,-30 64,-30" stroke="#000" strokeWidth="18" fill="none" />
            <path d="M70,-96 C110,-96 110,-30 64,-30" stroke="#e8e2d6" strokeWidth="9" fill="none" />
            <ellipse cx="0" cy="-118" rx="68" ry="12" fill="#3a2214" stroke="#000" strokeWidth="4" />
            <g transform="translate(10 -126) rotate(-30) scale(0.45)">
              <path d="M0,0 C60,-50 110,-20 90,20 C70,50 30,30 0,0 Z" fill="#6d6458" stroke="#2a241e" strokeWidth="5" />
            </g>
            <path d="M-30,-150 C-40,-180 -20,-200 -30,-230 M20,-150 C10,-185 30,-200 20,-235" stroke="#cfcfd8" strokeWidth="5" fill="none" opacity="0.6" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
