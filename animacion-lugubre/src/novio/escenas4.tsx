import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo, parpadeoVela } from "../comun";
import { Dedo, EddaBusto, EddaCabeza, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, LuzVela, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

const ROJO = "#c8142e";

// ---------- Piezas ----------

// Gafas de consejera (coordenadas de la cabeza)
const Gafas: React.FC = () => (
  <g fill="none" stroke="#0b0a10" strokeWidth="10">
    <circle cx="880" cy="432" r="84" />
    <circle cx="1040" cy="432" r="84" />
    <path d="M948,420 Q960,404 972,420 M796,420 L750,400 M1124,420 L1170,400" />
  </g>
);

// Brazo que tapa los ojos (coordenadas de la cabeza)
const BrazoOjos: React.FC<{ k: number }> = ({ k }) =>
  k <= 0 ? null : (
    <g opacity={k}>
      <Dedo d={`M1200,${1000 - k * 60} C1120,780 1060,560 ${900 + (1 - k) * 200},${440 + (1 - k) * 200}`} grosor={70} color={PALETA.ciruela} />
      <circle cx={900 + (1 - k) * 200} cy={440 + (1 - k) * 200} r="44" fill={PALETA.piel} stroke="#000" strokeWidth="8" />
    </g>
  );

// Ojos brillantes de ilusión (coordenadas de la cabeza)
export const OjosBrillo: React.FC<{ k: number; frame: number }> = ({ k, frame }) =>
  k <= 0 ? null : (
    <g opacity={k}>
      {[880, 1040].map((x) => (
        <path key={x} transform={`translate(${x} 436) scale(${0.9 + 0.15 * Math.sin(frame * 0.5)})`} d="M0,-34 L9,-9 L34,0 L9,9 L0,34 L-9,9 L-34,0 L-9,-9 Z" fill="#fff6c8" stroke="#000" strokeWidth="3" />
      ))}
    </g>
  );

const Destello: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) =>
  s <= 0.05 ? null : (
    <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7 Z" fill="#fff4f6" stroke="#000" strokeWidth="2" />
  );

const Nube: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    {Array.from({ length: 9 }).map((_, i) => {
      const x = -110 + ((i * 37) % 220);
      const t = ((frame * 0.08 + i * 0.37) % 1);
      return <path key={i} d={`M${x},${40 + t * 300} l-6,26`} stroke="#8fb0d8" strokeWidth="5" strokeLinecap="round" opacity={1 - t * 0.6} />;
    })}
    <path d="M-150,40 C-190,40 -190,-30 -140,-30 C-140,-90 -50,-100 -30,-50 C-10,-110 100,-100 100,-40 C160,-50 180,40 130,40 Z" fill="#4c4a5c" stroke="#000" strokeWidth="6" />
  </g>
);

const Salon: React.FC = () => (
  <>
    <PapelPintado color="#2e2a3a" raya="#29253a" />
    <rect x="-20" y="1640" width="1120" height="300" fill="#2a1d1e" />
  </>
);

// ---------- Escenas ----------

