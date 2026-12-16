import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Gato, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";

type Boca = "o" | "linea" | "sonrisa" | "nervios";
const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;

const Vecino: React.FC<{ frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel"; cierre?: number }> = ({ frame, boca = "sonrisa", brazos = "abajo", cierre }) => (
  <Adulto id="vecino28" frame={frame} ropa="#c8842a" pantalon="#4a5a3a" boca={boca} brazos={brazos} cierre={cierre}
    pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#8a6a4a" stroke="#000" strokeWidth="5" />}
    extra={<path d="M-50,40 C-25,30 25,30 50,40 L40,60 C20,50 -20,50 -40,60 Z" fill="#6a4a2a" />} />
);

// Gato con capa opcional (sentado, base en 0)
const Baron: React.FC<{ frame: number; capa?: boolean; s?: number; ronronea?: boolean; fijo?: boolean }> = ({ frame, capa = false, s = 1.5, ronronea = false, fijo = false }) => (
  <g transform={`scale(${s})`}>
    {capa && <path d="M-70,-120 C-110,-40 -110,0 -100,10 L100,10 C110,0 110,-40 70,-120 Z" fill="#5c1628" stroke="#000" strokeWidth="4" />}
    <Gato fase={fijo ? 0 : frame * 0.1} sentado />
    {capa && <path d="M-50,-110 L50,-110" stroke="#c9b04a" strokeWidth="8" />}
    {ronronea && [0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 16},-190 q8,-10 0,-20 q-8,-10 0,-20`} stroke="#e9e4d4" strokeWidth="4" fill="none" opacity={Math.abs(Math.sin(frame * 0.3 + i))} />)}
  </g>
);

const Ventana: React.FC<{ atardecer?: boolean }> = ({ atardecer = false }) => (
  <g>
    <rect x="560" y="360" width="420" height="560" fill={atardecer ? "#c8643a" : "#141428"} stroke="#3a2418" strokeWidth="20" />
    {atardecer && <circle cx="770" cy="820" r="90" fill="#f2a03a" />}
    <path d="M770,360 L770,920 M560,640 L980,640" stroke="#3a2418" strokeWidth="14" />
    <rect x="540" y="910" width="460" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
  </g>
);

const Mesita: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 1650)`}>
    <rect x="-200" y="-330" width="400" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
    <rect x="-180" y="-290" width="30" height="290" fill="#3a2418" />
    <rect x="150" y="-290" width="30" height="290" fill="#3a2418" />
  </g>
);

