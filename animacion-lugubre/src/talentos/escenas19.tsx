import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
const COLORES = ["#e8445a", "#f2c23a", "#3a8aca", "#3aaa6a", "#9a6aca", "#f27a2a"];

// ---------- Piezas ----------

const Bocadillo: React.FC<{ x: number; y: number; w: number; k: number; children: React.ReactNode; fs?: number }> = ({ x, y, w, k, children, fs = 36 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-60" width={w} height="110" rx="24" fill="#f4efe0" stroke="#000" strokeWidth="5" />
      <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill="#1b1424">{children}</text>
    </g>
  );

type Boca = "o" | "linea" | "sonrisa" | "nervios";

const Nino: React.FC<{ i: number; frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel"; llora?: boolean; cierre?: number; s?: number; pelo?: React.ReactNode }> = ({ i, frame, boca = "sonrisa", brazos = "abajo", llora = false, cierre, s = 0.5, pelo }) => (
  <g transform={`scale(${s})`}>
    <Adulto id={`nino19${i}`} frame={frame} ropa={COLORES[i % 6]} boca={boca} brazos={brazos} cierre={cierre}
      pelo={pelo ?? <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i % 4]} stroke="#000" strokeWidth="5" />}
      extra={llora ? <g>{[-40, 40].map((x, k) => <ellipse key={x} cx={x} cy={30 + ((frame * 5 + k * 25) % 90)} rx="9" ry="13" fill="#7ac6ff" stroke="#000" strokeWidth="2" />)}</g> : undefined} />
  </g>
);

const Director: React.FC<{ frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel"; naranja?: boolean; cierre?: number }> = ({ frame, boca = "linea", brazos = "abajo", naranja = false, cierre }) => (
  <g>
    <Adulto id="director19" frame={frame} ropa="#3a3a4a" pantalon="#2a2a34" boca={boca} brazos={brazos} cierre={cierre}
      pelo={<path d="M-105,-20 C-110,-60 -90,-70 -80,-60 M105,-20 C110,-60 90,-70 80,-60" stroke="#8a8a8a" strokeWidth="12" fill="none" />}
      extra={<path d="M0,120 L-14,140 L0,240 L14,140 Z" fill="#7a1420" />} />
    {naranja && <circle cx="0" cy="-850" r="40" fill="#f27a2a" stroke="#000" strokeWidth="5" />}
  </g>
);

const Profesora: React.FC<{ frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "sonrisa", brazos = "abajo" }) => (
  <Adulto id="profe19" frame={frame} ropa="#8a5a9a" boca={boca} brazos={brazos}
    pelo={<g><path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#c86a3a" stroke="#000" strokeWidth="5" /><circle cx="0" cy="-125" r="38" fill="#c86a3a" stroke="#000" strokeWidth="5" /></g>}
    extra={<g><circle cx="-40" cy="-10" r="38" fill="none" stroke="#000" strokeWidth="5" /><circle cx="40" cy="-10" r="38" fill="none" stroke="#000" strokeWidth="5" /></g>} />
);

const Escenario: React.FC<{ foco?: number }> = ({ foco = 0 }) => (
  <g>
    <rect width="1080" height="1920" fill="#1b1424" />
    <path d="M0,0 L180,0 C160,400 200,900 140,1300 L0,1300 Z" fill="#7a1420" stroke="#000" strokeWidth="6" />
    <path d="M1080,0 L900,0 C920,400 880,900 940,1300 L1080,1300 Z" fill="#7a1420" stroke="#000" strokeWidth="6" />
    <rect x="0" y="0" width="1080" height="120" fill="#7a1420" stroke="#000" strokeWidth="6" />
    <rect x="-20" y="1300" width="1120" height="60" fill="#8a5a3a" stroke="#000" strokeWidth="6" />
    <rect x="-20" y="1360" width="1120" height="600" fill="#2a2030" />
    {foco > 0 && <path d="M540,0 L340,1300 L740,1300 Z" fill="#fff6c8" opacity={foco * 0.18} />}
  </g>
);

// Cabezas del público, de espaldas
const Publico: React.FC<{ frame: number; susurra?: boolean; llora?: number[] }> = ({ frame, susurra = false }) => (
  <g>
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} transform={`translate(${70 + i * 135} ${1780 + (i % 2) * 30})`}>
        <ellipse cx="0" cy="0" rx="62" ry="72" fill={["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i % 4]} stroke="#000" strokeWidth="4" />
        <path d="M-80,80 C-80,40 80,40 80,80 L80,200 L-80,200 Z" fill={COLORES[i % 6]} stroke="#000" strokeWidth="4" />
        {susurra && i % 2 === 0 && <text x={i % 4 === 0 ? 70 : -70} y={-90 - (frame % 30)} textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#e9e4d4" opacity={0.7}>bss</text>}
      </g>
    ))}
  </g>
);

