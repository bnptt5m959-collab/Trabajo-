import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { Dedo, EddaCabeza, EddaCuerpo, Fermin, Mama, Polilla, cierreAuto } from "../lunes/personajes";
import { CabezaSimple, Psicologa } from "../lunes/secundarios";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { Cuervo, Lapida, PabloCuerpo } from "../cita/escenas2";
import { OjosBrillo } from "../novio/escenas4";
import { Anciano, Remedios } from "../abuela/escenas8";

const BLANCO = "#ece8f0";
const sale = (t: number) => 1 - (1 - t) ** 3;

// ---------- Piezas ----------

// Velo de novia, en coordenadas de Mama (cabeza en 0,-700)
const Velo: React.FC<{ negro?: number }> = ({ negro = 0 }) => (
  <g>
    <path d="M-30,-780 C-120,-760 -170,-500 -190,-120 L-60,-140 C-80,-400 -60,-640 -10,-760 Z" fill={negro > 0.5 ? "#050507" : "#f4f2f8"} opacity="0.75" stroke="#000" strokeWidth="3" />
    <path d="M-40,-790 C-10,-820 30,-820 50,-790" stroke={negro > 0.5 ? "#2a2430" : "#f4f2f8"} strokeWidth="14" fill="none" strokeLinecap="round" />
    {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={-806 + Math.abs(x) * 0.3} r="7" fill={negro > 0.5 ? "#4a4250" : "#fff"} stroke="#000" strokeWidth="2" />)}
  </g>
);

// Velo negro de dama de honor, en coordenadas de cabeza de Edda (centro ~960,430)
const VeloEdda: React.FC<{ k: number }> = ({ k }) =>
  k <= 0 ? null : (
    <g opacity={k}>
      <path d="M830,170 C760,260 740,520 760,700 L880,640 C860,480 870,300 900,190 Z" fill="#050507" opacity="0.7" stroke="#000" strokeWidth="4" />
      <circle cx="850" cy="190" r="34" fill="#2a0d18" stroke="#000" strokeWidth="4" />
      <circle cx="850" cy="190" r="12" fill="#5a1d2e" />
    </g>
  );

const Banco: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x="-20" y={y} width="1120" height="70" fill="#4a3020" stroke="#000" strokeWidth="6" />
    <rect x="-20" y={y + 70} width="1120" height="130" fill="#3a2418" stroke="#000" strokeWidth="6" />
  </g>
);

const Crisantemos: React.FC<{ etiqueta?: number }> = ({ etiqueta = 0 }) => (
  <g>
    {[-80, -30, 30, 80, 0].map((x, i) => {
      const y = -110 - (i === 4 ? 50 : Math.abs(x) * 0.2);
      return (
        <g key={i}>
          <path d={`M0,0 Q${x * 0.4},${y * 0.5} ${x},${y}`} stroke="#3d6a2a" strokeWidth="7" fill="none" />
          {Array.from({ length: 12 }).map((_, k) => (
            <ellipse key={k} cx={x} cy={y - 22} rx="6" ry="24" transform={`rotate(${k * 30} ${x} ${y})`} fill={i % 2 ? "#f2e8c8" : "#e8e2d8"} stroke="#000" strokeWidth="2" />
          ))}
          <circle cx={x} cy={y} r="10" fill="#c9a83a" stroke="#000" strokeWidth="2" />
        </g>
      );
    })}
    <path d="M-30,0 L30,0 L14,80 L-14,80 Z" fill="#1c1622" stroke="#000" strokeWidth="4" />
    {etiqueta > 0 && (
      <g transform={`translate(40 40) rotate(12) scale(${etiqueta})`}>
        <path d="M0,0 L40,60" stroke="#000" strokeWidth="3" />
        <rect x="20" y="60" width="200" height="70" fill="#f2efe6" stroke="#000" strokeWidth="4" />
        <text x="120" y="92" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="22" fill="#1b1424">FUNERARIA</text>
        <text x="120" y="120" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="22" fill="#1b1424">FERMÍN</text>
      </g>
    )}
  </g>
);

const RamoNovia: React.FC = () => (
  <g>
    {[[-30, -40], [20, -50], [0, -15], [-40, -5], [40, -10]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="22" fill="#f4f2f8" stroke="#000" strokeWidth="3" />
    ))}
    <path d="M-14,0 L14,0 L6,60 L-6,60 Z" fill="#3d6a2a" stroke="#000" strokeWidth="3" />
  </g>
);

