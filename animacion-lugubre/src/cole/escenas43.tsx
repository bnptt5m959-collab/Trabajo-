import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Lapida } from "../cita/escenas2";
import { Bocadillo, Cartel, CocheFunebre, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Aula, Conserje, Lucia, Marcos, Mesa, Nino, Profe, Senor } from "../serie3/piezas3";

const Reloj: React.FC<{ g: number; a: number; hora: string }> = ({ g, a, hora }) => (
  <g transform="translate(540 220)" opacity={aparece(g, a)}>
    <rect x="-150" y="-60" width="300" height="110" rx="20" fill="#1b1424" stroke="#000" strokeWidth="5" />
    <text y="28" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="72" fill="#e9e4d4">{hora}</text>
  </g>
);

const Patio: React.FC = () => (
  <g>
    <rect width="1080" height="1920" fill="#a8b4c0" />
    <rect x="-20" y="900" width="1120" height="600" fill="#c8a88a" stroke="#8a6a4a" strokeWidth="6" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60 + i * 200} y={1000} width="120" height="160" fill="#e9e4d4" stroke="#8a6a4a" strokeWidth="5" />)}
    <rect x="-20" y="1500" width="1120" height="450" fill="#9a9a9a" />
  </g>
);

const Mochila: React.FC = () => (
  <g>
    <rect x="-50" y="-70" width="100" height="120" rx="20" fill="#2a2234" stroke="#000" strokeWidth="5" />
    <rect x="-34" y="-30" width="68" height="40" rx="8" fill="#3a3448" stroke="#000" strokeWidth="3" />
  </g>
);

// 1. Me han pedido que cuente un día normal en el colegio
export const Intro: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="intro43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(540 1790) scale(0.82)"><EddaCuerpo id="edIn43" brazos="libro" cierre={cierreAuto(g, 0.55)} /></g>
          <Cartel x={540} y={380} w={560} k={aparece(g, 98)} texto="UN DÍA NORMAL" fs={52} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. 7:30. Llego antes que el conserje. Me ve y se santigua. Es nuestro saludo
export const Escalera: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const llega = interpolate(g, [414, 450], [1300, 820], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="escalera43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#3a4258" />
          <rect x="140" y="560" width="800" height="1000" fill="#8a7a6a" stroke="#000" strokeWidth="6" />
          <rect x="400" y="1000" width="280" height="560" fill="#4a2a1a" stroke="#000" strokeWidth="6" />
          <text x="540" y="700" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#1b1424">COLEGIO</text>
          {[0, 1, 2].map((i) => <rect key={i} x={260 - i * 40} y={1560 + i * 60} width={560 + i * 80} height="60" fill="#9a9a9a" stroke="#000" strokeWidth="4" />)}
          <g transform="translate(420 1650) scale(0.62)"><EddaCuerpo id="edEs43" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          {g >= 414 && <g transform={`translate(${llega} 1820) scale(0.8)`}><Conserje frame={frame} boca="o" /></g>}
          <Reloj g={g} a={218} hora="7:30" />
          <Nota x={820} y={900} k={aparece(g, 448)} fs={42}>(se santigua)</Nota>
          <Cartel x={540} y={440} w={420} k={aparece(g, 520)} texto="NUESTRO SALUDO" fs={44} fondo="#efe8d8" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. 8:30 Matemáticas. 7 × 8 = 56, los años del señor de la lápida. No me ha puesto positivo
export const Mates: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="mates43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Aula texto={g >= 776 ? "7 × 8 = 56" : g >= 720 ? "7 × 8 = ?" : "MATEMÁTICAS"} />
          <g transform="translate(250 1820) scale(0.8)"><Profe frame={frame} boca={g >= 986 ? "linea" : "sonrisa"} /></g>
          <g transform="translate(780 1800) scale(0.72)"><EddaCuerpo id="edMa43" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          {g >= 847 && <g opacity={aparece(g, 847)}><Lapida x={780} y={1080} s={0.7} texto={["56", "AÑOS"]} /></g>}
          <Reloj g={g} a={596} hora="8:30" />
          <Cartel x={540} y={780} w={420} k={aparece(g, 1006)} texto="SIN POSITIVO" fs={48} fondo="#c8142c" color="#f4f0e6" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. 10:00 Lengua: una frase con «alegría». «La alegría es pasajera». La han colgado en orientación
export const Lengua: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const corcho = g >= 1392;
  return (
    <AbsoluteFill>
      <Lienzo id="lengua43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          {!corcho ? <Aula texto="ALEGRÍA" /> : (
            <g>
              <rect width="1080" height="1920" fill="#d8d0b8" />
              <rect x="140" y="320" width="800" height="600" fill="#c8945a" stroke="#6a4a30" strokeWidth="18" />
              <rect x="-20" y="1650" width="1120" height="300" fill="#8a6a4a" />
            </g>
          )}
          <g transform={corcho ? "translate(540 640) rotate(-3)" : "translate(540 1200) rotate(2)"} opacity={aparece(g, 1287)}>
            <rect x="-260" y="-110" width="520" height="220" fill="#f8f6ee" stroke="#000" strokeWidth="5" />
            <text y="10" textAnchor="middle" fontFamily={fuenteMano} fontSize="42" fill="#1b1424">La alegría es pasajera.</text>
            {corcho && <circle cy="-90" r="14" fill="#c8142c" stroke="#000" strokeWidth="3" />}
          </g>
          {corcho && <Cartel x={540} y={1020} w={560} k={aparece(g, 1471)} texto="ORIENTACIÓN" fs={50} fondo="#1b1424" color="#e9e4d4" />}
          <g transform="translate(780 1800) scale(0.72)"><EddaCuerpo id="edLe43" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Reloj g={g} a={1069} hora="10:00" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. 11:00 Recreo. Lucía con la pandereta, Marcos con malabares. Yo en mi banco con Lunes. Nada
