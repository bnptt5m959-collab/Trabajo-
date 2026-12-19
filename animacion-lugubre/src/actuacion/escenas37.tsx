import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Bocadillo, Cartel, Nota, Organo, aparece, entre } from "../serie2/piezas";
import { Conserje, Lucia, Marcos, Nino, Notas, Profe, Rotulo, SalonActos, Senor } from "../serie3/piezas3";

const Pandereta: React.FC<{ frame: number }> = ({ frame }) => (
  <g transform={`rotate(${Math.sin(frame * 0.8) * 15})`}>
    <circle r="60" fill="#f4e6c8" stroke="#8a5a2a" strokeWidth="16" />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={Math.cos(i) * 60} cy={Math.sin(i) * 60} r="10" fill="#c9b04a" stroke="#000" strokeWidth="3" />)}
  </g>
);

// Público visto de espaldas (cabezas), filas desde y
const Publico: React.FC<{ frame: number; y?: number; aplauden?: boolean; gorra?: boolean }> = ({ frame, y = 1560, aplauden = false, gorra = false }) => (
  <g>
    {[0, 1, 2].map((r) => Array.from({ length: 7 }).map((_, i) => {
      const x = 90 + i * 150 + (r % 2) * 70;
      const yy = y + r * 120;
      const salto = aplauden ? Math.abs(Math.sin(frame * 0.5 + i + r)) * -10 : 0;
      return (
        <g key={`${r}-${i}`} transform={`translate(${x} ${yy + salto})`}>
          <path d="M-70,80 C-70,10 70,10 70,80 Z" fill={["#3a3448", "#4a3a3a", "#2a3a4a"][(i + r) % 3]} />
          <circle cx="0" cy="-10" r="44" fill={["#3a2418", "#8a8a8a", "#c8a050", "#1b1424"][(i * 3 + r) % 4]} />
          {gorra && r === 1 && i === 3 && <path d="M-46,-24 C-46,-70 46,-70 46,-24 Z" fill="#4a5a3a" />}
          {aplauden && <g transform={`translate(0 ${-60 + Math.sin(frame * 0.9 + i) * 8})`}><circle cx={-22 + Math.abs(Math.sin(frame * 0.9 + i)) * 10} cy="0" r="14" fill="#e6c7a8" /><circle cx={22 - Math.abs(Math.sin(frame * 0.9 + i)) * 10} cy="0" r="14" fill="#e6c7a8" /></g>}
        </g>
      );
    }))}
  </g>
);

const Director: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" }> = ({ frame, boca = "sonrisa" }) => (
  <Senor id="director37" frame={frame} ropa="#2a2a3a" pelo="#5a5a5a" boca={boca} calvo bigote
    extra={<g><circle cx="-40" cy="-10" r="30" fill="none" stroke="#1b1424" strokeWidth="5" /><circle cx="40" cy="-10" r="30" fill="none" stroke="#1b1424" strokeWidth="5" /></g>} />
);

const Escenario: React.FC<{ luz?: number }> = ({ luz = 1 }) => (
  <g>
    <SalonActos luz={luz} />
    <rect x="160" y="1400" width="760" height="250" fill="#6a4a2a" stroke="#000" strokeWidth="6" />
  </g>
);

// 1. Fiesta de Navidad; la profe de música: tocar el órgano, algo alegre (tres veces)
export const Fiesta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const veces = g >= 409 ? 3 : g >= 366 ? 3 : g >= 341 ? 2 : g >= 292 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="fiesta37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <rect width="1080" height="1920" fill="#d8d0b8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
          <Cartel x={540} y={320} w={680} k={aparece(g, 79)} texto="FIESTA DE NAVIDAD" fs={50} fondo="#2a6a3a" color="#f4efe0" />
          <g transform="translate(300 1720) scale(0.95)"><Profe frame={frame} boca={veces > 0 ? "o" : "sonrisa"} brazos={veces > 0 ? "arriba" : "abajo"} /></g>
          <g transform="translate(820 1780) scale(0.8)"><EddaCuerpo id="edFi37" brazos="juntas" cierre={cierreAuto(g, 0.65)} mx={-40} /></g>
          {Array.from({ length: veces }).map((_, i) => (
            <g key={i} transform={`translate(${280 + i * 40} ${560 + i * 150}) rotate(${-4 + i * 3})`}>
              <rect x="-200" y="-55" width="400" height="100" rx="24" fill="#f4efe0" stroke="#000" strokeWidth="5" />
              <text y="12" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#1b1424">«¡Algo alegre!»</text>
            </g>
          ))}
          <Nota x={760} y={940} k={g >= 409 ? aparece(g, 409) : 0} fs={40}>(una por semana)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Salón de actos lleno; el conserje cerca de la salida