// ---------- Escenas ----------

// 1. Concurso de talentos: todos tenemos uno
export const Cartel: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const duda = g >= 276 && g < 337;
  const bombilla = aparece(g, 337);
  return (
    <AbsoluteFill>
      <Lienzo id="cartel19">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#d8d0b8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
          <g transform="translate(540 520) rotate(-2)">
            <rect x="-360" y="-200" width="720" height="400" fill="#f2c23a" stroke="#000" strokeWidth="7" />
            <text y="-80" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="66" fill="#e8445a">CONCURSO</text>
            <text y="10" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="66" fill="#e8445a">DE TALENTOS</text>
            <text y="120" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#1b1424">¡Todos tenemos uno!</text>
            {[[-300, -160], [300, -160], [-300, 160], [300, 160]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6 Z" fill="#fff" />)}
          </g>
          <g transform="translate(270 1720)"><Profesora frame={frame} boca={g >= 175 && g < 240 ? "o" : "sonrisa"} /></g>
          <g transform="translate(780 1720)">
            <EddaCuerpo id="edCa19" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={-20} my={duda ? -30 : 0} cejas={duda ? 0.6 : 0} />
          </g>
          {duda && <text x="780" y="960" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="110" fill="#1b1424">?</text>}
          {bombilla > 0 && (
            <g transform={`translate(780 940) scale(${bombilla})`}>
              <path d="M-50,0 C-90,-60 -50,-140 0,-140 C50,-140 90,-60 50,0 L40,40 L-40,40 Z" fill="#2a2430" stroke="#000" strokeWidth="5" />
              <rect x="-34" y="40" width="68" height="34" fill="#8a8e96" stroke="#000" strokeWidth="4" />
              {[-1, 1].map((k) => <path key={k} d={`M${k * 80},-120 l${k * 30},-30`} stroke="#7a3a9a" strokeWidth="8" strokeLinecap="round" />)}
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Lucía baila; Marcos hace malabares y le da al director
export const Lucia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const marcos = g >= 470;
  const vuela = interpolate(g, [555, 581], [0, 1], clamp);
  const golpe = g >= 581;
  const aplaude = g >= 667;
  return (
    <AbsoluteFill>
      <Lienzo id="lucia19">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.05]])}>
          <Escenario foco={1} />
          {!marcos ? (
            <g transform={`translate(540 1300) rotate(${Math.sin(frame * 0.3) * 10})`}>
              <Nino i={0} frame={frame} brazos="arriba" s={0.6} pelo={<g><path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#c8a050" stroke="#000" strokeWidth="5" /><circle cx="0" cy="-130" r="40" fill="#c8a050" stroke="#000" strokeWidth="5" /></g>} />
              <ellipse cx="0" cy="-140" rx="110" ry="30" fill="#f29ac4" stroke="#000" strokeWidth="4" />
            </g>
          ) : (
            <g transform="translate(540 1300)">
              <Nino i={2} frame={frame} brazos="arriba" s={0.6} boca={golpe ? "o" : "sonrisa"} />
              {!golpe && [0, 1, 2].map((i) => {
                const a = frame * 0.25 + (i * 2 * Math.PI) / 3;
                return <circle key={i} cx={Math.cos(a) * 90} cy={-560 + Math.sin(a) * 80} r="26" fill="#f27a2a" stroke="#000" strokeWidth="4" />;
              })}
            </g>
          )}
          {vuela > 0 && vuela < 1 && <circle cx={540 + vuela * 320} cy={760 + Math.sin(vuela * Math.PI) * -200 + vuela * 300} r="26" fill="#f27a2a" stroke="#000" strokeWidth="4" />}
          <g transform="translate(890 1880) scale(0.9)">
            <Director frame={frame} naranja={golpe} boca={golpe && !aplaude ? "o" : "linea"} brazos={aplaude ? "arriba" : "abajo"} cierre={golpe ? 0.2 : undefined} />
          </g>
          {aplaude && <text x="760" y="820" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#e9e4d4" opacity={aparece(g, 667)}>(con una mano)</text>}
          {golpe && g < 610 && <text x="880" y="900" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#f2d04a">¡PLOF!</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Me tocó a mí: salí, me puse en el centro y me quedé quieta
export const Turno: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [799, 852], [1000, 540], clamp);
  const anda = g >= 799 && g < 852;
  return (
    <AbsoluteFill>
      <Lienzo id="turno19">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [180, 540, 1050, 1.05], [182, 540, 1000, 1.25], [dur, 540, 1000, 1.28]])}>
          <Escenario foco={g >= 852 ? 1 : 0.3} />
          <g transform={`translate(${x} 1300) scale(0.9)`}>
            <EddaCuerpo id="edTu19" brazos="juntas" cierre={g >= 917 ? 0.5 : cierreAuto(frame, 0.5, 3)} mx={0} paso={anda ? frame * 0.4 : 0} />
          </g>
          <Publico frame={frame} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Primer minuto, segundo, tercero: el profesor de música comprueba si respira
export const Minutos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const minuto = g < 1063 ? 1 : g < 1167 ? 2 : 3;
  const profe = interpolate(g, [1203, 1250], [0, 1], clamp);
  const vaho = g >= 1318 && g < 1420;
  return (
    <AbsoluteFill>
      <Lienzo id="minutos19">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Escenario foco={1} />
          <g transform="translate(540 1300) scale(0.9)">
            <EddaCuerpo id="edMi19" brazos="juntas" cierre={0.5} mx={0} />
          </g>
          {profe > 0 && (
            <g transform={`translate(${1100 - profe * 380} 1300) scale(0.9)`}>
              <Adulto id="musica19" frame={frame} ropa="#3aaa6a" boca="o" brazos="papel" cierre={0}
                pelo={<path d="M-110,10 C-130,-150 130,-150 110,10 C80,-70 -80,-70 -110,10 Z" fill="#1b1424" stroke="#000" strokeWidth="5" />}
                extra={<path d="M-30,-110 C-10,-150 30,-150 40,-110" stroke="#000" strokeWidth="3" fill="none" />} />
            </g>
          )}
          {vaho && (
            <g transform={`translate(${590 + (g - 1318) * 0.6} ${740 - (g - 1318) * 0.3})`} opacity={1 - (g - 1318) / 102}>
              <circle r="30" fill="#dfe8f0" />
              <circle cx="30" cy="-10" r="22" fill="#dfe8f0" />
            </g>
          )}
          <Publico frame={frame} susurra={g >= 1102} />
          <g transform="translate(870 260)">
            <circle r="90" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            <text y="26" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#1b1424">{minuto}:00</text>
          </g>
          {g >= 1410 && <text x="300" y="300" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#e9e4d4" opacity={aparece(g, 1410)}>parte del número</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Mosca: React.FC<{ frame: number; s?: number }> = ({ frame, s = 1 }) => (
  <g transform={`scale(${s})`}>
    {[-1, 1].map((k) => <ellipse key={k} cx={k * 22} cy="-16" rx="22" ry="12" fill="#dfe8f0" opacity="0.8" stroke="#000" strokeWidth="2" transform={`rotate(${k * (20 + Math.sin(frame * 3) * 10)})`} />)}
    <ellipse cx="0" cy="0" rx="18" ry="24" fill="#1b1424" />
    {[-8, 8].map((x) => <circle key={x} cx={x} cy="-18" r="7" fill="#7a1420" />)}
  </g>
);

// 5. La mosca: un dúo. Dos niños lloran de la tensión.
export const MoscaEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const llega = interpolate(g, [1457, 1495], [0, 1], { ...clamp, easing: sale });
  const lloran = g >= 1713;
  const mx = 540 + (1 - llega) * 400 + (llega < 1 ? Math.sin(frame * 0.7) * 60 * (1 - llega) : 0);
  const my = 1020 - (1 - llega) * 300;
  return (
    <AbsoluteFill>
      <Lienzo id="mosca19">
        {!lloran ? (
          <g>
            <rect width="1080" height="1920" fill="#2a2030" />
            <path d="M540,0 L140,1920 L940,1920 Z" fill="#fff6c8" opacity={g >= 1652 ? 0.25 : 0.1} />
            <g transform={`translate(${540 - 960 * 1.6} ${880 - 430 * 1.6}) scale(1.6)`}>
              <EddaCabeza id="edMoC19" cierre={0.5} mx={0} />
            </g>
            <g transform={`translate(${mx} ${my})`}><Mosca frame={frame} s={2} /></g>
            {g >= 1652 && <text x="540" y="300" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#f2d04a" opacity={aparece(g, 1652)}>dúo</text>}
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1300, 1.2], [dur, 540, 1300, 1.25]])}>
            <Escenario foco={1} />
            <g transform="translate(540 1300) scale(0.9)">
              <EddaCuerpo id="edMo19" brazos="juntas" cierre={0.5} mx={0} />
            </g>
            <g transform="translate(330 1700)"><Nino i={1} frame={frame} boca="nervios" llora cierre={0.4} /></g>
            <g transform="translate(750 1700)"><Nino i={4} frame={frame} boca="nervios" llora cierre={0.4} /></g>
            {g >= 1800 && <text x="540" y="1080" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={aparece(g, 1800)}>(de la tensión)</text>}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. "Fin." Silencio. Fermín aplaude desde la última fila
export const Fin: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fermin = g >= 2025;
  const aplaude = fermin ? Math.abs(Math.sin(frame * 0.5)) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="fin19">
        {!fermin ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.05], [dur, 540, 1050, 1.1]])}>
            <Escenario foco={1} />
            <g transform="translate(540 1300) scale(0.9)">
              <EddaCuerpo id="edFn19" brazos="juntas" cierre={0.5} mx={0} mueca={g >= 1912 ? 0.3 : 0} />
            </g>
            <Publico frame={frame} />
            {g >= 1912 && <text x="540" y="400" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="110" fill="#e9e4d4" opacity={aparece(g, 1912)}>FIN</text>}
            {g >= 1976 && <text x="540" y="520" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#b8b0c4" opacity={aparece(g, 1976)}>(silencio)</text>}
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <rect width="1080" height="1920" fill="#1b1424" />
            {[0, 1, 2].map((fila) => (
              <g key={fila}>
                {Array.from({ length: 7 }).map((_, i) => (
                  <rect key={i} x={40 + i * 150} y={1100 + fila * 220} width="120" height="160" rx="16" fill="#7a1420" stroke="#000" strokeWidth="4" />
                ))}
              </g>
            ))}
            <g transform="translate(540 1720) scale(0.9)">
              <Fermin cierre={0.25} mx={0} brazos="mesa" sombrero={g < 2165} />
              {g >= 2165 && <g transform={`translate(0 ${-560 + aplaude * 10})`}><rect x="-60" y="-120" width="120" height="130" fill="#0b0a10" stroke="#000" strokeWidth="4" /><rect x="-90" y="0" width="180" height="20" fill="#0b0a10" /></g>}
            </g>
            {[-1, 1].map((k) => <path key={k} d={`M${540 + k * (100 + aplaude * 30)},900 l${k * 30},-20 M${540 + k * (110 + aplaude * 30)},940 l${k * 34},0`} stroke="#f2d04a" strokeWidth="6" strokeLinecap="round" />)}
            <text x="540" y="560" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4">última fila</text>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. El jurado: arte, desmayo con seguridad, o da igual
export const Jurado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const arte = aparece(g, 2297);
  const desmayo = aparece(g, 2359);
  const director = g >= 2493;
  return (
    <AbsoluteFill>
      <Lienzo id="jurado19">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#2a2234" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#1b1424" />
          <g transform="translate(220 1720)">
            <Adulto id="jur1" frame={frame} ropa="#3a8aca" boca={arte > 0 ? "o" : "linea"} brazos={arte > 0 ? "papel" : "abajo"} cierre={0.4}
              pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#1b1424" stroke="#000" strokeWidth="5" />} />
          </g>
          <g transform="translate(540 1720)">
            <Adulto id="jur2" frame={frame} ropa="#e8445a" boca={desmayo > 0 ? "o" : "linea"} brazos={desmayo > 0 ? "papel" : "abajo"} cierre={0.4}
              pelo={<path d="M-110,10 C-130,-150 130,-150 110,10 C80,-70 -80,-70 -110,10 Z" fill="#c8a050" stroke="#000" strokeWidth="5" />} />
          </g>
          <g transform="translate(860 1720)">
            <Director frame={frame} boca={director ? "sonrisa" : "linea"} cierre={director ? 0.75 : undefined} />
            {director && <g transform="translate(110 -400)"><path d="M-30,-40 L30,-40 L24,20 L-24,20 Z" fill="#f4efe0" stroke="#000" strokeWidth="4" /><path d="M30,-30 C50,-30 50,0 26,0" stroke="#000" strokeWidth="4" fill="none" />{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20},${-50 - ((frame + i * 15) % 30)} c10,-10 -10,-20 0,-30`} stroke="#dfe8f0" strokeWidth="4" fill="none" />)}</g>}
          </g>
          <rect x="40" y="1380" width="1000" height="270" fill="#4a2e22" stroke="#000" strokeWidth="6" />
          <text x="540" y="1540" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#e9e4d4">JURADO</text>
          {arte > 0 && (
            <g transform={`translate(220 680) scale(${arte})`}>
              <rect x="-150" y="-70" width="300" height="140" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="22" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#3a8aca">ARTE</text>
            </g>
          )}
          {desmayo > 0 && (
            <g transform={`translate(560 500) scale(${desmayo})`}>
              <rect x="-230" y="-90" width="460" height="180" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="-10" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#e8445a">DESMAYO</text>
              <text y="50" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">(con mucha seguridad)</text>
            </g>
          )}
          {director && <text x="860" y="780" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={aparece(g, 2493)}>«da igual»</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Premios: Lucía gana; Edda, premio de la crítica, diploma y un vaso de agua
export const Premios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const diploma = aparece(g, 2824);
  const vaso = aparece(g, 2864);
  const insiste = g >= 2932;
  return (
    <AbsoluteFill>
      <Lienzo id="premios19">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Escenario foco={0.6} />
          <g transform="translate(300 1300)">
            <Nino i={0} frame={frame} brazos="arriba" s={0.6} pelo={<g><path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#c8a050" stroke="#000" strokeWidth="5" /><circle cx="0" cy="-130" r="40" fill="#c8a050" stroke="#000" strokeWidth="5" /></g>} />
            <g transform="translate(0 -640)">
              <path d="M-50,-60 L50,-60 C50,0 20,20 0,20 C-20,20 -50,0 -50,-60 Z" fill="#f2c23a" stroke="#000" strokeWidth="5" />
              <rect x="-10" y="20" width="20" height="30" fill="#f2c23a" stroke="#000" strokeWidth="4" />
              <rect x="-36" y="50" width="72" height="18" fill="#f2c23a" stroke="#000" strokeWidth="4" />
            </g>
          </g>
          <g transform="translate(720 1300) scale(0.85)">
            <EddaCuerpo id="edPr19" brazos="juntas" cierre={cierreAuto(frame, 0.5, 5)} mx={-20} />
          </g>
          {diploma > 0 && (
            <g transform={`translate(700 420) rotate(3) scale(${diploma})`}>
              <rect x="-220" y="-130" width="440" height="260" fill="#f4efe0" stroke="#c9b04a" strokeWidth="10" />
              <text y="-50" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">DIPLOMA</text>
              <text y="10" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">Premio de la crítica</text>
              <circle cx="150" cy="80" r="30" fill="#d0142c" />
            </g>
          )}
          {vaso > 0 && (
            <g transform={`translate(900 1000) scale(${vaso})`}>
              <path d="M-40,-60 L40,-60 L30,60 L-30,60 Z" fill="#dfe8f0" opacity="0.7" stroke="#000" strokeWidth="5" />
              <path d="M-36,-20 L36,-20 L30,60 L-30,60 Z" fill="#9ad0f0" />
            </g>
          )}
          {insiste && (
            <g transform="translate(960 1880) scale(0.8)">
              <Profesora frame={frame} boca="o" brazos="papel" />
            </g>
          )}
          <Bocadillo x={760} y={640} w={360} k={insiste ? aparece(g, 2932) : 0}>«¡Bebe agua!»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. En el recreo todos se quedan quietos; el profesor de gimnasia culpa a Edda
export const Recreo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const gim = g >= 3114;
  return (
    <AbsoluteFill>
      <Lienzo id="recreo19">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#9ac8e8" />
          <rect y="1100" width="1080" height="860" fill="#c8a878" />
          <path d="M200,1200 L880,1200 L880,1600 L200,1600 Z" fill="none" stroke="#f4efe0" strokeWidth="8" />
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i} transform={`translate(${120 + i * 150} ${1400 + (i % 2) * 120})`}>
              <Nino i={i} frame={frame} boca="linea" cierre={0.5} s={0.42} />
            </g>
          ))}
          <g transform="translate(860 1760) scale(0.85)">
            <EddaCuerpo id="edRe19" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={-30} mueca={g >= 3231 ? 0.4 : 0} />
          </g>
          {gim && (
            <g transform="translate(220 1800)">
              <Adulto id="gim19" frame={frame} ropa="#2a6aca" pantalon="#2a6aca" boca="o" brazos="arriba" cierre={0.4}
                pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-60 -70,-60 -105,-20 Z" fill="#6a4a2a" stroke="#000" strokeWidth="5" />}
                extra={<path d="M-60,-110 L60,-110" stroke="#e8445a" strokeWidth="16" />} />
            </g>
          )}
          <Bocadillo x={340} y={700} w={420} k={gim && g < 3231 ? aparece(g, 3114) : 0}>«¡Es culpa tuya!»</Bocadillo>
          {g >= 3231 && <text x="760" y="840" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424" opacity={aparece(g, 3231)}>tiene razón</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes: el mismo número desde hace meses, sin diploma
export const LunesArte: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const vacio = aparece(g, 3370);
  return (
    <AbsoluteFill>
      <Lienzo id="lunes19">
        <g transform={camara(frame, [[0, 540, 1000, 1.4], [dur, 540, 1000, 1.55]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <path d="M540,300 L320,1300 L760,1300 Z" fill="#fff6c8" opacity="0.15" />
          <rect x="300" y="1280" width="480" height="60" fill="#7a1420" stroke="#000" strokeWidth="5" />
          <g transform="translate(540 1080) scale(1.0)"><CajaLunes abierta /></g>
          {vacio > 0 && (
            <g transform="translate(540 700)" opacity={vacio}>
              <rect x="-150" y="-90" width="300" height="180" fill="none" stroke="#c9b04a" strokeWidth="8" strokeDasharray="20 14" />
              <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#b8b0c4">(sin diploma)</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
