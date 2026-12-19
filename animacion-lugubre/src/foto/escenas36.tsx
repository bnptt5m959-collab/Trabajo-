import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { EddaCuerpo, Fermin, Mama, Polilla, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Remedios } from "../abuela/escenas8";
import { Cuervo } from "../cita/escenas2";
import { Bocadillo, Cartel, Cielo, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Baron, Nino, Rotulo, Senor, Senora } from "../serie3/piezas3";

const Calle: React.FC<{ dia?: boolean; apagado?: number }> = ({ dia = true, apagado = 0 }) => (
  <g>
    <Cielo dia={dia} suelo="#6a6a62" />
    {[60, 380, 700].map((x, i) => (
      <g key={x}>
        <rect x={x} y="760" width="300" height="890" fill={["#c8b8a0", "#b8a890", "#d0c0a8"][i]} stroke="#000" strokeWidth="5" />
        {[0, 1].map((k) => <rect key={k} x={x + 50 + k * 120} y="860" width="80" height="110" fill={apagado > 0.5 ? "#1b1826" : "#f2d070"} stroke="#000" strokeWidth="4" />)}
      </g>
    ))}
    <rect width="1080" height="1920" fill="#000" opacity={apagado * 0.6} />
  </g>
);

const Fotografo: React.FC<{ frame: number; boca?: "o" | "linea" | "sonrisa" | "nervios"; cierre?: number }> = ({ frame, boca = "sonrisa", cierre }) => (
  <Senor id="foto36" frame={frame} ropa="#8a6a4a" pelo="#3a2418" boca={boca} cierre={cierre} bigote
    extra={<path d="M-110,-70 C-100,-150 100,-150 110,-70 L80,-100 L-80,-100 Z" fill="#1b1424" stroke="#000" strokeWidth="4" />} />
);

const Tripode: React.FC<{ flash?: number; fundido?: boolean }> = ({ flash = 0, fundido = false }) => (
  <g>
    <path d="M0,-420 L-90,0 M0,-420 L90,0 M0,-420 L0,0" stroke="#2a2a30" strokeWidth="10" />
    <rect x="-110" y="-560" width="220" height="140" rx="12" fill="#1b1424" stroke="#000" strokeWidth="5" />
    <circle cx="0" cy="-490" r="50" fill="#3a3a52" stroke="#8a8a9a" strokeWidth="8" />
    <rect x="-60" y="-610" width="120" height="50" fill={fundido ? "#3a3a3a" : "#e8e8e8"} stroke="#000" strokeWidth="4" />
    {fundido && <path d="M-20,-590 L20,-580 M-10,-600 L10,-570" stroke="#1b1424" strokeWidth="4" />}
    {flash > 0 && <circle cx="0" cy="-585" r={200 * flash} fill="#fffbe8" opacity={flash} />}
  </g>
);

const Foto: React.FC<{ children: React.ReactNode; w?: number; h?: number }> = ({ children, w = 600, h = 520 }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h + 80} fill="#f4f4f0" stroke="#000" strokeWidth="6" />
    <svg x={-w / 2 + 30} y={-h / 2 + 30} width={w - 60} height={h - 60} viewBox={`${-(w - 60) / 2} ${-(h - 60) / 2} ${w - 60} ${h - 60}`} overflow="hidden">{children}</svg>
  </g>
);

// Mamá en silueta pequeña (para fotos)
const MamaMini: React.FC<{ s?: number; mancha?: boolean }> = ({ s = 0.4, mancha = false }) => (
  <g transform={`scale(${s})`}>
    <Mama />
    {mancha && <path d="M-110,-560 C-150,-600 -100,-690 -40,-660 C-20,-720 80,-720 90,-650 C160,-660 170,-570 110,-550 C80,-500 -80,-500 -110,-560 Z" fill="#e8e8ec" stroke="#b8b8c4" strokeWidth="6" />}
  </g>
);

