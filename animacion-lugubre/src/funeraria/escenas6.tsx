import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo, parpadeoVela } from "../comun";
import { Dedo, EddaCabeza, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { CabezaSimple } from "../lunes/secundarios";
import { Ramo } from "../cita/escenas2";
import { OjosBrillo } from "../novio/escenas4";
import { Pañuelo } from "../psico/escenas5";
import { Fundir, Lienzo, LuzVela, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

// ---------- Piezas ----------

export const Titulo: React.FC<{ texto: string; desde: number }> = ({ texto, desde }) => {
  const frame = useCurrentFrame();
  if (frame < desde) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 1250 }}>
      <div
        style={{
          fontFamily: fuenteTitulo, fontWeight: 700, fontSize: 110, color: "#e9e4d4",
          WebkitTextStroke: "12px #000", paintOrder: "stroke fill",
          opacity: interpolate(frame, [desde, desde + 8], [0, 1], clamp),
          scale: String(interpolate(frame, [desde, desde + 8], [1.2, 1], clamp)),
        }}
      >
        {texto}
      </div>
    </AbsoluteFill>
  );
};

// Ataúd horizontal visto de lado. Centro de la base en (0,0), ~840 de largo
export const AtaudLado: React.FC<{ abierto?: boolean; color?: string; children?: React.ReactNode; tapaDelante?: boolean }> = ({
  abierto = true, color = "#6a3a1e", children, tapaDelante = true,
}) => (
  <g>
    <path d="M-420,-230 L420,-230 L400,0 L-400,0 Z" fill="#efe9f2" stroke="#000" strokeWidth="6" />
    {children}
    {tapaDelante && <path d="M-430,-150 L430,-150 L410,0 L-410,0 Z" fill={color} stroke="#000" strokeWidth="7" />}
    {tapaDelante && <path d="M-400,-110 L400,-110" stroke="#000" strokeWidth="4" opacity="0.4" />}
    {[-300, 300].map((x) => (
      <rect key={x} x={x - 30} y="-90" width="60" height="22" rx="8" fill="#c9b04a" stroke="#000" strokeWidth="4" />
    ))}
    {!abierto && <path d="M-430,-240 L430,-240 L430,-150 L-430,-150 Z" fill={color} stroke="#000" strokeWidth="7" />}
    <path d="M-360,0 L-360,240 M360,0 L360,240 M-380,240 L-340,240 M340,240 L380,240" stroke="#2b1f1a" strokeWidth="16" />
  </g>
);

const AtaudPie: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,-560 L120,-420 L90,0 L-90,0 L-120,-420 Z" fill={color} stroke="#000" strokeWidth="6" />
    <path d="M0,-450 L0,-200 M-50,-370 L50,-370" stroke="#c9b04a" strokeWidth="9" />
  </g>
);

// Señor Ramírez en el ataúd: cabeza centrada en (0,0)
const Ramirez: React.FC<{ sonrisa: number; ojeras: number }> = ({ sonrisa, ojeras }) => (
  <g>
    <ellipse cx="0" cy="0" rx="150" ry="175" fill="#e9cdb8" stroke="#000" strokeWidth="6" />
    <path d="M-150,-20 C-170,-90 -150,-120 -120,-110 L-118,10 Z M150,-20 C170,-90 150,-120 120,-110 L118,10 Z" fill="#b8b4bc" stroke="#000" strokeWidth="4" />
    <path d="M-60,-150 C-30,-130 30,-130 60,-150" stroke="#d2b29e" strokeWidth="6" fill="none" />
    {[-55, 55].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={-4} rx="48" ry="40" fill={PALETA.ojera} opacity={ojeras * 0.9} />
        <path d={`M${x - 28},-10 Q${x},4 ${x + 28},-10`} stroke="#000" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d={`M${x - 30},${-50 - ojeras * 6} L${x + 26},${-46 + (x < 0 ? -1 : 1) * ojeras * 14}`} stroke="#6e6a72" strokeWidth="8" strokeLinecap="round" />
      </g>
    ))}
    <ellipse cx="-90" cy="60" rx="30" ry="18" fill="#f08aa0" opacity={(1 - ojeras) * 0.7} />
    <ellipse cx="90" cy="60" rx="30" ry="18" fill="#f08aa0" opacity={(1 - ojeras) * 0.7} />
    <path d="M0,0 C-12,40 -16,52 8,56" stroke="#9a7a66" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d={`M-50,118 Q0,${118 + sonrisa * 40} 50,118`} stroke="#3a1014" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M-80,86 C-50,70 -20,74 0,86 C20,74 50,70 80,86 C60,100 20,98 0,92 C-20,98 -60,100 -80,86 Z" fill="#8a8690" stroke="#000" strokeWidth="4" />
    <path d="M-150,180 L-60,240 L0,190 L60,240 L150,180" fill="#16141c" stroke="#000" strokeWidth="5" />
    <path d="M-20,200 L0,240 L20,200 Z" fill="#e3e1e6" stroke="#000" strokeWidth="3" />
  </g>
);

