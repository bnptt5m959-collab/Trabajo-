import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
const VERDE = "#7aaa3a";
const MORADO = "#7a2a8a";

// ---------- Piezas ----------

const Bocadillo: React.FC<{ x: number; y: number; w: number; k: number; children: React.ReactNode; fs?: number }> = ({ x, y, w, k, children, fs = 36 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-60" width={w} height="110" rx="24" fill="#f4efe0" stroke="#000" strokeWidth="5" />
      <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill="#1b1424">{children}</text>
    </g>
  );

const Cocina: React.FC = () => (
  <g>
    <PapelPintado />
    <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
  </g>
);

const Mesa: React.FC<{ y?: number }> = ({ y = 1380 }) => (
  <g>
    <rect x="60" y={y} width="960" height="40" fill="#4a2e22" stroke="#000" strokeWidth="5" />
    <rect x="40" y={y - 10} width="1000" height="24" fill="#e9e4d4" stroke="#000" strokeWidth="4" />
    <path d={`M120,${y + 40} L120,1650 M960,${y + 40} L960,1650`} stroke="#3a2418" strokeWidth="18" />
  </g>
);

const Plato: React.FC<{ x: number; y: number; color: string; tipo?: "crema" | "grano" | "batido" | "lentejas"; ojos?: number; s?: number }> = ({ x, y, color, tipo = "crema", ojos = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {tipo === "batido" ? (
      <g>
        <path d="M-50,-140 L50,-140 L40,20 L-40,20 Z" fill="#dfe8f0" opacity="0.6" stroke="#000" strokeWidth="5" />
        <path d="M-46,-110 L46,-110 L40,20 L-40,20 Z" fill={color} stroke="#000" strokeWidth="4" />
        <path d="M20,-140 L50,-200" stroke="#e8445a" strokeWidth="8" />
      </g>
    ) : (
      <g>
        <ellipse cx="0" cy="0" rx="130" ry="44" fill="#f4efe0" stroke="#000" strokeWidth="5" />
        <ellipse cx="0" cy="-6" rx="90" ry="26" fill={color} stroke="#000" strokeWidth="3" />
        {(tipo === "grano" || tipo === "lentejas") &&
          Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-70 + ((i * 37) % 140)} cy={-14 + ((i * 13) % 20)} r={tipo === "lentejas" ? 7 : 4} fill="#000" opacity="0.25" />)}
      </g>
    )}
    {ojos > 0 &&
      [-28, 28].map((dx) => (
        <g key={dx}>
          <circle cx={dx} cy="-12" r={14 * ojos} fill="#fff" stroke="#000" strokeWidth="3" />
          <circle cx={dx + 3} cy="-8" r={6 * ojos} fill="#000" />
        </g>
      ))}
  </g>
);

const Croqueta: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <ellipse rx="40" ry="22" fill="#c8862a" stroke="#000" strokeWidth="4" />
    {[-20, 0, 20].map((d) => <circle key={d} cx={d} cy={-4} r="3" fill="#8a5a1a" />)}
  </g>
);

