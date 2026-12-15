import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo, parpadeoVela } from "../comun";
import { CajaLunes, Dedo, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { CabezaSimple } from "../lunes/secundarios";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { OjosBrillo } from "../novio/escenas4";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
const ROSA = "#f29ac4";

// ---------- Piezas ----------

// Tutú en coordenadas de EddaCuerpo (cintura ~ -330)
const Tutu: React.FC<{ negro?: number; telas?: number; alas?: number; frame?: number; brilla?: number }> = ({ negro = 0, telas = 0, alas = 0, frame = 0, brilla = 0 }) => {
  const color = negro > 0.5 ? "#0b0a10" : ROSA;
  const borde = negro > 0.5 ? "#2a2430" : "#d86aa0";
  return (
    <g>
      {alas > 0 && (
        <g opacity={alas} transform={`translate(0 -470) scale(${0.6 + alas * 0.4})`}>
          {[-1, 1].map((s) => (
            <g key={s} transform={`scale(${s} 1) rotate(${Math.sin(frame * 0.15) * 4})`}>
              <path d="M30,0 C120,-160 300,-170 320,-60 C330,20 200,40 30,10 Z" fill="#6d6458" stroke="#000" strokeWidth="5" />
              <path d="M30,20 C140,40 240,90 220,170 C190,230 80,160 30,40 Z" fill="#5a5248" stroke="#000" strokeWidth="5" />
              <circle cx="190" cy="-60" r="26" fill="#3a3430" stroke="#000" strokeWidth="3" />
            </g>
          ))}
        </g>
      )}
      <ellipse cx="0" cy="-300" rx="230" ry="56" fill={color} stroke="#000" strokeWidth="5" />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = -220 + i * 34;
        return <path key={i} d={`M${x},-300 L${x + 17},${-252 + (i % 2) * 10} L${x + 34},-300`} fill={color} stroke={borde} strokeWidth="3" />;
      })}
      <ellipse cx="0" cy="-322" rx="200" ry="34" fill={color} stroke={borde} strokeWidth="4" />
      {brilla > 0 &&
        Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={-190 + i * 42} cy={-300 + Math.sin(i * 2) * 26} r={4 + (Math.sin(frame * 0.5 + i) + 1) * 3} fill="#fff6c8" opacity={brilla} />
        ))}
      {telas > 0 && (
        <g opacity={telas} stroke="#e9e4f0" strokeWidth="3" fill="none">
          {[-140, 100].map((cx) => (
            <g key={cx}>
              {[0, 30, 60, 90, 120, 150].map((a) => (
                <path key={a} d={`M${cx},-300 l${Math.cos((a * Math.PI) / 180) * 60},${Math.sin((a * Math.PI) / 180) * 40}`} />
              ))}
              <ellipse cx={cx} cy={-300} rx="30" ry="18" />
              <ellipse cx={cx} cy={-300} rx="50" ry="32" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

// Niña de la academia con tutú. Pies en (0,0)
const Nina: React.FC<{ id: string; piel: string; pelo: string; tutu: string; giro: number; flor?: boolean; frame: number }> = ({ id, piel, pelo, tutu, giro, flor = false, frame }) => (
  <g transform={`scale(${Math.cos(giro)} 1)`}>
    <rect x="-40" y="-260" width="24" height="250" fill="#f2e0e8" stroke="#000" strokeWidth="4" />
    <rect x="16" y="-260" width="24" height="250" fill="#f2e0e8" stroke="#000" strokeWidth="4" />
    <path d="M-60,-520 L-70,-280 L70,-280 L60,-520 Z" fill={tutu} stroke="#000" strokeWidth="5" />
    <ellipse cx="0" cy="-280" rx="150" ry="40" fill={tutu} stroke="#000" strokeWidth="5" />
    <Dedo d="M-56,-500 C-120,-560 -150,-640 -120,-700" grosor={18} color={piel} />
    <Dedo d="M56,-500 C120,-560 150,-640 120,-700" grosor={18} color={piel} />
    <g transform="translate(0 -630) scale(0.8)">
      <CabezaSimple id={id} piel={piel} cierre={cierreAuto(frame, 0.2, id.length)} boca="sonrisa"
        pelo={
          <g>
            <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={pelo} stroke="#000" strokeWidth="5" />
            <circle cx="0" cy="-130" r="36" fill={pelo} stroke="#000" strokeWidth="5" />
            {flor && [0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-190} rx="16" ry="40" transform={`rotate(${a} 0 -150)`} fill="#f2d04a" stroke="#000" strokeWidth="3" />)}
          </g>
        }
      />
    </g>
  </g>
);

// La profesora de ballet: alta, moño, maillot negro. Pies en (0,0)
const ProfeBallet: React.FC<{ frame: number; llora?: number; susto?: number }> = ({ frame, llora = 0, susto = 0 }) => (
  <g>
    <rect x="-34" y="-420" width="26" height="410" fill="#f2e0e8" stroke="#000" strokeWidth="4" />
    <rect x="8" y="-420" width="26" height="410" fill="#f2e0e8" stroke="#000" strokeWidth="4" />
    <path d="M-70,-800 L-60,-400 L60,-400 L70,-800 C30,-830 -30,-830 -70,-800 Z" fill="#14121a" stroke="#000" strokeWidth="5" />
    <path d="M-60,-420 C-120,-380 -100,-340 0,-350 C100,-340 120,-380 60,-420 Z" fill="#8a7aa0" stroke="#000" strokeWidth="4" />
    {susto > 0 ? (
      <>
        <Dedo d="M-64,-780 C-120,-850 -110,-920 -70,-940" grosor={18} color="#f0d6c4" />
        <Dedo d="M64,-780 C120,-850 110,-920 70,-940" grosor={18} color="#f0d6c4" />
      </>
    ) : (
      <>
        <Dedo d="M-64,-780 C-160,-800 -220,-860 -240,-940" grosor={18} color="#f0d6c4" />
        <Dedo d="M64,-780 C160,-800 220,-860 240,-940" grosor={18} color="#f0d6c4" />
      </>
    )}
    <g transform={`translate(0 -920)`}>
      <CabezaSimple id="profeB" piel={susto > 0 ? "#d8e4d0" : "#f0d6c4"} cierre={susto > 0 ? 0 : llora > 0 ? 0.6 : cierreAuto(frame, 0.2, 9)} boca={susto > 0 || llora > 0 ? "o" : "sonrisa"}
        pelo={
          <g>
            <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-90 -70,-90 -105,-20 Z" fill="#c8a050" stroke="#000" strokeWidth="5" />
            <circle cx="0" cy="-140" r="44" fill="#c8a050" stroke="#000" strokeWidth="5" />
          </g>
        } />
      {llora > 0 &&
        [-1, 1].map((s) =>
          [0, 1, 2, 3].map((k) => {
            const t = ((frame * 0.05 + k / 4) % 1);
            return <circle key={`${s}${k}`} cx={s * (40 + t * 140)} cy={-10 + t * 60 + t * t * 260} r={10 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
          }),
        )}
    </g>
  </g>
);

const Sala: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#e8d8e0" />
    <rect x="60" y="300" width="960" height="900" fill="#b8c8d8" stroke="#8a8278" strokeWidth="14" />
    <rect x="80" y="320" width="920" height="860" fill="#c8d8e8" opacity="0.7" />
    <path d="M0,1250 L1080,1250" stroke="#8a6a4a" strokeWidth="18" />
    {[100, 540, 980].map((x) => <path key={x} d={`M${x},1250 L${x},1340`} stroke="#8a6a4a" strokeWidth="10" />)}
    <rect x="-20" y="1650" width="1120" height="300" fill="#c8a070" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 160},1650 L${i * 160 - 80},1940`} stroke="#b08a5a" strokeWidth="4" />)}
  </g>
);

const Escenario: React.FC<{ oscuro?: number; foco?: [number, number] }> = ({ oscuro = 0, foco }) => (
  <g>
    <rect width="1080" height="1920" fill="#1b0a10" />
    <path d="M0,0 L1080,0 L1080,140 C900,220 180,220 0,140 Z" fill="#8a1c2e" stroke="#000" strokeWidth="8" />
    {[0, 1].map((s) => (
      <path key={s} transform={s ? "translate(1080 0) scale(-1 1)" : ""} d="M0,0 L170,0 C200,500 140,1100 190,1600 L0,1600 Z" fill="#8a1c2e" stroke="#000" strokeWidth="8" />
    ))}
    <rect x="-20" y="1500" width="1120" height="460" fill="#5a3a22" stroke="#000" strokeWidth="6" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 150},1500 L${i * 150},1960`} stroke="#4a2e1a" strokeWidth="5" />)}
    {oscuro > 0 && <rect width="1080" height="1920" fill="#030208" opacity={oscuro} />}
    {foco && <ellipse cx={foco[0]} cy={foco[1]} rx="320" ry="90" fill="#fff6c8" opacity={0.25} />}
    {foco && <path d={`M${foco[0] - 60},0 L${foco[0] - 320},${foco[1]} L${foco[0] + 320},${foco[1]} L${foco[0] + 60},0 Z`} fill="#fff6c8" opacity="0.12" />}
  </g>
);

