import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteTitulo } from "../comun";
import { CajaLunes, Dedo, EddaCabeza, EddaCuerpo, Fermin, Polilla, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Bocadillo, Cartel, Nota, Organo, aparece, entre } from "../serie2/piezas";

const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;

const Profe: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba" | "papel"; cierre?: number }> = ({ frame, boca = "sonrisa", brazos = "abajo", cierre }) => (
  <Adulto id="profe24" frame={frame} ropa="#3a8a7a" pantalon="#2a2a3a" boca={boca} brazos={brazos} cierre={cierre}
    pelo={<g><path d="M-110,-10 C-130,-160 130,-160 110,-10 C130,60 120,120 100,140 L80,40 C60,-60 -60,-60 -80,40 L-100,140 C-120,120 -130,60 -110,-10 Z" fill="#8a3a5a" stroke="#000" strokeWidth="5" /></g>}
    extra={<g><circle cx="-40" cy="-10" r="38" fill="none" stroke="#c8542a" strokeWidth="6" /><circle cx="40" cy="-10" r="38" fill="none" stroke="#c8542a" strokeWidth="6" /></g>} />
);

const Lucia: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "sonrisa", brazos = "abajo" }) => (
  <Adulto id="lucia24" frame={frame} ropa="#f27ab8" pantalon="#f4efe0" boca={boca} brazos={brazos} piel="#f6dcc8"
    pelo={<g>
      <path d="M-105,-20 C-115,-150 115,-150 105,-20 C70,-90 -70,-90 -105,-20 Z" fill="#f2d070" stroke="#000" strokeWidth="5" />
      <path d="M-105,-40 C-170,-40 -190,40 -160,90 L-120,40 Z M105,-40 C170,-40 190,40 160,90 L120,40 Z" fill="#f2d070" stroke="#000" strokeWidth="5" />
    </g>} />
);

const Conserje: React.FC<{ frame: number }> = ({ frame }) => (
  <Adulto id="conserje24" frame={frame} ropa="#5a6a8a" pantalon="#3a3a4a" boca="o" cierre={0}
    pelo={<path d="M-105,-30 C-100,-80 -80,-100 -60,-90 M105,-30 C100,-80 80,-100 60,-90" stroke="#8a8a8a" strokeWidth="14" fill="none" />}
    extra={<path d="M-50,35 C-25,25 25,25 50,35" stroke="#5a5a5a" strokeWidth="12" fill="none" />} />
);

const Pandereta: React.FC = () => (
  <g>
    <circle r="70" fill="#f4e6c8" stroke="#8a5a2a" strokeWidth="18" />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={Math.cos(i) * 70} cy={Math.sin(i) * 70} r="12" fill="#c9b04a" stroke="#000" strokeWidth="3" />)}
  </g>
);