const Col: React.FC<{ partida?: number; s?: number }> = ({ partida = 0, s = 1 }) => (
  <g transform={`scale(${s})`}>
    {partida === 0 ? (
      <g>
        <circle r="120" fill="#5a2a6a" stroke="#000" strokeWidth="6" />
        {[-60, 0, 60].map((d) => <path key={d} d={`M${d},-110 C${d + 40},-40 ${d + 30},40 ${d},110`} stroke="#3a1a4a" strokeWidth="5" fill="none" />)}
      </g>
    ) : (
      [-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * partida * 90} 0)`}>
          <path d={k < 0 ? "M0,-120 A120,120 0 0 0 0,120 Z" : "M0,-120 A120,120 0 0 1 0,120 Z"} fill="#5a2a6a" stroke="#000" strokeWidth="6" />
          <path d={k < 0 ? "M-8,-110 A110,110 0 0 0 -8,110 Z" : "M8,-110 A110,110 0 0 1 8,110 Z"} fill="#b06ac8" />
          {[30, 60, 90].map((r) => <path key={r} d={k < 0 ? `M-8,${-r} A${r},${r} 0 0 0 -8,${r}` : `M8,${-r} A${r},${r} 0 0 1 8,${r}`} stroke="#f4e4f8" strokeWidth="6" fill="none" />)}
        </g>
      ))
    )}
  </g>
);

// ---------- Escenas ----------

// 1. Mamá ha leído en internet que hay que comer sano
export const Internet: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const verde = interpolate(g, [170, 200], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="internet18">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cocina />
          <rect width="1080" height="1920" fill={VERDE} opacity={verde * 0.35} />
          <g transform="translate(540 600)">
            <rect x="-260" y="-340" width="520" height="680" rx="40" fill="#1b1424" stroke="#000" strokeWidth="8" />
            <rect x="-230" y="-300" width="460" height="600" fill="#f4efe0" />
            <text y="-220" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill={VERDE}>COME SANO</text>
            <text y="-160" textAnchor="middle" fontFamily={fuenteMano} fontSize="24" fill="#1b1424">¡10 trucos que cambiarán</text>
            <text y="-120" textAnchor="middle" fontFamily={fuenteMano} fontSize="24" fill="#1b1424">tu vida!</text>
            {[0, 1, 2].map((i) => <circle key={i} cx={-120 + i * 120} cy="20" r="50" fill={VERDE} stroke="#000" strokeWidth="4" />)}
            {[0, 1, 2, 3].map((i) => <rect key={i} x="-180" y={120 + i * 40} width={360 - i * 60} height="14" fill="#c8c0a8" />)}
          </g>
          <g transform="translate(250 1720) scale(1.05)"><Mama sonrisa={1} /></g>
          <g transform="translate(780 1720)">
            <EddaCuerpo id="edIn18" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={-30} cejas={verde > 0.5 ? 0.5 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Desayuno, comida, cena: todo verde
export const Menu: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const items = [
    { t: 245, label: "Desayuno", tipo: "batido" as const },
    { t: 343, label: "Comida", tipo: "crema" as const },
    { t: 430, label: "Cena", tipo: "grano" as const },
  ];
  return (
    <AbsoluteFill>
      <Lienzo id="menu18">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <rect width="1080" height="1920" fill="#e8e4d0" />
          <rect x="120" y="200" width="840" height="1500" fill="#f4efe0" stroke="#000" strokeWidth="6" />
          <text x="540" y="330" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill={VERDE}>MENÚ SANO</text>
          {items.map(({ t, label, tipo }, i) => {
            const k = aparece(g, t, 12);
            if (k <= 0) return null;
            return (
              <g key={label} transform={`translate(0 ${500 + i * 400})`} opacity={k}>
                <text x="200" y="20" fontFamily={fuenteMano} fontSize="44" fill="#1b1424">{label}:</text>
                <Plato x={720} y={20} color={VERDE} tipo={tipo} s={k} />
                {i === 2 && g >= 509 && <text x="720" y="110" textAnchor="middle" fontFamily={fuenteMano} fontSize="32" fill="#1b1424" opacity={aparece(g, 509)}>«quinoa»</text>}
              </g>
            );
          })}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. La quinoa no existe
export const Quinoa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const invento = aparece(g, 640);
  return (
    <AbsoluteFill>
      <Lienzo id="quinoa18">
        <g transform={camara(frame, [[0, 540, 1100, 1.15], [dur, 540, 1100, 1.22]])}>
          <Cocina />
          <g transform="translate(540 1720) scale(0.95)">
            <EddaCuerpo id="edQu18" brazos="juntas" cierre={0.5} mx={0} my={30} cejas={g >= 560 ? 0.6 : 0} />
          </g>
          <Mesa />
          <Plato x={540} y={1360} color={VERDE} tipo="grano" />
          {g >= 590 && g < 640 && <text x="540" y="760" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="140" fill="#e9e4d4" opacity={aparece(g, 590)}>?</text>}
          {invento > 0 && (
            <g transform={`translate(540 720) rotate(-4) scale(${invento})`}>
              <rect x="-280" y="-110" width="560" height="220" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <text y="-30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill={VERDE}>QUINOA ™</text>
              <text y="30" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">para que los adultos</text>
              <text y="70" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">se sientan mejor</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Fermín y sus urgencias con olor a croquetas
export const Urgencias: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sale1 = interpolate(g, [860, 900], [0, 1], { ...clamp, easing: (t) => t * t });
  const dias = g >= 935 && g < 1076;
  const vuelve = g >= 1076;
  return (
    <AbsoluteFill>
      <Lienzo id="urgencias18">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cocina />
          <Mesa />
          <Plato x={260} y={1360} color={VERDE} />
          <Plato x={540} y={1360} color={VERDE} />
          <Plato x={820} y={1360} color={VERDE} />
          <g transform="translate(260 1720) scale(0.95)"><Mama sonrisa={1} /></g>
          <g transform="translate(540 1720) scale(0.85)">
            <EddaCuerpo id="edUr18" brazos="juntas" cierre={cierreAuto(frame, 0.5, 3)} mx={vuelve ? 30 : 30} />
          </g>
          {(sale1 < 1 || vuelve) && (
            <g transform={`translate(${vuelve ? 820 : 820 + sale1 * 500} 1720) scale(0.85)`}>
              <Fermin cierre={0.35} mx={-20} brazos="mesa" habla={g >= 758 && g < 800 ? Math.abs(Math.sin(frame * 0.5)) : 0} />
              {vuelve && [0, 1, 2].map((i) => (
                <path key={i} d={`M${-60 + i * 60},${-1100 - ((frame * 2 + i * 30) % 120)} c20,-20 -20,-40 0,-60`} stroke="#c8862a" strokeWidth="6" fill="none" opacity="0.8" />
              ))}
            </g>
          )}
          <Bocadillo x={700} y={600} w={340} k={g >= 758 && g < 825 ? aparece(g, 758) : 0}>«¡Delicioso!»</Bocadillo>
          <Bocadillo x={680} y={600} w={540} fs={30} k={g >= 825 && g < 900 ? aparece(g, 825) : 0}>«¡Urgencia en la funeraria!»</Bocadillo>
          {dias && (
            <g transform="translate(820 620)" opacity={aparece(g, 935)}>
              <rect x="-170" y="-150" width="340" height="300" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <rect x="-170" y="-150" width="340" height="60" fill="#7a1420" />
              {[0, 1, 2].map((i) => <path key={i} transform={`translate(${-90 + i * 90} 20)`} d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="#d0142c" strokeWidth="10" />)}
              <text y="110" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">13:00 · 13:00 · 13:00</text>
            </g>
          )}
          {vuelve && (
            <>
              <Croqueta x={760} y={1080} r={-20} />
              <Croqueta x={880} y={1140} r={30} />
              <text x="820" y="560" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#c8862a" opacity={aparece(g, 1090)}>~ croquetas ~</text>
            </>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. La col lombarda: una verdura que me entiende
export const ColLombarda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corte = interpolate(g, [1250, 1262], [0, 1], clamp);
  const tiembla = g >= 1378 && g < 1460 ? Math.sin(frame * 2.5) * 6 : 0;
  const ama = g >= 1477;
  return (
    <AbsoluteFill>
      <Lienzo id="col18">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [90, 540, 1050, 1.05], [96, 540, 900, 1.35], [dur, 540, 900, 1.4]])}>
          <Cocina />
          <rect x="140" y="1000" width="800" height="60" fill="#8a6a4a" stroke="#000" strokeWidth="5" />
          <g transform={`translate(${540 + tiembla} 860)`}>
            <Col partida={corte} s={1.2} />
          </g>
          {corte > 0 && corte < 1 && <path d="M540,600 L540,1000" stroke="#e9e4d4" strokeWidth="6" opacity={1 - corte} />}
          {ama && [0, 1, 2].map((i) => (
            <path key={i} transform={`translate(${380 + i * 160} ${640 - ((frame * 2 + i * 30) % 120)}) scale(1.4)`} d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14 Z" fill="#b06ac8" />
          ))}
          <g transform="translate(540 1720) scale(0.85)">
            <EddaCuerpo id="edCo18" brazos="juntas" cierre={g >= 1306 ? 0.25 : 0.5} mx={0} my={30} rubor={ama ? 0.6 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. La olla morada: arroz, macarrones, huevos, pollo, zapatillas
export const Olla: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const agua = interpolateColors(interpolate(g, [1630, 1670], [0, 1], clamp), [0, 1], ["#9ac8e8", MORADO]);
  const cosas = [
    { t: 1836, n: "arroz" },
    { t: 1879, n: "macarrones" },
    { t: 1931, n: "huevos" },
    { t: 1981, n: "pollo" },
    { t: 2036, n: "zapatillas" },
  ];
  const puestas = g >= 2119;
  return (
    <AbsoluteFill>
      <Lienzo id="olla18">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 540, 1000, 1.05]])}>
          <Cocina />
          {/* fuego y olla */}
          <rect x="240" y="1240" width="600" height="60" fill="#2a2a30" stroke="#000" strokeWidth="5" />
          {[-1, 0, 1].map((k) => <path key={k} transform={`translate(${540 + k * 120} 1240)`} d={`M-20,0 C-20,-30 0,-${40 + Math.sin(frame + k) * 10} 0,-50 C0,-30 20,-30 20,0 Z`} fill="#3a8aca" />)}
          <g transform="translate(540 1000)">
            <path d="M-260,-160 L260,-160 L230,200 L-230,200 Z" fill="#8a8e96" stroke="#000" strokeWidth="8" />
            <ellipse cx="0" cy="-160" rx="260" ry="50" fill={agua} stroke="#000" strokeWidth="6" />
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={-160 + i * 100} cy={-170 - ((frame * 3 + i * 17) % 60)} r={10 + (i % 2) * 6} fill={agua} opacity={0.7} />
            ))}
            <rect x="-310" y="-130" width="60" height="30" rx="10" fill="#2a2a30" />
            <rect x="250" y="-130" width="60" height="30" rx="10" fill="#2a2a30" />
          </g>
          {/* lo que sale morado */}
          {cosas.map(({ t, n }, i) => {
            const k = aparece(g, t, 12);
            if (k <= 0) return null;
            const x = 140 + i * 200;
            return (
              <g key={n} transform={`translate(${x} ${560 - (1 - k) * 200})`} opacity={k}>
                {n === "arroz" && <ellipse rx="70" ry="44" fill="#b06ac8" stroke="#000" strokeWidth="4" />}
                {n === "macarrones" && [0, 1, 2].map((j) => <path key={j} d={`M${-40 + j * 30},-20 c20,-20 40,0 20,30`} stroke={MORADO} strokeWidth="16" fill="none" strokeLinecap="round" />)}
                {n === "huevos" && [-20, 20].map((dx) => <ellipse key={dx} cx={dx} cy="0" rx="26" ry="34" fill="#b06ac8" stroke="#000" strokeWidth="4" />)}
                {n === "pollo" && <path d="M-50,10 C-60,-40 20,-60 50,-20 L80,-40 L90,-20 L70,0 C60,40 -40,50 -50,10 Z" fill="#9a4ab0" stroke="#000" strokeWidth="4" />}
                {n === "zapatillas" && <path d="M-70,20 L-70,-20 C-40,-40 0,-30 10,-10 L70,0 C80,10 80,20 70,20 Z" fill={MORADO} stroke="#000" strokeWidth="4" />}
                <text y="90" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#e9e4d4">{n}</text>
              </g>
            );
          })}
          <g transform="translate(900 1720) scale(0.8)">
            <EddaCuerpo id="edOl18" brazos="juntas" cierre={0.5} mx={-30} />
            {puestas && [-34, 34].map((x) => <path key={x} transform={`translate(${x} 0)`} d="M-22,0 L-22,-40 L18,-40 C30,-40 46,-24 46,-8 L46,0 Z" fill={MORADO} stroke="#000" strokeWidth="4" />)}
          </g>
          {puestas && <text x="880" y="1100" textAnchor="middle" fontFamily={fuenteMano} fontSize="36" fill="#e9e4d4" opacity={aparece(g, 2119)}>ahora sí</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Toda la comida es morada: mamá teme la nevera, Fermín feliz
export const Morado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const nevera = interpolate(g, [2265, 2285], [0, 1], clamp);
  const fermin = g >= 2364;
  return (
    <AbsoluteFill>
      <Lienzo id="morado18">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cocina />
          {/* nevera */}
          <g transform="translate(200 1650)">
            <rect x="-150" y="-900" width="300" height="900" rx="20" fill="#dfe4ea" stroke="#000" strokeWidth="6" />
            {nevera > 0 && <rect x="-130" y="-880" width="260" height="860" fill={MORADO} opacity={nevera * 0.9} />}
            {nevera > 0 && [0, 1, 2].map((i) => <Plato key={i} x={0} y={-700 + i * 260} color="#b06ac8" s={0.6} ojos={nevera} />)}
            <rect x={-150 - nevera * 260} y="-900" width={300 - nevera * 40} height="900" rx="20" fill="#eef2f6" stroke="#000" strokeWidth="6" opacity={nevera > 0.95 ? 0.4 : 1} />
          </g>
          <Mesa y={1420} />
          <Plato x={560} y={1400} color={MORADO} />
          <Plato x={860} y={1400} color={MORADO} tipo="grano" />
          <g transform="translate(450 1720) scale(0.95)"><Mama susto={nevera} /></g>
          {fermin && (
            <g transform="translate(860 1720) scale(0.85)">
              <Fermin cierre={0.3} mx={-20} brazos="mesa" habla={Math.abs(Math.sin(frame * 0.3)) * 0.5} />
              {[0, 1].map((i) => <path key={i} transform={`translate(${-60 + i * 120} -1120) scale(1.2)`} d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14 Z" fill="#e8445a" opacity={aparece(g, 2380 + i * 10)} />)}
            </g>
          )}
          {g >= 2508 && <text x="860" y="560" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={aparece(g, 2508)}>urgencias: 0</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Mamá deja la dieta: lentejas marrones. Las echo de menos.
export const Lentejas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mira = aparece(g, 2722);
  const lentejas = g >= 2783;
  const recuerdo = aparece(g, 2921);
  return (
    <AbsoluteFill>
      <Lienzo id="lentejas18">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [165, 540, 1050, 1.04], [172, 540, 1300, 1.9], [233, 540, 1300, 1.95], [234, 540, 1050, 1.04], [dur, 540, 1050, 1.06]])}>
          <Cocina />
          <Mesa />
          {!lentejas ? (
            <Plato x={540} y={1360} color={MORADO} ojos={mira} />
          ) : (
            <Plato x={540} y={1360} color="#8a5a2a" tipo="lentejas" />
          )}
          {g < 2722 && (
            <g transform="translate(540 600)" opacity={aparece(g, 2580)}>
              <rect x="-200" y="-70" width="400" height="140" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill={VERDE}>DIETA</text>
              <path d="M-180,40 L180,-40" stroke="#d0142c" strokeWidth="12" opacity={aparece(g, 2600)} />
            </g>
          )}
          <g transform="translate(220 1720) scale(1.05)"><Mama sonrisa={lentejas ? 1 : 0} niega={g >= 2632 && g < 2700 ? Math.sin(frame * 0.4) : 0} /></g>
          <g transform="translate(830 1720)">
            <EddaCuerpo id="edLe18" brazos="juntas" cierre={recuerdo > 0 ? 0.6 : cierreAuto(frame, 0.5, 4)} mx={-30} my={20} />
          </g>
          {recuerdo > 0 && (
            <g transform={`translate(780 640) scale(${recuerdo})`}>
              <circle cx="20" cy="230" r="18" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <circle cx="40" cy="290" r="10" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <path d="M-220,0 C-250,-120 -100,-170 0,-140 C100,-180 250,-110 220,0 C250,110 100,170 0,140 C-100,170 -250,110 -220,0 Z" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <Plato x={0} y={0} color={MORADO} s={1.1} />
              <path transform="translate(140 -80) scale(1.4)" d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14 Z" fill="#b06ac8" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Lunes no come nada y está estupendo
export const LunesDieta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const platos = aparece(g, 3090);
  const brilla = aparece(g, 3267);
  return (
    <AbsoluteFill>
      <Lienzo id="lunes18">
        <g transform={camara(frame, [[0, 540, 1000, 1.5], [dur, 540, 1000, 1.65]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <g transform="translate(540 1080) scale(1.1)"><CajaLunes abierta /></g>
          {platos > 0 && g < 3267 && (
            <g opacity={platos}>
              <Plato x={330} y={800} color={VERDE} s={0.6} />
              <Plato x={750} y={800} color={MORADO} s={0.6} />
              {[330, 750].map((x) => <path key={x} transform={`translate(${x} 790)`} d="M-60,-40 L60,40 M60,-40 L-60,40" stroke="#d0142c" strokeWidth="12" />)}
            </g>
          )}
          {brilla > 0 && [[380, 900], [700, 880], [540, 780], [620, 1180]].map(([x, y], i) => (
            <path key={i} transform={`translate(${x} ${y}) scale(${brilla * (0.8 + 0.4 * Math.abs(Math.sin(frame * 0.3 + i)))})`} d="M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6 Z" fill="#fff6a8" />
          ))}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
