import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Cuarto, aparece } from "../serie2/piezas";
import { Confeti } from "../cortos/piezasCortos";

const Etiqueta: React.FC<{ texto: string; real: boolean }> = ({ texto, real }) => (
  <g transform="translate(540 250)">
    <rect x="-300" y="-60" width="600" height="100" rx="16" fill={real ? "#1b1424" : "#f27ab8"} stroke="#000" strokeWidth="5" />
    <text y="10" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill={real ? "#e9e4d4" : "#ffffff"}>{texto}</text>
  </g>
);

const Fiesta: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect width="1080" height="1920" fill="#5a2a8a" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${540},0 L${100 + i * 220 + Math.sin(frame * 0.05 + i) * 60},1920`} stroke={["#f27ab8", "#f2d04a", "#4ac8e8", "#7ac05a", "#e84a4a"][i]} strokeWidth="60" opacity="0.15" />
    ))}
    <rect x="-20" y="1600" width="1120" height="340" fill="#3a1a5a" />
    <Confeti frame={frame} />
  </g>
);

const Oscuro: React.FC = () => <Cuarto />;

// Escena genérica: primero «lo que creen», luego «lo que hago»
const Par: React.FC<PropsEscena & { id: string; corte: number; creen: (f: number, g: number) => React.ReactNode; hago: (f: number, g: number) => React.ReactNode }> = ({ desde, dur, id, corte, creen, hago }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const real = g >= corte;
  return (
    <AbsoluteFill>
      <Lienzo id={id}>
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.04]])}>
          {real ? <Oscuro /> : <Fiesta frame={frame} />}
          {real ? hago(frame, g) : creen(frame, g)}
          <Etiqueta texto={real ? "LO QUE HAGO" : "LO QUE CREEN"} real={real} />
        </g>
        {g >= corte && g < corte + 6 && <rect width="1080" height="1920" fill="#fff" opacity={1 - (g - corte) / 6} />}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const EddaPie: React.FC<{ id: string; g: number; x?: number; s?: number; cierre?: number }> = ({ id, g, x = 540, s = 0.8, cierre }) => (
  <g transform={`translate(${x} 1800) scale(${s})`}><EddaCuerpo id={id} brazos="juntas" cierre={cierre ?? cierreAuto(g, 0.6)} /></g>
);

// 1. Lo que la gente cree que hago en Nochevieja, y lo que hago de verdad
export const Intro48: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const parte = interpolate(g, [103, 125], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="in48">
        <svg x="0" y="0" width="1080" height="960" viewBox="0 0 1080 960"><Fiesta frame={frame} /></svg>
        <g opacity={parte}><rect x="0" y="960" width="1080" height="960" fill="#1b1424" /></g>
        <text x="540" y="520" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="120" fill="#fff" stroke="#000" strokeWidth="10" paintOrder="stroke fill" opacity={aparece(g, 51)}>NOCHEVIEJA</text>
        <text x="540" y="1130" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="96" fill="#8a7a9a" opacity={parte}>DE VERDAD</text>
        <g transform="translate(540 1880) scale(0.45)" opacity={parte}><EddaCuerpo id="edIn48" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Vestido de lentejuelas / el negro de siempre
export const Vestido: React.FC<PropsEscena> = (p) => (
  <Par {...p} id="ve48" corte={280}
    creen={(f) => (
      <g transform="translate(540 1050)">
        <path d="M0,-420 L0,-380" stroke="#c8c8c8" strokeWidth="6" />
        <path d="M-120,-380 L120,-380 L200,260 L-200,260 Z" fill="#c8a8e8" stroke="#000" strokeWidth="5" />
        {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-150 + (i % 8) * 42 + (Math.floor(i / 8) % 2) * 20} cy={-320 + Math.floor(i / 8) * 120} r="12" fill={["#f2d04a", "#ffffff", "#f27ab8"][i % 3]} opacity={0.5 + 0.5 * Math.sin(f * 0.4 + i)} />)}
      </g>
    )}
    hago={(_f, g) => <EddaPie id="edVe48" g={g} />} />
);

// 3. Bailo hasta las tantas / me quedo quieta, como Nefer
export const Baile: React.FC<PropsEscena> = (p) => (
  <Par {...p} id="ba48" corte={491}
    creen={(f) => (
      <g>
        <g transform={`translate(540 480) rotate(${f * 3})`}>
          <circle r="90" fill="#c8c8d8" stroke="#000" strokeWidth="5" />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-80 + (i % 4) * 40} y={-60 + Math.floor(i / 4) * 40} width="30" height="30" fill="#ffffff" opacity={(i + Math.floor(f / 4)) % 3 === 0 ? 1 : 0.3} />)}
        </g>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${260 + i * 280} ${1700 - Math.abs(Math.sin(f * 0.3 + i)) * 60}) scale(0.55)`}><EddaCuerpo id={`edBf48${i}`} brazos="juntas" cierre={0.2} paso={f * 0.5} /></g>)}
      </g>
    )}
    hago={(_f, g) => (
      <g>
        <g opacity="0.25"><path d="M380,700 C370,640 710,640 700,700 L680,1800 L400,1800 Z" fill="#c8942a" stroke="#000" strokeWidth="6" /></g>
        <EddaPie id="edBa48" g={g} cierre={0.4} />
      </g>
    )} />
);