export const Recreo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="recreo43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Patio />
          <g transform={`translate(200 ${1800 - Math.abs(Math.sin(frame * 0.2)) * 20})`}><Lucia frame={frame} brazos="arriba" /></g>
          <g transform={`translate(200 ${1210 - Math.abs(Math.sin(frame * 0.2)) * 20})`}>
            <circle r="44" fill="#f2d04a" stroke="#000" strokeWidth="5" />
            {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i) * 34} cy={Math.sin(i) * 34} r="7" fill="#c8a02a" />)}
          </g>
          <g transform="translate(470 1800)"><Marcos frame={frame} brazos="arriba" /></g>
          {[0, 1, 2].map((i) => {
            const t = frame * 0.12 + (i * Math.PI * 2) / 3;
            return <circle key={i} cx={470 + Math.cos(t) * 70} cy={1160 - Math.abs(Math.sin(t)) * 140} r="18" fill={["#e84a6a", "#4a9ae8", "#f2d04a"][i]} stroke="#000" strokeWidth="3" />;
          })}
          <rect x="680" y="1640" width="360" height="30" fill="#5a3a1a" stroke="#000" strokeWidth="4" />
          <rect x="700" y="1670" width="20" height="120" fill="#3a2a1a" />
          <rect x="1000" y="1670" width="20" height="120" fill="#3a2a1a" />
          <g transform="translate(800 1640) scale(0.6)"><EddaCuerpo id="edRe43" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <g transform="translate(950 1630)"><Mochila /></g>
          <g transform="translate(950 1560) scale(0.18)" opacity={aparece(g, 1862)}><CajaLunes abierta /></g>
          <Reloj g={g} a={1575} hora="11:00" />
          <Cartel x={540} y={460} w={300} k={aparece(g, 2000)} texto="NADA" fs={60} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. 12:00 Gimnasia: correr diez minutos. Yo camino, con dignidad. «Pareces un cortejo fúnebre»