// ---------- Escenas ----------

// 1. Mamá la apunta a ballet
export const Apunta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const folleto = aparece(g, 46);
  const compania = g >= 262;
  return (
    <AbsoluteFill>
      <Lienzo id="apunta12">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [200, 540, 1050, 1.05], [212, 760, 1200, 1.45], [dur, 760, 1200, 1.5]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(250 1720) scale(1.05)">
            <Mama sonrisa={1} />
          </g>
          {folleto > 0 && (
            <g transform={`translate(420 520) rotate(-6) scale(${folleto})`}>
              <rect x="-170" y="-220" width="340" height="440" fill={ROSA} stroke="#000" strokeWidth="6" />
              <text y="-140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">ACADEMIA</text>
              <text y="-90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">DE BALLET</text>
              <g transform="translate(0 210) scale(0.4)">
                <Nina id="folleto" piel="#f0d6c4" pelo="#c8a050" tutu="#fff" giro={0} frame={frame} />
              </g>
              {[[-120, -20], [120, 10], [-110, 120], [110, 160]].map(([x, y], i) => (
                <path key={i} d={`M${x},${y} m0,-14 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4 Z`} fill="#fff6c8" stroke="#000" strokeWidth="2" />
              ))}
            </g>
          )}
          <g transform="translate(760 1720)">
            <EddaCuerpo id="edAp12" brazos={compania ? "caja" : "juntas"} cierre={cierreAuto(frame, 0.55, 2)} mx={-26} mueca={-0.2} />
          </g>
          {compania && (
            <g transform="translate(940 1640)">
              <path d="M-40,0 L40,0 L30,-70 L-30,-70 Z" fill="#8a4a2a" stroke="#000" strokeWidth="4" />
              <path d="M0,-70 C-10,-120 -40,-140 -60,-130 M0,-70 C10,-110 40,-130 50,-110" stroke="#5a5a3a" strokeWidth="6" fill="none" />
              <ellipse cx="-62" cy="-128" rx="14" ry="6" fill="#6a6a4a" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. El tutú rosa con purpurina y el espejo
export const TutuRosa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const puesto = aparece(g, 380);
  const purpurina = aparece(g, 466);
  const espejo = g >= 528;
  const grieta = aparece(g, 628, 6);
  return (
    <AbsoluteFill>
      <Lienzo id="tutu12">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1080, 1.08]])}>
          <Sala />
          {espejo && (
            <g>
              <rect x="80" y="420" width="420" height="1220" fill="#a8b8c8" stroke="#8a6a4a" strokeWidth="18" />
              <g transform="translate(290 1610) scale(0.85 0.85) scale(-1 1)" opacity="0.8">
                <EddaCuerpo id="edEsp12" brazos="colgando" cierre={0.6} mx={0} mueca={-0.5} />
                <Tutu brilla={1} frame={frame} />
              </g>
              {grieta > 0 && (
                <path d="M300,600 L260,760 L330,860 L250,1020 L320,1180 M260,760 L160,820 M330,860 L440,900 M250,1020 L130,1100" stroke="#fff" strokeWidth="6" fill="none" opacity={grieta} />
              )}
            </g>
          )}
          <g transform={`translate(${espejo ? 760 : 540} 1720)`}>
            <EddaCuerpo id="edTu12" brazos="colgando" cierre={0.6} mx={espejo ? -30 : 0} mueca={-0.5} />
            {puesto > 0 && (
              <g transform={`translate(0 ${(1 - puesto) * -400})`} opacity={puesto}>
                <Tutu brilla={purpurina} frame={frame} />
              </g>
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. La clase: las demás giran, Edda gira una vez
export const Clase12: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const giroEdda = interpolate(g, [800, 880], [0, Math.PI * 2], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="clase12">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [110, 540, 1050, 1.04], [122, 760, 1180, 1.45], [dur, 760, 1180, 1.5]])}>
          <Sala />
          {[[140, "#f0d6c4", "#c8a050"], [340, "#c89a7a", "#3a2418"], [540, "#f0d6c4", "#d86a3a"]].map(([x, piel, pelo], i) => (
            <g key={i} transform={`translate(${x} 1690) scale(0.85)`}>
              <Nina id={`n12${i}`} piel={piel as string} pelo={pelo as string} tutu={ROSA} giro={frame * 0.25 + i} frame={frame} />
            </g>
          ))}
          <g transform={`translate(800 1720) scale(${Math.cos(giroEdda)} 1)`}>
            <EddaCuerpo id="edCl12" brazos="colgando" cierre={0.65} mx={0} mueca={-0.4} />
            <Tutu brilla={0.6} frame={frame} />
          </g>
          {g >= 920 && (
            <g transform="translate(800 1000)" opacity={aparece(g, 920)}>
              <circle r="70" fill="none" stroke="#8a8278" strokeWidth="8" />
              {[0, 120, 240].map((a) => <ellipse key={a} cx="0" cy="-40" rx="18" ry="40" fill="#c8ccd4" stroke="#000" strokeWidth="3" transform={`rotate(${a + frame * 1})`} />)}
              <circle r="12" fill="#5a5e66" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. "El ballet es alegría" — el lago de los cisnes
export const Alegria: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cartel = aparece(g, 1176);
  const muere = g >= 1222;
  const susto = g >= 1240 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="alegria12">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Sala />
          {[[300, 560], [520, 460], [760, 600]].map(([x, y], i) => (
            <path key={i} transform={`translate(${x} ${y - (g - 1010) * 0.6}) scale(1.4)`} d="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30 Z" fill="#f29ac4" stroke="#000" strokeWidth="4" opacity={susto ? 0 : 0.9} />
          ))}
          <g transform="translate(300 1700) scale(0.85)">
            <ProfeBallet frame={frame} susto={susto} />
          </g>
          {cartel > 0 && (
            <g transform={`translate(760 760) rotate(4) scale(${cartel})`}>
              <rect x="-200" y="-260" width="400" height="520" fill="#1b2a48" stroke="#000" strokeWidth="7" />
              <text y="-190" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e9e4d4">EL LAGO</text>
              <text y="-140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e9e4d4">DE LOS CISNES</text>
              <ellipse cx="0" cy="160" rx="160" ry="40" fill="#3a5a8a" />
              <g transform={`translate(0 ${muere ? 150 : 100}) rotate(${muere ? 90 : 0})`}>
                <ellipse cx="0" cy="0" rx="70" ry="40" fill="#f2f0f4" stroke="#000" strokeWidth="4" />
                <path d="M50,-10 C90,-60 70,-120 40,-120" stroke="#f2f0f4" strokeWidth="18" fill="none" strokeLinecap="round" />
                <path d="M40,-120 L20,-110" stroke="#f2a83a" strokeWidth="10" strokeLinecap="round" />
                {muere && <path d="M30,-130 l14,14 m0,-14 l-14,14" stroke="#000" strokeWidth="4" />}
              </g>
              {muere && <text y="240" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#e9e4d4">(todos mueren)</text>}
            </g>
          )}
          <g transform="translate(560 1720) scale(0.85)">
            <EddaCuerpo id="edAl12" brazos="colgando" cierre={cierreAuto(frame, 0.55, 4)} mx={muere ? 0 : -24} />
            <Tutu brilla={0.5} frame={frame} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Esa noche: tutú negro, telarañas y alas de polilla
export const Arreglo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const negro = g >= 1395 ? 1 : 0;
  const tinte = interpolate(g, [1380, 1400], [0, 1], clamp);
  const telas = aparece(g, 1480);
  const alas = aparece(g, 1552, 14);
  const lunesPlano = g >= 1660;
  return (
    <AbsoluteFill>
      <Lienzo id="arreglo12">
        {!lunesPlano ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <PapelPintado />
            <circle cx="860" cy="320" r="80" fill={PALETA.luna} opacity="0.8" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
            <g transform="translate(540 1720)">
              <EddaCuerpo id="edAr12" brazos="juntas" cierre={cierreAuto(frame, 0.45, 2)} mx={0} rubor={alas * 0.5} />
              <Tutu negro={negro} telas={telas} alas={alas} brilla={negro ? 0 : 1 - tinte} frame={frame} />
            </g>
            {tinte > 0 && tinte < 1 && (
              <g>
                <path d="M380,1300 C420,1340 660,1340 700,1300" stroke="#0b0a10" strokeWidth="60" fill="none" opacity={tinte} />
                <g transform="translate(250 1200) rotate(-20)">
                  <rect x="-40" y="-90" width="80" height="140" rx="10" fill="#14121a" stroke="#000" strokeWidth="5" />
                  <text y="-10" textAnchor="middle" fontFamily={fuenteMano} fontSize="22" fill="#e9e4d4">tinte</text>
                </g>
              </g>
            )}
            <g transform="translate(880 1620) scale(0.6)">
              <CajaLunes abierta />
            </g>
            <g transform="translate(180 1620) scale(0.4)">
              <Vela luz={parpadeoVela(frame)} />
            </g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 960, 1.9], [dur, 540, 960, 2.0]])}>
            <rect x="-400" y="-400" width="1880" height="2720" fill="#1b1826" />
            <g transform="translate(540 1000) scale(1.2)">
              <CajaLunes abierta />
            </g>
            {g >= 1730 && <text x="540" y="1180" textAnchor="middle" fontFamily={fuenteMano} fontSize="24" fill="#e9e4d4" opacity={aparece(g, 1730)}>(aprobado)</text>}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. La función: las flores de primavera y el cartel de Edda
export const Funcion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cartel = aparece(g, 2076, 12);
  return (
    <AbsoluteFill>
      <Lienzo id="funcion12">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1020, 1.05]])}>
          <Escenario />
          {[[260, "#f0d6c4", "#c8a050", "#f2d04a"], [540, "#c89a7a", "#3a2418", "#9ad4a0"], [820, "#f0d6c4", "#d86a3a", "#f29ac4"]].map(([x, piel, pelo, tutu], i) => (
            <g key={i} transform={`translate(${x} ${1560 - Math.abs(Math.sin(frame * 0.2 + i)) * 40}) scale(0.8)`}>
              <Nina id={`f12${i}`} piel={piel as string} pelo={pelo as string} tutu={tutu as string} giro={Math.sin(frame * 0.1 + i) * 0.4} flor frame={frame} />
            </g>
          ))}
          {cartel > 0 && (
            <g transform={`translate(540 520) scale(${cartel})`}>
              <rect x="-400" y="-120" width="800" height="240" fill="#0b0a10" stroke="#c9b04a" strokeWidth="8" />
              <text y="-30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#e9e4d4">«El cisne que</text>
              <text y="50" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#e9e4d4">ya estaba muerto»</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La actuación de Edda
export const Actuacion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tumbada = g >= 2300;
  const x = interpolate(g, [2300, 2370], [-250, 230], clamp);
  const retuerce = g >= 2380 && g < 2520 ? Math.sin(frame * 0.6) * 10 : 0;
  const vela = g < 2636;
  const humo = g >= 2636;
  return (
    <AbsoluteFill>
      <Lienzo id="actua12">
        <g transform={camara(frame, [[0, 540, 1000, 1], [300, 540, 1100, 1.15], [dur, 540, 1200, 1.3]])}>
          <Escenario oscuro={0.75} foco={[tumbada ? 540 : 300, 1560]} />
          {!tumbada ? (
            <g transform="translate(300 1580) scale(0.9)">
              <EddaCuerpo id="edAc12" brazos="juntas" cierre={0.5} mx={0} />
              <Tutu negro={1} telas={1} alas={1} frame={frame} />
              <g transform="translate(0 -420) scale(0.4)">
                <Vela luz={parpadeoVela(frame)} />
              </g>
            </g>
          ) : (
            <g transform={`translate(${x} 1560) rotate(${90 + retuerce} 0 -40) scale(0.9)`}>
              <EddaCuerpo id="edAc12b" brazos="colgando" cierre={g > 2520 ? 1 : 0.5} mx={0} />
              <Tutu negro={1} telas={1} alas={1} frame={g > 2520 ? 0 : frame} />
            </g>
          )}
          {tumbada && (
            <g transform="translate(110 1560) scale(0.5)">
              {vela ? <Vela luz={parpadeoVela(frame)} /> : <Vela luz={0} llama={0} />}
            </g>
          )}
          {humo && (
            <path d={`M110,${1440 - (g - 2636) * 2} c-20,-30 20,-50 0,-80`} stroke="#8a8278" strokeWidth="8" fill="none" opacity={Math.max(0, 1 - (g - 2636) / 50)} />
          )}
          {humo && <rect width="1080" height="1920" fill="#000" opacity={interpolate(g, [2640, 2670], [0, 0.6], clamp)} />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Espectador: React.FC<{ x: number; y: number; frame: number; id: string; pelo: string; piel?: string; k: number }> = ({ x, y, frame, id, pelo, piel = "#e6c7a8", k }) => (
  <g transform={`translate(${x} ${y + Math.sin(frame * 0.9 + x) * 4}) scale(0.55)`}>
    <path d="M-120,200 L-100,-80 C-60,-110 60,-110 100,-80 L120,200 Z" fill="#3a3448" stroke="#000" strokeWidth="5" />
    <g transform="translate(0 -200)">
      <CabezaSimple id={id} piel={piel} cierre={0.6} boca="o"
        pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={pelo} stroke="#000" strokeWidth="5" />} />
      {k > 0 &&
        [-1, 1].map((s) =>
          [0, 1, 2].map((j) => {
            const t = ((frame * 0.06 + j / 3 + x * 0.001) % 1);
            return <circle key={`${s}${j}`} cx={s * (40 + t * 110)} cy={-10 + t * 40 + t * t * 220} r={11 - t * 3} fill="#8fc3e6" stroke="#000" strokeWidth="2" />;
          }),
        )}
    </g>
  </g>
);

// 8. El público llora de horror
export const Publico: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const profe = g >= 2826;
  return (
    <AbsoluteFill>
      <Lienzo id="publico12">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [130, 540, 1050, 1.05], [142, 820, 700, 1.5], [dur, 820, 700, 1.55]])}>
          <rect width="1080" height="1920" fill="#1b0a10" />
          <path d="M600,0 L1080,0 L1080,1100 L600,1100 C640,700 580,300 600,0 Z" fill="#8a1c2e" stroke="#000" strokeWidth="8" />
          {profe && (
            <g transform="translate(820 1500) scale(0.75)">
              <ProfeBallet frame={frame} llora={1} />
            </g>
          )}
          <path d="M600,0 L1080,0 L1080,140 L700,140 Z" fill="#8a1c2e" />
          <path d="M600,0 C610,300 660,640 640,1100" stroke="#000" strokeWidth="8" fill="none" />
          {[0, 1, 2].map((fila) =>
            [0, 1, 2, 3, 4].map((i) => (
              <Espectador key={`${fila}${i}`} x={110 + i * 210 + (fila % 2) * 100} y={1150 + fila * 260} frame={frame} id={`es${fila}${i}`}
                pelo={["#3a2418", "#c8a050", "#8a8a8a", "#d86a3a", "#1b1424"][(i + fila) % 5]} piel={["#e6c7a8", "#c89a7a", "#f0d6c4"][(i + fila) % 3]} k={1} />
            )),
          )}
          {[0, 1, 2].map((fila) => <rect key={fila} x="-20" y={1260 + fila * 260} width="1120" height="70" fill="#5a1d2e" stroke="#000" strokeWidth="5" />)}
          {g >= 2916 && (
            <text x="540" y="900" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#e9e4d4" opacity={aparece(g, 2916)}>¡HORROR!</text>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Todos menos Fermín: una lágrima de alegría
export const LagrimaFermin: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const lagrima = interpolate(g, [3040, 3170], [0, 1], clamp);
  const brillo = aparece(g, 3170);
  const aplaude = g >= 3220 && g < 3330;
  const tarjeta = aparece(g, 3340);
  return (
    <AbsoluteFill>
      <Lienzo id="fermin12">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [40, 540, 1000, 1.05], [52, 560, 760, 1.6], [220, 560, 760, 1.7], [232, 540, 1000, 1.1], [dur, 540, 1000, 1.12]])}>
          <rect width="1080" height="1920" fill="#1b0a10" />
          <g transform="translate(560 1820)">
            <Fermin cierre={brillo > 0 ? 0.2 : 0.5} mx={0} brazos={aplaude && Math.floor(frame / 5) % 2 ? "mesa" : "colgando"} />
            <OjosBrillo k={0} frame={frame} />
            {lagrima > 0 && lagrima < 1 && (
              <g>
                <path d={`M28,${-1010 + lagrima * 90} c-12,20 -12,32 0,32 c12,0 12,-12 0,-32 Z`} fill="#bfe3f2" stroke="#000" strokeWidth="3" />
                <circle cx="24" cy={-1000 + lagrima * 90} r="4" fill="#fff" />
              </g>
            )}
            {brillo > 0 &&
              [[-90, -1080], [90, -1080], [0, -1160]].map(([x, y], i) => (
                <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + Math.sin(frame * 0.4 + i) * 0.2})`} d="M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6 Z" fill="#fff6c8" stroke="#000" strokeWidth="2" opacity={brillo} />
              ))}
            {tarjeta > 0 && (
              <g transform={`translate(70 -700) rotate(-8) scale(${tarjeta})`}>
                <rect x="-70" y="-40" width="140" height="80" fill="#f4efe0" stroke="#000" strokeWidth="4" />
                <text y="-5" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="18" fill="#1b1424">FUNERARIA</text>
                <text y="20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="18" fill="#1b1424">FERMÍN</text>
              </g>
            )}
          </g>
          <g transform="translate(220 1860)">
            <Mama llora={frame} />
          </g>
          <g transform="translate(900 1860)">
            <Espectador x={0} y={-500} frame={frame} id="vecinoF" pelo="#8a8a8a" k={1} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Desapuntada de ballet, apuntada a teatro... la profe pide el traslado
export const Teatro: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tacha = interpolate(g, [3440, 3460], [0, 1], clamp);
  const teatro = aparece(g, 3520);
  const profe = g >= 3590;
  return (
    <AbsoluteFill>
      <Lienzo id="teatro12">
        {!profe ? (
          <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 1000, 1.05]])}>
            <PapelPintado />
            <g transform="translate(540 760) rotate(-3)">
              <rect x="-320" y="-300" width="640" height="600" fill="#f4efe0" stroke="#000" strokeWidth="7" />
              <rect x="-320" y="-300" width="640" height="100" fill="#5a1d2e" stroke="#000" strokeWidth="7" />
              <text y="-232" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#e9e4d4">ACTIVIDADES</text>
              <text x="-260" y="-60" fontFamily={fuenteMano} fontSize="60" fill="#1b1424">Ballet</text>
              <path d={`M-280,-80 L${-280 + 300 * tacha},-80`} stroke="#c8302e" strokeWidth="14" strokeLinecap="round" />
              <text x="-260" y="120" fontFamily={fuenteMano} fontSize="60" fill="#1b1424" opacity={teatro}>Teatro</text>
              {teatro > 0 && <path d="M60,90 l30,30 l60,-70" stroke="#3a8a3a" strokeWidth="14" fill="none" opacity={teatro} />}
            </g>
            <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
            <g transform="translate(250 1720) scale(1.05)">
              <Mama niega={g < 3500 ? Math.sin(frame * 0.4) * 0.5 : 0} />
            </g>
            <g transform="translate(560 1720) scale(0.85)">
              <Fermin cierre={0.3} mx={0} />
            </g>
            <g transform="translate(900 1720)">
              <EddaCuerpo id="edTe12" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={-24} rubor={teatro * 0.5} />
              <Tutu negro={1} telas={1} alas={1} frame={frame} />
            </g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.05]])}>
            <Escenario />
            <g transform={`translate(${interpolate(g, [3640, 3720], [460, -300], clamp)} 1560) scale(0.85)`}>
              <g>
                <rect x="-34" y="-420" width="26" height="410" fill="#3a3448" stroke="#000" strokeWidth="4" />
                <rect x="8" y="-420" width="26" height="410" fill="#3a3448" stroke="#000" strokeWidth="4" />
                <path d="M-90,-800 L-120,-400 L120,-400 L90,-800 C40,-830 -40,-830 -90,-800 Z" fill="#5a1d2e" stroke="#000" strokeWidth="5" />
                <g transform="translate(0 -920)">
                  <CabezaSimple id="profeT" piel="#d8e4d0" cierre={0} boca="o"
                    pelo={<path d="M-105,-20 C-130,-160 130,-160 105,-20 C70,-90 -70,-90 -105,-20 Z M-110,-40 L-130,80 M110,-40 L130,80" fill="#6a3a8a" stroke="#000" strokeWidth="5" />} />
                </g>
                <Dedo d="M80,-780 C140,-700 160,-600 170,-480" grosor={20} color="#5a1d2e" />
                <g transform="translate(180 -330)">
                  <rect x="-80" y="-150" width="160" height="150" rx="12" fill="#8a4a2a" stroke="#000" strokeWidth="5" />
                  <path d="M-30,-150 L-30,-180 L30,-180 L30,-150" stroke="#000" strokeWidth="8" fill="none" />
                  <rect x="-60" y="-110" width="120" height="40" fill="#f4efe0" stroke="#000" strokeWidth="3" />
                  <text y="-82" textAnchor="middle" fontFamily={fuenteMano} fontSize="20" fill="#1b1424">traslado</text>
                </g>
              </g>
            </g>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
