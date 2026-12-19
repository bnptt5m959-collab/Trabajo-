import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, Polilla, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Lapida } from "../cita/escenas2";
import { Cartel, Cuarto, Nota, aparece } from "../serie2/piezas";
import { cabeza } from "../serie3/piezas3";

// Móvil: esquina superior izquierda en (0,0); el contenido va en coordenadas de pantalla (w x h)
const Movil: React.FC<{ w?: number; h?: number; children?: React.ReactNode; pantalla?: string }> = ({ w = 420, h = 800, children, pantalla = "#141020" }) => (
  <g>
    <rect x={-24} y={-60} width={w + 48} height={h + 130} rx={50} fill="#0b0a0e" stroke="#000" strokeWidth="6" />
    <rect x={w / 2 - 40} y={-36} width={80} height={12} rx={6} fill="#2a2830" />
    <svg x={0} y={0} width={w} height={h} viewBox={`0 0 ${w} ${h}`} overflow="hidden">
      <rect width={w} height={h} fill={pantalla} />
      {children}
    </svg>
    <circle cx={w / 2} cy={h + 36} r={18} fill="none" stroke="#2a2830" strokeWidth="5" />
  </g>
);

const Cementerio40: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#2a2638" />
    <circle cx="820" cy="380" r="90" fill="#e9e4d4" opacity="0.85" />
    <rect x="-20" y="1450" width="1120" height="500" fill="#24232a" />
    <Lapida x={160} y={1500} s={0.7} r={-4} />
    <Lapida x={920} y={1480} s={0.75} r={3} />
    <Lapida x={560} y={1440} s={0.5} r={-2} />
  </g>
);

// Burbuja de chat
const Burbuja: React.FC<{ x: number; y: number; w: number; h?: number; k: number; color?: string; derecha?: boolean; children?: React.ReactNode }> = ({ x, y, w, h = 70, k, color = "#2a2438", derecha = false, children }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k})`} opacity={k}>
      <rect x={derecha ? -w : 0} y={0} width={w} height={h} rx={22} fill={color} stroke="#000" strokeWidth="3" />
      <g transform={`translate(${derecha ? -w : 0} 0)`}>{children}</g>
    </g>
  );

const Avatar: React.FC<{ x: number; y: number; color: string; letra: string }> = ({ x, y, color, letra }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="26" fill={color} stroke="#000" strokeWidth="3" />
    <text y="10" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="30" fill="#f4f0e6">{letra}</text>
  </g>
);

// 1. Mamá me ha regalado un móvil; para tenerme localizada
export const Regalo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const da = interpolate(g, [70, 100], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="regalo40">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.06]])}>
          <Cuarto />
          <g transform="translate(300 1780) scale(0.95)"><Mama sonrisa={g >= 61 ? 1 : 0} /></g>
          <g transform="translate(760 1790) scale(0.8)"><EddaCuerpo id="edRg40" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <g transform={`translate(${interpolate(da, [0, 1], [420, 650])} ${interpolate(da, [0, 1], [1300, 1400])}) rotate(-10) scale(0.17)`} opacity={g >= 70 ? 1 : 0}>
            <Movil><text x="210" y="420" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#e9e4d4">HOLA</text></Movil>
          </g>
          <Cartel x={540} y={360} w={560} k={aparece(g, 179)} texto="LOCALIZADA" fs={56} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Siempre en el mismo sitio: mi cuarto o el cementerio. Ahora también lo sabe el GPS
export const Mapa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const pulso = (frame % 30) / 30;
  const Pin: React.FC<{ x: number; y: number; k: number; texto: string }> = ({ x, y, k, texto }) => (
    <g transform={`translate(${x} ${y - (1 - k) * 80})`} opacity={k}>
      {g >= 386 && <circle r={40 + pulso * 90} fill="none" stroke="#c8142c" strokeWidth="6" opacity={1 - pulso} />}
      <path d="M0,0 C-50,-60 -50,-120 0,-120 C50,-120 50,-60 0,0 Z" fill="#c8142c" stroke="#000" strokeWidth="5" transform="translate(0 0)" />
      <circle cy="-82" r="16" fill="#f4f0e6" />
      <text y="70" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#1b1424">{texto}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <Lienzo id="mapa40" fondo="#d8d4c4">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.08]])}>
          <rect width="1080" height="1920" fill="#e4dfcc" />
          {[300, 620, 940].map((y) => <path key={y} d={`M-20,${y} C300,${y + 60} 700,${y - 60} 1100,${y + 20}`} stroke="#f8f6ee" strokeWidth="38" fill="none" />)}
          {[220, 560, 860].map((x) => <path key={x} d={`M${x},0 C${x + 40},500 ${x - 40},900 ${x + 20},1920`} stroke="#f8f6ee" strokeWidth="30" fill="none" />)}
          <rect x="620" y="680" width="300" height="200" fill="#b8c8a0" stroke="#8a9a78" strokeWidth="4" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${660 + i * 70},860 l0,-40 q20,-24 40,0 l0,40`} fill="#9a98a0" stroke="#5a5860" strokeWidth="3" />)}
          <Pin x={340} y={760} k={aparece(g, 317)} texto="CUARTO" />
          <Pin x={770} y={770} k={aparece(g, 343)} texto="CEMENTERIO" />
          <path d={`M340,780 Q555,${900 - Math.sin(frame * 0.1) * 10} 770,790`} stroke="#c8142c" strokeWidth="6" strokeDasharray="16 14" fill="none" opacity={aparece(g, 360)} />
          <Cartel x={540} y={360} w={300} k={aparece(g, 418)} texto="GPS" fs={60} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Cámara, internet y mil aplicaciones. Uso tres: linterna, despertador (3:00), brújula