export const Gimnasia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const edda = interpolate(g, [2212, 2548], [100, 560], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="gimnasia43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#d8c8a0" />
          <rect x="-20" y="1550" width="1120" height="400" fill="#c89a5a" />
          <path d="M-20,1700 L1100,1700" stroke="#f4f0e6" strokeWidth="8" />
          {[0, 1, 2].map((i) => {
            const x = ((frame * 14 + i * 400) % 1400) - 150;
            return <g key={i} transform={`translate(${x} 1780)`}><Nino i={i + 1} frame={frame} s={0.42} brazos="arriba" /></g>;
          })}
          <g transform={`translate(${edda} 1800) scale(0.62)`}><EddaCuerpo id="edGi43" brazos="juntas" cierre={0.6} paso={frame * 0.15} /></g>
          <g transform="translate(880 1800) scale(0.8)"><Senor id="gimprofe43" frame={frame} ropa="#c8142c" boca="o" bigote /></g>
          <Reloj g={g} a={2042} hora="12:00" />
          <Cartel x={540} y={440} w={420} k={aparece(g, 2160)} texto="10 MINUTOS" fs={50} fondo="#1b1424" color="#e9e4d4" />
          <Bocadillo x={600} y={640} w={620} k={g >= 2356 ? aparece(g, 2356) : 0} fs={34}>«Pareces un cortejo fúnebre.»</Bocadillo>
          <Nota x={300} y={1060} k={aparece(g, 2486)} fs={42}>(qué bonito)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. 14:00 Comedor. Lentejas, en silencio, una a una
export const Comedor: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const quedan = Math.max(3, 18 - Math.floor(Math.max(0, g - 2709) / 8));
  return (
    <AbsoluteFill>
      <Lienzo id="comedor43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1150, 1.15]])}>
          <rect width="1080" height="1920" fill="#c8c0a8" />
          <g transform="translate(540 1640) scale(0.8)"><EddaCuerpo id="edCm43" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <Mesa y={1400} mantel="#e9e4d4" x1={140} x2={940} />
          <g transform="translate(540 1380)">
            <ellipse rx="150" ry="40" fill="#f4f4f4" stroke="#000" strokeWidth="5" />
            {Array.from({ length: quedan }).map((_, i) => <ellipse key={i} cx={-100 + (i % 9) * 25} cy={-10 + Math.floor(i / 9) * 18} rx="9" ry="6" fill="#8a5a2a" stroke="#000" strokeWidth="1.5" />)}
          </g>
          <Reloj g={g} a={2548} hora="14:00" />
          <Cartel x={540} y={440} w={400} k={aparece(g, 2651)} texto="LENTEJAS" fs={54} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={640} k={aparece(g, 2848)} fs={42}>(las más tristes)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. 15:00 Plástica: dibujar a la familia. Todo en negro. Negro mate y negro brillante
export const Plastica: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="plastica43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Aula texto={g >= 3412 ? "negro mate y brillante" : "MI FAMILIA"} />
          <g transform="translate(540 1020)">
            <rect x="-380" y="-220" width="760" height="440" fill="#f8f6ee" stroke="#000" strokeWidth="6" />
            <g transform="translate(-230 180) scale(0.42)" opacity={aparece(g, 3089)}><Mama /></g>
            <g transform="translate(0 180) scale(0.38)" opacity={aparece(g, 3133)}><Fermin sombrero /></g>
            <g transform="translate(240 120) scale(0.4)" opacity={aparece(g, 3182)}><CajaLunes abierta /></g>
          </g>
          <g transform="translate(220 1820) scale(0.78)"><Profe frame={frame} boca={entre(g, 3248, 3349) ? "o" : "sonrisa"} /></g>
          <g transform="translate(820 1800) scale(0.72)"><EddaCuerpo id="edPl43" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Reloj g={g} a={2902} hora="15:00" />
          <Nota x={240} y={1340} k={entre(g, 3248, 3349) ? aparece(g, 3248) : 0} fs={40}>(¿y los colores?)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. 17:00 Salida. Todos corren con sus padres. A mí me recoge Fermín en el coche fúnebre. Me abren paso
export const Salida: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const coche = interpolate(g, [3737, 3790], [1600, 560], clamp);
  const apartan = interpolate(g, [3805, 3860], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="salida43">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#8a94a8" />
          <rect x="-20" y="1450" width="1120" height="500" fill="#6a6a6a" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${200 + i * 280 + (i === 1 ? -1 : 1) * apartan * 200 * (i - 1)} ${1500 + i * 10})`}>
              <Nino i={i + 2} frame={frame} s={0.38} brazos={g >= 3595 && g < 3671 ? "arriba" : "abajo"} boca={apartan > 0 ? "o" : "sonrisa"} />
            </g>
          ))}
          {g >= 3737 && <g transform={`translate(${coche} 1820) scale(0.75)`}><CocheFunebre rueda={g < 3790 ? frame * 4 : 0} /></g>}
          <g transform="translate(900 1820) scale(0.62)"><EddaCuerpo id="edSa43" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Reloj g={g} a={3502} hora="17:00" />
          <Nota x={540} y={1100} k={aparece(g, 3862)} fs={44}>(me abren paso)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Mañana, otra vez. Lunes dice que lo he hecho muy bien. No lo dice, pero lo sé
export const Manana: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="manana43">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 950, 1.08]])}>
          <Cuarto />
          <rect x="120" y="1560" width="840" height="40" fill="#3a2a24" stroke="#000" strokeWidth="5" />
          <g transform="translate(380 1480)"><CajaLunes abierta antena={Math.sin(frame * 0.05) * 0.4} /></g>
          <g transform="translate(800 1800) scale(0.72)"><EddaCuerpo id="edMn43" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Cartel x={540} y={460} w={460} k={aparece(g, 3926)} texto="MAÑANA, OTRA VEZ" fs={46} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={380} y={1200} k={aparece(g, 4073)} fs={42}>(no lo dice)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