const Viuda: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <path d="M-130,0 L-100,-300 C-60,-330 60,-330 100,-300 L130,0 Z" fill="#0b0a10" stroke="#000" strokeWidth="5" />
    <g transform={`translate(0 ${-420 + Math.sin(frame * 0.9) * 4})`}>
      <CabezaSimple
        id="viuda" piel="#e8d0c0" cierre={0.6} boca="o"
        pelo={<g fill="#8a8690" stroke="#000" strokeWidth="5"><path d="M-105,-20 C-115,-150 115,-150 105,-20 C60,-90 -60,-90 -105,-20 Z" /><circle cx="0" cy="-130" r="40" /></g>}
        extra={
          <g>
            <path d="M-130,-90 C-100,-170 100,-170 130,-90 L120,40 C60,60 -60,60 -120,40 Z" fill="#0b0a10" opacity="0.35" />
            {[-1, 1].map((s) =>
              [0, 1, 2, 3].map((k) => {
                const t = (frame * 0.07 + k / 4) % 1;
                return <circle key={`${s}${k}`} cx={s * (40 + t * 120)} cy={-10 + t * 40 + t * t * 260} r={9 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
              }),
            )}
          </g>
        }
      />
    </g>
  </g>
);

const Pala: React.FC = () => (
  <g>
    <rect x="-9" y="-640" width="18" height="560" fill="#6a4a2a" stroke="#000" strokeWidth="4" />
    <path d="M-40,-660 L40,-660 L30,-630 L-30,-630 Z" fill="#6a4a2a" stroke="#000" strokeWidth="4" />
    <path d="M-60,-90 L60,-90 L50,20 C30,50 -30,50 -50,20 Z" fill="#8a8e96" stroke="#000" strokeWidth="5" />
  </g>
);

// ---------- Escenas ----------

