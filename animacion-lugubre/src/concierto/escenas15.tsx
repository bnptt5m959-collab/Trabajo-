import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
const ROSA = "#f29ac4";

// ---------- Piezas ----------

const Bocadillo: React.FC<{ x: number; y: number; w: number; k: number; children: React.ReactNode; fs?: number; fuente?: string; color?: string }> = ({
  x, y, w, k, children, fs = 36, fuente = fuenteMano, color = "#1b1424",
}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-60" width={w} height="110" rx="24" fill="#f4efe0" stroke="#000" strokeWidth="5" />
      <text y="14" textAnchor="middle" fontFamily={fuente} fontWeight="700" fontSize={fs} fill={color}>{children}</text>
    </g>
  );

const VestidoPrincesa: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <path d="M0,-10 L0,-40" stroke="#6a6a7a" strokeWidth="6" />
    <path d="M-30,-40 C-30,-70 30,-70 30,-40" stroke="#6a6a7a" strokeWidth="6" fill="none" />
    <path d="M-80,0 L80,0 L100,60 L150,340 L-150,340 L-100,60 Z" fill={ROSA} stroke="#000" strokeWidth="6" />
    <text y="190" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="54" fill="#fff" stroke="#d86aa0" strokeWidth="2">Princesa</text>
    {[[-90, 120], [70, 100], [-40, 270], [90, 260], [0, 80], [-110, 300]].map(([x, y], i) => (
      <path key={i} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * Math.abs(Math.sin(frame * 0.2 + i))})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#fff6a8" />
    ))}
  </g>
);

const CartelManson: React.FC<{ mas18?: boolean }> = ({ mas18 = false }) => (
  <g>
    <rect x="-200" y="-280" width="400" height="560" fill="#0b0a10" stroke="#000" strokeWidth="6" />
    <rect x="-184" y="-264" width="368" height="528" fill="none" stroke="#7a1420" strokeWidth="4" />
    <text y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#e9e4d4">MARILYN</text>
    <text y="-80" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#e9e4d4">MANSON</text>
    <text y="0" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#b8b0c4">en concierto</text>
    {mas18 && (
      <g transform="translate(0 140)">
        <circle r="80" fill="#d0142c" stroke="#000" strokeWidth="6" />
        <text y="26" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="74" fill="#fff">+18</text>
      </g>
    )}
  </g>
);

const Portero: React.FC<{ frame: number; mira?: number; brazos?: "abajo" | "arriba" | "papel"; boca?: "linea" | "o" }> = ({ frame, mira = 0, brazos = "abajo", boca = "linea" }) => (
  <g transform="scale(1.25)">
    <Adulto
      id="portero"
      frame={frame}
      ropa="#141218"
      pantalon="#141218"
      piel="#c8a080"
      pelo={<path d="M-105,-30 C-110,-110 110,-110 105,-30 C80,-80 -80,-80 -105,-30 Z" fill="#2a2420" />}
      boca={boca}
      brazos={brazos}
      cierre={0.3}
      extra={
        <g transform={`translate(${-mira * 10} ${mira * 12})`}>
          <rect x="-90" y="-40" width="80" height="50" rx="12" fill="#050507" />
          <rect x="10" y="-40" width="80" height="50" rx="12" fill="#050507" />
          <path d="M-10,-20 L10,-20" stroke="#050507" strokeWidth="8" />
          <path d="M-30,-30 l20,0" stroke="#5a5a6a" strokeWidth="4" />
        </g>
      }
    />
    <text x="0" y="-420" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e9e4d4">SEGURIDAD</text>
  </g>
);

