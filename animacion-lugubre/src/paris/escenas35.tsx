import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Remedios } from "../abuela/escenas8";
import { Catedral } from "../navidad/escenas26";
import { Bocadillo, Cartel, Cielo, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Calavera, Rotulo, Senor, Senora } from "../serie3/piezas3";


const Torre: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-260,0 C-160,-200 -80,-500 -40,-1000 L40,-1000 C80,-500 160,-200 260,0 L170,0 C120,-120 -120,-120 -170,0 Z" fill="#6a5a4a" stroke="#000" strokeWidth="6" />
    <path d="M-180,-300 L180,-300 M-110,-600 L110,-600" stroke="#000" strokeWidth="10" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-150 + i * 6},${-30 - i * 95} L${150 - i * 6},${-80 - i * 95}`} stroke="#4a3a2a" strokeWidth="3" />)}
    <path d="M0,-1000 L0,-1120" stroke="#000" strokeWidth="8" />
  </g>
);

// Pared de calaveras (rellena el ancho)
const ParedHuesos: React.FC<{ y0?: number; filas?: number; sonrien?: boolean }> = ({ y0 = 500, filas = 8, sonrien = false }) => (
  <g>
    <rect width="1080" height="1920" fill="#2a2420" />
    {Array.from({ length: filas }).map((_, r) => (
      <g key={r}>
        <rect x="0" y={y0 + r * 130 + 60} width="1080" height="40" fill="#c8bca0" />
        {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={i * 130 + (r % 2) * 60} cy={y0 + r * 130 + 80} rx="60" ry="14" fill="#d8ccb0" stroke="#000" strokeWidth="2" />)}
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={"c" + i} transform={`translate(${30 + i * 130 + (r % 2) * 60} ${y0 + r * 130 + 20}) scale(0.55)`}>
            <Calavera color="#e0d4b8" />
            {sonrien && <path d="M-30,40 C-10,56 10,56 30,40" stroke="#000" strokeWidth="5" fill="none" />}
          </g>
        ))}
      </g>
    ))}
    <path d="M0,0 L0,420 C200,300 880,300 1080,420 L1080,0 Z" fill="#1b1612" />
    <rect x="-20" y="1650" width="1120" height="300" fill="#3a3028" />
  </g>
);

const Turista: React.FC<{ frame: number; flash?: boolean }> = ({ frame, flash = false }) => (
  <g>
    <Senor id="turista35" frame={frame} ropa="#e8a03a" pelo="#c8a050" boca="sonrisa" brazos="papel" extra={<g><path d="M-110,-70 C-110,-150 110,-150 110,-70 Z" fill="#4a9ae8" stroke="#000" strokeWidth="4" /><rect x="-120" y="-80" width="160" height="22" fill="#4a9ae8" stroke="#000" strokeWidth="3" /></g>} />
    {flash && <circle cx="0" cy="-470" r="120" fill="#fff" opacity="0.8" />}
  </g>
);

const Guardia: React.FC<{ frame: number; boca?: "o" | "linea"; cierre?: number }> = ({ frame, boca = "linea", cierre }) => (
  <Senor id="guardia35" frame={frame} ropa="#2a3a5a" pelo="#3a2a1a" boca={boca} cierre={cierre}
    extra={<g><path d="M-100,-110 C-100,-170 100,-170 100,-110 Z" fill="#1b2438" stroke="#000" strokeWidth="5" /><path d="M-100,-110 L120,-110 L140,-92 L-100,-92 Z" fill="#0b0a10" /><circle cx="0" cy="-140" r="10" fill="#c9b04a" /></g>} />
);

// 1. Viaje a París: Mamá quería la Torre Eiffel, Fermín las catacumbas; votación
export const Votacion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="votacion35">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <Cartel x={540} y={300} w={560} k={aparece(g, 58)} texto="VIAJE A PARÍS" fs={56} fondo="#1b1424" color="#c9b04a" />
          <g transform="translate(540 470)" opacity={aparece(g, 125)}>
            <rect x="-400" y="-60" width="800" height="380" fill="#efe8d8" stroke="#000" strokeWidth="5" />
            <path d="M0,-60 L0,320" stroke="#000" strokeWidth="4" />
            <g transform="translate(-200 140) scale(0.14)"><Torre /></g>
            <g transform="translate(200 90)" opacity={aparece(g, 232)}><Calavera s={0.9} /></g>
            <text x="-200" y="230" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1424">{g >= 140 ? "1" : ""}</text>
            <text x="200" y="230" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1424">{g >= 304 ? "2" : g >= 232 ? "1" : ""}</text>
            {g >= 394 && <g><text x="200" y="300" textAnchor="middle" fontFamily={fuenteMano} fontSize="34" fill="#8a8478">+1 Lunes</text><path d="M110,290 L290,290" stroke="#c8142c" strokeWidth="6" /></g>}
          </g>
          <g transform="translate(200 1740) scale(0.9)"><Mama /></g>
          <g transform="translate(560 1780) scale(0.76)"><EddaCuerpo id="edVo35" brazos="juntas" cierre={cierreAuto(g, 0.6)} /></g>
          <g transform="translate(880 1800) scale(0.8)"><Fermin cierre={0.4} mx={-40} /></g>
          <Bocadillo x={300} y={980} w={460} k={g >= 382 ? aparece(g, 382) : 0} fs={32}>«Lunes no cuenta.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. En el avión, Fermín no durmió: no se fía de ningún vehículo que no conduzca él
export const Avion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="avion35">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 560, 950, 1.1]])}>
          <rect width="1080" height="1920" fill="#d8d4cc" />
          <g transform="translate(300 700)">
            <rect x="-150" y="-200" width="300" height="400" rx="140" fill="#9ac8e8" stroke="#8a8a8a" strokeWidth="30" />
            {[0, 1].map((i) => <ellipse key={i} cx={((frame * 3 + i * 200) % 400) - 200} cy={-40 + i * 90} rx="80" ry="24" fill="#f4f4f4" />)}
          </g>
          <rect x="-20" y="1100" width="1120" height="900" fill="#3a4a6a" />
          <g transform="translate(680 1840) scale(0.9)"><Fermin cierre={0} mx={-30} /></g>
          {[0, 1, 2].map((i) => <rect key={i} x={40 + i * 340} y="1150" width="300" height="700" rx="40" fill="#2a3a5a" stroke="#000" strokeWidth="5" opacity={i === 1 ? 0 : 1} />)}
          <Nota x={680} y={680} k={aparece(g, 496)} fs={46}>(no durmió)</Nota>
          <Bocadillo x={560} y={540} w={820} k={g >= 551 ? aparece(g, 551) : 0} fs={30}>«No me fío de lo que no conduzco yo.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Primer día: Torre Eiffel; cuarenta fotos; salgo igual en todas; parezco un pararrayos
export const Eiffel: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fotos = g >= 828 && g < 953;
  const lejos = g >= 953;
  return (
    <AbsoluteFill>
      <Lienzo id="eiffel35">
        {!fotos && !lejos && (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
            <Cielo dia suelo="#8a8a7a" />
            <g transform="translate(700 1650) scale(1.15)"><Torre /></g>
            <Rotulo k={aparece(g, 650)} texto="Día 1" y={260} />
            <g transform="translate(220 1740) scale(0.9)"><Mama /></g>
            <Nota x={700} y={300} k={aparece(g, 758)} fs={44}>(muy alta)</Nota>
          </g>
        )}
        {fotos && (
          <g>
            <rect width="1080" height="1920" fill="#1b1424" />
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={i} transform={`translate(${280 + (i % 2) * 520} ${480 + Math.floor(i / 2) * 420}) rotate(${(i * 7) % 11 - 5})`} opacity={aparece(g, 828 + i * 6)}>
                <rect x="-200" y="-180" width="400" height="360" fill="#f4f4f4" stroke="#000" strokeWidth="5" />
                <rect x="-170" y="-150" width="340" height="250" fill="#9aa8b4" />
                <g transform="translate(-60 95) scale(0.1)"><Torre /></g>
                <g transform="translate(80 95) scale(0.3)"><EddaCuerpo id={`edFo35${i}`} brazos="juntas" cierre={0.6} /></g>
              </g>
            ))}
            <Cartel x={540} y={260} w={420} k={aparece(g, 828)} texto="40 FOTOS" fs={56} fondo="#efe8d8" color="#1b1424" />
            <Nota x={540} y={1700} k={aparece(g, 905)} fs={50}>(igual en todas)</Nota>
          </g>
        )}
        {lejos && (
          <g transform={camara(frame, [[953 - desde, 540, 1050, 1.0], [dur, 540, 1100, 1.1]])}>
            <Cielo dia suelo="#8a8a7a" />
            <g transform="translate(540 1650) scale(1.3)"><Torre /></g>
            <g transform="translate(850 1650) scale(0.16)"><EddaCuerpo id="edPa35" brazos="colgando" cierre={0.5} /></g>
            <path d="M850,1555 L850,1520" stroke="#1b1424" strokeWidth="3" />
            {g >= 991 && (frame % 20 < 4) && <path d="M835,1380 L865,1440 L845,1440 L870,1515" stroke="#f2e04a" strokeWidth="6" fill="none" />}
            <Nota x={850} y={1180} k={aparece(g, 974)} fs={44}>(yo)</Nota>
            <path d="M850,1200 L850,1330" stroke="#e9e4d4" strokeWidth="4" opacity={aparece(g, 974)} />
            <Cartel x={540} y={300} w={460} k={aparece(g, 988)} texto="PARARRAYOS" fs={50} fondo="#1b1424" color="#f2e04a" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Segundo día: las catacumbas. Seis millones bajo tierra.
export const Catacumbas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="catacumbas35">
        <g transform={camara(frame, [[0, 540, 1000, 1.0], [dur, 540, 1100, 1.15]])}>
          <ParedHuesos />
          <Rotulo k={aparece(g, 1024)} texto="Día 2" y={220} />
          <Cartel x={540} y={380} w={600} k={g >= 1143 ? aparece(g, 1143) : 0} texto="6.000.000" fs={70} fondo="#1b1424" color="#e0d4b8" />
          <Nota x={540} y={1520} k={aparece(g, 1235)} fs={40}>(en fila)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Fermín se quitó el sombrero; la mejor organización de su vida; tomó notas
export const Organizacion: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="organiza35">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 560, 1000, 1.1]])}>
          <ParedHuesos />
          <g transform="translate(560 1820) scale(0.9)"><Fermin cierre={0.35} mx={-20} sombrero={g < 1385} habla={entre(g, 1456, 1570) ? 1 : 0} /></g>
          {g >= 1385 && <g transform="translate(760 1360) rotate(15)"><rect x="-40" y="-110" width="80" height="110" fill="#0b0a10" stroke="#000" strokeWidth="4" /><rect x="-70" y="-10" width="140" height="18" fill="#0b0a10" /></g>}
          <Bocadillo x={540} y={560} w={820} k={entre(g, 1456, 1575) ? aparece(g, 1456) : 0} fs={32}>«La mejor organización que he visto.»</Bocadillo>
          {g >= 1579 && (
            <g transform="translate(380 1180) rotate(-8)" opacity={aparece(g, 1579)}>
              <rect x="-90" y="-120" width="180" height="240" fill="#efe8d8" stroke="#000" strokeWidth="4" />
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M-60,${-80 + i * 45} L${40 - (i % 2) * 30},${-80 + i * 45}`} stroke="#1b1424" strokeWidth="4" />)}
            </g>
          )}
          <Nota x={380} y={960} k={g >= 1594 ? aparece(g, 1594) : 0} fs={40}>(tomó notas)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Dos horas en silencio; nadie me pidió que sonriera. Nadie que pudiera.