// 1. La funeraria al amanecer
export const Fachada: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const brillo = interpolate(frame, [270, 280], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="fachada">
        <g transform={camara(frame, [[0, 540, 900, 1], [250, 540, 960, 1.05], [272, 760, 1150, 1.6], [dur, 760, 1150, 1.65]])}>
          <rect width="1080" height="1920" fill="#5a4a6a" />
          <rect y="700" width="1080" height="400" fill="#8a6a7a" opacity="0.5" />
          <circle cx="880" cy="760" r="120" fill="#e8b98a" opacity="0.7" />
          <path d="M60,1660 L60,560 L540,300 L1020,560 L1020,1660 Z" fill="#2a2433" stroke="#000" strokeWidth="10" />
          <rect x="290" y="440" width="500" height="100" fill="#0b0a10" stroke="#8f8aa3" strokeWidth="6" />
          <text x="540" y="512" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="66" fill="#d9d4e6">FUNERARIA</text>
          <text x="540" y="590" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#cfc9d6">Fermín e hijos (casi)</text>
          {[180, 820].map((x) => (
            <g key={x}>
              <rect x={x - 70} y="880" width="140" height="240" fill="#e8b98a" opacity="0.6" stroke="#000" strokeWidth="8" />
              <path d={`M${x},880 L${x},1120 M${x - 70},1000 L${x + 70},1000`} stroke="#000" strokeWidth="8" />
            </g>
          ))}
          <rect x="400" y="1000" width="280" height="660" fill="#1a1410" stroke="#000" strokeWidth="8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a2622" />
          <g transform="translate(470 1720) scale(0.85)">
            <Fermin cierre={cierreAuto(frame, 0.5, 2)} mx={14} brazos="colgando" />
          </g>
          <Dedo d="M572,1330 C620,1360 680,1350 720,1330" grosor={16} color="#16141c" />
          <g transform="translate(760 1720)">
            <EddaCuerpo id="edFa6" brazos="izquierdo" cierre={brillo > 0 ? 0.1 : cierreAuto(frame, 0.45, 1)} mx={brillo > 0 ? 0 : -20} rubor={brillo} cejas={brillo * 0.5}
              extraCabeza={<OjosBrillo k={brillo} frame={frame} />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Probando ataúdes como colchones
export const Probador: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cartel = interpolate(g, [598, 606], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const respira = Math.sin(frame * 0.08) * 3;
  return (
    <AbsoluteFill>
      <Lienzo id="probador">
        <g transform={camara(frame, [[0, 540, 1000, 1.05], [100, 540, 1050, 1.1], [130, 420, 1150, 1.4], [dur, 420, 1150, 1.45]])}>
          <PapelPintado color="#2e2638" raya="#292233" />
          <AtaudPie x={160} y={1000} color="#6a3a1e" />
          <AtaudPie x={400} y={1000} color="#2a2a30" />
          <AtaudPie x={640} y={1000} color="#e9e6ee" />
          <AtaudPie x={880} y={1000} color="#8a1c2e" />
          {[160, 400, 640, 880].map((x, i) => (
            <g key={x}>
              <rect x={x - 70} y="1020" width="140" height="50" fill="#e2d8c0" stroke="#000" strokeWidth="3" />
              <text x={x} y="1056" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">{["roble", "pino", "nácar", "caoba"][i]}</text>
            </g>
          ))}
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(540 1460)">
            <AtaudLado>
              <g transform={`translate(330 ${-270 + respira}) rotate(-90)`}>
                <EddaCuerpo id="edPr" brazos="juntas" cierre={1} mueca={0.4} />
              </g>
            </AtaudLado>
          </g>
          <g transform={`translate(560 1120) rotate(${-8 + (1 - cartel) * 30}) scale(${cartel})`} opacity={cartel}>
            <rect x="-170" y="-50" width="340" height="100" fill="#e2d8c0" stroke="#000" strokeWidth="6" />
            <text x="0" y="22" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#8a1c2e">RESERVADO</text>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Corrigiendo lápidas
const GOLPES_CINCEL = [672, 687, 699, 912, 921, 930, 939, 948];
export const Taller: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tacha = interpolate(g, [822, 834], [0, 1], clamp);
  const nuevo = interpolate(g, [912, 952], [0, 1], clamp);
  const ultimo = GOLPES_CINCEL.filter((t) => t <= g).pop() ?? -100;
  const golpe = interpolate(g - ultimo, [0, 3, 8], [1, 0.2, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="taller">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 520, 1000, 1.08]])}>
          <rect width="1080" height="1920" fill="#3a3632" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x="0" y={i * 200} width="1080" height="6" fill="#33302c" />
          ))}
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a2622" />
          <path d="M120,1640 L120,700 C120,420 760,420 760,700 L760,1640 Z" fill="#8a8690" stroke="#000" strokeWidth="9" />
          <text x="440" y="720" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#3a3640">AQUÍ YACE</text>
          <text x="440" y="790" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#3a3640">D. ANSELMO PÉREZ</text>
          <text x="440" y="920" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="74" fill="#3a3640">Descanse</text>
          <text x="440" y="1010" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="74" fill="#3a3640">en paz</text>
          <path d={`M220,880 L${220 + 440 * tacha},${880 + 120 * tacha} M220,1000 L${220 + 440 * tacha},${1000 - 120 * tacha}`} stroke="#8a1c2e" strokeWidth="18" strokeLinecap="round" opacity={tacha > 0 ? 1 : 0} />
          <defs>
            <clipPath id="grabado">
              <rect x="160" y="1080" width={600 * nuevo} height="260" />
            </clipPath>
          </defs>
          <g clipPath="url(#grabado)">
            <text x="440" y="1170" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1824">Por fin</text>
            <text x="440" y="1270" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1824">se calló</text>
          </g>
          {golpe > 0 &&
            [0, 1, 2, 3].map((i) => (
              <rect key={i} x={760 + i * 18 - golpe * 40} y={1180 - i * 20 - (1 - golpe) * 60} width="12" height="10" fill="#b8b4bc" stroke="#000" strokeWidth="2" opacity={golpe} />
            ))}
          <g transform="translate(960 1700) scale(-1 1)">
            <EddaCuerpo id="edTa" brazos="izquierdo" cierre={cierreAuto(frame, 0.5, 3)} mx={20} my={6} mueca={nuevo >= 1 ? 0.4 : 0} />
          </g>
          <Dedo d={`M898,1160 C860,1170 830,${1190 - golpe * 30} 800,${1200 - golpe * 30}`} grosor={20} color={PALETA.ciruela} />
          <g transform={`translate(790 ${1196 - golpe * 30}) rotate(${-20 - golpe * 25})`}>
            <rect x="-8" y="-90" width="16" height="100" fill="#6a4a2a" stroke="#000" strokeWidth="3" />
            <rect x="-34" y="-120" width="68" height="36" fill="#5a5e66" stroke="#000" strokeWidth="4" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. La viuda y el pañuelo