const Pipo: React.FC<{ frame: number; miedo?: number }> = ({ frame, miedo = 0 }) => (
  <g transform={`translate(${miedo > 0 ? Math.sin(frame * 2.5) * 6 * miedo : 0} 0)`}>
    <Adulto
      id="pipo"
      frame={frame}
      ropa="#3a8aca"
      pantalon="#f2c23a"
      piel="#f0cfb2"
      pelo={
        <g>
          {[-1, 1].map((s) => <circle key={s} cx={s * 110} cy="-40" r="56" fill="#f27a2a" stroke="#000" strokeWidth="5" />)}
          <circle cx="0" cy="40" r="20" fill="#e8445a" stroke="#000" strokeWidth="4" />
        </g>
      }
      boca={miedo > 0.5 ? "nervios" : "sonrisa"}
      brazos="papel"
      cierre={miedo > 0.5 ? 0 : undefined}
    />
    {/* guitarra tapando el papel */}
    <g transform="translate(0 -420) rotate(-20)">
      <ellipse cx="0" cy="40" rx="90" ry="80" fill="#c87a3a" stroke="#000" strokeWidth="6" />
      <circle cx="0" cy="30" r="22" fill="#3a2418" />
      <rect x="-12" y="-200" width="24" height="210" fill="#6a4a2a" stroke="#000" strokeWidth="4" />
    </g>
  </g>
);

const Nino: React.FC<{ i: number; frame: number; x: number; y: number; s?: number; boca?: "o" | "linea" | "sonrisa"; brazos?: "abajo" | "arriba" }> = ({ i, frame, x, y, s = 0.5, boca = "sonrisa", brazos = "abajo" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Adulto
      id={`nino15${i}`}
      frame={frame}
      ropa={["#e8445a", "#3a8aca", "#f2c23a", "#9a6aca", "#3aaa6a", "#f27a2a"][i % 6]}
      pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill={["#3a2418", "#c8a050", "#6a3a22", "#1b1424"][i % 4]} stroke="#000" strokeWidth="5" />}
      boca={boca}
      brazos={brazos}
    />
  </g>
);

// ---------- Escenas ----------