export const Silencio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sonrien = g >= 1932;
  return (
    <AbsoluteFill>
      <Lienzo id="silencio35">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [1932 - desde, 540, 1000, 1.1], [dur, 540, 800, 1.5]])}>
          <ParedHuesos sonrien={sonrien} />
          <g transform={`translate(${interpolate(g, [1625, 1932], [300, 640], clamp)} 1780) scale(0.78)`}><EddaCuerpo id="edSi35" brazos="juntas" cierre={0.55} paso={g < 1932 ? frame * 0.25 : 0} mx={20} /></g>
          <Nota x={540} y={430} k={entre(g, 1646, 1810) ? aparece(g, 1646) : 0} fs={46}>(dos horas)</Nota>
          <Nota x={540} y={430} k={entre(g, 1810, 1932) ? aparece(g, 1810) : 0} fs={40}>(nadie me pidió que sonriera)</Nota>
          <Nota x={540} y={560} k={sonrien ? aparece(g, 1944) : 0} fs={40}>(nadie que pudiera)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Mamá esperó fuera en una cafetería: para ver difuntos no hace falta salir de casa
export const Cafeteria: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="cafe35">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 520, 1050, 1.06]])}>
          <Cielo dia suelo="#9a8a7a" />
          <rect x="80" y="560" width="920" height="1090" fill="#c8b8a0" stroke="#000" strokeWidth="6" />
          <path d="M60,560 L1020,560 L980,760 L100,760 Z" fill="#c8142c" stroke="#000" strokeWidth="5" />
          {[160, 320, 480, 640, 800].map((x, i) => <path key={x} d={`M${x},560 L${x - 10},760`} stroke="#efe8d8" strokeWidth="40" opacity={i % 2 ? 1 : 0} />)}
          <text x="540" y="860" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize="60" fill="#1b1424">Café</text>
          <g transform="translate(360 1740) scale(0.92)"><Mama /></g>
          <rect x="560" y="1380" width="260" height="20" fill="#efe8d8" stroke="#000" strokeWidth="4" />
          <rect x="680" y="1400" width="20" height="250" fill="#1b1424" />
          <path d="M650,1380 L650,1340 L700,1340 L700,1380 Z" fill="#f4f4f4" stroke="#000" strokeWidth="3" />
          <Bocadillo x={540} y={500} w={860} k={g >= 2093 ? aparece(g, 2093) : 0} fs={30}>«Difuntos ya veo en casa, hija.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. La guía: ¿os ha gustado? Fermín: ¿aceptan sugerencias de iluminación? No. Tarjeta igualmente.