// 4. Uvas verdes / negras, sin prisa; la última en enero
export const Uvas: React.FC<PropsEscena> = (p) => (
  <Par {...p} id="uv48" corte={734}
    creen={() => (
      <g transform="translate(540 1050)">
        <ellipse rx="260" ry="70" fill="#f4f4f4" stroke="#000" strokeWidth="5" />
        {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-150 + (i % 6) * 60} cy={-20 + Math.floor(i / 6) * 40} r="26" fill="#8ad04a" stroke="#000" strokeWidth="3" />)}
      </g>
    )}
    hago={(_f, g) => {
      const quedan = Math.max(1, 12 - Math.floor(Math.max(0, g - 780) / 9));
      return (
        <g>
          <g transform="translate(540 1050)">
            <ellipse rx="260" ry="70" fill="#2a2234" stroke="#000" strokeWidth="5" />
            {Array.from({ length: quedan }).map((_, i) => <circle key={i} cx={-150 + (i % 6) * 60} cy={-20 + Math.floor(i / 6) * 40} r="26" fill="#4a2a6a" stroke="#c8b8d8" strokeWidth="3" />)}
          </g>
          {g >= 820 && <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#e9e4d4" opacity={aparece(g, 840)}>La última: en enero</text>}
          <EddaPie id="edUv48" g={g} x={820} s={0.6} />
        </g>
      );
    }} />
);