export const Velatorio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const luz = parpadeoVela(g);
  const panuelo = g >= 1088;
  return (
    <AbsoluteFill>
      <Lienzo id="velatorio">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [250, 540, 1050, 1.06], [262, 380, 980, 1.9], [dur, 380, 980, 1.95]])}>
          <PapelPintado color="#2a2238" raya="#251e32" />
          <path d="M240,300 C240,200 840,200 840,300 L840,700 L240,700 Z" fill="#3a1424" opacity="0.6" />
          <g transform="translate(540 1180) scale(0.75)">
            <AtaudLado>
              <g transform="translate(-250 -300) rotate(-90) scale(0.55)">
                <Ramirez sonrisa={0} ojeras={0} />
              </g>
            </AtaudLado>
          </g>
          {[150, 930].map((x) => (
            <g key={x} transform={`translate(${x} 1220) scale(0.8)`}>
              <rect x="-10" y="0" width="20" height="400" fill="#2b1f1a" />
              <Vela luz={luz} alto={200} />
            </g>
          ))}
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(290 1560) scale(1.05)">
            <Viuda frame={frame} />
          </g>
          <g transform="translate(820 1700) scale(-1 1)">
            <EddaCuerpo id="edVe" brazos={panuelo ? "percha" : "juntas"} cierre={cierreAuto(frame, 0.5, 4)} mx={20} />
          </g>
          {panuelo && <Pañuelo x={820 - 262} y={1700 - 566} frame={frame} />}
        </g>
        <LuzVela cx="50%" cy="60%" luz={luz} id="lvVe" fuerza={0.3} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Maquillando al señor Ramírez