export const Guia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tarjeta = g >= 2511;
  return (
    <AbsoluteFill>
      <Lienzo id="guia35">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <ParedHuesos filas={3} y0={420} />
          <g transform="translate(280 1760) scale(0.9)"><Senora id="guia35" frame={frame} ropa="#2a6a5a" pelo="#6a3a22" boca={g >= 2434 && g < 2494 ? "linea" : "sonrisa"} /></g>
          <g transform="translate(820 1810) scale(0.82)"><Fermin cierre={0.4} mx={-60} habla={entre(g, 2324, 2430) ? 1 : 0} /></g>
          <Bocadillo x={300} y={900} w={520} k={entre(g, 2214, 2310) ? aparece(g, 2214) : 0} fs={32}>«¿Les ha gustado?»</Bocadillo>
          <Bocadillo x={660} y={860} w={720} k={entre(g, 2324, 2430) ? aparece(g, 2324) : 0} fs={30}>«¿Aceptan sugerencias de iluminación?»</Bocadillo>
          <Bocadillo x={300} y={900} w={260} k={entre(g, 2444, 2500) ? aparece(g, 2444) : 0} fs={40}>«No.»</Bocadillo>
          {tarjeta && (
            <g transform={`translate(${interpolate(g, [2511, 2530], [700, 460], clamp)} 1240) rotate(-6)`}>
              <rect x="-130" y="-60" width="260" height="120" fill="#141218" stroke="#c9b04a" strokeWidth="4" />
              <text y="-8" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="26" fill="#c9b04a">FUNERARIA</text>
              <text y="28" textAnchor="middle" fontFamily={fuenteMano} fontSize="26" fill="#e9e4d4">Fermín</text>
            </g>
          )}
          <Nota x={460} y={1100} k={g >= 2539 ? aparece(g, 2539) : 0} fs={36}>(igualmente)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Tercer día: Notre Dame, gárgolas de verdad; un turista me hizo una foto: pensaba que yo era de piedra
export const NotreDame: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const flash = entre(g, 2830, 2840);
  const piedra = g >= 2907;
  return (
    <AbsoluteFill>
      <Lienzo id="notre35">
        <g transform={camara(frame, [[0, 540, 900, 0.9], [2728 - desde, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cielo dia suelo="#8a8a7a" />
          <g transform="translate(540 1650) scale(1.25)"><Catedral /></g>
          <Rotulo k={aparece(g, 2556)} texto="Día 3" y={220} />
          <g transform="translate(320 1780) scale(0.78)" style={{ filter: piedra ? "grayscale(1) brightness(1.15)" : undefined }}><EddaCuerpo id="edNo35" brazos="juntas" cierre={0.5} mx={30} /></g>
          {g >= 2800 && <g transform="translate(840 1800) scale(0.8)"><Turista frame={frame} flash={flash} /></g>}
          <Nota x={320} y={1100} k={piedra ? aparece(g, 2907) : 0} fs={44}>(de piedra)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. A la abuela: una postal de las catacumbas para la nevera; para ir haciéndose a la idea
export const Postal: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="postal35">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 600, 1000, 1.1]])}>
          <Cuarto />
          <rect x="560" y="560" width="380" height="1090" rx="20" fill="#e8e8ec" stroke="#000" strokeWidth="6" />
          <path d="M560,960 L940,960" stroke="#000" strokeWidth="5" />
          <rect x="580" y="860" width="16" height="80" fill="#8a8a8a" />
          <g transform="translate(750 740) rotate(-5)" opacity={g >= 3112 ? 1 : 0}>
            <rect x="-120" y="-80" width="240" height="160" fill="#2a2420" stroke="#000" strokeWidth="4" />
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-70 + i * 70} -10) scale(0.35)`}><Calavera color="#e0d4b8" /></g>)}
            <text y="62" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="22" fill="#e0d4b8">PARIS</text>
            <circle cx="0" cy="-80" r="12" fill="#c8142c" stroke="#000" strokeWidth="3" />
          </g>
          <g transform="translate(300 1740) scale(0.82)"><Remedios cierre={cierreAuto(g, 0.5, 2)} mx={20} brazo={g < 3112 ? 1 : 0} /></g>
          <Nota x={350} y={700} k={g >= 3164 ? aparece(g, 3164) : 0} fs={40}>(haciéndose a la idea)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Lunes viajó en la maleta; en el control lo abrieron; el guardia y Lunes se miraron; nos dejaron pasar
export const Control: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const abierta = g >= 3386;
  const duelo = g >= 3422 && g < 3578;
  return (
    <AbsoluteFill>
      <Lienzo id="control35">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [3422 - desde, 540, 1050, 1.0], [3440 - desde, 560, 1100, 1.4], [3570 - desde, 560, 1100, 1.5], [3585 - desde, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <rect width="1080" height="1920" fill="#c8ccd0" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a8a90" />
          <rect x="40" y="1260" width="1000" height="60" fill="#3a3a42" stroke="#000" strokeWidth="5" />
          <Cartel x={540} y={330} w={560} k={aparece(g, 3345)} texto="CONTROL · AEROPUERTO" fs={40} fondo="#1b2438" color="#f4f4f4" />
          <g transform="translate(500 1260)">
            <rect x="-220" y="-40" width="440" height="40" fill="#5a1a2a" stroke="#000" strokeWidth="5" />
            {!abierta && <rect x="-220" y="-180" width="440" height="180" rx="16" fill="#5a1a2a" stroke="#000" strokeWidth="5" />}
            {abierta && <g transform="translate(0 -40) scale(0.6)"><CajaLunes abierta /></g>}
          </g>
          <g transform="translate(820 1800) scale(0.85)"><Guardia frame={frame} cierre={duelo ? 0 : undefined} boca={duelo ? "linea" : "linea"} /></g>
          {duelo && <path d="M560,1080 L760,1000" stroke="#c8142c" strokeWidth="5" strokeDasharray="16 12" />}
          <Cartel x={540} y={520} w={460} k={g >= 3578 ? aparece(g, 3578) : 0} texto="PUEDEN PASAR" fs={44} fondo="#5ac85a" color="#1b1424" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