// 1. Bigotes, el gato del vecino; ahora se llama Barón
export const Bigotes: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const tacha = interpolate(g, [236, 252], [0, 1], clamp);
  const baron = g >= 307;
  return (
    <AbsoluteFill>
      <Lienzo id="bigotes28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#9aa8b4" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#6a7a4a" />
          <path d="M-20,1500 L1100,1500" stroke="#f4efe0" strokeWidth="14" />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 95} y="1380" width="20" height="270" fill="#f4efe0" stroke="#000" strokeWidth="3" />)}
          <g transform="translate(340 1720)"><Vecino frame={frame} brazos="papel" /></g>
          <g transform="translate(340 1290)"><Baron frame={frame} s={1.4} /></g>
          <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edBi28" brazos="juntas" cierre={0.5} mx={-40} /></g>
          <g transform={`translate(700 520) rotate(-3) scale(${aparece(g, 154)})`}>
            <rect x="-260" y="-80" width="520" height="160" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            <text y="25" textAnchor="middle" fontFamily={fuenteMano} fontSize="64" fill="#1b1424">Bigotes</text>
            {tacha > 0 && <path d={`M-230,30 L${-230 + 460 * tacha},-30`} stroke="#c8142c" strokeWidth="16" strokeLinecap="round" />}
          </g>
          {baron && (
            <g transform={`translate(640 740) rotate(2) scale(${aparece(g, 330)})`}>
              <rect x="-260" y="-90" width="520" height="180" fill="#1b1424" stroke="#c9b04a" strokeWidth="6" />
              <text y="32" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="86" fill="#c9b04a">Barón</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Entró por mi ventana y se tumbó junto a Lunes
export const Entra: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 457 ? 0 : g < 631 ? 1 : 2;
  const mira = g < 514 ? 0 : g < 567 ? 1 : 2;
  const x = fase === 0 ? interpolate(g, [368, 450], [860, 760], clamp) : fase === 1 ? 760 : 620;
  const y = fase === 0 ? 900 : fase === 1 ? 900 : 1310;
  return (
    <AbsoluteFill>
      <Lienzo id="entra28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1100, 1.1]])}>
          <Cuarto />
          <Ventana />
          <Mesita x={430} />
          <g transform="translate(240 1320)"><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.3)} alto={150} /></g>
          <g transform="translate(330 1320)"><Vela luz={0.85 + 0.15 * Math.sin(frame * 0.27)} alto={110} /></g>
          <g transform="translate(470 1260) scale(0.6)"><CajaLunes abierta /></g>
          <g transform={`translate(${x} ${y}) scale(${mira === 1 ? -1 : 1} 1)`}>
            <Baron frame={frame} s={1.1} />
          </g>
          {g >= 688 && <path d="M560,1180 C580,1150 610,1150 620,1180 C630,1150 660,1150 680,1180 C680,1210 620,1240 620,1240 C620,1240 560,1210 560,1180 Z" fill="#7a3a9a" opacity={aparece(g, 688)} transform="translate(0 -60)" />}
          <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edEt28" brazos="juntas" cierre={0.5} mx={-30} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Le dije que se fuera. No se fue. Le respeté.
export const Respeto: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const asiente = g >= 875 ? Math.sin((g - 875) * 0.5) * 6 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="respeto28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <g transform="translate(330 1700)"><Baron frame={frame} s={1.6} fijo /></g>
          <g transform={`translate(760 1720) scale(0.8) rotate(${asiente} 0 -600)`}><EddaCuerpo id="edRs28" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Bocadillo x={720} y={720} w={360} k={entre(g, 766, 827) ? aparece(g, 766) : 0} oscuro>«Vete.»</Bocadillo>
          <Nota x={330} y={1300} k={entre(g, 827, 875) ? aparece(g, 827) : 0} fs={44}>(no.)</Nota>
          <Cartel x={540} y={460} w={380} k={aparece(g, 875)} texto="respeto." fs={60} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Viene cada tarde a las seis
export const Seis: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="seis28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <Ventana />
          <g transform="translate(770 905)"><Baron frame={frame} s={1.1} /></g>
          <g transform="translate(250 480)">
            <circle r="110" fill="#f4efe0" stroke="#000" strokeWidth="8" />
            <path d="M0,0 L0,-80 M0,0 L0,70" stroke="#000" strokeWidth="10" strokeLinecap="round" />
            <text y="170" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#e9e4d4">18:00</text>
          </g>
          <Nota x={300} y={1000} k={aparece(g, 1000)} fs={40}>· sin invitación</Nota>
          {g >= 1049 && (
            <g transform={`translate(300 1180) scale(${aparece(g, 1049)})`}>
              <ellipse rx="90" ry="34" fill="#c8142c" stroke="#000" strokeWidth="5" />
              <ellipse cy="-10" rx="70" ry="18" fill="#5a1a1a" />
              <path d="M-110,-60 L110,60" stroke="#e9e4d4" strokeWidth="10" />
            </g>
          )}
          <Nota x={300} y={1320} k={aparece(g, 1108)} fs={40}>· y viene igual</Nota>
          <Cartel x={540} y={1520} w={680} k={aparece(g, 1157)} texto="la relación más sana" fs={48} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. No es mi mascota; es mi alumno. Lección uno: quedarse quieto.
export const Alumno: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="alumno28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <rect x="120" y="280" width="840" height="520" fill="#2e3a3a" stroke="#3a2418" strokeWidth="18" />
          <text x="540" y="400" textAnchor="middle" fontFamily={fuenteMano} fontSize="56" fill="#e9e4d4" opacity={aparece(g, 1249)}>mascota</text>
          {g >= 1331 && <path d="M380,385 L700,385" stroke="#e9e4d4" strokeWidth="8" />}
          <text x="540" y="480" textAnchor="middle" fontFamily={fuenteMano} fontSize="56" fill="#e9e4d4" opacity={aparece(g, 1331)}>alumno</text>
          <text x="540" y="620" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#c9b04a" opacity={aparece(g, 1377)}>Lección 1: quedarse quieto</text>
          <rect x="230" y="1400" width="300" height="30" fill="#3a2418" stroke="#000" strokeWidth="5" />
          <g transform="translate(380 1400)"><Baron frame={frame} s={1.3} fijo /></g>
          {g >= 1477 && (
            <g transform={`translate(560 1080) rotate(-10) scale(${aparece(g, 1477)})`}>
              <circle r="80" fill="none" stroke="#c8142c" strokeWidth="10" />
              <text y="26" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#c8142c">10</text>
            </g>
          )}
          <g transform="translate(820 1720) scale(0.72)"><EddaCuerpo id="edAl28" brazos="libro" cierre={0.5} mx={-30} /></g>
          <Nota x={380} y={1530} k={aparece(g, 1532)} fs={40}>(es un gato)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Lección dos: no ronronear en público
export const Ronronear: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="ronronear28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1150, 1.2]])}>
          <Cuarto />
          <rect x="120" y="280" width="840" height="520" fill="#2e3a3a" stroke="#3a2418" strokeWidth="18" />
          <text x="540" y="560" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#c9b04a">Lección 2: no ronronear</text>
          <g transform="translate(540 1650)"><Baron frame={frame} s={2.2} ronronea={g >= 1640} /></g>
          {g >= 1640 && <Nota x={760} y={1100} k={1} fs={50}>rrrrrr…</Nota>}
          <Cartel x={540} y={980} w={460} k={aparece(g, 1711)} texto="le está costando" fs={46} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Lección tres: mirar fijamente. Mamá se va a casa de la abuela.
export const Fijamente: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 1933 ? 0 : g < 2040 ? 1 : 2;
  const minutos = Math.min(40, Math.floor(interpolate(g, [1950, 2030], [0, 40], clamp)));
  const sale = interpolate(g, [2045, 2110], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="fijamente28">
        {fase === 0 && (
          <g>
            <rect width="1080" height="960" fill="#1b1424" />
            <rect y="960" width="1080" height="960" fill="#141218" />
            <g transform="translate(540 760) scale(3.2)"><Baron frame={frame} s={1} fijo /></g>
            <g transform={cabeza(540, 1440, 1.2)}><EddaCabeza id="edFi28" cierre={0.55} mx={0} my={-20} /></g>
            <path d="M0,960 L1080,960" stroke="#000" strokeWidth="14" />
            <Cartel x={540} y={200} w={600} k={1} texto="Lección 3: mirar fijamente" fs={42} fondo="#2e3a3a" color="#c9b04a" />
            <Cartel x={540} y={960} w={420} k={aparece(g, 1873)} texto="me ha superado" fs={46} r={0} />
          </g>
        )}
        {fase > 0 && (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <Cuarto />
            <g transform="translate(260 1700)"><Baron frame={frame} s={1.5} fijo /></g>
            <g transform={`translate(${740 + sale * 500} 1720)`}>
              <Mama susto={1} />
              {fase === 2 && <g transform="translate(110 -60)"><rect x="-60" y="-120" width="120" height="120" rx="12" fill="#5a3a5a" stroke="#000" strokeWidth="5" /></g>}
            </g>
            <Cartel x={540} y={420} w={420} k={1} texto={`${minutos} minutos`} fs={56} fondo="#1b1424" color="#e9e4d4" />
            <Nota x={540} y={540} k={aparece(g, 2040)} fs={40}>→ casa de la abuela</Nota>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. El vecino pregunta: ya no juega con el ovillo
export const Pregunta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const ventana = g >= 2292;
  return (
    <AbsoluteFill>
      <Lienzo id="pregunta28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          {!ventana ? (
            <g>
              <Cuarto />
              <rect x="80" y="760" width="420" height="890" fill="#5a3a22" stroke="#000" strokeWidth="8" />
              <g transform="translate(300 1720)"><Vecino frame={frame} boca="o" brazos={g >= 2190 ? "papel" : "abajo"} /></g>
              {g >= 2190 && (
                <g transform="translate(300 1220)">
                  <circle r="56" fill="#e8445a" stroke="#000" strokeWidth="5" />
                  <path d="M-50,-20 C-20,-40 20,30 50,10 M-40,30 C-10,10 10,50 40,30" stroke="#a82a3a" strokeWidth="5" fill="none" />
                </g>
              )}
              <g transform="translate(800 1720) scale(0.62)"><EddaCuerpo id="edPg28" brazos="juntas" cierre={0.5} mx={-40} /></g>
            </g>
          ) : (
            <g>
              <Cuarto />
              <Ventana atardecer />
              <g transform="translate(770 905) scale(-1 1)"><Baron frame={frame} s={1.2} fijo /></g>
              <Nota x={770} y={1080} k={aparece(g, 2378)} fs={44}>con desprecio</Nota>
              <g transform="translate(250 1720) scale(0.62)"><EddaCuerpo id="edPg28b" brazos="juntas" cierre={0.5} mx={40} /></g>
              <Bocadillo x={330} y={1160} w={420} k={aparece(g, 2462)} fs={30} oscuro>«Está madurando.»</Bocadillo>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Fermín le hace una capa con forro de ataúd
export const Capa: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const puesta = g >= 2600;
  return (
    <AbsoluteFill>
      <Lienzo id="capa28">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1150, 1.18]])}>
          <Cuarto />
          <g transform="translate(300 1720) scale(0.85)"><Fermin cierre={0.35} mx={30} /></g>
          {!puesta && (
            <g transform="translate(420 1180)">
              <path d="M-120,-80 C-160,40 -160,80 -150,100 L150,100 C160,80 160,40 120,-80 Z" fill="#5c1628" stroke="#000" strokeWidth="5" />
              <Nota x={0} y={170} k={1} fs={34}>forro de ataúd</Nota>
            </g>
          )}
          <g transform="translate(720 1690)"><Baron frame={frame} s={2} capa={puesta} /></g>
          <Cartel x={720} y={900} w={380} k={aparece(g, 2641)} texto="perfecta" fs={56} fondo="#1b1424" color="#c9b04a" />
          <Nota x={720} y={1010} k={aparece(g, 2710)} fs={36}>(no se la quita)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Barón vigila: Lunes tiene guardaespaldas
export const Guardaespaldas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const fase = g < 2936 ? 0 : 1;
  return (
    <AbsoluteFill>
      <Lienzo id="guarda28">
        <g transform={camara(frame, [[0, 540, 1100, 1.1], [dur, 540, 1150, 1.25]])}>
          <rect width="1080" height="1920" fill={PALETA.noche} />
          <rect x="-20" y="1650" width="1120" height="300" fill="#1b1424" />
          <Mesita x={540} />
          <g transform="translate(540 1260) scale(0.8)"><CajaLunes abierta /></g>
          {fase === 0 && <g transform="translate(860 1650)"><Baron frame={frame} s={1.4} capa /></g>}
          {fase === 0 && <Nota x={540} y={900} k={aparece(g, 2843)} fs={44}>gato + polilla = ?</Nota>}
          {fase === 1 && (
            <g>
              <g transform="translate(760 1310)"><Baron frame={frame} s={1.1} capa fijo /></g>
              <Cartel x={540} y={860} w={560} k={aparece(g, 3053)} texto="GUARDAESPALDAS" fs={52} fondo="#1b1424" color="#c9b04a" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { cierreAuto };
