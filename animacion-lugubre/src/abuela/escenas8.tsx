import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, espiral, fuenteMano, fuenteTitulo } from "../comun";
import { Dedo, EddaCabeza, EddaCuerpo, Ojo, cierreAuto } from "../lunes/personajes";
import { CabezaSimple } from "../lunes/secundarios";
import { OjosBrillo } from "../novio/escenas4";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

// ---------- Personajes ----------

// Abuela Remedios en silla de ruedas. Ruedas en el suelo (0,0)
export const Remedios: React.FC<{ cierre?: number; mx?: number; brazo?: number; mano?: boolean; sonrisa?: number }> = ({
  cierre = 0.45, mx = 0, brazo = 0, mano = false, sonrisa = 0,
}) => (
  <g>
    {/* Silla */}
    <path d="M-150,-620 L-128,-280 M-150,-620 L-110,-640" stroke="#5a5e66" strokeWidth="14" strokeLinecap="round" fill="none" />
    <circle cx="-50" cy="-150" r="150" fill="none" stroke="#2a2a30" strokeWidth="16" />
    {Array.from({ length: 8 }).map((_, i) => (
      <path key={i} d="M0,0 L0,-140" stroke="#8a8e96" strokeWidth="4" transform={`translate(-50 -150) rotate(${i * 22.5})`} />
    ))}
    <circle cx="-50" cy="-150" r="16" fill="#5a5e66" stroke="#000" strokeWidth="4" />
    <circle cx="130" cy="-30" r="30" fill="none" stroke="#2a2a30" strokeWidth="10" />
    <path d="M130,-30 L110,-280" stroke="#5a5e66" strokeWidth="10" />
    {/* Cuerpo encorvado, falda y piernas */}
    <path d="M140,-290 L150,-60 L100,-60 L95,-260 Z" fill="#1c1622" stroke="#000" strokeWidth="5" />
    <path d="M100,-60 L170,-60 C180,-60 185,-40 180,-30 L96,-30 Z" fill="#0b0a10" />
    <path d="M-110,-560 C-150,-450 -140,-330 -110,-280 L150,-280 C160,-330 120,-380 70,-400 C80,-460 60,-540 20,-570 Z" fill="#2a2234" stroke="#000" strokeWidth="5" />
    <path d="M-100,-540 C-40,-500 40,-500 60,-560 L70,-470 C20,-420 -60,-430 -110,-470 Z" fill="#6a5a7a" stroke="#000" strokeWidth="4" />
    {[-60, 0, 50].map((x) => <circle key={x} cx={x} cy={-480 + Math.abs(x) * 0.2} r="6" fill="#d8d0e0" />)}
    {/* Manos */}
    {brazo > 0 ? (
      <Dedo d={`M40,-470 C100,-${520 + brazo * 60} 120,-${600 + brazo * 120} 110,-${640 + brazo * 140}`} grosor={20} color="#2a2234" />
    ) : (
      <Dedo d="M40,-470 C90,-420 100,-350 80,-320" grosor={20} color="#2a2234" />
    )}
    {mano && <Dedo d="M-40,-470 C20,-420 120,-380 190,-380" grosor={20} color="#2a2234" />}
    {/* Cabeza */}
    <g transform="translate(0 -680)">
      <circle cx="0" cy="-120" r="46" fill="#f2f0f4" stroke="#000" strokeWidth="5" />
      <path d={espiral(0, -120, 1.6, 30)} stroke="#b8b4bc" strokeWidth="3" fill="none" />
      <ellipse cx="0" cy="0" rx="100" ry="112" fill="#e6d2c4" stroke="#000" strokeWidth="5" />
      <path d="M-100,-10 C-110,-120 110,-120 100,-10 C70,-70 -70,-70 -100,-10 Z" fill="#f2f0f4" stroke="#000" strokeWidth="5" />
      <Ojo cx={-40} cy={2} r={30} id="remI" cierre={cierre} mx={mx} ojera={false} />
      <Ojo cx={40} cy={2} r={30} id="remD" cierre={cierre} mx={mx} ojera={false} />
      <circle cx="-40" cy="2" r="44" fill="#dfe8f0" opacity="0.25" stroke="#000" strokeWidth="9" />
      <circle cx="40" cy="2" r="44" fill="#dfe8f0" opacity="0.25" stroke="#000" strokeWidth="9" />
      <path d="M-4,0 L4,0 M-84,-4 L-100,-14 M84,-4 L100,-14" stroke="#000" strokeWidth="6" />
      <path d="M0,40 C-8,58 -6,66 6,66" stroke="#9a7a66" strokeWidth="4" fill="none" />
      <path d={`M-26,86 Q0,${84 + sonrisa * 18 - (1 - sonrisa) * 6} 26,86`} stroke="#5a2a2a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M-60,60 C-52,72 -50,84 -56,96 M60,60 C52,72 50,84 56,96 M-30,-58 L30,-58" stroke="#c2a898" strokeWidth="3" fill="none" />
      <circle cx="-90" cy="40" r="7" fill="#c9b04a" stroke="#000" strokeWidth="2" />
      <circle cx="90" cy="40" r="7" fill="#c9b04a" stroke="#000" strokeWidth="2" />
    </g>
  </g>
);