const Cura: React.FC<{ frame: number; boca?: "o" | "linea" }> = ({ frame, boca = "linea" }) => (
  <g>
    <path d="M-150,0 L-110,-560 C-60,-590 60,-590 110,-560 L150,0 Z" fill="#0b0a10" stroke="#000" strokeWidth="5" />
    <rect x="-30" y="-590" width="60" height="26" fill={BLANCO} stroke="#000" strokeWidth="4" />
    <g transform="translate(0 -700)">
      <CabezaSimple id="cura" piel="#e6c7a8" cierre={cierreAuto(frame, 0.55, 6)} boca={boca}
        pelo={<path d="M-105,-20 C-115,-90 -90,-110 -70,-100 L-90,-20 Z M105,-20 C115,-90 90,-110 70,-100 L90,-20 Z" fill="#8a8a8a" stroke="#000" strokeWidth="4" />} />
    </g>
  </g>
);

const Capilla: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#3a3448" />
    {[200, 880].map((x) => (
      <g key={x}>
        <path d={`M${x - 90},1300 L${x - 90},500 C${x - 90},380 ${x + 90},380 ${x + 90},500 L${x + 90},1300 Z`} fill="#6a5a8a" stroke="#000" strokeWidth="8" />
        <path d={`M${x},400 L${x},1300 M${x - 90},800 L${x + 90},800`} stroke="#2a2438" strokeWidth="6" />
      </g>
    ))}
    <path d="M540,280 L540,520 M470,360 L610,360" stroke="#c9b04a" strokeWidth="24" strokeLinecap="round" />
  </g>
);

// ---------- Escenas ----------

// 1. Mamá se casa con Fermín
export const Anuncio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corazon = interpolate(g, [86, 100], [0, 1], { ...clamp, easing: sale });
  const velo = interpolate(g, [318, 328], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="anuncio9">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [250, 540, 1050, 1.06], [264, 820, 1150, 1.6], [dur, 820, 1150, 1.65]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform={`translate(330 560) scale(${corazon})`}>
            <path d="M0,80 C-160,-20 -110,-160 0,-80 C110,-160 160,-20 0,80 Z" fill="#5a1d2e" stroke="#000" strokeWidth="6" />
            <text y="0" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4">M + F</text>
          </g>
          <g transform="translate(190 1690) scale(1.05)">
            <Mama vestido={BLANCO} sonrisa={1} />
            <Velo />
          </g>
          <g transform="translate(470 1720) scale(0.85)">
            <Fermin cierre={cierreAuto(frame, 0.5, 1)} mx={-14} />
          </g>
          <g transform="translate(820 1720)">
            <EddaCuerpo id="edAn9" brazos="juntas" cierre={velo > 0 ? 0.15 : cierreAuto(frame, 0.45, 3)} mx={velo > 0 ? 0 : -24} rubor={velo * 0.6}
              extraCabeza={<><VeloEdda k={velo} /><OjosBrillo k={velo} frame={frame} /></>} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. La capilla del cementerio, con descuento
export const CapillaCementerio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cartel = interpolate(g, [494, 506], [0, 1], { ...clamp, easing: sale });
  const asoma = interpolate(g, [534, 548], [0, 1], { ...clamp, easing: sale });
  return (
    <AbsoluteFill>
      <Lienzo id="capilla9">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 1000, 1.08]])}>
          <rect width="1080" height="1920" fill="#2a2638" />
          <circle cx="820" cy="300" r="90" fill={PALETA.luna} opacity="0.9" />
          <path d="M300,1300 L300,700 L540,420 L780,700 L780,1300 Z" fill="#6a6478" stroke="#000" strokeWidth="9" />
          <path d="M540,420 L540,250 M490,300 L590,300" stroke="#1b1826" strokeWidth="16" />
          <path d="M460,1300 L460,980 C460,900 620,900 620,980 L620,1300 Z" fill="#3a2418" stroke="#000" strokeWidth="7" />
          <circle cx="540" cy="800" r="70" fill="#c8b4e0" stroke="#000" strokeWidth="7" />
          <path d="M540,730 L540,870 M470,800 L610,800" stroke="#000" strokeWidth="5" />
          <rect x="-20" y="1300" width="1120" height="640" fill="#2e3a2a" />
          <Lapida x={140} y={1420} s={0.6} r={-8} />
          <Lapida x={940} y={1440} s={0.55} r={6} />
          <g transform={`translate(760 ${1500 + (1 - asoma) * 300})`} opacity={asoma}>
            <g transform="scale(0.5)">
              <Fermin cierre={0.4} mx={-20} />
            </g>
          </g>
          <Lapida x={760} y={1560} s={0.75} r={2} />
          <g transform="translate(140 1240) scale(0.8)">
            <Cuervo graznido={g > 560 ? Math.sin(frame * 0.6) : 0} />
          </g>
          <g transform={`translate(330 1560) rotate(-6) scale(${cartel})`}>
            <path d="M0,0 L0,180" stroke="#3a2418" strokeWidth="14" />
            <rect x="-170" y="-110" width="340" height="140" fill="#e9e4d4" stroke="#000" strokeWidth="6" />
            <text y="-50" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#8a1c2e">BODAS -20%</text>
            <text y="2" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">clientes habituales</text>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Los invitados: la abuela en primera fila