const Aula: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#d8d0b8" />
    <rect x="120" y="260" width="840" height="420" fill="#2e4a3a" stroke="#6a4a30" strokeWidth="20" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M180,${340 + i * 60} L900,${340 + i * 60}`} stroke="#e9e4d4" strokeWidth="3" opacity="0.7" />)}
    <text x="300" y="440" fontSize="90" fill="#e9e4d4">♪ ♫ ♩</text>
    <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
  </g>
);

const SalonActos: React.FC<{ luz?: number }> = ({ luz = 1 }) => (
  <g>
    <rect width="1080" height="1920" fill="#4a3a3a" />
    <path d="M-20,0 L200,0 L160,1650 L-20,1650 Z M1100,0 L880,0 L920,1650 L1100,1650 Z" fill="#7a1a2a" stroke="#000" strokeWidth="6" />
    {[300, 780].map((x) => <rect key={x} x={x - 90} y="80" width="180" height="30" fill={luz > 0.5 ? "#f4f4ff" : "#3a3a44"} stroke="#000" strokeWidth="4" />)}
    <rect x="-20" y="1650" width="1120" height="300" fill="#5a3a22" />
    <rect width="1080" height="1920" fill="#000" opacity={(1 - luz) * 0.55} />
  </g>
);

const Notas: React.FC<{ frame: number; color?: string; n?: number; y?: number }> = ({ frame, color = "#e9e4d4", n = 6, y = 500 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const t = (frame * 0.012 + i / n) % 1;
      return <text key={i} x={180 + ((i * 173) % 720)} y={y + 300 - t * 400} fontSize={70} fill={color} opacity={Math.sin(t * Math.PI)}>{["♪", "♫", "♩", "♬"][i % 4]}</text>;
    })}
  </g>
);

// 1. Elegir instrumento
export const Instrumentos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const items = [
    { t: 167, n: "flauta" },
    { t: 211, n: "guitarra" },
    { t: 253, n: "pandereta" },
  ];
  return (
    <AbsoluteFill>
      <Lienzo id="instr24">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Aula />
          {items.map(({ t, n }, i) => (
            <g key={n} transform={`translate(${200 + i * 340} 870) scale(${aparece(g, t)})`}>
              <rect x="-140" y="-150" width="280" height="300" rx="20" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              {i === 0 && <g><rect x="-14" y="-110" width="28" height="200" rx="10" fill="#8a5a2a" stroke="#000" strokeWidth="4" />{[0, 1, 2].map((k) => <circle key={k} cx="0" cy={-70 + k * 45} r="6" fill="#000" />)}</g>}
              {i === 1 && <g><ellipse cx="0" cy="40" rx="70" ry="60" fill="#c87a3a" stroke="#000" strokeWidth="5" /><rect x="-12" y="-120" width="24" height="120" fill="#5a3a1a" /><circle cx="0" cy="40" r="20" fill="#2a1a0a" /></g>}
              {i === 2 && <Pandereta />}
              <text y="125" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="38" fill="#1b1424">{n}</text>
            </g>
          ))}
          <g transform="translate(330 1720) scale(0.55)"><Lucia frame={frame} brazos={g >= 296 ? "arriba" : "abajo"} /></g>
          {g >= 296 && <g transform={`translate(${330 + 110} ${1720 - 0.55 * 790}) rotate(${Math.sin(frame * 0.6) * 20})`}><Pandereta /></g>}
          <g transform="translate(780 1720) scale(0.62)"><EddaCuerpo id="edIn24" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Nota x={780} y={1180} k={aparece(g, 369)} fs={44}>le pega.</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. ¿Órgano? La profesora se ríe
export const Pregunta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const rie = entre(g, 473, 540);
  return (
    <AbsoluteFill>
      <Lienzo id="preg24">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Aula />
          <g transform={`translate(320 1720) rotate(${rie ? Math.sin(frame * 0.8) * 3 : 0} 0 -700)`}><Profe frame={frame} boca={rie ? "sonrisa" : "linea"} cierre={rie ? 0.8 : undefined} /></g>
          {rie && <Nota x={320} y={780} k={1} fs={48} color="#1b1424">¡ja, ja, ja!</Nota>}
          <g transform="translate(800 1720) scale(0.62)"><EddaCuerpo id="edPg24" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Bocadillo x={760} y={1120} w={300} k={entre(g, 400, 473) ? aparece(g, 400) : 0} oscuro>«¿Órgano?»</Bocadillo>
          <Bocadillo x={400} y={560} w={440} k={entre(g, 542, 622) ? aparece(g, 542) : 0}>«Eso es de iglesia.»</Bocadillo>
          {g >= 622 && (
            <g transform={`translate(540 520) scale(${aparece(g, 622)})`}>
              <rect x="-220" y="-200" width="440" height="400" fill="#4a3a3a" stroke="#000" strokeWidth="6" />
              <g transform="translate(0 180) scale(0.4)"><Organo sabana={g >= 737 ? 1 : 0} /></g>
              <text y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#e9e4d4">salón de actos</text>
            </g>
          )}
          <Cartel x={540} y={830} w={320} k={aparece(g, 807)} texto="desde 1987" fs={44} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Quito la sábana: polvo y una polilla
export const Sabana: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const quita = interpolate(g, [944, 975], [1, 0], clamp);
  const polvo = interpolate(g, [970, 1060], [0, 1], clamp);
  const polilla = interpolate(g, [1050, 1110], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="sabana24">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.08]])}>
          <SalonActos />
          <g transform="translate(540 1650) scale(0.95)"><Organo sabana={quita} /></g>
          {quita < 1 && <path transform={`translate(${-400 * (1 - quita)} ${300 * (1 - quita)})`} opacity={1 - quita} d="M600,1650 C700,1500 900,1550 1000,1650 Z" fill="#e8e4dc" stroke="#000" strokeWidth="5" />}
          {polvo > 0 && polvo < 1 && Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={300 + i * 70} cy={900 - polvo * 200 + (i % 3) * 60} r={60 + polvo * 80} fill="#c8c0b0" opacity={0.5 * (1 - polvo)} />)}
          {polilla > 0 && <g transform={`translate(${540 + Math.sin(polilla * 8) * 160} ${1000 - polilla * 500}) scale(0.5)`}><Polilla ala={Math.sin(frame * 0.9)} /></g>}
          <g transform="translate(200 1720) scale(0.62)"><EddaCuerpo id="edSa24" brazos="juntas" cierre={0.5} mx={20} my={-15} /></g>
          <Cartel x={540} y={330} w={420} k={aparece(g, 1101)} texto="buena señal" fs={52} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Nunca he tocado un órgano. Las manos sabían.
export const Manos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const manos = g >= 1352;
  const saben = g >= 1413;
  return (
    <AbsoluteFill>
      <Lienzo id="manos24">
        {!manos ? (
          <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.08]])}>
            <SalonActos />
            <g transform="translate(540 1650) scale(0.95)"><Organo /></g>
            <Cartel x={540} y={400} w={620} k={aparece(g, 1144)} texto="órgano: nunca" fs={52} />
            <Cartel x={540} y={560} w={620} k={aparece(g, 1219)} texto="clases: nunca" fs={52} r={2} />
            <g transform={`translate(540 ${g >= 1301 ? 1760 : 1720}) scale(0.62)`}><EddaCuerpo id="edMa24" brazos="juntas" cierre={0.5} mx={0} my={-20} /></g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 960, 1.1], [dur, 540, 960, 1.2]])}>
            <rect width="1080" height="1920" fill="#1b1424" />
            <rect x="-20" y="1000" width="1120" height="300" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-10 + i * 95} y="1000" width="44" height="180" fill="#0d0c12" />)}
            {[260, 820].map((x, k) => (
              <g key={x}>
                <Dedo d={`M${x},1700 C${x},1500 ${x + (k ? -20 : 20)},1300 ${x},1150`} grosor={70} color="#4a1f3a" />
                {[-45, -15, 15, 45].map((dx, i) => <Dedo key={i} d={`M${x + dx},1160 L${x + dx * 1.3},${1040 + (saben ? Math.sin(frame * 0.6 + i + k) * 18 : 0)}`} grosor={20} />)}
              </g>
            ))}
            {saben && <rect width="1080" height="1920" fill="#c9b04a" opacity={0.12 + 0.06 * Math.sin(frame * 0.3)} />}
            <Cartel x={540} y={600} w={540} k={aparece(g, 1413)} texto="las manos sabían" fs={52} fondo="#1b1424" color="#c9b04a" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Suena: grave, largo, triste. Se apagan dos fluorescentes.
export const Suena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const luz = g >= 1645 ? (g < 1660 ? (Math.floor(frame / 3) % 2) : 0) : 1;
  const vibra = Math.sin(frame * 3) * 2;
  return (
    <AbsoluteFill>
      <Lienzo id="suena24">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.1]])}>
          <g transform={`translate(${vibra} 0)`}>
            <SalonActos luz={luz} />
            <g transform="translate(540 1650) scale(0.95)"><Organo brillo={0.3 + 0.3 * Math.sin(frame * 0.2)} /></g>
          </g>
          <Notas frame={frame} />
          <g transform="translate(540 1760) scale(0.62)"><EddaCuerpo id="edSu24" brazos="juntas" cierre={0.6} mx={0} my={-20} /></g>
          <Nota x={220} y={1100} k={aparece(g, 1490)} fs={44}>grave</Nota>
          <Nota x={540} y={1180} k={aparece(g, 1543)} fs={44}>largo</Nota>
          <Nota x={860} y={1100} k={aparece(g, 1595)} fs={44}>triste</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. El conserje sube corriendo
export const ConserjeEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [1727, 1790], [1300, 760], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <Lienzo id="conserje24">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.06]])}>
          <SalonActos luz={0} />
          <g transform="translate(400 1650) scale(0.95)"><Organo brillo={0.3} /></g>
          <g transform={`translate(${x} 1720) scale(0.85)`}><Conserje frame={frame} /></g>
          <Bocadillo x={720} y={640} w={500} k={aparece(g, 1795)} fs={32}>«¿Quién se ha muerto?»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. ¿Dónde aprendiste? En ningún sitio.
export const Aprendido: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="aprendido24">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <SalonActos />
          <g transform="translate(300 1720)"><Profe frame={frame} boca="o" cierre={0} /></g>
          <g transform="translate(800 1720) scale(0.62)"><EddaCuerpo id="edAp24" brazos="juntas" cierre={cierreAuto(frame, 0.5, 2)} mx={-30} /></g>
          <Bocadillo x={340} y={560} w={540} k={entre(g, 1835, 1940) ? aparece(g, 1835) : 0} fs={32}>«¿Dónde has aprendido?»</Bocadillo>
          <Bocadillo x={720} y={1100} w={460} k={entre(g, 1940, 2015) ? aparece(g, 1940) : 0} fs={30} oscuro>«En ningún sitio.»</Bocadillo>
          <Cartel x={540} y={360} w={620} k={aparece(g, 2015)} texto="cosas que se saben" fs={50} />
          <Nota x={540} y={500} k={aparece(g, 2096)} fs={40} color="#e9e4d4">· respirar ·</Nota>
          <Nota x={540} y={580} k={aparece(g, 2141)} fs={40} color="#e9e4d4">· no sonreír en las fotos ·</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Lucía: Cumpleaños feliz. Suena como un pato.
export const Pato: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const pato = g >= 2437;
  const niega = entre(g, 2384, 2437);
  return (
    <AbsoluteFill>
      <Lienzo id="pato24">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.06]])}>
          <SalonActos />
          <g transform={`translate(${540 + (niega ? Math.sin(frame * 1.2) * 10 : 0)} 1650) scale(0.95)`}><Organo /></g>
          {niega && <path d="M300,700 L780,700 L780,820 L300,820 Z" fill="#c8142c" opacity="0.0" />}
          {entre(g, 2298, 2384) && <Notas frame={frame} color="#f27ab8" n={4} />}
          {pato && (
            <g transform={`translate(540 640) scale(${aparece(g, 2437)})`}>
              <ellipse rx="140" ry="90" fill="#f2c23a" stroke="#000" strokeWidth="6" />
              <circle cx="110" cy="-90" r="60" fill="#f2c23a" stroke="#000" strokeWidth="6" />
              <path d="M160,-90 L240,-70 L160,-60 Z" fill="#f27a2a" stroke="#000" strokeWidth="4" />
              <circle cx="125" cy="-105" r="9" fill="#000" />
              <text x="0" y="200" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#e9e4d4">¡CUAC!</text>
            </g>
          )}
          <g transform="translate(540 1760) scale(0.55)"><Lucia frame={frame} boca={pato ? "o" : "sonrisa"} /></g>
          <g transform="translate(900 1760) scale(0.62)"><EddaCuerpo id="edPa24" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Cartel x={540} y={300} w={560} k={entre(g, 2384, 2437) ? aparece(g, 2384) : 0} texto="el órgano se negó" fs={46} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. La fiesta de fin de curso: algo alegre
export const Ensayo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tarde = g >= 2783;
  return (
    <AbsoluteFill>
      <Lienzo id="ensayo24">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <SalonActos luz={tarde ? 0.5 : 1} />
          {!tarde ? (
            <g>
              <Cartel x={540} y={380} w={600} k={aparece(g, 2486)} texto="FIESTA FIN DE CURSO" fs={46} fondo="#f2c23a" />
              <g transform="translate(300 1720)"><Profe frame={frame} brazos={g >= 2683 ? "arriba" : "abajo"} /></g>
              <g transform="translate(800 1720) scale(0.62)"><EddaCuerpo id="edEn24" brazos="juntas" cierre={0.5} mx={-30} /></g>
              <Bocadillo x={760} y={1120} w={420} k={entre(g, 2606, 2683) ? aparece(g, 2606) : 0} fs={30} oscuro>«¿Qué toco?»</Bocadillo>
              <Bocadillo x={360} y={620} w={420} k={aparece(g, 2683)}>«¡Algo alegre!»</Bocadillo>
            </g>
          ) : (
            <g>
              <g transform="translate(540 1650) scale(0.95)"><Organo brillo={0.2} /></g>
              <Notas frame={frame * 3} n={8} />
              <g transform="translate(860 300)">
                <circle r="80" fill="#fff" stroke="#000" strokeWidth="6" />
                <path d={`M0,0 L${Math.sin(frame * 0.3) * 55},${-Math.cos(frame * 0.3) * 55}`} stroke="#000" strokeWidth="8" strokeLinecap="round" />
              </g>
              <g transform="translate(540 1760) scale(0.62)"><EddaCuerpo id="edEn24b" brazos="juntas" cierre={0.6} mx={0} my={-20} /></g>
              <Cartel x={540} y={500} w={680} k={aparece(g, 2924)} texto="marcha fúnebre con prisa" fs={44} fondo="#1b1424" color="#e9e4d4" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Fermín escucha desde el pasillo
export const FerminPasillo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="pasillo24">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#2a2234" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#1b1424" />
          <rect x="560" y="500" width="400" height="1150" fill="#4a3a3a" stroke="#000" strokeWidth="8" />
          <Notas frame={frame * 3} n={5} y={700} />
          <g transform="translate(400 1720) scale(0.9)"><Fermin cierre={0.25} mx={30} /></g>
          <g transform={`translate(${720} 560) scale(${aparece(g, 3086)})`}>
            <rect x="-260" y="-150" width="520" height="300" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            <text y="-70" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="42" fill="#1b1424">CONTRATO</text>
            <text y="10" textAnchor="middle" fontFamily={fuenteTitulo} fontSize="36" fill="#1b1424">organista · sábados</text>
            <path d="M-150,90 C-100,60 -60,110 0,80 C60,50 100,100 150,80" stroke="#1b1424" strokeWidth="4" fill="none" />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lunes tiembla de emoción
export const LunesEmocion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tiembla = g >= 3247 ? Math.sin(frame * 2.4) * 0.35 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes24">
        <g transform={camara(frame, [[0, 540, 1000, 1.3], [dur, 540, 1000, 1.55]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <g transform="translate(540 1080)"><CajaLunes abierta ala={tiembla} /></g>
          <Notas frame={frame} n={4} y={500} color="#8a7a9a" />
          <Nota x={540} y={1330} k={aparece(g, 3328)} fs={48}>(emoción)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { EddaCabeza, cabeza };