const Enfermera: React.FC<{ frame: number; sonrisa: boolean; maleta?: boolean; camara?: boolean }> = ({ frame, sonrisa, maleta = false, camara = true }) => (
  <g>
    {[-34, 34].map((x) => (
      <g key={x}>
        <rect x={x - 12} y="-240" width="24" height="220" fill="#f0e6dc" stroke="#000" strokeWidth="4" />
        <path d={`M${x - 18},-24 L${x + 24},-24 C${x + 34},-24 ${x + 38},-10 ${x + 38},0 L${x - 20},0 Z`} fill="#f2f0f4" stroke="#000" strokeWidth="4" />
      </g>
    ))}
    <path d="M-80,-560 L-130,-220 L130,-220 L80,-560 C40,-590 -40,-590 -80,-560 Z" fill="#f2f0f4" stroke="#000" strokeWidth="5" />
    <path d="M-80,-560 L-4,-460 M80,-560 L4,-460" stroke="#000" strokeWidth="4" />
    {camara ? (
      <g>
        <Dedo d="M-70,-540 C-110,-470 -60,-430 -40,-440" grosor={20} color="#f2f0f4" />
        <Dedo d="M70,-540 C110,-470 60,-430 40,-440" grosor={20} color="#f2f0f4" />
        <rect x="-60" y="-500" width="120" height="80" rx="10" fill="#2a2a30" stroke="#000" strokeWidth="5" />
        <circle cx="0" cy="-460" r="26" fill="#5a6a7a" stroke="#000" strokeWidth="5" />
      </g>
    ) : (
      <>
        <Dedo d="M-70,-540 C-100,-460 -110,-380 -110,-320" grosor={20} color="#f2f0f4" />
        <Dedo d="M70,-540 C100,-460 110,-380 110,-320" grosor={20} color="#f2f0f4" />
      </>
    )}
    {maleta && (
      <g transform="translate(150 -170)">
        <rect x="-70" y="-110" width="140" height="160" rx="12" fill="#8a4a2a" stroke="#000" strokeWidth="5" />
        <path d="M-30,-110 L-30,-140 L30,-140 L30,-110" stroke="#000" strokeWidth="8" fill="none" />
      </g>
    )}
    <g transform={`translate(0 -690) scale(0.95)`}>
      <CabezaSimple
        id="enfer" piel="#f0d0b8" cierre={sonrisa ? 0.2 : 0.05} boca={sonrisa ? "sonrisa" : "o"} mx={0}
        pelo={
          <g>
            <path d="M-105,-10 C-115,-150 115,-150 105,-10 C60,-80 -60,-80 -105,-10 Z" fill="#6a3a2a" stroke="#000" strokeWidth="5" />
            <path d="M-70,-110 L70,-110 L60,-160 L-60,-160 Z" fill="#f2f0f4" stroke="#000" strokeWidth="4" />
            <path d="M0,-150 L0,-120 M-15,-135 L15,-135" stroke="#d01c2e" strokeWidth="8" />
          </g>
        }
      />
    </g>
    {!sonrisa && (
      <path d={`M90,${-760 + (frame % 30) * 2} c-10,15 -10,25 0,25 c10,0 10,-10 0,-25 Z`} fill="#bfe3f2" stroke="#000" strokeWidth="3" />
    )}
  </g>
);

