import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PapelPintado, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";

const sale = (t: number) => 1 - (1 - t) ** 3;
const aparece = (g: number, a: number, d = 10) => interpolate(g, [a, a + d], [0, 1], { ...clamp, easing: sale });
const PASTEL = "#f7b6d2";
const MENTA = "#bfe8d8";

// ---------- Piezas ----------

const Bocadillo: React.FC<{ x: number; y: number; w: number; k: number; children: React.ReactNode; fs?: number }> = ({ x, y, w, k, children, fs = 36 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-60" width={w} height="110" rx="24" fill="#f4efe0" stroke="#000" strokeWidth="5" />
      <text y="14" textAnchor="middle" fontFamily={fuenteMano} fontSize={fs} fill="#1b1424">{children}</text>
    </g>
  );

type Boca = "o" | "linea" | "sonrisa" | "nervios";

const Celeste: React.FC<{ frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel"; negro?: boolean; mascarilla?: boolean; brillo?: boolean; cierre?: number }> = ({
  frame, boca = "sonrisa", brazos = "abajo", negro = false, mascarilla = false, brillo = false, cierre,
}) => (
  <Adulto id="celeste20" frame={frame} ropa={negro ? "#1b1424" : PASTEL} pantalon={negro ? "#1b1424" : "#f4efe0"} piel={mascarilla ? "#9adf8a" : "#f6dcc8"} boca={boca} brazos={brazos} cierre={cierre}
    pelo={
      <g>
        <path d="M-105,-20 C-145,60 -145,160 -125,240 L-85,225 C-100,140 -98,60 -92,0 Z M105,-20 C145,60 145,160 125,240 L85,225 C100,140 98,60 92,0 Z" fill="#f2d890" stroke="#000" strokeWidth="5" />
        <path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-90 -70,-90 -105,-20 Z" fill="#f2d890" stroke="#000" strokeWidth="5" />
        <path d="M-40,-110 L-60,-150 L-20,-130 Z M40,-110 L60,-150 L20,-130 Z" fill={negro ? "#1b1424" : "#f27aa8"} stroke="#000" strokeWidth="3" />
      </g>
    }
    extra={
      <g>
        {[-50, 50].map((x) => <circle key={x} cx={x} cy="36" r="14" fill="#f29ab8" opacity={mascarilla ? 0 : 0.7} />)}
        {brillo && [[-60, 10], [60, 10], [0, -60]].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * Math.abs(Math.sin(frame * 0.3 + i))})`} d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5 Z" fill="#fff6a8" />
        ))}
      </g>
    }
  />
);

const Movil: React.FC<{ children: React.ReactNode; w?: number; h?: number }> = ({ children, w = 520, h = 900 }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="50" fill="#1b1424" stroke="#000" strokeWidth="8" />
    <rect x={-w / 2 + 24} y={-h / 2 + 40} width={w - 48} height={h - 80} rx="20" fill="#fdf6fa" />
    <g>{children}</g>
  </g>
);

const AroLuz: React.FC<{ on?: boolean }> = ({ on = true }) => (
  <g>
    <circle r="110" fill="none" stroke={on ? "#fff6e0" : "#8a8a94"} strokeWidth="26" />
    <circle r="110" fill="none" stroke="#000" strokeWidth="3" />
    <path d="M0,110 L0,560 M-80,560 L0,480 L80,560" stroke="#2a2a30" strokeWidth="10" fill="none" />
  </g>
);

const Maleta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-70" y="-180" width="140" height="180" rx="20" fill={PASTEL} stroke="#000" strokeWidth="5" />
    <path d="M-30,-180 L-30,-220 L30,-220 L30,-180" stroke="#000" strokeWidth="6" fill="none" />
    <path transform="translate(0 -90)" d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14 Z" fill="#fff" />
  </g>
);

const Habitacion: React.FC = () => (
  <g>
    <PapelPintado />
    <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
  </g>
);

const Corazon: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e8445a" }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14 Z" fill={c} />
);

// ---------- Escenas ----------

// 1. Mi prima Celeste: 17 años, 900 mil seguidores
export const Prima: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const iconos = [
    { t: 360, n: "desayunos" },
    { t: 410, n: "rutinas" },
    { t: 451, n: "sonreír" },
  ];
  return (
    <AbsoluteFill>
      <Lienzo id="prima20" fondo={PASTEL}>
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <rect width="1080" height="1920" fill={MENTA} />
          <g transform="translate(540 900)">
            <Movil w={720} h={1380}>
              <circle cx="0" cy="-460" r="120" fill={PASTEL} stroke="#000" strokeWidth="5" />
              <g transform="translate(0 -360) scale(0.28)"><Celeste frame={frame} /></g>
              <text y="-280" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">@celeste.bonita</text>
              <text y="-210" textAnchor="middle" fontFamily={fuenteMano} fontSize="32" fill="#1b1424" opacity={aparece(g, 156)}>17 años</text>
              {g >= 208 && (
                <g transform="translate(0 -110)" opacity={aparece(g, 208)}>
                  <text textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="76" fill="#e8447a">{Math.round(interpolate(g, [208, 235], [0, 900], clamp))}K</text>
                  <text y="44" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">seguidores</text>
                </g>
              )}
              {iconos.map(({ t, n }, i) => {
                const k = aparece(g, t, 12);
                if (k <= 0) return null;
                return (
                  <g key={n} transform={`translate(${-220 + i * 220} 220) scale(${k})`}>
                    <rect x="-95" y="-120" width="190" height="240" rx="16" fill={[PASTEL, MENTA, "#fdf0b8"][i]} stroke="#000" strokeWidth="4" />
                    {i === 0 && <g><ellipse cy="10" rx="60" ry="22" fill="#fff" stroke="#000" strokeWidth="3" /><circle cy="0" r="24" fill="#f2c23a" /></g>}
                    {i === 1 && <g><circle r="44" fill="#fff" stroke="#000" strokeWidth="3" /><path d="M0,0 L0,-30 M0,0 L20,10" stroke="#000" strokeWidth="5" /></g>}
                    {i === 2 && <path d="M-50,-10 Q0,60 50,-10" stroke="#000" strokeWidth="8" fill="none" />}
                    <text y="100" textAnchor="middle" fontFamily={fuenteMano} fontSize="22" fill="#1b1424">{n}</text>
                  </g>
                );
              })}
            </Movil>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Llega con tres maletas rosas y un aro de luz: "Qué casa tan vintage"
export const Llegada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const entra = interpolate(g, [485, 540], [1300, 760], { ...clamp, easing: sale });
  const mama = g >= 721;
  const fermin = g >= 815;
  const anio = aparece(g, 874);
  return (
    <AbsoluteFill>
      <Lienzo id="llegada20">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Habitacion />
          {anio > 0 && (
            <g transform={`translate(540 380) rotate(-3) scale(${anio})`}>
              <rect x="-180" y="-60" width="360" height="110" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="18" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">desde 1923</text>
              <path d="M0,50 L0,140" stroke="#f4efe0" strokeWidth="5" />
            </g>
          )}
          <g transform={`translate(${entra} 0)`}>
            <Maleta x={120} y={1680} />
            <Maleta x={260} y={1680} s={0.9} />
            <Maleta x={180} y={1500} s={0.8} />
            <g transform="translate(-120 1080) scale(0.9)"><AroLuz /></g>
            <g transform="translate(0 1720)"><Celeste frame={frame} boca={g >= 663 && g < 720 ? "o" : "sonrisa"} brazos={g >= 663 && g < 720 ? "arriba" : "abajo"} /></g>
          </g>
          <g transform="translate(180 1720) scale(1.0)"><Mama sonrisa={mama ? 1 : 0.3} /></g>
          {mama && <Corazon x={180} y={940} s={2} />}
          {fermin && (
            <g transform="translate(400 1720) scale(0.85)">
              <Fermin cierre={0.3} mx={20} brazos="mesa" />
              <Corazon x={0} y={-1150} s={2.4} />
            </g>
          )}
          <Bocadillo x={720} y={620} w={520} k={g >= 663 && g < 815 ? aparece(g, 663) : 0}>«¡Qué casa tan vintage!»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Rutina de mañana: Celeste vs Edda frente al espejo
export const Rutina: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mascarilla = g >= 1175 && g < 1290;
  const zumo = g >= 1237 && g < 1294;
  const espejoC = g >= 1294 && g < 1384;
  const edda = g >= 1384;
  const asiente = g >= 1460 ? Math.sin(frame * 0.4) * 10 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="rutina20">
        {!edda ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <rect width="1080" height="1920" fill={MENTA} />
            <rect x="-20" y="1650" width="1120" height="300" fill="#f4e6ee" />
            <g transform="translate(860 300)">
              <circle r="90" fill="#fff" stroke="#000" strokeWidth="6" />
              <path d="M0,0 L0,60 M0,0 L-40,-10" stroke="#000" strokeWidth="8" strokeLinecap="round" />
              <text y="140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#1b1424">6:30</text>
            </g>
            <g transform="translate(160 1060) scale(0.9)"><AroLuz /></g>
            {espejoC && (
              <g transform="translate(800 1000)">
                <ellipse rx="170" ry="240" fill="#dfeef6" stroke="#e8c25a" strokeWidth="14" />
                {[0, 1, 2].map((i) => <Corazon key={i} x={-60 + i * 60} y={-60 - ((frame * 2 + i * 20) % 80)} s={1.6} c="#f27aa8" />)}
              </g>
            )}
            <g transform="translate(480 1720)">
              <Celeste frame={frame} mascarilla={mascarilla} brazos={zumo ? "papel" : "abajo"} boca={espejoC ? "o" : "sonrisa"} cierre={mascarilla ? 0.8 : undefined} />
            </g>
            {zumo && (
              <g transform="translate(480 1240)">
                <path d="M-40,-80 L40,-80 L30,60 L-30,60 Z" fill="#9adf8a" stroke="#000" strokeWidth="5" />
                <path d="M10,-80 L40,-140" stroke="#e8445a" strokeWidth="8" />
              </g>
            )}
            {espejoC && <Bocadillo x={540} y={560} w={420} k={aparece(g, 1300)}>«¡Eres preciosa!»</Bocadillo>}
          </g>
        ) : (
          <g>
            <PapelPintado />
            <g transform="translate(540 960)">
              <ellipse rx="400" ry="560" fill="#2a2234" stroke="#6a5a4a" strokeWidth="20" />
              <g transform={`translate(0 ${asiente}) translate(${-960 * 0.9} ${-430 * 0.9 - 60}) scale(0.9)`}>
                <EddaCabeza id="edRuC20" cierre={0.5} mx={0} />
              </g>
            </g>
            {g >= 1460 && <text x="540" y="1640" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={aparece(g, 1460)}>(de acuerdo)</text>}
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Comentarios: 12 para ella, 3.000 para mí
export const Comentarios: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const suya = aparece(g, 1572);
  const mia = g >= 1655 ? Math.round(interpolate(g, [1655, 1690], [0, 3000], clamp)) : 0;
  const preguntan = g >= 1723;
  return (
    <AbsoluteFill>
      <Lienzo id="comentarios20">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <rect width="1080" height="1920" fill={MENTA} />
          <g transform="translate(540 940)">
            <Movil w={760} h={1500}>
              <rect x="-350" y="-680" width="700" height="460" fill={PASTEL} />
              <g transform="translate(-170 -230) scale(0.5)"><Celeste frame={frame} /></g>
              <rect x="0" y="-680" width="350" height="460" fill="#2a2234" />
              <g transform="translate(175 -240) scale(0.48)"><EddaCuerpo id="edCm20" brazos="juntas" cierre={0.5} mx={0} /></g>
              {suya > 0 && (
                <g transform="translate(-175 -140)" opacity={suya}>
                  <text textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">💬 12</text>
                </g>
              )}
              {mia > 0 && (
                <g transform="translate(175 -140)">
                  <text textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#7a3a9a">💬 {mia.toLocaleString("es-ES")}</text>
                </g>
              )}
              {preguntan &&
                ["¿Quién es la de las ojeras?", "LA DE LAS OJERAS 😍", "¿la chica de detrás?", "queremos más de ella", "¿quién es? ¿QUIÉN ES?"].map((t, i) => (
                  <g key={i} transform={`translate(0 ${-110 + i * 95})`} opacity={aparece(g, 1723 + i * 8)}>
                    <rect x="-330" y="-40" width="660" height="80" rx="16" fill="#fff" stroke="#c8c0d0" strokeWidth="3" />
                    <circle cx="-290" cy="0" r="24" fill={["#e8445a", "#3a8aca", "#f2c23a", "#3aaa6a", "#9a6aca"][i]} />
                    <text x="-250" y="10" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">{t}</text>
                  </g>
                ))}
            </Movil>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Tutorial de maquillaje: iluminador vs más ojeras
export const Maquillaje: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const brillo = g >= 1915;
  const ojeras = interpolate(g, [1988, 2020], [0, 1], clamp);
  const visitas = g >= 2047;
  const roto = g >= 2128 && g < 2235;
  const funciona = g >= 2235;
  return (
    <AbsoluteFill>
      <Lienzo id="maquillaje20">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill={MENTA} />
          <rect x="540" width="540" height="1920" fill="#2a2234" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#f4e6ee" />
          <text x="270" y="220" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424">TUTORIAL</text>
          <g transform="translate(270 1720)"><Celeste frame={frame} brillo={brillo} boca={roto ? "o" : "sonrisa"} brazos={brillo && !visitas ? "papel" : "abajo"} /></g>
          <g transform="translate(810 1720)">
            <EddaCuerpo id="edMq20" brazos={ojeras > 0 && ojeras < 1 ? "alfiler" : "juntas"} cierre={0.5} mx={-20} />
            {ojeras > 0 && [-58, 58].map((dx) => <ellipse key={dx} cx={dx} cy="-578" rx="50" ry="30" fill="#2a1a3a" opacity={ojeras * 0.6} />)}
          </g>
          {brillo && <text x="270" y="420" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#1b1424">iluminador</text>}
          {ojeras > 0 && <text x="810" y="420" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#e9e4d4">+ ojeras</text>}
          {visitas && (
            <g transform="translate(540 650)" opacity={aparece(g, 2047)}>
              <rect x="-260" y="-80" width="520" height="160" rx="30" fill="#e8447a" stroke="#000" strokeWidth="6" />
              <text y="25" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="64" fill="#fff">▶ 2.000.000</text>
            </g>
          )}
          <Bocadillo x={300} y={880} w={460} fs={30} k={roto ? aparece(g, 2128) : 0}>«¡El algoritmo está roto!»</Bocadillo>
          {funciona && <text x="810" y="880" textAnchor="middle" fontFamily={fuenteMano} fontSize="38" fill="#e9e4d4" opacity={aparece(g, 2235)}>por fin funciona</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El baile: ella baila, yo miro fijamente a cámara. Viral en Japón.
export const Baile: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const viral = g >= 2642;
  const baila = g >= 2370;
  return (
    <AbsoluteFill>
      <Lienzo id="baile20">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [240, 540, 1050, 1.06], [250, 780, 1050, 1.7], [dur, 780, 1050, 1.75]])}>
          <rect width="1080" height="1920" fill={MENTA} />
          <rect x="-20" y="1650" width="1120" height="300" fill="#f4e6ee" />
          <g transform="translate(760 1600) scale(0.85)">
            <EddaCuerpo id="edBa20" brazos="juntas" cierre={g >= 2525 ? 0.15 : 0.45} mx={0} />
          </g>
          <g transform={`translate(${260 + (baila ? Math.sin(frame * 0.3) * 80 : 0)} ${1720 - (baila ? Math.abs(Math.sin(frame * 0.6)) * 40 : 0)}) rotate(${baila ? Math.sin(frame * 0.3) * 12 : 0})`}>
            <Celeste frame={frame} brazos={baila ? "arriba" : "abajo"} />
          </g>
          {[0, 1, 2].map((i) => <text key={i} x={200 + i * 120} y={700 - ((frame * 3 + i * 40) % 160)} fontSize="50" fill="#e8447a">♪</text>)}
          <circle cx="980" cy="120" r="24" fill="#e8445a" opacity={Math.floor(frame / 15) % 2} />
          <text x="920" y="135" textAnchor="end" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#e8445a">REC</text>
        </g>
        {viral && (
          <g transform="translate(540 1500)" opacity={aparece(g, 2642)}>
            <rect x="-200" y="-130" width="400" height="260" fill="#fff" stroke="#000" strokeWidth="6" />
            <circle r="76" fill="#d0142c" />
            <text y="210" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#f4efe0">VIRAL</text>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Celeste se va con un abrigo negro prestado: estética nueva
export const Despedida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abrigo = g >= 2889;
  const oscura = aparece(g, 3065);
  const autentica = aparece(g, 3118);
  return (
    <AbsoluteFill>
      <Lienzo id="despedida20">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#141428" />
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 71) % 600} r="3" fill="#f4efe0" opacity="0.6" />)}
          <rect x="-20" y="1650" width="1120" height="300" fill="#3a3040" />
          <rect x="60" y="700" width="380" height="950" fill="#8a5a3a" stroke="#000" strokeWidth="8" />
          <rect x="90" y="730" width="320" height="920" fill="#f2d890" opacity="0.4" />
          <g transform="translate(250 1720) scale(0.85)">
            <EddaCuerpo id="edDe20" brazos="colgando" cierre={cierreAuto(frame, 0.5, 4)} mx={30} />
          </g>
          <g transform="translate(720 1720)">
            <Celeste frame={frame} negro={abrigo} boca={abrigo ? "linea" : "sonrisa"} cierre={abrigo ? 0.5 : undefined} />
          </g>
          <Maleta x={900} y={1700} />
          <Maleta x={980} y={1720} s={0.85} />
          <Maleta x={940} y={1530} s={0.75} />
          {oscura > 0 && <text x="720" y="760" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={oscura}>más oscura</text>}
          {autentica > 0 && <text x="720" y="830" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4" opacity={autentica}>más auténtica</text>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Pierde 40.000 seguidores; aparecen en mi perfil
export const Seguidores: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const baja = interpolate(g, [3253, 3300], [900, 860], clamp);
  const vuelan = interpolate(g, [3330, 3400], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="seguidores20">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <rect width="1080" height="1920" fill="#2a2234" />
          <g transform="translate(280 900) scale(0.85)">
            <Movil w={480} h={900}>
              <g transform="translate(0 -60) scale(0.5)"><Celeste frame={frame} negro boca="linea" cierre={0.5} /></g>
              <text y="-330" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">@celeste.bonita</text>
              <text y="320" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill={g >= 3253 ? "#d0142c" : "#1b1424"}>{Math.round(baja)}K</text>
              {g >= 3253 && <text y="370" textAnchor="middle" fontFamily={fuenteMano} fontSize="28" fill="#d0142c">−40.000</text>}
            </Movil>
          </g>
          <g transform="translate(800 900) scale(0.85)">
            <Movil w={480} h={900}>
              <g transform="translate(0 -60) scale(0.46)"><EddaCuerpo id="edSg20" brazos="juntas" cierre={0.5} /></g>
              <text y="-330" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">@edda</text>
              <text y="320" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#7a3a9a">+{Math.round(vuelan * 40)}K</text>
            </Movil>
          </g>
          {vuelan > 0 && vuelan < 1 && Array.from({ length: 10 }).map((_, i) => {
            const t = Math.min(1, Math.max(0, vuelan * 1.6 - i * 0.06));
            return (
              <circle key={i} cx={280 + t * 520} cy={900 + Math.sin(t * Math.PI) * -400 + (i % 3) * 30} r="18" fill={["#e8445a", "#3a8aca", "#f2c23a", "#3aaa6a", "#9a6aca"][i % 5]} stroke="#000" strokeWidth="3" />
            );
          })}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Mamá: "eres una influencer". No: solo dejo marca.
export const Marca: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cartel = aparece(g, 3440);
  const tacha = interpolate(g, [3520, 3540], [0, 1], clamp);
  const marca = aparece(g, 3655, 6);
  return (
    <AbsoluteFill>
      <Lienzo id="marca20">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Habitacion />
          {cartel > 0 && (
            <g transform={`translate(540 560) rotate(-3) scale(${cartel})`}>
              <rect x="-320" y="-80" width="640" height="160" fill={PASTEL} stroke="#000" strokeWidth="6" />
              <text y="24" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#c8245a">INFLUENCER</text>
              {tacha > 0 && <path d={`M-300,40 L${-300 + tacha * 600},-40`} stroke="#1b1424" strokeWidth="16" strokeLinecap="round" />}
            </g>
          )}
          {marca > 0 && (
            <g transform={`translate(540 820) rotate(-8) scale(${2.2 - marca * 1.2})`} opacity={marca}>
              <rect x="-220" y="-70" width="440" height="140" rx="10" fill="none" stroke="#7a3a9a" strokeWidth="10" />
              <text y="22" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="58" fill="#7a3a9a">DEJA MARCA</text>
            </g>
          )}
          <g transform="translate(260 1720) scale(1.05)"><Mama sonrisa={1} /></g>
          <g transform="translate(780 1720)">
            <EddaCuerpo id="edMa20" brazos="juntas" cierre={cierreAuto(frame, 0.5, 6)} mx={-30} />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes: sin seguidores, pero fiel desde hace tres años
export const LunesFiel: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cero = aparece(g, 3712);
  const tres = aparece(g, 3780);
  const fiel = aparece(g, 3893);
  return (
    <AbsoluteFill>
      <Lienzo id="lunes20">
        <g transform={camara(frame, [[0, 540, 1000, 1.4], [dur, 540, 1000, 1.55]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <g transform="translate(540 1080)"><CajaLunes abierta /></g>
          {cero > 0 && <text x="540" y="760" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#b8b0c4" opacity={cero * (1 - tres)}>0 seguidores</text>}
          {tres > 0 && (
            <g transform={`translate(540 740) scale(${tres})`}>
              <circle r="80" fill="none" stroke="#c9b04a" strokeWidth="8" />
              <text y="14" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#c9b04a">3 años</text>
            </g>
          )}
          {fiel > 0 && <path transform={`translate(540 1300) scale(${3 * fiel})`} d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14 Z" fill="#7a3a9a" opacity={fiel} />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