export const Maquillaje: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ojeras = interpolate(g, [1452, 1520], [0, 1], clamp);
  const sonrisa = interpolate(g, [1562, 1576], [1, -0.9], clamp);
  const pincel = g >= 1440 && g < 1530;
  const px = pincel ? (Math.floor((g - 1440) / 22) % 2 ? 690 : 390) + Math.sin(g * 0.9) * 30 : 1000;
  const py = pincel ? 900 + Math.cos(g * 0.9) * 14 : 1500;
  const asoma = interpolate(g, [1560, 1576], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  return (
    <AbsoluteFill>
      <Lienzo id="maquillaje">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 980, 1.06]])}>
          <rect width="1080" height="1920" fill="#efe9f2" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M${i * 100 - 40},0 C${i * 100 + 20},600 ${i * 100 - 60},1200 ${i * 100},1920`} stroke="#dcd2e2" strokeWidth="18" fill="none" />
          ))}
          <g transform="translate(540 900) scale(2.1)">
            <Ramirez sonrisa={sonrisa} ojeras={ojeras} />
          </g>
          <g>
            <Dedo d={`M1150,1700 C1000,1400 ${px + 160},${py + 260} ${px + 50},${py + 80}`} grosor={40} color={PALETA.ciruela} />
            <circle cx={px + 50} cy={py + 70} r="26" fill={PALETA.piel} stroke="#000" strokeWidth="5" />
            <path d={`M${px + 44},${py + 60} L${px},${py}`} stroke="#2b1f1a" strokeWidth="12" strokeLinecap="round" />
            <path d={`M${px + 4},${py + 4} L${px - 18},${py - 22}`} stroke={PALETA.ojera} strokeWidth="18" strokeLinecap="round" />
          </g>
          {asoma > 0 && (
            <g transform={`translate(${300 + (1 - asoma) * 300} ${1180 + (1 - asoma) * 400}) scale(0.55)`}>
              <EddaCabeza id="cabMq" cierre={0.5} mx={-30} mueca={0.4} />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Comiendo en la sala de velatorios
export const Comida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const masca = (f: number) => Math.max(0, Math.sin(frame * 0.5 + f)) * 5;
  const mira = g >= 1790 && g < 1840;
  return (
    <AbsoluteFill>
      <Lienzo id="comida">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 540, 1020, 1.1]])}>
          <PapelPintado color="#2a2238" raya="#251e32" />
          <g transform="translate(540 960) scale(0.55)">
            <AtaudLado abierto={false} />
          </g>
          <g transform="translate(540 820) scale(0.5)">
            <Ramo marchito={0} />
          </g>
          {[160, 360, 720, 920].map((x) => (
            <g key={x} transform={`translate(${x} 1250)`}>
              <path d="M-60,0 L-60,-160 L60,-160 L60,0 M-60,-60 L60,-60" stroke="#3a2a1e" strokeWidth="12" fill="none" />
            </g>
          ))}
          <g transform={`translate(360 ${1700 + masca(0)}) scale(0.9)`}>
            <Fermin brazos="mesa" sombrero={false} cierre={cierreAuto(frame, 0.5, 1)} mx={mira ? 10 : 0} />
            <g transform="translate(0 -620)">
              <path d="M-50,-14 L50,-14 L46,14 L-46,14 Z" fill="#e2c890" stroke="#000" strokeWidth="4" />
              <path d="M-48,0 L48,0" stroke="#7a9a4a" strokeWidth="6" />
            </g>
          </g>
          <g transform={`translate(720 ${1700 + masca(1.5)})`}>
            <EddaCuerpo id="edCm" brazos="juntas" cierre={cierreAuto(frame, 0.5, 4)} mx={mira ? -26 : 0} my={mira ? -20 : 0} />
            <g transform="translate(0 -420)">
              <path d="M-40,-12 L40,-12 L36,12 L-36,12 Z" fill="#e2c890" stroke="#000" strokeWidth="4" />
              <path d="M-38,0 L38,0" stroke="#8a1c2e" strokeWidth="6" />
            </g>
          </g>
          <rect x="-20" y="1420" width="1120" height="70" fill="#3a2a1e" stroke="#000" strokeWidth="6" />
          <rect x="-20" y="1640" width="1120" height="300" fill="#2a1d1e" />
          {[100, 300, 500, 700, 900].map((x) => (
            <rect key={x} x={x - 12} y="1490" width="24" height="150" fill="#2b1f1a" />
          ))}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. De mayor, enterradora: mamá llora de pena, Fermín de orgullo
export const Enterradora: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mamaLlora = g >= 2042;
  const ferminLlora = g >= 2146;
  return (
    <AbsoluteFill>
      <Lienzo id="enterr">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [105, 540, 1050, 1.0], [118, 540, 1150, 1.5], [158, 540, 1150, 1.55], [172, 540, 1050, 1.02], [dur, 540, 1040, 1.08]])}>
          <rect width="1080" height="1920" fill="#4a3a58" />
          <circle cx="540" cy="520" r="200" fill="#d88a6a" opacity="0.55" />
          <path d="M-20,1500 C300,1450 700,1520 1100,1470 L1100,1940 L-20,1940 Z" fill="#241e2a" />
          <path d="M380,1700 C400,1660 680,1660 700,1700 L680,1760 L400,1760 Z" fill="#3a2a22" stroke="#000" strokeWidth="5" />
          <g transform="translate(170 1720) scale(0.95)">
            <Mama llora={mamaLlora ? frame : -1} />
          </g>
          <g transform="translate(910 1720) scale(0.8)">
            <Fermin cierre={ferminLlora ? 0.7 : cierreAuto(frame, 0.5, 2)} mx={-14} />
            {ferminLlora &&
              [-1, 1].map((s) =>
                [0, 1, 2, 3].map((k) => {
                  const t = (frame * 0.07 + k / 4) % 1;
                  return <circle key={`${s}${k}`} cx={s * (28 + t * 90)} cy={-1030 + t * 30 + t * t * 220} r={9 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
                }),
              )}
          </g>
          <g transform="translate(540 1720) scale(1.1)">
            <EddaCuerpo id="edEn" brazos="percha" cierre={cierreAuto(frame, 0.45, 5)} />
            <g transform="translate(262 0)">
              <Pala />
            </g>
            <rect x="-90" y="-500" width="80" height="34" fill="#e2d8c0" stroke="#000" strokeWidth="3" />
            <text x="-50" y="-476" textAnchor="middle" fontFamily={fuenteMano} fontSize="18" fill="#1b1424">aprendiz</text>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