export const Anciano: React.FC<{ id: string; x: number; y: number; palido: number; pelo?: string; ropa: string }> = ({ id, x, y, palido, pelo = "#d8d4dc", ropa }) => (
  <g transform={`translate(${x} ${y}) scale(0.6)`}>
    <path d="M-120,0 L-100,-280 C-60,-310 60,-310 100,-280 L120,0 Z" fill={ropa} stroke="#000" strokeWidth="5" />
    <g transform="translate(0 -400)">
      <CabezaSimple
        id={id} piel={palido > 0.5 ? "#c4d4bc" : "#e6c7a8"} cierre={palido > 0.5 ? 0 : 0.4} boca={palido > 0.5 ? "o" : "linea"}
        pelo={<path d="M-105,-20 C-120,-90 -90,-110 -70,-100 L-90,-20 Z M105,-20 C120,-90 90,-110 70,-100 L90,-20 Z" fill={pelo} stroke="#000" strokeWidth="4" />}
      />
    </g>
  </g>
);

// ---------- Escenas ----------

// 1. Llegada en coche a la residencia
export const Llegada: React.FC<PropsEscena> = ({ dur }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 60], [-500, 470], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const bote = frame < 60 ? Math.sin(frame * 0.8) * 4 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="llegada8">
        <g transform={camara(frame, [[0, 540, 1000, 1], [170, 540, 1000, 1.02], [190, 600, 1220, 1.9], [dur, 600, 1220, 1.95]])}>
          <rect width="1080" height="1920" fill="#7a8a9a" />
          <rect y="0" width="1080" height="700" fill="#9aa8b4" />
          <rect x="120" y="520" width="840" height="900" fill="#d8d0c0" stroke="#000" strokeWidth="8" />
          {[0, 1, 2, 3].map((i) =>
            [0, 1].map((k) => <rect key={`${i}${k}`} x={170 + i * 200} y={600 + k * 220} width="140" height="160" fill="#5a6a7a" stroke="#000" strokeWidth="5" />),
          )}
          <rect x="300" y="420" width="480" height="110" fill="#2a3a30" stroke="#000" strokeWidth="6" />
          <text x="540" y="470" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e2d8c0">RESIDENCIA</text>
          <text x="540" y="515" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e2d8c0">LOS CIPRESES</text>
          {[60, 1020].map((cx) => (
            <path key={cx} d={`M${cx},1420 C${cx - 70},1200 ${cx - 40},800 ${cx},600 C${cx + 40},800 ${cx + 70},1200 ${cx},1420 Z`} fill="#1e3a28" stroke="#000" strokeWidth="5" />
          ))}
          <rect x="-20" y="1420" width="1120" height="520" fill="#4a4a48" />
          <path d="M-20,1560 L1100,1560" stroke="#d8d0c0" strokeWidth="10" strokeDasharray="60 40" />
          <g transform={`translate(${x} ${1500 + bote})`}>
            <path d="M-330,0 L-330,-140 L-200,-160 L-130,-300 L200,-300 L270,-160 L340,-140 L340,0 Z" fill="#14121a" stroke="#000" strokeWidth="6" />
            <path d="M-110,-280 L-10,-280 L-10,-170 L-180,-170 Z" fill="#8a9aaa" stroke="#000" strokeWidth="5" />
            <path d="M10,-280 L190,-280 L240,-170 L10,-170 Z" fill="#8a9aaa" stroke="#000" strokeWidth="5" />
            <g transform="translate(-60 -170) scale(0.13)">
              <path d="M-60,-620 C-90,-400 -120,-180 -130,0 L130,0 C120,-180 90,-400 60,-620 Z" fill="#08070b" />
              <ellipse cx="0" cy="-700" rx="52" ry="66" fill="#08070b" />
              <circle cx="0" cy="-778" r="34" fill="#08070b" />
            </g>
            <g transform="translate(-237 -270) scale(0.16)">
              <EddaCabezaMini cierre={cierreAuto(frame, 0.5, 2)} />
            </g>
            {[-200, 200].map((wx) => (
              <g key={wx}>
                <circle cx={wx} cy="0" r="62" fill="#0b0a10" stroke="#000" strokeWidth="5" />
                <circle cx={wx} cy="0" r="24" fill="#8a8e96" />
              </g>
            ))}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const EddaCabezaMini: React.FC<{ cierre: number }> = ({ cierre }) => <EddaCabeza id="miniCoche" cierre={cierre} mx={20} />;