// 1. El vestido de Princesa era una broma
export const Broma: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tacha = interpolate(g, [100, 118], [0, 1], clamp);
  const seria = g >= 216;
  return (
    <AbsoluteFill>
      <Lienzo id="broma15">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.08]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(540 520)">
            <VestidoPrincesa frame={frame} />
            {tacha > 0 && <path d={`M-160,0 L${-160 + tacha * 320},340`} stroke="#d0142c" strokeWidth="16" strokeLinecap="round" />}
          </g>
          {g >= 145 && (
            <text x="540" y="460" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#f2d04a" opacity={aparece(g, 145)}>¡Era broma!</text>
          )}
          <g transform="translate(270 1720) scale(1.05)">
            <Mama sonrisa={seria ? 0 : 1} />
          </g>
          <g transform="translate(780 1720)">
            <EddaCuerpo id="edBr15" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={-30} cejas={g >= 270 ? 0.8 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. El regalo: elige concierto. Marilyn Manson. El móvil se apaga.
export const Eleccion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entrada = aparece(g, 330);
  const purpurina = aparece(g, 440) * (g < 545 ? 1 : 0);
  const cartel = aparece(g, 549, 8);
  const movil = g >= 614;
  const apagado = g >= 740;
  return (
    <AbsoluteFill>
      <Lienzo id="eleccion15">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          {entrada > 0 && g < 549 && (
            <g transform={`translate(540 560) rotate(-4) scale(${entrada})`}>
              <rect x="-280" y="-110" width="560" height="220" rx="14" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <path d="M140,-110 L140,110" stroke="#000" strokeWidth="4" strokeDasharray="12 10" />
              <text x="-60" y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">VALE POR</text>
              <text x="-60" y="40" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">un concierto a elegir</text>
              <text x="210" y="14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#7a3a9a">♥</text>
            </g>
          )}
          {purpurina > 0 && (
            <g transform="translate(270 780)" opacity={purpurina}>
              <circle cx="40" cy="200" r="16" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <path d="M-200,0 C-230,-120 -80,-180 0,-150 C100,-200 240,-120 210,0 C250,100 100,160 0,130 C-100,170 -230,110 -200,0 Z" fill="#fde4ef" stroke="#000" strokeWidth="5" />
              {Array.from({ length: 14 }).map((_, i) => (
                <path key={i} transform={`translate(${-150 + (i * 53) % 320} ${-90 + (i * 37) % 180}) scale(${0.6 + 0.5 * Math.abs(Math.sin(frame * 0.3 + i))})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill={["#f29ac4", "#f2d04a", "#7ac6ff"][i % 3]} />
              ))}
            </g>
          )}
          {cartel > 0 && (
            <g transform={`translate(560 640) rotate(3) scale(${cartel * 0.95})`}>
              <CartelManson />
            </g>
          )}
          <g transform="translate(230 1720) scale(1.05)">
            <Mama sonrisa={g < 549 ? 0.6 : 0} susto={g >= 549 && g < 600 ? 0.5 : 0} />
            {movil && (
              <g transform="translate(70 -560)">
                <rect x="-34" y="-60" width="68" height="120" rx="10" fill="#1b1424" stroke="#000" strokeWidth="4" />
                <rect x="-26" y="-50" width="52" height="96" fill={apagado ? "#050507" : "#9ad0f0"} />
                {!apagado && <text y="8" textAnchor="middle" fontSize="30" fill="#1b1424">♪</text>}
                {apagado &&
                  [0, 1, 2].map((i) => (
                    <circle key={i} cx={Math.sin(frame * 0.2 + i) * 10} cy={-80 - ((frame * 2 + i * 25) % 70)} r={10 + i * 3} fill="#8a8a9a" opacity={0.6} />
                  ))}
              </g>
            )}
          </g>
          <g transform="translate(820 1720)">
            <EddaCuerpo id="edEl15" brazos="juntas" cierre={cierreAuto(frame, 0.45, 3)} mx={g >= 614 ? -30 : 0} rubor={cartel > 0 && g < 614 ? 0.4 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. La mochila y el plan
export const Mochila: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const items = [
    { t: 810, n: "velas" },
    { t: 875, n: "tiza" },
    { t: 908, n: "libro" },
  ];
  const plan = aparece(g, 965, 14);
  return (
    <AbsoluteFill>
      <Lienzo id="mochila15">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1000, 1.08]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          {/* mochila */}
          <g transform="translate(300 1650)">
            <path d="M-140,0 L-150,-300 C-150,-380 150,-380 150,-300 L140,0 Z" fill="#1b1424" stroke="#000" strokeWidth="6" />
            <path d="M-100,-180 L100,-180 L100,-60 L-100,-60 Z" fill="#2c1f33" stroke="#000" strokeWidth="5" />
            <path d="M-60,-370 C-60,-430 60,-430 60,-370" stroke="#000" strokeWidth="10" fill="none" />
            <circle r="10" cx="0" cy="-120" fill="#c9b04a" />
          </g>
          {items.map(({ t, n }, i) => {
            const k = aparece(g, t, 12);
            if (k <= 0) return null;
            const x = 300 + (i - 1) * 220;
            const y = 1180 - k * 380 - i * 30;
            return (
              <g key={n} transform={`translate(${x} ${y}) rotate(${(i - 1) * 10})`}>
                {n === "velas" && [-30, 30].map((dx) => (
                  <g key={dx} transform={`translate(${dx} 100) scale(0.6)`}>
                    <Vela luz={0} llama={0} />
                  </g>
                ))}
                {n === "tiza" && <rect x="-60" y="-16" width="120" height="32" rx="8" fill="#f4f2f8" stroke="#000" strokeWidth="4" />}
                {n === "libro" && (
                  <g>
                    <rect x="-90" y="-120" width="180" height="240" fill="#4a1420" stroke="#000" strokeWidth="6" />
                    <text y="-40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="30" fill="#c9b04a">LIBER</text>
                    <text y="0" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="30" fill="#c9b04a">OBSCVRVS</text>
                  </g>
                )}
                <text y="170" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#e9e4d4">{n === "velas" ? "velas negras" : n === "tiza" ? "tiza" : "latín"}</text>
              </g>
            );
          })}
          {plan > 0 && (
            <g transform={`translate(560 500) rotate(-3) scale(${plan})`}>
              <rect x="-330" y="-300" width="660" height="560" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <text y="-230" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="52" fill="#1b1424">PLAN</text>
              <rect x="-250" y="-190" width="500" height="80" fill="#2a2234" stroke="#000" strokeWidth="4" />
              <text y="-140" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#e9e4d4">escenario</text>
              <circle cx="0" cy="30" r="90" fill="none" stroke="#7a1420" strokeWidth="6" />
              {[0, 1, 2, 3, 4].map((i) => (
                <circle key={i} cx={Math.cos((i * 2 * Math.PI) / 5 - Math.PI / 2) * 90} cy={30 + Math.sin((i * 2 * Math.PI) / 5 - Math.PI / 2) * 90} r="12" fill="#1b1424" />
              ))}
              <text x="140" y="40" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">← yo</text>
              {g >= 1078 && <text x="-290" y="180" fontFamily={fuenteMano} fontSize="30" fill="#7a3a9a">algo pequeño</text>}
              {g >= 1110 && <text x="-290" y="225" fontFamily={fuenteMano} fontSize="30" fill="#7a3a9a">íntimo · entre amigos</text>}
            </g>
          )}
          <g transform="translate(820 1720)">
            <EddaCuerpo id="edMo15" brazos="juntas" cierre={cierreAuto(frame, 0.45, 5)} mx={-30} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const Fachada: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#16141c" />
    <rect x="60" y="400" width="960" height="1250" fill="#24202c" stroke="#000" strokeWidth="8" />
    <rect x="460" y="900" width="320" height="750" fill="#050507" stroke="#3a3440" strokeWidth="8" />
    <g transform="translate(250 950) scale(0.62)">
      <CartelManson mas18 />
    </g>
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={120 + i * 120} cy="450" r="12" fill="#d0142c" opacity="0.8" />)}
    <rect x="-20" y="1650" width="1120" height="300" fill="#2a2a30" />
  </g>
);

// 4. El portero: hace falta tener 18. Las ojeras no bastan.
export const PorteroEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mira = interpolate(g, [1298, 1312], [0, 1], clamp);
  const seis = aparece(g, 1400, 8);
  const ojeras = g >= 1474 && g < 1535;
  return (
    <AbsoluteFill>
      <Lienzo id="portero15">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [270, 540, 1050, 1.06], [289, 840, 1180, 1.8], [349, 840, 1180, 1.85], [350, 540, 1050, 1.06], [dur, 540, 1050, 1.08]])}>
          <Fachada />
          <g transform="translate(640 1720)">
            <Portero frame={frame} mira={mira} brazos={g < 1298 ? "papel" : "abajo"} boca={g >= 1548 ? "o" : "linea"} />
          </g>
          <g transform="translate(860 1720) scale(0.85)">
            <EddaCuerpo id="edPo15" brazos={ojeras ? "alfiler" : "juntas"} cierre={ojeras ? 0.3 : cierreAuto(frame, 0.45, 6)} mx={-40} my={-30} />
          </g>
          {seis > 0 && g < 1474 && (
            <g transform={`translate(540 420) scale(${seis})`}>
              <circle r="110" fill="#d0142c" stroke="#000" strokeWidth="8" />
              <text y="36" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="100" fill="#fff">+18</text>
            </g>
          )}
          <Bocadillo x={540} y={420} w={420} k={g >= 1540 ? aparece(g, 1540) : 0}>«No basta.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Fermín, tutor legal: "los tuve una vez, no me gustaron"
export const Tutor: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const habla = (g >= 1640 && g < 1690) || (g >= 1805 && g < 1905) ? Math.abs(Math.sin(frame * 0.5)) : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="tutor15">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Fachada />
          <g transform="translate(820 1720) scale(1.0)">
            <Portero frame={frame} mira={g >= 1715 && g < 1800 ? 0.5 : 0} />
          </g>
          <g transform="translate(250 1720) scale(0.85)">
            <Fermin cierre={cierreAuto(frame, 0.4, 2)} mx={20} habla={habla} brazos="mesa" />
          </g>
          <g transform="translate(480 1720) scale(0.75)">
            <EddaCuerpo id="edTu15" brazos="juntas" cierre={cierreAuto(frame, 0.5, 7)} mx={g >= 1805 ? -30 : 30} />
          </g>
          <Bocadillo x={330} y={420} w={480} k={g >= 1660 && g < 1720 ? aparece(g, 1660) : 0}>«Soy su tutor legal.»</Bocadillo>
          <Bocadillo x={700} y={560} w={440} k={g >= 1720 && g < 1800 ? aparece(g, 1720) : 0}>«¿Tiene dieciocho?»</Bocadillo>
          <Bocadillo x={430} y={420} w={600} k={g >= 1805 ? aparece(g, 1805) : 0} fs={32}>«Los tuve una vez.»</Bocadillo>
          <Bocadillo x={430} y={560} w={500} k={g >= 1876 ? aparece(g, 1876) : 0} fs={32}>«No me gustaron.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Las velas sí, la tiza no
export const Tiza: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const velas = aparece(g, 1998);
  const tiza = aparece(g, 2070);
  return (
    <AbsoluteFill>
      <Lienzo id="tiza15">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.05]])}>
          <rect width="1080" height="1920" fill="#2a2a30" />
          <rect x="140" y="760" width="800" height="440" rx="20" fill="#8a8e96" stroke="#000" strokeWidth="6" />
          <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#e9e4d4">OBJETOS PROHIBIDOS</text>
          <g transform="translate(340 1100) scale(0.8)">
            <g transform="translate(-30 0)"><Vela luz={0} llama={0} /></g>
            <g transform="translate(30 0)"><Vela luz={0} llama={0} /></g>
          </g>
          {velas > 0 && <path transform={`translate(340 860) scale(${velas})`} d="M-50,0 L-15,40 L55,-50" stroke="#2a8a3a" strokeWidth="18" fill="none" strokeLinecap="round" />}
          <rect x="680" y="1010" width="140" height="36" rx="8" fill="#f4f2f8" stroke="#000" strokeWidth="4" />
          {tiza > 0 && (
            <g transform={`translate(750 1028) scale(${tiza})`}>
              <path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#d0142c" strokeWidth="20" strokeLinecap="round" />
            </g>
          )}
          <g transform="translate(540 1720) scale(0.85)">
            <EddaCuerpo id="edTi15" brazos="juntas" cierre={cierreAuto(frame, 0.5, 8)} mx={g >= 2070 ? 30 : -30} my={-20} cejas={g >= 2120 ? 0.6 : 0} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

const EscenarioPipo: React.FC<{ apagado?: number }> = ({ apagado = 0 }) => (
  <g>
    <rect width="1080" height="1920" fill="#fde4ef" />
    {["#e8445a", "#f27a2a", "#f2c23a", "#3aaa6a", "#3a8aca", "#9a6aca"].map((c, i) => (
      <path key={c} d={`M${80 + i * 30},900 A${460 - i * 30},${460 - i * 30} 0 0 1 ${1000 - i * 30},900`} stroke={c} strokeWidth="30" fill="none" />
    ))}
    <rect x="80" y="130" width="920" height="150" rx="30" fill="#fff" stroke="#000" strokeWidth="6" />
    <text x="540" y="190" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="58" fill="#e8445a">PIPO</text>
    <text x="540" y="250" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#3a8aca">y los Amigos del Arcoíris</text>
    <rect x="-20" y="1180" width="1120" height="80" fill="#c87a3a" stroke="#000" strokeWidth="5" />
    <rect x="-20" y="1260" width="1120" height="700" fill="#e6d0c0" />
    {apagado > 0 && <rect width="1080" height="1920" fill="#000" opacity={apagado} />}
  </g>
);

// 7. Pipo y los Amigos del Arcoíris
export const PipoEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="pipo15">
        <g transform={camara(frame, [[0, 540, 1000, 1], [dur, 540, 980, 1.05]])}>
          <EscenarioPipo />
          <g transform={`translate(540 ${1180 - Math.abs(Math.sin(frame * 0.25)) * 20})`}>
            <Pipo frame={frame} />
          </g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${300 + i * 200} ${700 - ((frame * 3 + i * 60) % 200)})`}>
              <path d="M0,0 L0,-50 L26,-42" stroke={["#e8445a", "#3a8aca", "#3aaa6a"][i]} strokeWidth="8" fill="none" />
              <ellipse cx="-8" cy="0" rx="14" ry="10" fill={["#e8445a", "#3a8aca", "#3aaa6a"][i]} />
            </g>
          ))}
          <g transform="translate(860 1760) scale(0.85)">
            <EddaCuerpo id="edPi15" brazos="juntas" cierre={0.55} mx={-30} my={-20} />
          </g>
          <g transform="translate(200 1760) scale(0.95)">
            <Mama sonrisa={1} />
          </g>
          <text x="540" y="1560" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424" opacity={aparece(g, 2300)}>Todas las edades</text>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. El ritual con pintalabios y los niños cantando en latín
export const Ritual: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const circulo = interpolate(g, [2486, 2560], [0, 1], clamp);
  const cantan = g >= 2754;
  const ninos = [0, 1, 2, 3, 4, 5].map((i) => ({ i, k: aparece(g, 2602 + i * 14, 12) }));
  return (
    <AbsoluteFill>
      <Lienzo id="ritual15">
        <g transform={camara(frame, [[0, 540, 1300, 1.1], [dur, 540, 1300, 1.15]])}>
          <EscenarioPipo />
          <g transform="translate(540 1180) scale(0.8)">
            <Pipo frame={frame} miedo={cantan ? 0.4 : 0} />
          </g>
          <ellipse cx="540" cy="1560" rx="400" ry="150" fill="none" stroke="#d0142c" strokeWidth="14" strokeDasharray={2 * Math.PI * 290} strokeDashoffset={2 * Math.PI * 290 * (1 - circulo)} />
          {ninos.map(({ i, k }) =>
            k > 0 ? (
              <g key={i} opacity={k}>
                <Nino i={i} frame={frame} x={260 + i * 112} y={1560 + (i % 2) * 40 + (1 - k) * 60} s={0.42} boca={cantan ? "o" : "sonrisa"} />
              </g>
            ) : null,
          )}
          <g transform="translate(900 1700) scale(0.8)">
            <EddaCuerpo id="edRi15" brazos={g < 2580 ? "alfiler" : "juntas"} cierre={0.55} mx={-30} />
          </g>
          {cantan && (
            <g opacity={aparece(g, 2754)}>
              <text x="540" y="1040" textAnchor="middle" fontFamily={fuenteMano} fontSize={g >= 2830 ? 30 : 38} fill="#4a1420">♪ tenebrae… tenebrae… ♪</text>
              {g >= 2826 && <text x="540" y="1090" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#4a1420">(muy bajito)</text>}
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Se fue la luz
export const Apagon: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const oscuro = interpolate(g, [2948, 2952], [0, 1], clamp);
  const vela = g >= 3005;
  return (
    <AbsoluteFill>
      <Lienzo id="apagon15">
        <g transform={camara(frame, [[0, 540, 1300, 1.1], [dur, 540, 1350, 1.25]])}>
          <EscenarioPipo apagado={oscuro} />
          {oscuro < 1 && (
            <g opacity={1 - oscuro}>
              <g transform="translate(540 1180) scale(0.8)"><Pipo frame={frame} miedo={0.4} /></g>
              {[0, 1, 2, 3, 4, 5].map((i) => <Nino key={i} i={i} frame={frame} x={260 + i * 112} y={1560 + (i % 2) * 40} s={0.42} boca="o" />)}
            </g>
          )}
          {oscuro >= 1 &&
            [0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i}>
                {[-14, 14].map((dx) => (
                  <ellipse key={dx} cx={260 + i * 112 + dx} cy={1560 + (i % 2) * 40 - 310} rx="9" ry={(frame + i * 7) % 70 < 4 ? 1 : 9} fill="#f4efe0" />
                ))}
              </g>
            ))}
          {oscuro >= 1 && (
            <g transform="translate(900 1700) scale(0.8)">
              {vela ? (
                <>
                  <EddaCuerpo id="edAp15" brazos="juntas" cierre={0.55} mx={-30} mueca={g >= 3060 ? 0.5 : 0} />
                  <g transform="translate(0 -300) scale(0.6)"><Vela luz={1} /></g>
                </>
              ) : (
                [-28, 28].map((dx) => <ellipse key={dx} cx={dx} cy="-590" rx="12" ry="12" fill="#f4efe0" />)
              )}
            </g>
          )}
        </g>
        {vela && <rect width="1080" height="1920" fill="#ffcf6b" opacity="0.06" />}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Pipo a oscuras abrazado a su guitarra; los niños encantados
export const Oscuras: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ovacion = g >= 3268;
  return (
    <AbsoluteFill>
      <Lienzo id="oscuras15">
        <g transform={camara(frame, [[0, 540, 1100, 1.15], [dur, 540, 1100, 1.22]])}>
          <EscenarioPipo apagado={0.88} />
          <g transform="translate(540 1320)">
            <Pipo frame={frame} miedo={1} />
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} opacity="0.9">
              <Nino i={i} frame={frame} x={220 + i * 128} y={1700 + (i % 2) * 40 - (ovacion ? Math.abs(Math.sin(frame * 0.4 + i)) * 40 : 0)} s={0.45} boca="sonrisa" brazos={ovacion ? "arriba" : "abajo"} />
            </g>
          ))}
          {ovacion && <text x="540" y="400" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#f2d04a" opacity={aparece(g, 3268)}>¡OTRA! ¡OTRA!</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Tres madres piden el teléfono
export const Madres: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="madres15">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <EscenarioPipo />
          {[0, 1, 2].map((i) => {
            const k = aparece(g, 3386 + i * 8, 10);
            return (
              <g key={i} transform={`translate(${170 + i * 240} ${1720 + (1 - k) * 200})`} opacity={k}>
                <Adulto
                  id={`madre15${i}`}
                  frame={frame}
                  ropa={["#3aaa6a", "#f27a2a", "#9a6aca"][i]}
                  pelo={<path d="M-110,10 C-130,-150 130,-150 110,10 C80,-70 -80,-70 -110,10 Z" fill={["#c8a050", "#3a2418", "#6a3a22"][i]} stroke="#000" strokeWidth="5" />}
                  boca="sonrisa"
                  brazos="papel"
                  extra={null}
                />
                <rect x="-40" y="-560" width="80" height="140" rx="12" fill="#1b1424" stroke="#000" strokeWidth="4" />
                <rect x="-30" y="-548" width="60" height="110" fill="#9ad0f0" />
              </g>
            );
          })}
          <g transform="translate(910 1720) scale(0.8)">
            <EddaCuerpo id="edMa15" brazos="juntas" cierre={cierreAuto(frame, 0.55, 9)} mx={-40} />
          </g>
          <text x="540" y="640" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#1b1424" opacity={aparece(g, 3430)}>Animación de cumpleaños</text>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. "El año que viene elige ella"
export const EligeElla: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const folleto = aparece(g, 3540);
  const rayo = interpolate(g, [3615, 3619, 3627], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="elige15">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.08]])}>
          <PapelPintado />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          {folleto > 0 && (
            <g transform={`translate(380 620) rotate(-5) scale(${folleto})`}>
              <rect x="-220" y="-260" width="440" height="520" fill={ROSA} stroke="#000" strokeWidth="6" />
              <text y="-160" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#fff">GRAN GIRA</text>
              <text y="-90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#fff">PURPURINA</text>
              {[0, 1, 2].map((i) => <path key={i} transform={`translate(${-100 + i * 100} 40)`} d="M0,30 C-40,0 -26,-40 0,-14 C26,-40 40,0 0,30 Z" fill="#fff" />)}
              <text y="200" textAnchor="middle" fontFamily={fuenteMano} fontSize="32" fill="#fff">¡con unicornios!</text>
            </g>
          )}
          <g transform="translate(270 1720) scale(1.05)">
            <Mama sonrisa={1} />
          </g>
          <g transform="translate(790 1720)">
            <EddaCuerpo id="edEe15" brazos="juntas" cierre={g >= 3615 ? 0 : cierreAuto(frame, 0.5, 2)} mx={-30} cejas={g >= 3615 ? 1 : 0} />
          </g>
        </g>
        <rect width="1080" height="1920" fill="#fff" opacity={rayo * 0.7} />
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 13. Lunes tampoco tiene dieciocho. Eso creo.
export const LunesEdad: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const duda = aparece(g, 3800);
  return (
    <AbsoluteFill>
      <Lienzo id="lunes15">
        <g transform={camara(frame, [[0, 540, 1000, 1.5], [dur, 540, 1000, 1.65]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <g transform="translate(540 1080) scale(1.1)">
            <CajaLunes abierta />
          </g>
          {g >= 3730 && g < 3800 && (
            <g transform="translate(540 760)" opacity={aparece(g, 3730)}>
              <circle r="70" fill="none" stroke="#d0142c" strokeWidth="10" />
              <text y="24" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#d0142c">−18</text>
            </g>
          )}
          {duda > 0 && (
            <text x="540" y="800" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="140" fill="#e9e4d4" opacity={duda}>?</text>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