// 1. En el pueblo hay un rumor: nadie ha visto nunca la cara de Mamá
export const Rumor: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="rumor36">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Calle />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${170 + i * 170} 1760) scale(0.8)`}><Senora id={`ve36${i}`} frame={frame} ropa={["#8a5a7a", "#5a7a8a", "#7a7a4a"][i]} boca={i === 1 ? "o" : "linea"} /></g>)}
          <g transform="translate(860 1720)"><Mama /></g>
          <text x="860" y="1090" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="120" fill="#c8142c" opacity={aparece(g, 161)}>?</text>
          <Cartel x={540} y={340} w={360} k={aparece(g, 88)} texto="RUMOR" fs={60} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={340} y={940} k={aparece(g, 131)} fs={36}>(psss, psss)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Es verdad. Ni yo. Y vivo con ella.
export const NiYo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="niyo36">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 520, 1000, 1.1]])}>
          <Cuarto />
          <g transform="translate(360 1720) scale(1.05)"><Mama /></g>
          <g transform="translate(780 1780) scale(0.8)"><EddaCuerpo id="edNi36" brazos="juntas" cierre={0.35} mx={-60} my={-30} /></g>
          <Cartel x={540} y={330} w={360} k={aparece(g, 210)} texto="ES VERDAD" fs={50} fondo="#efe8d8" color="#1b1424" />
          <Nota x={780} y={1060} k={aparece(g, 310)} fs={40}>(y vivo con ella)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Fermín se la vio una vez: el día de la boda. Muy bonito. No da más detalles.
export const Boda: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="boda36">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(400 820) rotate(-3)">
            <rect x="-230" y="-260" width="460" height="520" fill="#c9b04a" stroke="#000" strokeWidth="8" />
            <rect x="-200" y="-230" width="400" height="460" fill="#e8e4dc" />
            <g transform="translate(-60 220) scale(0.42)"><Mama /></g>
            <ellipse cx="-60" cy="-35" rx="55" ry="60" fill="#fffbe8" opacity={0.9} />
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M0,-70 L0,-110" stroke="#f2d04a" strokeWidth="4" transform={`translate(-60 -35) rotate(${i * 45})`} />)}
            <g transform="translate(90 220) scale(0.3)"><Fermin cierre={0.4} /></g>
          </g>
          <g transform="translate(860 1800) scale(0.82)"><Fermin cierre={g >= 559 ? 0.75 : 0.4} mx={-50} habla={entre(g, 575, 620) ? 1 : 0} /></g>
          <Cartel x={400} y={1220} w={360} k={aparece(g, 513)} texto="LA BODA" fs={46} fondo="#1b1424" color="#e9e4d4" />
          <Bocadillo x={620} y={460} w={460} k={entre(g, 575, 638) ? aparece(g, 575) : 0} fs={36}>«Muy bonito.»</Bocadillo>
          <Nota x={700} y={1350} k={g >= 638 ? aparece(g, 638) : 0} fs={40}>(no da más detalles)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Fotos para el calendario del Ayuntamiento; Mamá: esta vez sí, con cara; hubo cola para mirar
export const Calendario: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cola = g >= 1064;
  return (
    <AbsoluteFill>
      <Lienzo id="calendario36">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Calle />
          <g transform="translate(540 620) rotate(-2)" opacity={aparece(g, 661)}>
            <rect x="-300" y="-180" width="600" height="360" fill="#efe8d8" stroke="#000" strokeWidth="6" />
            <text y="-90" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#1b1424">AYUNTAMIENTO</text>
            <text y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="50" fill="#c8142c">CALENDARIO</text>
            <text y="50" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">fotos de familias</text>
          </g>
          {!cola && <g transform="translate(540 1730)"><Mama /></g>}
          {!cola && <Bocadillo x={540} y={1000} w={520} k={entre(g, 818, 1064) ? aparece(g, 818) : 0} fs={36}>{g >= 939 ? "«Con cara.»" : "«Esta vez, sí.»"}</Bocadillo>}
          {cola && Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`translate(${130 + i * 135} ${1760 + (i % 2) * 20})`}><Nino i={i} frame={frame} s={0.55} boca="o" /></g>)}
          <Cartel x={540} y={1000} w={520} k={cola ? aparece(g, 1077) : 0} texto="COLA PARA MIRAR" fs={44} fondo="#1b1424" color="#f2d04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Primer intento: patata; Mamá sonrió; se fundió el flash; foto negra con dos puntos blancos
export const Intento1: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const flash = interpolate(g, [1372, 1380, 1395], [0, 1, 0], clamp);
  const foto = g >= 1424;
  return (
    <AbsoluteFill>
      <Lienzo id="intento1_36">
        {!foto ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
            <Calle />
            <Rotulo k={aparece(g, 1109)} texto="Intento 1" y={300} />
            <g transform="translate(250 1720)"><Mama sonrisa={g >= 1293 ? 1 : 0} /></g>
            <g transform="translate(700 1650)"><Tripode flash={flash} fundido={g >= 1385} /></g>
            <g transform="translate(900 1800) scale(0.85)"><Fotografo frame={frame} boca={g >= 1385 ? "o" : "sonrisa"} /></g>
            <Bocadillo x={760} y={720} w={360} k={entre(g, 1202, 1290) ? aparece(g, 1202) : 0} fs={40}>«¡Patata!»</Bocadillo>
            <Nota x={250} y={760} k={entre(g, 1293, 1385) ? aparece(g, 1293) : 0} fs={40}>(sonrió)</Nota>
          </g>
        ) : (
          <g transform={camara(frame, [[1424 - desde, 540, 920, 1.0], [dur, 540, 920, 1.06]])}>
            <rect width="1080" height="1920" fill="#2a1d1e" />
            <g transform="translate(540 880) rotate(-2)">
              <Foto>
                <rect x="-400" y="-400" width="800" height="800" fill="#050507" />
                <circle cx="-40" cy="-20" r="10" fill="#fff" opacity={aparece(g, 1505)} />
                <circle cx="40" cy="-20" r="10" fill="#fff" opacity={aparece(g, 1505)} />
              </Foto>
            </g>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Segundo intento, al sol: un cuervo delante del objetivo; foto preciosa del cuervo
export const Intento2: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const posa = interpolate(g, [1643, 1670], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 2 });
  const foto = g >= 1743;
  return (
    <AbsoluteFill>
      <Lienzo id="intento2_36">
        {!foto ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 600, 1050, 1.08]])}>
            <Calle />
            <circle cx="880" cy="300" r="90" fill="#f2d04a" />
            <Rotulo k={aparece(g, 1554)} texto="Intento 2" y={300} />
            <g transform="translate(250 1720)"><Mama sonrisa={1} /></g>
            <g transform="translate(700 1650)"><Tripode /></g>
            <g transform={`translate(${interpolate(posa, [0, 1], [1100, 580])} ${interpolate(posa, [0, 1], [500, 1060])}) scale(1.4)`}><Cuervo graznido={0} /></g>
            <g transform="translate(900 1800) scale(0.85)"><Fotografo frame={frame} /></g>
          </g>
        ) : (
          <g transform={camara(frame, [[1743 - desde, 540, 920, 1.0], [dur, 540, 920, 1.06]])}>
            <rect width="1080" height="1920" fill="#2a1d1e" />
            <g transform="translate(540 880) rotate(2)">
              <Foto>
                <rect x="-400" y="-400" width="800" height="800" fill="#9ac8e8" />
                <circle cx="160" cy="-140" r="50" fill="#f2d04a" />
                <g transform="translate(-30 80) scale(3.2)"><Cuervo graznido={0} /></g>
              </Foto>
            </g>
            <Cartel x={540} y={1480} w={400} k={aparece(g, 1775)} texto="PRECIOSA" fs={52} fondo="#efe8d8" color="#1b1424" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Tercer intento, luces de estudio: se fue la luz en todo el barrio; Fermín: pasa a menudo
export const Intento3: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const apagado = g >= 1958 ? 1 : 0;
  const fermin = g >= 2045;
  return (
    <AbsoluteFill>
      <Lienzo id="intento3_36">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Calle dia={false} apagado={apagado} />
          <Rotulo k={aparece(g, 1859)} texto="Intento 3" y={300} />
          {!fermin && (
            <g>
              {[160, 920].map((x) => <g key={x} transform={`translate(${x} 1650)`}><path d="M0,0 L0,-500" stroke="#2a2a30" strokeWidth="10" /><path d="M-70,-560 L70,-560 L50,-460 L-50,-460 Z" fill={apagado ? "#2a2a30" : "#fffbe8"} stroke="#000" strokeWidth="4" />{!apagado && <path d={`M-50,-460 L${x < 540 ? 260 : -260},0 L${x < 540 ? 60 : -60},0 Z`} fill="#fffbe8" opacity="0.25" />}</g>)}
              <g transform="translate(540 1720)"><Mama /></g>
            </g>
          )}
          {fermin && <g transform="translate(540 1800) scale(0.9)"><Fermin cierre={0.4} habla={entre(g, 2056, 2230) ? 1 : 0} /></g>}
          <Nota x={540} y={500} k={apagado && !fermin ? aparece(g, 1958) : 0} fs={50}>(todo el barrio)</Nota>
          <Bocadillo x={540} y={560} w={760} k={entre(g, 2056, 2146) ? aparece(g, 2056) : 0} fs={32}>«En mi trabajo pasa a menudo.»</Bocadillo>
          <Bocadillo x={540} y={560} w={860} k={g >= 2146 ? aparece(g, 2146) : 0} fs={30}>«Cuando se acerca algo que no se debe ver.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Cuarto intento: todo funcionó; en la cara de Mamá, una mancha con forma de nube
export const Intento4: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const revela = interpolate(g, [2341, 2420], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="intento4_36">
        <g transform={camara(frame, [[0, 540, 920, 1.0], [2487 - desde, 540, 820, 1.2], [dur, 540, 780, 1.35]])}>
          <rect width="1080" height="1920" fill="#3a0a0e" />
          <Rotulo k={aparece(g, 2234)} texto="Intento 4" y={260} />
          <g transform="translate(540 900)" opacity={0.2 + revela * 0.8}>
            <Foto>
              <rect x="-400" y="-400" width="800" height="800" fill="#c8b8a0" />
              <g transform="translate(0 290)"><MamaMini s={0.48} mancha={g >= 2476} /></g>
            </Foto>
          </g>
          <Nota x={540} y={1360} k={g >= 2528 ? aparece(g, 2528) : 0} fs={44}>(con forma de nube)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. El fotógrafo se ha ido de vacaciones. Indefinidas.
export const Vacaciones: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [2600, 2700], [640, 1300], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="vacaciones36">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.04]])}>
          <Calle />
          <g transform="translate(300 1100)">
            <rect x="-180" y="-100" width="360" height="200" fill="#efe8d8" stroke="#000" strokeWidth="5" />
            <text y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#1b1424">CERRADO</text>
            <text y="30" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#1b1424">por vacaciones</text>
            {g >= 2666 && <text y="75" textAnchor="middle" fontFamily={fuenteMano} fontSize="30" fill="#c8142c">indefinidas</text>}
          </g>
          <g transform={`translate(${x} 1800) scale(0.85)`}><Fotografo frame={frame} boca="nervios" /></g>
          <g transform={`translate(${x - 140} 1700)`}><rect x="-70" y="-110" width="140" height="110" rx="10" fill="#5a3a22" stroke="#000" strokeWidth="5" /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Mamá: la belleza está en el interior. Yo: la suya está en el misterio.
export const Misterio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="misterio36">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1050, 1.05]])}>
          <Cuarto />
          <g transform="translate(330 1720)"><Mama /></g>
          <g transform="translate(800 1780) scale(0.8)"><EddaCuerpo id="edMi36" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-50} /></g>
          <Bocadillo x={380} y={540} w={680} k={entre(g, 2777, 2870) ? aparece(g, 2777) : 0} fs={32}>«La belleza está en el interior.»</Bocadillo>
          <Cartel x={540} y={540} w={380} k={g >= 2906 ? aparece(g, 2906) : 0} texto="MISTERIO" fs={56} fondo="#1b1424" color="#b8a8d8" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. En el calendario salimos en noviembre, el mes de los difuntos: todos, y Mamá de espaldas saludando
export const Noviembre: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const saluda = g >= 3345;
  return (
    <AbsoluteFill>
      <Lienzo id="noviembre36">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 940, 1.04]])}>
          <rect width="1080" height="1920" fill="#1b1424" />
          <g transform="translate(540 980)">
            <rect x="-460" y="-640" width="920" height="1200" fill="#efe8d8" stroke="#000" strokeWidth="6" />
            {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-400 + i * 89} cy="-640" r="12" fill="#1b1424" />)}
            <text y="-540" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1424" opacity={aparece(g, 3016)}>NOVIEMBRE</text>
            <svg x="-420" y="-490" width="840" height="620" viewBox="-420 -490 840 620" overflow="hidden">
              <rect x="-420" y="-490" width="840" height="620" fill="#6a6a7a" />
              <rect x="-420" y="40" width="840" height="100" fill="#3a3a42" />
              <g transform="translate(-300 110) scale(0.5)" opacity={aparece(g, 3125)}><Fermin cierre={0.4} /></g>
              <g transform="translate(-130 110) scale(0.45)" opacity={aparece(g, 3157)}><Remedios cierre={0.5} /></g>
              <g transform="translate(20 110)" opacity={aparece(g, 3186)}><Baron frame={0} s={0.7} fijo /></g>
              <g transform="translate(150 110) scale(0.38)" opacity={aparece(g, 3212)}><EddaCuerpo id="edCal36" brazos="juntas" cierre={0.5} /></g>
              <g transform="translate(320 110) scale(0.5)" opacity={aparece(g, 3242)}>
                <Mama />
                <ellipse cx="0" cy="-700" rx="52" ry="66" fill="#08070b" />
                {saluda && <path d={`M60,-560 L${120 + Math.sin(frame * 0.4) * 20},-700`} stroke="#0b0a10" strokeWidth="26" strokeLinecap="round" />}
              </g>
            </svg>
            <g transform="translate(-420 180)">
              {Array.from({ length: 30 }).map((_, i) => <text key={i} x={30 + (i % 7) * 120} y={30 + Math.floor(i / 7) * 70} fontFamily={fuenteTitulo} fontSize="34" fill={i === 1 ? "#c8142c" : "#1b1424"}>{i + 1}</text>)}
            </g>
          </g>
          <Nota x={540} y={250} k={g >= 3058 ? aparece(g, 3058) : 0} fs={44}>(el mes de los difuntos)</Nota>
          <Nota x={850} y={1600} k={g >= 3292 ? aparece(g, 3292) : 0} fs={36}>(de espaldas)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Lunes también sale, en mi hombro. Él sí ha salido bien. Con cara y todo.
export const LunesFoto: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunesfoto36">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 860, 1.1]])}>
          <rect width="1080" height="1920" fill="#1b1424" />
          <g transform="translate(540 900)">
            <Foto w={760} h={860}>
              <rect x="-400" y="-500" width="800" height="1000" fill="#6a6a7a" />
              <g transform="translate(0 700) scale(1.3)"><EddaCuerpo id="edLf36" brazos="juntas" cierre={0.5} /></g>
              <g transform="translate(150 -10) scale(0.7)"><Polilla ala={Math.sin(frame * 0.1) * 0.2} /></g>
            </Foto>
          </g>
          <Cartel x={540} y={330} w={460} k={aparece(g, 3457)} texto="EN MI HOMBRO" fs={44} fondo="#efe8d8" color="#1b1424" />
          <Nota x={700} y={700} k={g >= 3583 ? aparece(g, 3583) : 0} fs={44}>(con cara y todo)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