// 2. El pasillo: Edda mide habitaciones
export const Pasillo8: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cinta = interpolate(g, [400, 420], [0, 1], clamp);
  const ex = interpolate(g, [245, 380], [1000, 620], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="pasillo8">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 520, 1100, 1.12]])}>
          <rect width="1080" height="1920" fill="#c8d4c0" />
          <rect y="1050" width="1080" height="600" fill="#a8b4a0" />
          <path d="M0,1120 L1080,1120" stroke="#6a5a4a" strokeWidth="18" />
          {[0, 1, 2].map((i) => {
            const x = 120 + i * 330;
            return (
              <g key={i}>
                <rect x={x} y="640" width="200" height="1000" fill="#8a6a4a" stroke="#000" strokeWidth="7" />
                <rect x={x + 50} y="700" width="100" height="56" fill="#e2d8c0" stroke="#000" strokeWidth="4" />
                <text x={x + 100} y="742" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">{[12, 13, 14][i]}</text>
                <circle cx={x + 170} cy="1150" r="12" fill="#c9b04a" stroke="#000" strokeWidth="3" />
              </g>
            );
          })}
          <rect x="-20" y="1640" width="1120" height="300" fill="#6a7a6a" />
          <g transform={`translate(${ex} 1720)`}>
            <EddaCuerpo id="edPa8" brazos="percha" paso={g < 380 ? frame * 0.5 : 0} cierre={cierreAuto(frame, 0.5, 3)} mx={-24} extraCabeza={undefined} />
          </g>
          {cinta > 0 && (
            <g>
              <rect x={ex + 262 - 10} y={1720 - 566 - 30} width="50" height="50" rx="10" fill="#f2d04a" stroke="#000" strokeWidth="4" />
              <rect x={ex + 262 + 40} y={1720 - 566 - 12} width={(450 - (ex + 262 - 120)) * cinta} height="16" fill="#f2d04a" stroke="#000" strokeWidth="3" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. La abuela Remedios y sus tres maridos
export const Habitacion8: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const brillo = interpolate(g, [670, 680], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="hab8">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [180, 540, 1000, 1.05], [196, 760, 1150, 1.55], [dur, 760, 1150, 1.6]])}>
          <PapelPintado color="#b8a890" raya="#ae9e86" />
          {[0, 1, 2].map((i) => {
            const k = interpolate(g, [598 + i * 12, 606 + i * 12], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
            const x = 220 + i * 230;
            return k > 0 ? (
              <g key={i} transform={`translate(${x} ${520 - (1 - k) * 80}) rotate(${(i - 1) * 4})`} opacity={k}>
                <rect x="-80" y="-100" width="160" height="200" fill="#4a3a2a" stroke="#000" strokeWidth="6" />
                <rect x="-62" y="-82" width="124" height="164" fill="#d8ccb0" />
                <circle cx="0" cy="-20" r="34" fill="#8a7a6a" />
                <path d="M-50,80 C-40,30 40,30 50,80 Z" fill="#8a7a6a" />
                <path d={["M-20,-10 L20,-10", "M-24,-6 C-10,6 10,6 24,-6", "M-14,-8 L14,-8"][i]} stroke="#3a2a1a" strokeWidth="6" />
                <path d="M50,-100 L80,-60 L60,-56 M80,-100 L50,-60 L70,-56" stroke="#000" strokeWidth="10" />
                <text x="0" y="128" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">{["Paco", "Julián", "Ramón"][i]}</text>
              </g>
            ) : null;
          })}
          <rect x="-20" y="1640" width="1120" height="300" fill="#6a5a4a" />
          <g transform="translate(330 1700)">
            <Remedios cierre={cierreAuto(frame, 0.5, 1)} mx={14} />
          </g>
          <g transform="translate(800 1720)">
            <EddaCuerpo id="edHa8" brazos="juntas" cierre={brillo > 0 ? 0.1 : cierreAuto(frame, 0.45, 4)} mx={brillo > 0 ? 0 : -24} rubor={brillo} cejas={brillo * 0.5}
              extraCabeza={<OjosBrillo k={brillo} frame={frame} />} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. El bingo de las habitaciones libres
const BOLAS: [number, string][] = [[906, "Hab. 12"], [942, "Hab. 7"], [978, "Hab. 3"]];
export const Bingo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const actual = BOLAS.filter(([t]) => g >= t).length;
  const gano = g >= 1046;
  const giro = g >= 846 && g < 1000 ? frame * 0.3 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="bingo8">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [140, 540, 1000, 1.06], [150, 500, 900, 1.3], [270, 500, 900, 1.35], [285, 540, 1000, 1.05], [dur, 540, 1000, 1.08]])}>
          <rect width="1080" height="1920" fill="#c8b890" />
          <rect x="300" y="180" width="480" height="120" fill="#e2d8c0" stroke="#000" strokeWidth="6" />
          <text x="540" y="262" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#8a1c2e">BINGO</text>
          {[[120, 1180, 0.2, "#7a8aa0"], [300, 1150, 0.5, "#a07a8a"], [780, 1150, 0.8, "#8aa07a"], [960, 1180, 0.35, "#a09a7a"]].map(([x, y, umbral, ropa], i) => (
            <Anciano key={i} id={`an${i}`} x={x as number} y={y as number} ropa={ropa as string} palido={actual >= 1 && (umbral as number) < actual / 3 + 0.1 ? 1 : 0} />
          ))}
          <rect x="-20" y="1150" width="1120" height="60" fill="#6a4a30" stroke="#000" strokeWidth="6" />
          <rect x="-20" y="1210" width="1120" height="800" fill="#4a3424" />
          {/* Bombo */}
          <g transform="translate(540 760)">
            <circle r="170" fill="#e8e0c8" opacity="0.35" stroke="#c9b04a" strokeWidth="12" />
            <g transform={`rotate(${giro * 30})`}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle key={i} cx={Math.cos(i) * 90} cy={Math.sin(i) * 90} r="26" fill="#f2f0f4" stroke="#000" strokeWidth="4" />
              ))}
            </g>
            <path d="M-170,200 L170,200 M0,170 L0,200" stroke="#5a4a3a" strokeWidth="16" />
          </g>
          {actual > 0 && (
            <g transform={`translate(540 380) scale(${interpolate(g - BOLAS[actual - 1][0], [0, 8], [0.3, 1], clamp)})`}>
              <circle r="110" fill="#f2f0f4" stroke="#000" strokeWidth="8" />
              <circle r="80" fill="none" stroke="#8a1c2e" strokeWidth="6" />
              <text y="18" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">{BOLAS[actual - 1][1]}</text>
            </g>
          )}
          <g transform="translate(300 1700) scale(0.85)">
            <Remedios cierre={cierreAuto(frame, 0.5, 2)} mx={10} brazo={gano ? 1 : 0} sonrisa={gano ? 0.6 : 0} />
          </g>
          {gano && (
            <g transform="translate(400 980) rotate(-8)">
              <rect x="-90" y="-60" width="180" height="120" fill="#f2f0f4" stroke="#000" strokeWidth="5" />
              <text y="14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#8a1c2e">¡BINGO!</text>
            </g>
          )}
          <g transform="translate(800 1720)">
            <EddaCuerpo id="edBi8" brazos="juntas" cierre={cierreAuto(frame, 0.5, 5)} mx={-24} mueca={gano ? 0.3 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5a. El testamento y las esquelas
export const Testamento: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const rollo = interpolate(g, [1140, 1160], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const album = interpolate(g, [1210, 1226], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <Lienzo id="testam8">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 940, 1.08]])}>
          <rect width="1080" height="1920" fill="#5a3e2a" />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M0,${i * 230 + 60} C400,${i * 230 + 40} 700,${i * 230 + 90} 1080,${i * 230 + 60}`} stroke="#4e3524" strokeWidth="8" fill="none" />
          ))}
          <g transform="translate(330 760) rotate(-6)">
            <rect x="-230" y={-380 * rollo} width="460" height={760 * rollo} fill="#efe2c0" stroke="#000" strokeWidth="6" />
            <rect x="-250" y={-380 * rollo - 30} width="500" height="40" rx="20" fill="#d8c8a0" stroke="#000" strokeWidth="5" />
            <rect x="-250" y={380 * rollo - 10} width="500" height="40" rx="20" fill="#d8c8a0" stroke="#000" strokeWidth="5" />
            <g opacity={rollo > 0.9 ? 1 : 0}>
              <text x="0" y="-260" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">TESTAMENTO</text>
              {Array.from({ length: 8 }).map((_, i) => (
                <path key={i} d={`M-170,${-170 + i * 50} L${150 - (i % 3) * 40},${-170 + i * 50}`} stroke="#6a5a4a" strokeWidth="6" />
              ))}
              <text x="0" y="300" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">para Edda</text>
            </g>
          </g>
          {album > 0 && (
            <g transform={`translate(760 1180) rotate(5) scale(${album})`}>
              <rect x="-260" y="-200" width="520" height="400" fill="#1b1826" stroke="#000" strokeWidth="7" />
              <rect x="-240" y="-180" width="480" height="360" fill="#e2d8c0" />
              {[[-120, -90], [110, -100], [-110, 90], [120, 80]].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 1 : -1) * 4})`}>
                  <rect x="-90" y="-62" width="180" height="124" fill="#f8f4ea" stroke="#000" strokeWidth="5" />
                  <path d="M-80,-50 L80,-50 L80,50 L-80,50 Z" fill="none" stroke="#000" strokeWidth="4" />
                  <path d="M0,-36 L0,-10 M-10,-26 L10,-26" stroke="#000" strokeWidth="4" />
                  <path d="M-50,10 L50,10 M-40,26 L40,26" stroke="#6a6270" strokeWidth="5" />
                </g>
              ))}
              <text x="0" y="250" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e2d8c0">Esquelas</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5b. El sillón con dos siluetas de tiza