// 5. Brindo con champán / con Lunes, con agua
export const Brindis: React.FC<PropsEscena> = (p) => (
  <Par {...p} id="br48" corte={1004}
    creen={(f) => (
      <g transform="translate(540 1000)">
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 90} 0) rotate(${s * -15})`}>
            <path d="M-50,-200 L50,-200 L20,-40 L-20,-40 Z" fill="#f2d870" stroke="#000" strokeWidth="4" />
            <path d="M0,-40 L0,80 M-50,80 L50,80" stroke="#000" strokeWidth="6" />
          </g>
        ))}
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-40 + (i % 4) * 25} cy={-220 - ((f * 4 + i * 30) % 160)} r="7" fill="#fff8c8" />)}
      </g>
    )}
    hago={(_f, g) => (
      <g>
        <rect x="160" y="1300" width="760" height="30" fill="#3a2418" stroke="#000" strokeWidth="5" />
        <g transform="translate(380 1240) scale(0.8)"><CajaLunes abierta /></g>
        {[620, 720].map((x) => (
          <g key={x} transform={`translate(${x} 1300)`}>
            <path d="M-30,-140 L30,-140 L24,0 L-24,0 Z" fill="#a8d8f0" opacity="0.6" stroke="#000" strokeWidth="4" />
          </g>
        ))}
        <EddaPie id="edBr48" g={g} x={860} s={0.62} />
        <text x="380" y="1020" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="44" fill="#e9e4d4" opacity={aparece(g, 1111)}>(no bebe)</text>
      </g>
    )} />
);

// 6. Pido deseos / pido niebla, me la conceden siempre
export const Deseos: React.FC<PropsEscena> = (p) => (
  <Par {...p} id="de48" corte={1240}
    creen={(f) => (
      <g>
        {Array.from({ length: 5 }).map((_, i) => {
          const x = ((f * 12 + i * 300) % 1400) - 200;
          return <g key={i}><path d={`M${x},${500 + i * 100} l-160,-60`} stroke="#ffffff" strokeWidth="5" opacity="0.6" /><circle cx={x} cy={500 + i * 100} r="14" fill="#f2d04a" /></g>;
        })}
      </g>
    )}
    hago={(f, g) => {
      const n = interpolate(g, [1287, 1330], [0, 1], clamp);
      return (
        <g>
          <EddaPie id="edDe48" g={g} />
          {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={((f * (1 + i * 0.3) + i * 260) % 1500) - 200} cy={1300 + i * 100} rx="360" ry="80" fill="#e4e0ea" opacity={0.35 * n} />)}
        </g>
      );
    }} />
);

// 7. A las doce todos se abrazan / en mi casa, Fermín asiente. Una vez
export const Abrazo: React.FC<PropsEscena> = (p) => (
  <Par {...p} id="ab48" corte={1462}
    creen={(f) => (
      <g>
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${240 + i * 200} ${1950 + Math.sin(f * 0.2 + i) * 10})`}><circle cy="-420" r="70" fill="#f6dcc8" stroke="#000" strokeWidth="4" /><path d="M-90,-340 L90,-340 L110,0 L-110,0 Z" fill={["#e84a4a", "#4a9ae8", "#f2d04a", "#7ac05a"][i]} stroke="#000" strokeWidth="4" /><path d="M-30,-405 Q0,-380 30,-405" stroke="#000" strokeWidth="4" fill="none" /></g>)}
        <path d="M150,1750 C400,1700 700,1700 930,1750" stroke="#000" strokeWidth="14" fill="none" />
      </g>
    )}
    hago={(_f, g) => {
      const a = interpolate(g, [1522, 1532, 1542], [0, 7, 0], clamp);
      return (
        <g>
          <g transform="translate(220 1800) scale(0.85)"><Mama /></g>
          <g transform={`translate(540 1800) scale(0.8) rotate(${a} 0 -700)`}><Fermin sombrero /></g>
          <EddaPie id="edAb48" g={g} x={860} s={0.62} />
          <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#e9e4d4" opacity={aparece(g, 1563)}>(una vez)</text>
        </g>
      );
    }} />
);

// 8. Y es la mejor Nochevieja del mundo
export const Mejor: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="me48">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1000, 1.06]])}>
          <Cuarto />
          {[0, 1, 2].map((i) => {
            const t = (frame + i * 20) % 60;
            return <g key={i} transform={`translate(${260 + i * 280} ${500 + i * 60})`} opacity={1 - t / 60}>{Array.from({ length: 10 }).map((_, k) => <path key={k} d={`M0,0 L${Math.cos(k * 0.63) * t * 4},${Math.sin(k * 0.63) * t * 4}`} stroke="#8a7a9a" strokeWidth="5" />)}</g>;
          })}
          {[280, 800].map((x, i) => <g key={x} transform={`translate(${x} 1560) scale(0.5)`}><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3 + i)} /></g>)}
          <g transform="translate(220 1800) scale(0.8)"><Mama /></g>
          <g transform="translate(470 1800) scale(0.75)"><Fermin sombrero /></g>
          <g transform="translate(680 1560) scale(0.5)"><CajaLunes abierta /></g>
          <EddaPie id="edMe48" g={g} x={880} s={0.6} />
          <text x="540" y="300" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4" stroke="#000" strokeWidth="8" paintOrder="stroke fill" opacity={aparece(g, 1636)}>FELIZ 2027</text>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