// 1. Mamá se pinta los labios frente al espejo
export const Espejo: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const labios = interpolate(frame, [20, 60], [0, 1], clamp);
  const sorpresa = frame >= 121;
  return (
    <AbsoluteFill>
      <Lienzo id="espejo">
        <g transform={camara(frame, [[0, 540, 1050, 1.1], [104, 540, 1050, 1.15], [120, 860, 1220, 1.75], [dur, 860, 1220, 1.8]])}>
          <Salon />
          <g transform="translate(700 820)">
            <ellipse rx="190" ry="270" fill="#2b2222" stroke="#000" strokeWidth="10" />
            <ellipse rx="160" ry="240" fill="#4a5466" />
            <path d="M-100,-160 L-60,-200 M-120,-100 L-40,-180" stroke="#8a96aa" strokeWidth="8" strokeLinecap="round" />
            <g transform="translate(-40 300) scale(0.9)">
              <path d="M-60,-300 C-80,-200 -90,-120 -100,0 L100,0 C90,-120 80,-200 60,-300 Z" fill="#0d0c12" />
              <ellipse cx="0" cy="-370" rx="52" ry="66" fill="#0d0c12" />
              <circle cx="0" cy="-448" r="34" fill="#0d0c12" />
              <path d="M-16,-334 Q0,-344 16,-334 Q0,-318 -16,-334 Z" fill="#d0142c" opacity={labios} />
            </g>
          </g>
          <g transform="translate(340 1660) scale(1.15)">
            <Mama labios={labios} />
            <Dedo d={`M56,-600 C100,-640 80,-680 ${30 + Math.sin(frame * 0.6) * 6},-668`} grosor={22} color="#08070b" />
            <rect x={22 + Math.sin(frame * 0.6) * 6} y="-690" width="14" height="30" fill={ROJO} stroke="#000" strokeWidth="2" opacity={labios < 1 ? 1 : 0} />
          </g>
          <g transform="translate(880 1720) scale(0.9)">
            <EddaCuerpo id="edEs" brazos="colgando" cierre={sorpresa ? 0.05 : cierreAuto(frame, 0.45, 2)} mx={sorpresa ? 0 : -24} cejas={sorpresa ? 0.6 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. La casa respira tristeza (nube dentro del salón)
export const Tristeza: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="trist">
        <g transform={camara(frame, [[0, 540, 1000, 1], [160, 540, 1000, 1.04], [180, 720, 1100, 1.55], [dur, 720, 1100, 1.6]])}>
          <Salon />
          <g transform="translate(720 1690)">
            <path d="M-220,0 L-220,-420 C-220,-500 220,-500 220,-420 L220,0 Z" fill="#4a1c26" stroke="#000" strokeWidth="8" />
            <rect x="-260" y="-260" width="520" height="140" rx="30" fill="#5a2230" stroke="#000" strokeWidth="6" />
          </g>
          <g transform="translate(720 1560) scale(1.05)">
            <EddaCuerpo id="edTr" brazos="caja" cierre={cierreAuto(frame, 0.5, 1)} mx={g >= 339 ? 0 : -20} mueca={g >= 339 ? 0.5 : 0} />
          </g>
          <g transform="translate(720 780)">
            <Nube frame={frame} />
          </g>
          <g transform="translate(230 1680)">
            <Mama globo />
          </g>
          <path d="M0,1000 L1080,1000" stroke="none" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Mamá pide consejo: diván y consejera con gafas
export const Consejera: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lienzo id="consej">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 560, 1050, 1.12]])}>
          <Salon />
          <g transform="translate(540 1040)">
            <path d="M-430,0 L-430,-60 C-430,-120 -360,-140 -330,-90 L420,-90 L430,0 Z" fill="#4a1c26" stroke="#000" strokeWidth="7" />
            <rect x="-440" y="0" width="880" height="60" fill="#3a141c" stroke="#000" strokeWidth="6" />
          </g>
          <g transform="translate(980 950) rotate(-90)">
            <Mama />
          </g>
          <g transform="translate(830 1780)">
            <path d="M-200,0 L-200,-520 C-200,-600 200,-600 200,-520 L200,0 Z" fill="#2a2440" stroke="#000" strokeWidth="8" />
          </g>
          <g transform="translate(830 1780) scale(1.05)">
            <EddaCuerpo id="edCo" brazos="libro" cierre={cierreAuto(frame, 0.55, 3)} mx={-20} extraCabeza={<Gafas />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Los consejos, en rotafolio. Y la demostración del desmayo
export const Consejos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const pagina = g < 712 ? 0 : g < 834 ? 1 : 2;
  const tacha = interpolate(g, [664, 672], [0, 1], clamp);
  const cae = interpolate(g, [903, 915], [0, 1], { ...clamp, easing: (x) => x * x });
  const giroPag = Math.max(interpolate(g, [706, 712, 718], [0, 1, 0], clamp), interpolate(g, [828, 834, 840], [0, 1, 0], clamp));
  return (
    <AbsoluteFill>
      <Lienzo id="consejos">
        <g transform={camara(frame, [[0, 520, 1000, 1.05], [290, 520, 1000, 1.05], [312, 600, 1250, 1.15], [dur, 620, 1300, 1.2]])}>
          <Salon />
          {/* Rotafolio */}
          <g transform="translate(380 980)">
            <path d="M-200,380 L-260,760 M200,380 L260,760 M0,380 L0,760" stroke="#3a2a1e" strokeWidth="18" />
            <rect x="-260" y="-360" width="520" height="740" fill="#f0ece0" stroke="#000" strokeWidth="8" transform={`scale(${1 - giroPag * 0.9} 1)`} />
            <rect x="-270" y="-380" width="540" height="30" fill="#2b1f1a" stroke="#000" strokeWidth="5" />
            <g opacity={1 - giroPag} fill="none" stroke="#1b1424" strokeWidth="9" strokeLinecap="round">
              {pagina === 0 && (
                <>
                  <circle cx="0" cy="-60" r="160" />
                  <circle cx="-55" cy="-110" r="14" fill="#1b1424" />
                  <circle cx="55" cy="-110" r="14" fill="#1b1424" />
                  <path d="M-90,-10 Q0,80 90,-10" />
                  <path d={`M-200,-260 L${-200 + 400 * tacha},${-260 + 400 * tacha} M200,-260 L${200 - 400 * tacha},${-260 + 400 * tacha}`} stroke={ROJO} strokeWidth="26" opacity={tacha > 0 ? 1 : 0} />
                  <text x="0" y="290" textAnchor="middle" fontFamily={fuenteMano} fontSize="52" fill="#1b1424" stroke="none">sonreír</text>
                </>
              )}
              {pagina === 1 && (
                <>
                  <path d="M0,240 C0,120 20,0 80,-60" />
                  <path d="M80,-60 C120,-40 150,20 120,90" />
                  {[0, 1, 2, 3, 4].map((k) => (
                    <path key={k} d={`M120,90 c${-30 + k * 15},20 ${-20 + k * 10},60 ${-10 + k * 6},${90 + k * 6}`} />
                  ))}
                  <path d="M20,120 C-40,100 -70,140 -60,180" />
                  <text x="0" y="300" textAnchor="middle" fontFamily={fuenteMano} fontSize="52" fill="#1b1424" stroke="none">duran más</text>
                </>
              )}
              {pagina === 2 && (
                <>
                  <circle cx="-110" cy="-120" r="50" />
                  <path d="M-110,-70 L-110,100 M-110,0 L-170,60 M-110,0 L-50,60 M-110,100 L-160,200 M-110,100 L-60,200" />
                  <path d="M-30,-220 C-30,-280 200,-280 200,-220 C200,-160 40,-160 20,-170 L-20,-130 L-10,-180 C-30,-190 -30,-200 -30,-220 Z" strokeWidth="6" />
                  <text x="85" y="-205" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424" stroke="none">bla bla</text>
                  <text x="60" y="120" fontFamily={fuenteTitulo} fontSize="110" fontWeight="700" fill="#1b1424" stroke="none">→ ✝</text>
                </>
              )}
            </g>
          </g>
          {/* Edda: explica y luego se desmaya hacia atrás */}
          <g transform={`translate(${820 + cae * 150} 1700) rotate(${-cae * 84}) scale(1.05)`}>
            <EddaCuerpo id="edCs" brazos="colgando" cierre={cae > 0.5 ? 0.4 : cierreAuto(frame, 0.5, 4)} mx={cae > 0.5 ? 0 : -24} extraCabeza={<Gafas />} />
          </g>
          {cae >= 1 && g > 918 && (
            <g transform="translate(260 1520)" opacity={interpolate(g, [918, 926], [0, 1], clamp)}>
              {[0, 1, 2].map((i) => (
                <text key={i} x={i * 50} y={-i * 40 - ((g * 0.8) % 30)} fontFamily={fuenteTitulo} fontSize={50 + i * 10} fontWeight="700" fill="#cfc9d6" stroke="#000" strokeWidth="3">z</text>
              ))}
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. El vestido rojo
export const VestidoRojo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tapa = interpolate(g, [1100, 1110], [0, 1], clamp);
  const giro = Math.sin(frame * 0.12) * 4;
  return (
    <AbsoluteFill>
      <Lienzo id="rojo">
        <g transform={camara(frame, [[0, 540, 1000, 1.05], [150, 540, 1000, 1.1], [162, 400, 1350, 1.7], [210, 400, 1350, 1.75], [226, 560, 1050, 1.1], [dur, 560, 1050, 1.12]])}>
          <Salon />
          <rect x="140" y="0" width="520" height="1640" fill="#ffd6e0" opacity="0.07" />
          <g transform={`translate(400 1680) rotate(${giro} 0 0) scale(1.2)`}>
            <Mama vestido={ROJO} labios={1} />
            {[[-80, -480], [60, -400], [-30, -250], [90, -160], [-100, -100], [20, -540]].map(([x, y], i) => (
              <Destello key={i} x={x} y={y} s={Math.max(0, Math.sin(frame * 0.25 + i * 1.7))} />
            ))}
          </g>
          <g transform="translate(860 1720) scale(0.95)">
            <EddaCuerpo id="edVr" brazos="izquierdo" cierre={tapa > 0.5 ? 0.9 : cierreAuto(frame, 0.45, 5)} mx={-24} mueca={-0.6}
              extraCabeza={<BrazoOjos k={tapa} />} />
            {tapa < 0.5 && <Dedo d="M62,-540 C96,-460 104,-400 100,-330" grosor={20} color={PALETA.ciruela} />}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Llega Fermín, de la funeraria
export const LlegaFermin: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abre = interpolate(g, [1296, 1310], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const cartel = interpolate(g, [1368, 1380], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const brillo = interpolate(g, [1444, 1452], [0, 1], clamp);
  const envidia = g >= 1512;
  return (
    <AbsoluteFill>
      <Lienzo id="fermin">
        <g transform={camara(frame, [[0, 540, 1000, 1], [140, 540, 1000, 1.04], [156, 830, 1180, 1.7], [218, 830, 1180, 1.75], [232, 640, 1150, 1.25], [dur, 640, 1150, 1.3]])}>
          <PapelPintado />
          <rect x="140" y="360" width="520" height="1290" fill="#14122a" />
          <circle cx="560" cy="520" r="60" fill={PALETA.luna} />
          {/* Cartel de la funeraria, colgando fuera */}
          <g transform={`translate(400 ${interpolate(cartel, [0, 1], [180, 470])})`} opacity={cartel}>
            <path d="M-150,-60 L-120,-160 M150,-60 L120,-160" stroke="#8a8278" strokeWidth="5" />
            <rect x="-170" y="-60" width="340" height="110" fill="#0b0a10" stroke="#8f8aa3" strokeWidth="5" />
            <text x="0" y="12" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="54" fill="#d9d4e6">FUNERARIA</text>
          </g>
          <g transform="translate(400 1690) scale(0.92)">
            <Fermin cierre={cierreAuto(frame, 0.5, 1)} mx={14} />
          </g>
          <rect x="140" y="360" width="520" height="1290" fill="none" stroke="#000" strokeWidth="14" />
          <g transform={`translate(140 360) scale(${1 - abre * 0.85} 1)`}>
            <rect width="520" height="1290" fill="#3a2418" stroke="#000" strokeWidth="8" />
            <rect x="60" y="90" width="400" height="460" fill="#2e1c12" stroke="#000" strokeWidth="5" />
            <rect x="60" y="660" width="400" height="520" fill="#2e1c12" stroke="#000" strokeWidth="5" />
          </g>
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(-30 1720) scale(1.1)">
            <Mama vestido={ROJO} labios={1} />
          </g>
          <g transform="translate(850 1720)">
            <EddaCuerpo id="edFe" brazos="juntas" cierre={brillo > 0 ? 0.1 : cierreAuto(frame, 0.45, 3)} mx={envidia ? 30 : -24} rubor={brillo}
              mueca={envidia ? -0.8 : 0} cejas={brillo > 0 && !envidia ? 0.5 : 0} extraCabeza={<OjosBrillo k={envidia ? 0 : brillo} frame={frame} />} />
          </g>
          {envidia && (
            <path d="M760,1060 C730,1000 790,980 770,930" stroke="#7bbf5a" strokeWidth="8" fill="none" strokeLinecap="round" opacity={interpolate(g, [1512, 1520], [0, 0.9], clamp)} />
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La cena: mamá habla por los tres
export const CenaTres: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const luz = parpadeoVela(g);
  const gesto = Math.floor(frame / 9) % 3;
  const parpadeoSincro = cierreAuto(frame, 0.5, 0);
  return (
    <AbsoluteFill>
      <Lienzo id="cena3">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [100, 540, 1050, 1.05], [115, 800, 1100, 1.5], [150, 800, 1100, 1.5], [166, 540, 1050, 1.05], [dur, 540, 1050, 1.1]])}>
          <PapelPintado color="#2a2238" raya="#251e32" />
          <g transform="translate(180 1660)">
            <Mama vestido={ROJO} labios={1} susto={gesto === 1 ? 0.6 : 0} globo={gesto === 2} />
          </g>
          {[0, 1, 2].map((i) => {
            const t = ((frame * 0.02 + i / 3) % 1);
            return (
              <g key={i} transform={`translate(${230 + t * 160} ${880 - t * 320})`} opacity={1 - t}>
                <ellipse rx="90" ry="44" fill="#f0ece0" stroke="#000" strokeWidth="4" />
                <text y="12" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#1b1424">bla bla</text>
              </g>
            );
          })}
          <g transform="translate(560 1640) scale(0.95)">
            <Fermin brazos="mesa" sombrero={false} cierre={parpadeoSincro} mx={0} />
          </g>
          <g transform="translate(890 1620) scale(1.05)">
            <EddaCuerpo id="edCt" brazos="juntas" cierre={parpadeoSincro} />
          </g>
          <rect x="-20" y="1290" width="1120" height="640" fill="#14121a" />
          <path d="M-20,1290 L1100,1290 L1100,1400 L-20,1400 Z" fill="#1d1a26" stroke="#000" strokeWidth="5" />
          {[200, 560, 890].map((x) => (
            <g key={x} transform={`translate(${x} 1330)`}>
              <ellipse rx="110" ry="26" fill="#e9e6ee" stroke="#000" strokeWidth="4" />
              <ellipse rx="70" ry="14" fill="#6e7a3a" />
            </g>
          ))}
          <g transform="translate(740 1330) scale(0.6)">
            <Vela luz={luz} alto={200} />
          </g>
        </g>
        <LuzVela cx="68%" cy="62%" luz={luz} id="lvCt" fuerza={0.3} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. "Tienes cara de no dormir"
export const CaraNoDormir: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const habla = g >= 1932 && g < 1975 ? Math.abs(Math.sin(g * 0.7)) : 0;
  const rubor = interpolate(g, [2004, 2016], [0, 1], clamp);
  const luz = parpadeoVela(g);
  return (
    <AbsoluteFill>
      <Lienzo id="cara">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 560, 900, 1.12]])}>
          <PapelPintado color="#2a2238" raya="#251e32" />
          <g transform="translate(300 2480) scale(1.6)">
            <Fermin sombrero={false} gira={interpolate(g, [1850, 1870], [0, 9], clamp)} mx={interpolate(g, [1850, 1870], [0, 12], clamp)} habla={habla} cierre={cierreAuto(frame, 0.5, 2)} />
          </g>
          <g transform="translate(70 500) scale(0.75)">
            <EddaBusto />
            <EddaCabeza id="cabCa" cierre={rubor > 0 ? 0.55 : cierreAuto(frame, 0.45, 5)} mx={-20} rubor={rubor} mueca={rubor * 0.35} cejas={rubor * 0.3} />
          </g>
          <g transform="translate(980 1880)">
            <Vela luz={luz} alto={200} />
          </g>
        </g>
        <LuzVela cx="90%" cy="85%" luz={luz} id="lvCa" fuerza={0.35} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Mamá dice que no; Edda suplica
export const Suplica: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const niega = g >= 2130 && g < 2210 ? Math.sin(frame * 0.45) : 0;
  const suplica = g >= 2236;
  return (
    <AbsoluteFill>
      <Lienzo id="supl">
        <g transform={camara(frame, [[0, 540, 1050, 1.05], [120, 560, 1050, 1.1], [136, 760, 1150, 1.5], [dur, 760, 1150, 1.55]])}>
          <Salon />
          <g transform="translate(320 1680) scale(1.15)">
            <Mama vestido={ROJO} labios={1} niega={niega} />
          </g>
          <g transform={`translate(760 ${1700 + (suplica ? 30 : 0)})`}>
            <EddaCuerpo id="edSu" brazos="juntas" cierre={suplica ? 0.2 : cierreAuto(frame, 0.45, 1)} mx={-26} my={-8} cejas={suplica ? 0.9 : 0.2} />
          </g>
          {suplica &&
            [0, 1].map((i) => {
              const t = (frame * 0.03 + i * 0.5) % 1;
              return (
                <path key={i} transform={`translate(${700 + i * 120} ${980 - t * 200}) scale(${0.8 + t * 0.4})`} d="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30 Z" fill="#3a3446" stroke="#000" strokeWidth="4" opacity={1 - t} />
              );
            })}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Retrato de familia: Fermín y Edda
export const RetratoFamilia: React.FC<PropsEscena & { titulo: number }> = ({ desde, dur, titulo }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const suspiro = interpolate(g, [2410, 2420, 2436], [0, 1, 0.6], clamp);
  const sincro = g >= 2470 && g < 2480 ? 1 : cierreAuto(frame, 0.5, 0);
  return (
    <AbsoluteFill>
      <Lienzo id="familia">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 540, 980, 1.12]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <rect x="70" y="250" width="940" height="1400" fill="#3c3446" stroke="#000" strokeWidth="10" />
          <circle cx="540" cy="760" r="340" fill="#4a4258" />
          <g transform={`translate(380 ${1640 + suspiro * 12}) scale(1.02)`}>
            <Fermin cierre={sincro} mx={0} />
          </g>
          <g transform={`translate(720 ${1640 + suspiro * 10}) scale(1.2)`}>
            <EddaCuerpo id="edFa" brazos="juntas" cierre={sincro} />
          </g>
          {/* Marco dorado viejo */}
          <rect x="70" y="250" width="940" height="1400" fill="none" stroke="#7a6a3a" strokeWidth="36" />
          <rect x="50" y="230" width="980" height="1440" fill="none" stroke="#000" strokeWidth="8" />
          <rect x="370" y="1610" width="340" height="80" fill="#7a6a3a" stroke="#000" strokeWidth="5" />
          <text x="540" y="1664" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">Familia</text>
        </g>
      </Lienzo>
      {frame >= titulo && (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 1250 }}>
          <div
            style={{
              fontFamily: fuenteTitulo, fontWeight: 700, fontSize: 110, color: "#e9e4d4",
              WebkitTextStroke: "12px #000", paintOrder: "stroke fill",
              opacity: interpolate(frame, [titulo, titulo + 8], [0, 1], clamp),
              scale: String(interpolate(frame, [titulo, titulo + 8], [1.2, 1], clamp)),
            }}
          >
            Diario de Edda #4
          </div>
        </AbsoluteFill>
      )}
      <Fundir dur={dur} entrada={4} salida={3} />
    </AbsoluteFill>
  );
};