export const Sillon: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const siluetas = interpolate(g, [1360, 1376], [0, 1], clamp);
  const sienta = interpolate(g, [1424, 1434], [0, 1], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <Lienzo id="sillon8">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1080, 1.12]])}>
          <PapelPintado color="#b8a890" raya="#ae9e86" />
          <rect x="-20" y="1640" width="1120" height="300" fill="#6a5a4a" />
          <g transform="translate(540 1640)">
            <path d="M-300,0 L-300,-700 C-300,-860 300,-860 300,-700 L300,0 Z" fill="#7a2a3a" stroke="#000" strokeWidth="9" />
            <path d="M-380,0 L-380,-420 C-380,-480 -300,-480 -300,-420 L-300,0 Z M380,0 L380,-420 C380,-480 300,-480 300,-420 L300,0 Z" fill="#6a2232" stroke="#000" strokeWidth="8" />
            <rect x="-300" y="-330" width="600" height="160" rx="40" fill="#8a3444" stroke="#000" strokeWidth="7" />
            {[[-1, 0.92], [1, 1]].map(([s, sc], i) => (
              <g key={i} transform={`translate(${s * 100} -330) scale(${sc as number})`} opacity={siluetas} fill="none" stroke="#f2f0f4" strokeWidth="7" strokeDasharray="20 12">
                <circle cx="0" cy="-330" r="60" />
                <path d="M-60,-260 C-100,-200 -100,-80 -80,0 M60,-260 C100,-200 100,-80 80,0 M-60,-240 L-140,-120 M60,-240 L140,-120" />
              </g>
            ))}
          </g>
          {sienta > 0 && (
            <g transform={`translate(540 ${interpolate(sienta, [0, 1], [900, 1480])})`}>
              <EddaCuerpo id="edSi8" brazos="juntas" cierre={0.6} mueca={0.4} />
            </g>
          )}
          {sienta > 0 && <rect x="240" y="1310" width="600" height="160" rx="40" fill="#8a3444" stroke="#000" strokeWidth="7" opacity={sienta >= 1 ? 1 : 0} />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. La foto: la enfermera pide el traslado
export const Foto: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const flash = interpolate(g, [1644, 1646, 1656], [0, 1, 0], clamp);
  const polaroid = interpolate(g, [1660, 1672, 1740, 1750], [0, 1, 1, 0], clamp);
  const triste = g >= 1680;
  const sale = interpolate(g, [1758, 1830], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="foto8">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <PapelPintado color="#b8a890" raya="#ae9e86" />
          <rect x="-20" y="1640" width="1120" height="300" fill="#6a5a4a" />
          <g transform="translate(560 1700) scale(0.85)">
            <Remedios cierre={cierreAuto(frame, 0.5, 3)} mx={-10} />
          </g>
          <g transform="translate(880 1720)">
            <EddaCuerpo id="edFo8" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} />
          </g>
          <g transform={`translate(${interpolate(sale, [0, 1], [200, -300])} 1720) scale(0.95)`}>
            <Enfermera frame={frame} sonrisa={!triste} maleta={sale > 0} camara={sale === 0} />
          </g>
          {polaroid > 0 && (
            <g transform={`translate(540 860) rotate(-5) scale(${polaroid})`}>
              <rect x="-260" y="-300" width="520" height="600" fill="#f8f6f0" stroke="#000" strokeWidth="6" />
              <rect x="-230" y="-270" width="460" height="430" fill="#9a8a70" />
              <g transform="translate(-70 140) scale(0.42)">
                <Remedios cierre={0.5} />
              </g>
              <g transform="translate(110 150) scale(0.48)">
                <EddaCuerpo id="edPol" brazos="juntas" cierre={0.5} />
              </g>
              <text x="0" y="250" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">¡Sonreíd!</text>
            </g>
          )}
        </g>
        <rect width="1080" height="1920" fill="#fff" opacity={flash} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La despedida: "su nieta favorita"
export const Despedida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mira = g >= 2008;
  return (
    <AbsoluteFill>
      <Lienzo id="desp8">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [150, 540, 1050, 1.05], [166, 560, 1100, 1.35], [dur, 560, 1100, 1.4]])}>
          <rect width="1080" height="1920" fill="#6a5a7a" />
          <circle cx="840" cy="320" r="120" fill="#d88a6a" opacity="0.6" />
          <rect x="100" y="400" width="880" height="1250" fill="#d8d0c0" stroke="#000" strokeWidth="8" />
          <rect x="300" y="700" width="480" height="950" fill="#4a3424" stroke="#000" strokeWidth="8" />
          <rect x="-20" y="1640" width="1120" height="300" fill="#4a4a48" />
          <g transform="translate(400 1700)">
            <Remedios cierre={cierreAuto(frame, 0.5, 4)} mx={mira ? 0 : 16} mano />
          </g>
          <g transform="translate(720 1720)">
            <EddaCuerpo id="edDe8" brazos="izquierdo" cierre={cierreAuto(frame, 0.5, 4)} mx={mira ? 0 : -20} rubor={interpolate(g, [1962, 1972], [0, 0.6], clamp)} />
            <Dedo d="M-62,-540 C-90,-470 -110,-420 -125,-370" grosor={20} color={PALETA.ciruela} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