export const Lleno: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lleno37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [631 - desde, 540, 1050, 1.0], [dur, 860, 1150, 1.4]])}>
          <SalonActos />
          <rect x="860" y="900" width="200" height="750" fill="#2a1a10" stroke="#000" strokeWidth="6" />
          <rect x="880" y="840" width="160" height="50" fill="#2a8a3a" stroke="#000" strokeWidth="4" />
          <text x="960" y="878" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="30" fill="#f4f4f4">SALIDA</text>
          <Publico frame={frame} y={1400} />
          <g transform="translate(830 1800) scale(0.7)" opacity={aparece(g, 583)}><Conserje frame={frame} boca="linea" /></g>
          <Cartel x={400} y={360} w={360} k={aparece(g, 493)} texto="LLENO" fs={60} fondo="#1b1424" color="#f2d04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Primero los demás: Lucía, pandereta; Marcos, malabares
export const Demas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const marcos = g >= 875;
  return (
    <AbsoluteFill>
      <Lienzo id="demas37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Escenario />
          {!marcos ? (
            <g>
              <g transform={`translate(540 1450) rotate(${Math.sin(frame * 0.3) * 6})`}><Lucia frame={frame} brazos="arriba" s={0.85} /></g>
              <g transform="translate(680 790)"><Pandereta frame={frame} /></g>
            </g>
          ) : (
            <g transform="translate(540 1450)">
              <Marcos frame={frame} brazos="arriba" s={0.85} />
              {[0, 1, 2].map((i) => { const a = frame * 0.25 + (i * 2 * Math.PI) / 3; return <circle key={i} cx={Math.cos(a) * 130} cy={-760 + Math.sin(a) * 110} r="30" fill="#f27a2a" stroke="#000" strokeWidth="4" />; })}
            </g>
          )}
          <Publico frame={frame} y={1640} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Un niño de primero olvida el poema; se miran con el público; lo mejor de la tarde
export const Poema: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const olvida = g >= 1030;
  return (
    <AbsoluteFill>
      <Lienzo id="poema37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [1080 - desde, 540, 1050, 1.0], [1230 - desde, 540, 900, 1.35], [dur, 540, 900, 1.4]])}>
          <Escenario />
          <g transform="translate(540 1450)"><Nino i={1} frame={frame} s={0.6} brazos={olvida ? "abajo" : "papel"} boca={olvida ? "linea" : "o"} cierre={olvida ? 0 : undefined} /></g>
          <Publico frame={frame} y={1640} />
          <Nota x={540} y={600} k={olvida && g < 1231 ? aparece(g, 1030) : 0} fs={50}>(…)</Nota>
          <Cartel x={540} y={560} w={600} k={g >= 1231 ? aparece(g, 1231) : 0} texto="LO MEJOR DE LA TARDE" fs={40} fondo="#1b1424" color="#f2d04a" />
          <Rotulo k={aparece(g, 956)} texto="Niño de primero" y={300} fs={54} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Hasta que salí yo: me senté al órgano, soplé el polvo, respiré y toqué algo alegre
export const AlOrgano: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const polvo = interpolate(g, [1408, 1470], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="alorgano37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1100, 1.1]])}>
          <Escenario luz={0.8} />
          <g transform="translate(540 1500) scale(0.75)"><Organo /></g>
          <g transform="translate(540 1600) scale(0.7)"><EddaCuerpo id="edAo37" brazos="juntas" cierre={cierreAuto(g, 0.55)} /></g>
          {polvo > 0 && polvo < 1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={540 + (i - 2) * 60 * (1 + polvo)} cy={1140 - polvo * 160 - (i % 2) * 30} r={30 + polvo * 40} fill="#c8c0b0" opacity={0.7 * (1 - polvo)} />)}
          <Nota x={540} y={560} k={entre(g, 1498, 1536) ? aparece(g, 1498) : 0} fs={50}>(respiré)</Nota>
          {g >= 1536 && <Notas frame={frame} color="#f2d04a" n={6} y={500} />}
          <Cartel x={540} y={330} w={420} k={g >= 1546 ? aparece(g, 1546) : 0} texto="ALGO ALEGRE" fs={48} fondo="#f2d04a" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Empezó alegre; a los diez segundos, serio; al minuto, un réquiem. Con prisa.
export const Requiem: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const oscuro = interpolate(g, [1675, 1818], [0, 1], clamp);
  const prisa = g >= 1857;
  const col = oscuro < 0.5 ? "#f2d04a" : oscuro < 1 ? "#a898c8" : "#8a1a2a";
  return (
    <AbsoluteFill>
      <Lienzo id="requiem37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.12]])}>
          <Escenario luz={1 - oscuro * 0.7} />
          <g transform="translate(540 1500) scale(0.75)"><Organo brillo={oscuro} /></g>
          <g transform="translate(540 1600) scale(0.7)"><EddaCuerpo id="edRq37" brazos="juntas" cierre={0.5 + oscuro * 0.2} /></g>
          <Notas frame={prisa ? frame * 3 : frame * (1 - oscuro * 0.6)} color={col} n={7} y={480} />
          <Cartel x={540} y={330} w={420} k={entre(g, 1583, 1675) ? aparece(g, 1583) : 0} texto="ALEGRE" fs={52} fondo="#f2d04a" color="#1b1424" />
          <Cartel x={540} y={330} w={420} k={entre(g, 1698, 1800) ? aparece(g, 1698) : 0} texto="SERIO" fs={52} fondo="#a898c8" color="#1b1424" />
          <Cartel x={540} y={330} w={420} k={g >= 1813 ? aparece(g, 1813) : 0} texto="RÉQUIEM" fs={60} fondo="#1b1424" color="#c8142c" />
          <Nota x={540} y={470} k={prisa ? aparece(g, 1857) : 0} fs={46}>(con prisa)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Las luces parpadearon; un abuelo se quitó la gorra; la profe con los ojos cerrados: ¿emoción o miedo?
export const Luces: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const parpadeo = g < 2033 ? (frame % 9 < 3 ? 0.2 : 1) : 0.6;
  const profe = g >= 2134;
  return (
    <AbsoluteFill>
      <Lienzo id="luces37">
        {!profe ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1100, 1.15]])}>
            <SalonActos luz={parpadeo} />
            <Publico frame={frame} y={1300} gorra={g < 2085} />
            {g >= 2085 && <g transform={`translate(${740 + Math.min(1, (g - 2085) / 10) * 30} ${1360 - Math.min(1, (g - 2085) / 10) * 60}) rotate(-20)`}><path d="M-46,0 C-46,-46 46,-46 46,0 Z" fill="#4a5a3a" stroke="#000" strokeWidth="3" /></g>}
            <Nota x={700} y={1200} k={g >= 2040 ? aparece(g, 2040) : 0} fs={40}>(segunda fila)</Nota>
            <Cartel x={540} y={360} w={460} k={entre(g, 1964, 2033) ? aparece(g, 1964) : 0} texto="PARPADEO" fs={50} fondo="#1b1424" color="#f2d04a" />
          </g>
        ) : (
          <g transform={camara(frame, [[2134 - desde, 540, 1050, 1.0], [dur, 540, 900, 1.3]])}>
            <SalonActos luz={0.6} />
            <g transform="translate(540 1800)"><Profe frame={frame} boca="linea" cierre={1} /></g>
            <Cartel x={300} y={500} w={360} k={g >= 2252 ? aparece(g, 2252) : 0} texto="¿EMOCIÓN?" fs={44} fondo="#efe8d8" color="#1b1424" />
            <Cartel x={780} y={500} w={320} k={g >= 2272 ? aparece(g, 2272) : 0} texto="¿MIEDO?" fs={44} fondo="#1b1424" color="#e9e4d4" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Silencio diez segundos; luego aplaudió Fermín, desde la última fila, de pie, con el sombrero en la mano
export const SilencioF: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const n = Math.min(10, Math.max(0, Math.floor((g - 2348) / 10)));
  const fermin = g >= 2448;
  return (
    <AbsoluteFill>
      <Lienzo id="silenciof37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <SalonActos luz={0.7} />
          <Publico frame={frame} y={1380} />
          {!fermin && <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="180" fill="#e9e4d4" opacity={g >= 2348 ? 1 : 0}>{n}</text>}
          {fermin && (
            <g transform={`translate(540 1700) scale(0.8) translate(0 ${Math.abs(Math.sin(frame * 0.5)) * -6})`}>
              <Fermin cierre={0.4} sombrero={g < 2626} />
            </g>
          )}
          {g >= 2626 && <g transform={`translate(${680} ${880 + Math.sin(frame * 0.5) * 10}) rotate(-10)`}><rect x="-40" y="-110" width="80" height="110" fill="#0b0a10" stroke="#000" strokeWidth="4" /><rect x="-70" y="-10" width="140" height="18" fill="#0b0a10" /></g>}
          <Cartel x={540} y={360} w={460} k={fermin && g >= 2517 ? aparece(g, 2517) : 0} texto="ÚLTIMA FILA" fs={46} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={480} k={g >= 2585 ? aparece(g, 2585) : 0} fs={46}>(de pie)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Después aplaudieron todos. Creo que por si eran los siguientes.
export const Todos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="todos37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.06]])}>
          <SalonActos luz={0.9} />
          <Publico frame={frame} y={1300} aplauden />
          <Nota x={540} y={560} k={aparece(g, 2788)} fs={44}>(por si eran los siguientes)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. La profe: no era lo que pedí, pero nunca había visto llorar al conserje
export const Felicita: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const conserje = g >= 3045;
  return (
    <AbsoluteFill>
      <Lienzo id="felicita37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <SalonActos />
          {!conserje ? <g transform="translate(300 1740) scale(0.95)"><Profe frame={frame} boca="nervios" /></g> : <g transform="translate(300 1760) scale(0.9)"><Conserje frame={frame} llora boca="o" /></g>}
          <g transform="translate(820 1790) scale(0.8)"><EddaCuerpo id="edFe37" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={400} y={560} w={720} k={entre(g, 2944, 3045) ? aparece(g, 2944) : 0} fs={32}>«No era exactamente lo que pedí…»</Bocadillo>
          <Bocadillo x={400} y={560} w={720} k={conserje ? aparece(g, 3045) : 0} fs={32}>«…pero el conserje está llorando.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. El director quiere que toque en la jubilación del conserje; él se jubila sin fiesta
export const Jubilacion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const conserje = g >= 3277;
  return (
    <AbsoluteFill>
      <Lienzo id="jubilacion37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#d8d0b8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
          {!conserje && <g transform="translate(320 1740) scale(0.95)"><Director frame={frame} /></g>}
          {conserje && <g transform="translate(320 1760) scale(0.92)"><Conserje frame={frame} boca="linea" /></g>}
          <Cartel x={540} y={320} w={560} k={aparece(g, 3208)} texto="JUBILACIÓN" fs={56} fondo="#2a6a3a" color="#f4efe0" />
          {conserje && <path d="M300,300 L780,340" stroke="#c8142c" strokeWidth="12" opacity={aparece(g, 3333)} />}
          <Bocadillo x={460} y={620} w={600} k={conserje ? aparece(g, 3286) : 0} fs={34}>«Sin fiesta. Gracias.»</Bocadillo>
          <g transform="translate(820 1790) scale(0.8)"><EddaCuerpo id="edJu37" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Lunes lo escuchó en primera fila; Fermín le guardó el sitio
export const PrimeraFila: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="primerafila37">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 500, 1150, 1.2]])}>
          <SalonActos luz={0.8} />
          {[200, 440, 680, 920].map((x) => <g key={x}><rect x={x - 100} y="1350" width="200" height="200" rx="16" fill="#7a1a2a" stroke="#000" strokeWidth="5" /><rect x={x - 110} y="1530" width="220" height="60" fill="#5a1020" stroke="#000" strokeWidth="5" /></g>)}
          <g transform="translate(440 1530) scale(0.6)"><CajaLunes abierta /></g>
          <g transform="translate(700 1800) scale(0.82)"><Fermin cierre={0.45} mx={-50} /></g>
          <Cartel x={440} y={1180} w={360} k={aparece(g, 3409)} texto="RESERVADO" fs={40} fondo="#efe8d8" color="#1b1424" />
          <Cartel x={540} y={360} w={460} k={aparece(g, 3404)} texto="PRIMERA FILA" fs={48} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