export const Apps: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const quedan = g >= 547;
  const iconos = Array.from({ length: 24 });
  const camina = interpolate(g, [953, 1004], [0, 1], clamp);
  const fase = g < 611 ? -1 : g < 715 ? 0 : g < 827 ? 1 : 2;
  return (
    <AbsoluteFill>
      <Lienzo id="apps40">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.03]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <g transform="translate(330 300)">
            <Movil>
              {iconos.map((_, i) => {
                const c = i % 4, f = Math.floor(i / 4);
                const vivo = !quedan || i === 5 || i === 10 || i === 15;
                const k = Math.min(1, Math.max(0, (g - 460 - i * 3) / 8));
                return (
                  <rect key={i} x={30 + c * 95} y={60 + f * 115} width={70} height={70} rx={16}
                    fill={["#e84a6a", "#4a9ae8", "#5ac85a", "#f2d04a", "#c86ae8", "#e8a03a"][i % 6]} stroke="#000" strokeWidth="3"
                    opacity={vivo ? k : k * interpolate(g, [547, 575], [1, 0.08], clamp)} />
                );
              })}
            </Movil>
          </g>
          {/* Iconos grandes de las tres apps */}
          {fase === 0 && (
            <g transform="translate(540 1080)" opacity={aparece(g, 611)}>
              <rect x="-50" y="-40" width="100" height="160" rx="20" fill="#3a3448" stroke="#000" strokeWidth="5" />
              <path d="M-50,-40 L-200,-600 L200,-600 L50,-40 Z" fill="#fffbe0" opacity="0.35" />
              <Lapida x={0} y={-330} s={0.7} texto={["R.I.P."]} />
            </g>
          )}
          {fase === 1 && (
            <g transform="translate(540 1000)" opacity={aparece(g, 715)}>
              <circle r="190" fill="#e9e4d4" stroke="#000" strokeWidth="8" />
              <path d="M0,0 L0,-130" stroke="#1b1424" strokeWidth="12" strokeLinecap="round" />
              <path d="M0,0 L90,0" stroke="#1b1424" strokeWidth="16" strokeLinecap="round" />
              <text x="0" y="-220" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4">3:00</text>
              {g >= 760 && [-1, 1].map((s) => <path key={s} d={`M${s * 210},${-120} l${s * 40},-30`} stroke="#e9e4d4" strokeWidth="8" opacity={(frame % 8) < 4 ? 1 : 0.3} />)}
            </g>
          )}
          {fase === 2 && (
            <g transform="translate(540 960)" opacity={aparece(g, 827)}>
              <circle r="180" fill="#e9e4d4" stroke="#000" strokeWidth="8" />
              <text y="-120" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">N</text>
              <g transform={`rotate(${Math.sin(frame * 0.2) * 8})`}>
                <path d="M0,-110 L24,0 L-24,0 Z" fill="#c8142c" stroke="#000" strokeWidth="4" />
                <path d="M0,110 L24,0 L-24,0 Z" fill="#1b1424" stroke="#000" strokeWidth="4" />
              </g>
            </g>
          )}
          {fase === 2 && g >= 940 && (
            <g transform={`translate(${540} ${1760 - camina * 60}) scale(${0.55 - camina * 0.15})`}>
              <EddaCuerpo id="edAp40" brazos="colgando" cierre={0.6} paso={frame * 0.5} />
            </g>
          )}
          {fase === 2 && <Nota x={830} y={1620} k={aparece(g, 953)} fs={40}>(hacia el sur)</Nota>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Grupo "Familia feliz" → "Familia"
export const Grupo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tacha = interpolate(g, [1172, 1190], [0, 1], clamp);
  const borra = g >= 1231;
  return (
    <AbsoluteFill>
      <Lienzo id="grupo40">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.05]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <g transform="translate(330 280)">
            <Movil pantalla="#e9e4d4">
              <rect width="420" height="130" fill="#3a2a4a" />
              <circle cx="60" cy="65" r="36" fill="#7a5a8a" stroke="#000" strokeWidth="3" />
              <text x="115" y="80" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#f4f0e6">Familia</text>
              {!borra && (
                <g>
                  <text x="265" y="80" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill={g >= 1120 ? "#f2d04a" : "#f4f0e6"}>feliz</text>
                  <path d={`M262,68 L${262 + tacha * 100},64`} stroke="#c8142c" strokeWidth="8" />
                </g>
              )}
              <text x="210" y="420" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#6a6470">(grupo creado)</text>
            </Movil>
          </g>
          <g transform="translate(540 1820) scale(0.62)"><EddaCuerpo id="edGr40" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <Nota x={830} y={1560} k={borra ? aparece(g, 1231) : 0} fs={44}>(más exacto)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Mamá manda corazones, la abuela audios de seis minutos, Fermín no escribe: solo lee. Como en los velatorios
export const Chat: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sube = interpolate(g, [1500, 1530], [0, 90], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="chat40">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.04]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <g transform="translate(330 220)">
            <Movil pantalla="#e9e4d4">
              <rect width="420" height="110" fill="#3a2a4a" />
              <text x="30" y="70" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#f4f0e6">Familia</text>
              <g transform={`translate(0 ${-sube})`}>
                <Avatar x={40} y={175} color="#08070b" letra="M" />
                <Burbuja x={80} y={145} w={290} k={aparece(g, 1324)} color="#f4d8e0">
                  {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${40 + i * 52} 36) scale(1.1)`} d="M0,8 C-14,-4 -10,-16 0,-8 C10,-16 14,-4 0,8 Z" fill="#c8142c" />)}
                </Burbuja>
                <Avatar x={40} y={290} color="#8a6a9a" letra="R" />
                <Burbuja x={80} y={260} w={300} k={aparece(g, 1407)} color="#d8e8d0">
                  <path d="M24,22 L24,50 L48,36 Z" fill="#2a6a2a" />
                  {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={62 + i * 12} y={36 - (4 + (i * 7) % 18) / 2} width="6" height={4 + (i * 7) % 18} fill="#2a6a2a" />)}
                  <text x="285" y="45" textAnchor="end" fontFamily={fuenteTitulo} fontWeight="700" fontSize="26" fill="#2a6a2a">{g >= 1438 ? "6:00" : ""}</text>
                </Burbuja>
                <Burbuja x={80} y={345} w={300} k={aparece(g, 1446)} color="#d8e8d0">
                  <path d="M24,22 L24,50 L48,36 Z" fill="#2a6a2a" />
                  {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={62 + i * 12} y={36 - (4 + (i * 5) % 18) / 2} width="6" height={4 + (i * 5) % 18} fill="#2a6a2a" />)}
                  <text x="285" y="45" textAnchor="end" fontFamily={fuenteTitulo} fontWeight="700" fontSize="26" fill="#2a6a2a">6:00</text>
                </Burbuja>
                <g opacity={aparece(g, 1494)}>
                  <Avatar x={40} y={490} color="#1b1424" letra="F" />
                  <text x="80" y="500" fontFamily={fuenteMano} fontSize="26" fill="#6a6470">{g >= 1548 ? "(leído por Fermín)" : "(Fermín)"}</text>
                </g>
              </g>
            </Movil>
          </g>
          {g >= 1590 && (
            <g opacity={aparece(g, 1598)}>
              <rect x="0" y="1060" width="1080" height="860" fill="#14121a" />
              <g transform="translate(540 1900) scale(0.9)"><Fermin sombrero cierre={0.7} /></g>
              <Nota x={540} y={1160} k={aparece(g, 1619)} fs={44}>(como en los velatorios)</Nota>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. App que cuenta pasos: 2000, todos por el cementerio; trofeo y fuegos artificiales
export const Pasos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const n = Math.round(interpolate(g, [1768, 1850], [0, 2000], clamp));
  const x = interpolate(g, [1700, 1900], [-60, 1140], clamp);
  const fiesta = g >= 1954;
  return (
    <AbsoluteFill>
      <Lienzo id="pasos40">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.03]])}>
          <Cementerio40 />
          {g < 1900 && <g transform={`translate(${x} 1820) scale(0.45)`}><EddaCuerpo id="edPa40" brazos="colgando" cierre={0.6} paso={frame * 0.5} /></g>}
          <g transform="translate(330 220) scale(0.85)">
            <Movil pantalla="#1a2a1a">
              <text x="210" y="120" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#9ae89a">PASOS</text>
              <text x="210" y="300" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="110" fill="#e9e4d4">{n}</text>
              {fiesta && (
                <g transform="translate(210 560)" opacity={aparece(g, 1954)}>
                  <path d="M-70,-90 L70,-90 C70,0 30,20 0,24 C-30,20 -70,0 -70,-90 Z" fill="#f2d04a" stroke="#000" strokeWidth="5" />
                  <rect x="-14" y="24" width="28" height="50" fill="#f2d04a" stroke="#000" strokeWidth="4" />
                  <rect x="-60" y="74" width="120" height="24" fill="#c8a02a" stroke="#000" strokeWidth="4" />
                </g>
              )}
            </Movil>
          </g>
          {fiesta && [[220, 300], [860, 360], [540, 200], [160, 820], [930, 860]].map(([fx, fy], i) => {
            const t = ((frame + i * 9) % 40) / 40;
            return (
              <g key={i} transform={`translate(${fx} ${fy})`} opacity={1 - t}>
                {Array.from({ length: 10 }).map((_, j) => {
                  const a = (j / 10) * Math.PI * 2;
                  return <circle key={j} cx={Math.cos(a) * t * 120} cy={Math.sin(a) * t * 120} r={8} fill={["#f2d04a", "#e84a6a", "#4a9ae8", "#5ac85a"][(i + j) % 4]} />;
                })}
              </g>
            );
          })}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. No sé si celebraba los pasos o el sitio
export const Duda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="duda40">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 560, 1000, 1.15]])}>
          <Cementerio40 />
          <g transform="translate(540 1890) scale(0.7)"><EddaCuerpo id="edDu40" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-30} /></g>
          <Cartel x={300} y={520} w={340} k={aparece(g, 2078)} texto="¿PASOS?" fs={50} fondo="#1b1424" color="#e9e4d4" />
          <Cartel x={780} y={620} w={340} k={aparece(g, 2101)} texto="¿SITIO?" fs={50} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Grupo de clase: 40 personas, un mensaje cada dos segundos. Silenciado para siempre
export const GrupoClase: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const silencio = g >= 2406;
  const nm = silencio ? Math.floor((2406 - 2287) / 6) : Math.max(0, Math.floor((g - 2287) / 6));
  const sacude = silencio ? 0 : g >= 2287 ? Math.sin(frame * 2) * 6 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="clase40">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.04]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <g transform={`translate(${330 + sacude} 220)`}>
            <Movil pantalla="#e9e4d4">
              <rect width="420" height="110" fill="#2a4a6a" />
              <text x="30" y="58" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#f4f0e6">1º B</text>
              <text x="30" y="94" fontFamily={fuenteTitulo} fontWeight="700" fontSize="24" fill="#c8d8e8" opacity={aparece(g, 2249)}>40 participantes</text>
              {Array.from({ length: 30 }).map((_, i) => {
                const k = i < nm ? 1 : 0;
                const fila = nm - i;
                const y = 700 - fila * 62;
                if (y < 110 || !k) return null;
                const der = i % 3 === 0;
                return <rect key={i} x={der ? 160 : 20} y={y} width={240} height={50} rx={18} fill={["#d8e8d0", "#f4d8e0", "#d0e0f4", "#f4ecc8"][i % 4]} stroke="#000" strokeWidth="2" />;
              })}
              {silencio && (
                <g transform="translate(210 420)" opacity={aparece(g, 2406)}>
                  <rect x="-170" y="-170" width="340" height="340" rx="40" fill="#1b1424" opacity="0.9" />
                  <path d="M-60,40 C-60,-80 60,-80 60,40 L80,60 L-80,60 Z" fill="#e9e4d4" />
                  <circle cy="78" r="16" fill="#e9e4d4" />
                  <path d="M-100,-100 L100,100" stroke="#c8142c" strokeWidth="18" strokeLinecap="round" />
                </g>
              )}
            </Movil>
          </g>
          {silencio && (
            <g>
              <rect x="40" y="1080" width="1000" height="56" fill="#24202e" stroke="#000" strokeWidth="3" rx="20" opacity={aparece(g, 2440)} />
              {[0, 1, 2].map((i) => {
                const act = i === 2 && g >= 2460;
                return (
                  <g key={i} opacity={aparece(g, 2440 + i * 4)}>
                    <rect x={60 + i * 330} y={1086} width={310} height={44} rx={16} fill={act ? "#c8142c" : "#3a3448"} />
                    <text x={215 + i * 330} y={1119} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="28" fill="#f4f0e6">{["8 horas", "1 semana", "Siempre"][i]}</text>
                  </g>
                );
              })}
            </g>
          )}
          <g transform="translate(540 1860) scale(0.55)"><EddaCuerpo id="edCl40" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <Nota x={540} y={1560} k={aparece(g, 2575)} fs={40}>(de acuerdo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Selfie: filtro solo, salí sonriendo con orejas de conejo. Borré la foto, la app y casi el móvil
export const Selfie: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const filtro = g >= 2726 && g < 2903;
  const borra = g >= 2903;
  const casi = interpolate(g, [3020, 3045], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="selfie40">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.03]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          {!borra && (
            <g transform="translate(270 200) scale(1.29)">
              <Movil pantalla="#2a2638">
                <g transform={cabeza(210, 440, 0.62)}><EddaCabeza id="cabSe40" cierre={filtro ? 0.2 : 0.55} mueca={filtro ? -1 : 0} rubor={filtro ? 1 : 0} /></g>
                {filtro && (
                  <g opacity={aparece(g, 2726)}>
                    {[-1, 1].map((s) => (
                      <g key={s} transform={`translate(${210 + s * 70} 150) rotate(${s * 12 + Math.sin(frame * 0.3) * 4})`}>
                        <ellipse cx="0" cy="-90" rx="36" ry="110" fill="#f4f0f4" stroke="#000" strokeWidth="5" />
                        <ellipse cx="0" cy="-90" rx="18" ry="80" fill="#f4b8c8" />
                      </g>
                    ))}
                    <path d="M150,520 Q210,580 270,520" stroke="#c8142c" strokeWidth="10" fill="none" strokeLinecap="round" opacity={g >= 2774 ? 1 : 0} />
                    {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${60 + i * 75} ${700 + Math.sin(frame * 0.2 + i) * 10})`} d="M0,10 C-16,-4 -12,-18 0,-9 C12,-18 16,-4 0,10 Z" fill="#e84a6a" />)}
                  </g>
                )}
                {g < 2726 && <circle cx="210" cy="740" r="34" fill="none" stroke="#e9e4d4" strokeWidth="6" />}
              </Movil>
            </g>
          )}
          {borra && (
            <g>
              <g transform="translate(540 1000)">
                <path d="M-150,-60 L150,-60 L120,260 L-120,260 Z" fill="#3a3448" stroke="#000" strokeWidth="7" />
                <rect x="-170" y="-100" width="340" height="40" rx="10" fill="#4a4458" stroke="#000" strokeWidth="6" />
                {[-60, 0, 60].map((x) => <path key={x} d={`M${x},-20 L${x * 0.85},220`} stroke="#24202e" strokeWidth="8" />)}
              </g>
              {[["FOTO", 2903], ["APP", 2952]].map(([t, a], i) => {
                const caida = interpolate(g, [a as number, (a as number) + 18], [0, 1], clamp);
                return (
                  <g key={i} transform={`translate(540 ${interpolate(caida, [0, 1], [400, 920])}) rotate(${i ? 8 : -6})`} opacity={caida < 1 ? 1 : 0}>
                    <rect x="-110" y="-60" width="220" height="120" rx="14" fill="#e9e4d4" stroke="#000" strokeWidth="5" />
                    <text y="16" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">{t}</text>
                  </g>
                );
              })}
              {g >= 3012 && (
                <g transform={`translate(${540 + Math.sin(frame * 0.4) * 10} ${interpolate(casi, [0, 1], [300, 640])}) rotate(-10) scale(0.35)`}>
                  <Movil><text x="210" y="420" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4">¿?</text></Movil>
                </g>
              )}
              <Nota x={540} y={1560} k={aparece(g, 3020)} fs={44}>(casi)</Nota>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Mamá llama para ver si contesto. Nadie dice nada. Cuatro minutos. Nuestra mejor conversación
export const Llamada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const seg = Math.floor(interpolate(g, [3161, 3344], [0, 240], clamp));
  const t = `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, "0")}`;
  const suena = g >= 3088 && g < 3161;
  return (
    <AbsoluteFill>
      <Lienzo id="llamada40">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.03]])}>
          <rect width="540" height="1920" fill="#1b1826" />
          <rect x="540" width="540" height="1920" fill="#2a2234" />
          <path d="M540,0 L540,1920" stroke="#000" strokeWidth="10" />
          <g transform={`translate(${270 + (suena ? Math.sin(frame * 3) * 4 : 0)} 1760) scale(0.75)`}><EddaCuerpo id="edLl40" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <g transform="translate(300 1270) rotate(20) scale(0.12)" opacity={g >= 3161 ? 1 : 0}><Movil /></g>
          <g transform="translate(810 1760) scale(0.8)"><Mama /></g>
          <g transform="translate(840 1170) rotate(-20) scale(0.12)"><Movil /></g>
          {suena && [0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 30},${1230 - i * 20} q20,-30 0,-60`} stroke="#e9e4d4" strokeWidth="6" fill="none" opacity={(frame + i * 4) % 12 < 6 ? 1 : 0.2} />)}
          {g >= 3161 && (
            <g>
              <rect x="390" y="280" width="300" height="110" rx="30" fill="#e9e4d4" stroke="#000" strokeWidth="5" />
              <text x="540" y="360" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="68" fill="#1b1424">{t}</text>
            </g>
          )}
          <Nota x={540} y={540} k={g >= 3214 && g < 3391 ? aparece(g, 3214) : 0} fs={44}>(...)</Nota>
          <Cartel x={540} y={560} w={720} k={aparece(g, 3397)} texto="MEJOR CONVERSACIÓN" fs={50} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lunes no tiene móvil, pero es mi fondo de pantalla. Me mira cada vez que lo enciendo. Con batería
export const Fondo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const enciende = g >= 3532;
  const brillo = g >= 3644 ? 1 : enciende ? 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="fondo40">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 900, 1.08]])}>
          <Cuarto />
          <g transform="translate(250 1560) scale(0.8)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.3} /></g>
          <Nota x={250} y={1400} k={aparece(g, 3460)} fs={40}>(sin móvil)</Nota>
          <g transform="translate(560 260) scale(0.95)">
            <Movil pantalla={brillo ? "#2a1a30" : "#08070b"}>
              {brillo > 0 && (
                <g opacity={aparece(g, 3532)}>
                  <text x="210" y="140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4">3:00</text>
                  <g transform="translate(210 470) scale(1.6)"><Polilla antena={Math.sin(frame * 0.08)} ala={Math.sin(frame * 0.04) * 0.2} /></g>
                  <text x="210" y="740" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#c8b8d8">Lunes</text>
                  {g >= 3770 && (
                    <g transform="translate(300 40)" opacity={aparece(g, 3770)}>
                      <rect x="0" y="-18" width="70" height="36" rx="6" fill="none" stroke="#9ae89a" strokeWidth="5" />
                      <rect x="6" y="-12" width="58" height="24" fill="#9ae89a" />
                      <rect x="72" y="-8" width="8" height="16" fill="#9ae89a" />
                    </g>
                  )}
                </g>
              )}
            </Movil>
          </g>
          <g transform="translate(760 1820) scale(0.7)"><EddaCuerpo id="edFo40" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Cartel x={540} y={1560} w={380} k={aparece(g, 3770)} texto="100%" fs={60} fondo="#1b1424" color="#9ae89a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