export const Invitados: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const rueda = interpolate(g, [640, 680], [-500, 330], { ...clamp, easing: sale });
  const metro = interpolate(g, [866, 884], [0, 1], clamp);
  const lupa = g >= 792 && g < 866;
  return (
    <AbsoluteFill>
      <Lienzo id="invitados9">
        <g transform={camara(frame, [[0, 540, 1000, 1], [180, 540, 1000, 1.03], [196, 420, 1150, 1.45], [dur, 420, 1150, 1.5]])}>
          <Capilla />
          <g transform="translate(900 1520) scale(0.9)">
            <Fermin cierre={cierreAuto(frame, 0.5, 2)} mx={-20} sombrero />
          </g>
          {[[180, 1180, "#7a8aa0"], [380, 1170, "#a07a8a"], [700, 1170, "#8aa07a"]].map(([x, y, r], i) => (
            <Anciano key={i} id={`inv${i}`} x={x as number} y={y as number} ropa={r as string} palido={0} />
          ))}
          <Banco y={1180} />
          <g transform={`translate(${rueda} 1720) scale(0.95)`}>
            <Remedios cierre={cierreAuto(frame, 0.5, 2)} mx={18} brazo={lupa || metro > 0 ? 1 : 0} />
          </g>
          {lupa && (
            <g transform={`translate(${rueda + 110 * 0.95} ${1720 - 790 * 0.95})`}>
              <circle r="60" fill="#dfe8f0" opacity="0.5" stroke="#3a2418" strokeWidth="12" />
              <path d="M30,50 L60,120" stroke="#3a2418" strokeWidth="16" strokeLinecap="round" />
            </g>
          )}
          {metro > 0 && (
            <g transform={`translate(${rueda + 110 * 0.95} ${1720 - 790 * 0.95})`}>
              <rect x="-25" y="-25" width="50" height="50" rx="10" fill="#f2d04a" stroke="#000" strokeWidth="4" />
              <rect x="20" y="-8" width={460 * metro} height="16" fill="#f2d04a" stroke="#000" strokeWidth="3" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Pablo y los crisantemos
export const PabloFlores: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const etiqueta = interpolate(g, [1110, 1122], [0, 1], { ...clamp, easing: sale });
  const entra = interpolate(g, [918, 960], [-300, 330], { ...clamp, easing: sale });
  return (
    <AbsoluteFill>
      <Lienzo id="pablo9">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [180, 540, 1050, 1.05], [192, 480, 1000, 1.4], [dur, 480, 1000, 1.45]])}>
          <Capilla />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform={`translate(${entra} 1700)`}>
            <PabloCuerpo frame={frame} traje sudor={etiqueta > 0 ? (frame % 40) / 40 : 0}
              ramo={<g transform="translate(130 -400) scale(1.1)"><Crisantemos etiqueta={etiqueta} /></g>} />
          </g>
          <g transform="translate(820 1720)">
            <EddaCuerpo id="edPb9" brazos="juntas" cierre={g > 1060 ? 0.2 : cierreAuto(frame, 0.5, 4)} mx={-24} rubor={g > 1060 ? 0.5 : 0}
              extraCabeza={<VeloEdda k={1} />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. La psicóloga llora toda la ceremonia
export const PsicoLlora: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const chorro = interpolate(g, [1270, 1290], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="psico9">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [220, 540, 1050, 1.05], [234, 820, 1200, 1.5], [dur, 820, 1200, 1.55]])}>
          <Capilla />
          <g transform={`translate(300 ${1300 + (chorro > 0 ? Math.sin(frame * 0.8) * 5 : 0)}) scale(0.9)`}>
            <Psicologa frame={frame} mira={-0.6} sudor={0} llora={chorro > 0} chorro={chorro} />
          </g>
          <Banco y={1290} />
          {chorro > 0 &&
            [0, 1, 2, 3, 4, 5].map((k) => {
              const t = ((frame * 0.04 + k / 6) % 1);
              return <circle key={k} cx={300 + (k % 2 ? 1 : -1) * (80 + t * 220)} cy={1300 - 410 + t * 300 + t * t * 200} r={14 - t * 5} fill="#8fc3e6" stroke="#000" strokeWidth="3" />;
            })}
          <rect x="-20" y="1660" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(600 1720) scale(0.9)">
            <Mama vestido={BLANCO} sonrisa={1} />
            <Velo />
          </g>
          <g transform="translate(860 1720)">
            <EddaCuerpo id="edPs9" brazos="juntas" cierre={cierreAuto(frame, 0.55, 2)} mx={-30} mueca={g > 1428 ? 0.4 : 0}
              extraCabeza={<VeloEdda k={1} />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Los anillos, con Lunes dentro
export const Anillos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tapa = interpolate(g, [1540, 1556], [0, 1], clamp);
  const lunes = g >= 1590;
  const aleteo = g >= 1668 ? Math.sin(frame * 0.9) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="anillos9">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 980, 1.1]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <ellipse cx="540" cy="1050" rx="460" ry="420" fill="#2a2438" />
          <Dedo d="M-20,1500 C150,1350 260,1200 330,1140" grosor={120} color={PALETA.ciruela} />
          <Dedo d="M1100,1500 C930,1350 820,1200 750,1140" grosor={120} color={PALETA.ciruela} />
          <g transform="translate(540 1050) scale(2)">
            <path d="M-160,-70 L160,-70 L170,90 L-170,90 Z" fill="#c9b48a" stroke="#000" strokeWidth="6" />
            <path d="M-140,-50 L140,-50 L148,72 L-148,72 Z" fill="#5c1628" stroke="#000" strokeWidth="4" />
            {[-60, 60].map((x) => (
              <g key={x}>
                <circle cx={x} cy={10} r="26" fill="none" stroke="#e8c84a" strokeWidth="10" />
                <circle cx={x} cy={10} r="26" fill="none" stroke="#000" strokeWidth="2" />
              </g>
            ))}
            {lunes && (
              <g transform={`translate(0 ${interpolate(g, [1590, 1600], [60, 10], clamp)}) scale(0.55)`}>
                <Polilla antena={Math.sin(frame * 0.3)} ala={aleteo} />
              </g>
            )}
            <g transform={`translate(0 -70) scale(1 ${1 - tapa * 2})`}>
              <path d="M-160,0 L-150,-90 L150,-90 L160,0 Z" fill="#b8a079" stroke="#000" strokeWidth="6" />
            </g>
          </g>
          {g >= 1668 && (
            <text x="540" y="560" textAnchor="middle" fontFamily={fuenteMano} fontSize="56" fill="#e9e4d4" opacity={interpolate(g, [1668, 1676], [0, 1], clamp)}>
              (no excluido)
            </text>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. ¿Alguien se opone?
export const Oposicion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mano = g >= 1826 && g < 2032;
  const viuda = g >= 1948 && g < 2040;
  const susto = g >= 1880 && g < 2032 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="opos9">
        <g transform={camara(frame, [[0, 540, 1000, 1], [100, 540, 1000, 1.03], [114, 820, 1150, 1.35], [226, 820, 1150, 1.38], [236, 420, 1000, 1.5], [326, 420, 1000, 1.55], [336, 540, 1000, 1.04], [dur, 540, 1000, 1.06]])}>
          <Capilla />
          <rect x="-20" y="1600" width="1120" height="400" fill="#2a1d1e" />
          <g transform="translate(540 1500) scale(0.8)">
            <Cura frame={frame} boca={susto ? "o" : "linea"} />
          </g>
          <rect x="370" y="1200" width="340" height="300" fill="#e9e4d4" stroke="#000" strokeWidth="7" />
          <path d="M540,1260 L540,1440 M480,1320 L600,1320" stroke="#c9b04a" strokeWidth="14" />
          <g transform="translate(350 1720) scale(0.95)">
            <Mama vestido={BLANCO} sonrisa={viuda || susto ? 0 : 1} susto={susto && !viuda ? 0.6 : 0} />
            <Velo negro={viuda ? 1 : 0} />
          </g>
          {viuda && (
            <g transform="translate(350 1720) scale(0.95)">
              <path d="M-34,-722 L-4,-712 M34,-722 L4,-712" stroke="#f2efe6" strokeWidth="7" strokeLinecap="round" />
            </g>
          )}
          <g transform="translate(140 1720) scale(0.85)">
            <Fermin cierre={0.4} mx={30} />
          </g>
          <g transform="translate(820 1720)">
            <EddaCuerpo id="edOp9" brazos={mano ? "izquierdo" : "juntas"} cierre={cierreAuto(frame, 0.5, 5)} mx={viuda ? -30 : 0}
              mueca={viuda ? -0.4 : 0} extraCabeza={<VeloEdda k={1} />} />
            {mano && (
              <>
                <Dedo d="M62,-540 C120,-560 150,-640 150,-740" grosor={20} color={PALETA.ciruela} />
                <circle cx="150" cy="-750" r="16" fill={PALETA.piel} stroke="#000" strokeWidth="4" />
              </>
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Hasta que la muerte os separe
export const Muerte: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sonrisa = interpolate(g, [2200, 2212], [0, 1], { ...clamp, easing: sale });
  const corona = interpolate(g, [2240, 2256], [0, 1], { ...clamp, easing: sale });
  return (
    <AbsoluteFill>
      <Lienzo id="muerte9">
        <g transform={camara(frame, [[0, 540, 760, 1.4], [dur, 540, 740, 1.55]])}>
          <Capilla />
          {corona > 0 && (
            <g transform={`translate(540 760) scale(${corona})`} opacity="0.9">
              <circle r="330" fill="none" stroke="#2e4a2a" strokeWidth="70" />
              {Array.from({ length: 14 }).map((_, i) => (
                <circle key={i} cx={Math.cos(i * 0.45) * 330} cy={Math.sin(i * 0.45) * 330} r="30" fill="#f2f0f4" stroke="#000" strokeWidth="4" />
              ))}
              <rect x="-200" y="290" width="400" height="80" fill="#5a1d2e" stroke="#000" strokeWidth="5" />
              <text y="345" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4">Sr. y Sra.</text>
            </g>
          )}
          <g transform="translate(540 1820)">
            <Fermin cierre={sonrisa > 0 ? 0.6 : cierreAuto(frame, 0.45, 2)} mx={0} sombrero />
            {sonrisa > 0 && (
              <g opacity={sonrisa}>
                <rect x="-24" y="-950" width="48" height="24" fill="#c9cfc4" />
                <path d="M-46,-952 Q0,-900 46,-952 Q0,-930 -46,-952 Z" fill="#1a0d18" stroke="#000" strokeWidth="3" />
                {[-30, -15, 0, 15, 30].map((x) => <rect key={x} x={x - 6} y={-946 + Math.abs(x) * 0.15} width="12" height="10" fill="#f2efe6" />)}
              </g>
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. El banquete: el discurso de Fermín
export const Banquete: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const caja = g >= 2620;
  const medalla = interpolate(g, [2694, 2706], [0, 1], { ...clamp, easing: sale });
  const habla = g >= 2378 && g < 2560 ? Math.abs(Math.sin(frame * 0.5)) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="banq9">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [270, 540, 1050, 1.06], [284, 620, 1000, 1.25], [dur, 620, 1000, 1.3]])}>
          <PapelPintado color="#2a2234" raya="#241d2e" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${i * 260 - 40},200 Q${i * 260 + 90},300 ${i * 260 + 220},200`} stroke="#5a1d2e" strokeWidth="14" fill="none" />
          ))}
          <g transform="translate(330 1720) scale(0.95)">
            <Fermin cierre={cierreAuto(frame, 0.45, 3)} mx={20} habla={habla} brazos="mesa" />
            {medalla > 0 && (
              <g transform={`translate(40 -790) scale(${medalla})`}>
                <path d="M-20,-60 L0,0 L20,-60" fill="#5a1d2e" stroke="#000" strokeWidth="3" />
                <circle cy="20" r="40" fill="#b8bcc4" stroke="#000" strokeWidth="5" />
                <text y="34" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">2º</text>
              </g>
            )}
          </g>
          {/* Tarta negra de tres pisos */}
          <g transform="translate(560 1240)">
            <rect x="-150" y="-120" width="300" height="120" fill="#14121a" stroke="#000" strokeWidth="6" />
            <rect x="-110" y="-220" width="220" height="100" fill="#14121a" stroke="#000" strokeWidth="6" />
            <rect x="-70" y="-300" width="140" height="80" fill="#14121a" stroke="#000" strokeWidth="6" />
            {[-120, -220, -300].map((y) => <path key={y} d={`M${y === -120 ? -150 : y === -220 ? -110 : -70},${y + 14} Q0,${y + 40} ${y === -120 ? 150 : y === -220 ? 110 : 70},${y + 14}`} stroke={BLANCO} strokeWidth="6" fill="none" />)}
            <path d="M-20,-300 L-20,-360 M20,-300 L20,-360" stroke="#000" strokeWidth="6" />
            <circle cx="-20" cy="-380" r="20" fill="#08070b" />
            <circle cx="20" cy="-380" r="20" fill="#c9cfc4" stroke="#000" strokeWidth="3" />
          </g>
          <rect x="-20" y="1240" width="1120" height="80" fill={BLANCO} stroke="#000" strokeWidth="6" />
          <rect x="-20" y="1320" width="1120" height="700" fill="#e0dce6" opacity="0.9" />
          <g transform="translate(820 1720)">
            <EddaCuerpo id="edBa9" brazos={caja ? "caja" : "juntas"} cierre={cierreAuto(frame, 0.5, 4)} mx={-24} extraCabeza={<VeloEdda k={1} />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. El ramo: lo coge la abuela
export const RamoAbuela: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const vuelo = interpolate(g, [2762, 2826], [0, 1], clamp);
  const cogido = g >= 2826;
  const quinto = g >= 2938;
  const rx = interpolate(vuelo, [0, 1], [230, 790]);
  const ry = interpolate(vuelo, [0, 1], [920, 1010]) - Math.sin(vuelo * Math.PI) * 500;
  const huye = interpolate(g, [2946, 3000], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="ramo9">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.05]])}>
          <Capilla />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(140 1700) scale(0.9)">
            <Mama vestido={BLANCO} sonrisa={1} globo={g < 2770} />
            <Velo />
          </g>
          {!cogido && (
            <g transform={`translate(${g < 2762 ? 140 + 130 * 0.9 : rx} ${g < 2762 ? 1700 - 800 * 0.9 : ry}) rotate(${vuelo * 540})`}>
              <RamoNovia />
            </g>
          )}
          <g transform={`translate(${470 - huye * 700} 1180)`}>
            <Anciano id="viudo" x={0} y={0} ropa="#7a8aa0" palido={quinto ? 1 : 0} />
          </g>
          <g transform="translate(700 1720) scale(0.95)">
            <Remedios cierre={quinto ? 0.2 : cierreAuto(frame, 0.5, 2)} mx={quinto ? -20 : -10} brazo={cogido ? 1 : 0} sonrisa={cogido ? 1 : 0} />
          </g>
          {cogido && (
            <g transform={`translate(${700 + 110 * 0.95} ${1720 - 790 * 0.95})`}>
              <RamoNovia />
            </g>
          )}
          {g >= 2872 && g < 2930 &&
            ["¡clap!", "¡clap!", "¡clap!"].map((t, i) => (
              <text key={i} x={200 + i * 300} y={500 + (i % 2) * 120 + Math.sin(frame * 0.6 + i) * 10} textAnchor="middle" fontFamily={fuenteMano} fontSize="50" fill="#e9e4d4">{t}</text>
            ))}
          <g transform="translate(980 1720) scale(0.8)">
            <EddaCuerpo id="edRa9" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={-24} extraCabeza={<VeloEdda k={1} />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Numero: React.FC<{ x: number; y: number; n: string | number; desde: number; g: number }> = ({ x, y, n, desde, g }) => {
  if (g < desde) return null;
  const k = interpolate(g, [desde, desde + 8], [0, 1], { ...clamp, easing: sale });
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r="56" fill="#e9e4d4" stroke="#000" strokeWidth="6" />
      <text y="22" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#1b1424">{n}</text>
    </g>
  );
};

// 11. Familia de tres... cuatro... cinco
export const Familia9: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abuela = interpolate(g, [3170, 3200], [1300, 930], { ...clamp, easing: sale });
  const cuenta = g < 3300 ? 5 : Math.max(0, 5 - Math.floor((g - 3300) / 10));
  return (
    <AbsoluteFill>
      <Lienzo id="familia9">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 600, 1050, 1.1]])}>
          <PapelPintado />
          <rect x="60" y="160" width="960" height="1560" fill="none" stroke="#6b4c2e" strokeWidth="40" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(220 1720)">
            <Mama vestido={BLANCO} sonrisa={1} />
            <Velo />
          </g>
          <g transform="translate(450 1720) scale(0.85)">
            <Fermin cierre={cierreAuto(frame, 0.5, 1)} />
          </g>
          <g transform="translate(680 1720) scale(0.9)">
            <EddaCuerpo id="edFa9" brazos="juntas" cierre={cierreAuto(frame, 0.5, 3)} mx={-10} extraCabeza={<VeloEdda k={1} />} />
          </g>
          {g >= 3094 && (
            <g transform={`translate(760 ${1720 - 620 * 0.9}) scale(0.35)`}>
              <Polilla antena={Math.sin(frame * 0.3)} ala={Math.sin(frame * 0.7)} />
            </g>
          )}
          <g transform={`translate(${abuela} 1720) scale(0.85)`}>
            <Remedios cierre={cierreAuto(frame, 0.5, 4)} mx={-16} />
          </g>
          <Numero x={220} y={880} n={1} desde={3040} g={g} />
          <Numero x={450} y={540} n={2} desde={3052} g={g} />
          <Numero x={680} y={940} n={3} desde={3064} g={g} />
          <Numero x={800} y={1050} n={4} desde={3097} g={g} />
          <Numero x={960} y={900} n={cuenta} desde={3193} g={g} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Fin de la temporada. Todavía.
export const FinTemporada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const coche = interpolate(g, [3366, 3480], [700, -900], clamp);
  const cerca = g >= 3488;
  return (
    <AbsoluteFill>
      <Lienzo id="fin9">
        {!cerca ? (
          <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.04]])}>
            <rect width="1080" height="1920" fill="#1b1826" />
            <circle cx="780" cy="380" r="110" fill={PALETA.luna} />
            <rect x="-20" y="1450" width="1120" height="500" fill="#2e3a2a" />
            <Lapida x={160} y={1460} s={0.6} r={-6} />
            <Lapida x={900} y={1470} s={0.55} r={8} />
            <g transform={`translate(${540 + coche} 1560)`}>
              <path d="M-420,0 L-420,-150 L-260,-170 L-180,-300 L380,-300 L420,-150 L420,0 Z" fill="#0b0a10" stroke="#3a3448" strokeWidth="6" />
              <path d="M-150,-280 L360,-280 L360,-170 L-220,-170 Z" fill="#3a3448" stroke="#000" strokeWidth="4" />
              {[-260, 260].map((x) => <circle key={x} cx={x} cy="0" r="62" fill="#050507" stroke="#3a3448" strokeWidth="5" />)}
              <rect x="-60" y="-120" width="300" height="60" fill={BLANCO} stroke="#000" strokeWidth="4" />
              <text x="90" y="-78" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">recién casados</text>
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <path d={`M420,-60 L${520 + i * 60},${-10 + i * 10}`} stroke="#8a8e96" strokeWidth="3" />
                  <rect x={510 + i * 60} y={-30 + i * 10} width="34" height="44" fill="#8a8e96" stroke="#000" strokeWidth="3" transform={`rotate(${Math.sin(frame + i) * 20} ${527 + i * 60} ${-8 + i * 10})`} />
                </g>
              ))}
            </g>
            <text x="540" y="800" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4" opacity={interpolate(g, [3372, 3384], [0, 1], clamp)}>
              Fin de la temporada
            </text>
          </g>
        ) : (
          <g transform={camara(frame, [[122, 960, 520, 1.3], [dur, 960, 520, 1.4]])}>
            <rect width="1920" height="1920" x="-400" fill="#1b1826" />
            <g transform="translate(0 0)">
              <EddaCabeza id="edFin9" cierre={0.55} mx={0} mueca={0.2} />
              <VeloEdda k={1} />
            </g>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
