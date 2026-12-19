import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, EddaCabeza, EddaCuerpo, Fermin, Mama, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Remedios } from "../abuela/escenas8";
import { Cuervo, Lapida } from "../cita/escenas2";
import { Bocadillo, Cartel, Cielo, CocheFunebre, Nota, aparece, entre } from "../serie2/piezas";

type Boca = "o" | "linea" | "sonrisa" | "nervios";
const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;

// Logo de la administración, recortado en círculo (centro en 0,0, radio r)
export const Logo: React.FC<{ id: string; r?: number }> = ({ id, r = 150 }) => {
  const k = r / 395;
  return (
    <g>
      <defs>
        <clipPath id={`clip-${id}`}><circle r={r} /></clipPath>
      </defs>
      <circle r={r + 8} fill="#000" />
      <g clipPath={`url(#clip-${id})`}>
        <circle r={r} fill="#fff" />
        <image href={staticFile("logo-genio-loteria.jpg")} x={-603 * k} y={-649 * k} width={1206 * k} height={1209 * k} />
      </g>
    </g>
  );
};

// El lotero, «el genio»
const Lotero: React.FC<{ frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "linea", brazos = "abajo" }) => (
  <Adulto id="lotero30" frame={frame} ropa="#1f2fd8" pantalon="#2a2a3a" boca={boca} brazos={brazos} cierre={0.4}
    pelo={<path d="M-105,-20 C-110,-70 -90,-90 -60,-95 C-20,-130 40,-120 70,-95 C100,-85 112,-60 105,-20 C80,-60 -80,-60 -105,-20 Z" fill="#2a2a2a" stroke="#000" strokeWidth="5" />}
    extra={<path d="M-50,40 C-25,55 25,55 50,40" stroke="#2a2a2a" strokeWidth="14" fill="none" />} />
);

// Fachada de la administración
const Fachada: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect x="80" y="760" width="920" height="890" fill="#e9e4dc" stroke="#000" strokeWidth="7" />
    <rect x="80" y="760" width="920" height="200" fill="#1f2fd8" stroke="#000" strokeWidth="7" />
    <text x="640" y="845" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="58" fill="#fff">EL GENIO</text>
    <text x="640" y="915" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#fff">DE LA LOTERÍA</text>
    <g transform="translate(220 860)"><Logo id={id} r={80} /></g>
    <rect x="140" y="1020" width="400" height="380" fill="#b8d4e8" stroke="#000" strokeWidth="6" />
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
      <rect key={`${r}${c}`} x={160 + c * 95} y={1050 + r * 110} width="80" height="90" fill="#f4efe0" stroke="#3a3a6a" strokeWidth="3" />
    )))}
    <rect x="640" y="1080" width="280" height="570" fill="#5a4a3a" stroke="#000" strokeWidth="6" />
    <circle cx="890" cy="1380" r="12" fill="#c9b04a" />
  </g>
);

// Décimo de lotería
const Decimo: React.FC<{ numero?: string; s?: number }> = ({ numero = "· · · · ·", s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x="-160" y="-80" width="320" height="160" rx="6" fill="#f4efe0" stroke="#000" strokeWidth="5" />
    <rect x="-150" y="-70" width="300" height="34" fill="#1f2fd8" />
    <text y="-44" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="22" fill="#fff">LOTERÍA DE NAVIDAD</text>
    <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="62" fill="#1b1424">{numero}</text>
  </g>
);

// 1. Hoy he acompañado a Fermín a comprar la lotería de Navidad
export const Acompana: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(frame, [0, dur], [-100, 420]);
  return (
    <AbsoluteFill>
      <Lienzo id="acompana30">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 600, 1050, 1.08]])}>
          <Cielo dia suelo="#6a6a70" />
          <g transform="translate(260 0)"><Fachada id="lg1" /></g>
          <g transform={`translate(${x + 200} 1780) scale(0.8)`}><Fermin cierre={0.45} mx={20} /></g>
          <g transform={`translate(${x} 1780) scale(0.6)`}><EddaCuerpo id="edAc30" brazos="juntas" cierre={cierreAuto(g, 0.5)} paso={frame * 0.25} mx={20} /></g>
          <Cartel x={300} y={420} w={520} k={aparece(g, 100)} texto="Lotería de Navidad" fs={50} r={-3} />
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={1} />
    </AbsoluteFill>
  );
};

// 2. No puedo jugar, soy menor. No creo en la suerte. Creo en las estadísticas y en los cuervos.
export const Menor: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const suerte = g >= 280;
  const estad = g >= 350;
  const cuervo = g >= 415;
  return (
    <AbsoluteFill>
      <Lienzo id="menor30">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(540 1780) scale(0.85)"><EddaCuerpo id="edMe30" brazos="juntas" cierre={cierreAuto(g, 0.55)} mx={0} /></g>
          {!suerte && (
            <g transform={`translate(540 560) scale(${aparece(g, 175)})`}>
              <circle r="150" fill="#c8142c" stroke="#000" strokeWidth="6" />
              <circle r="118" fill="#f4efe0" />
              <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="110" fill="#1b1424">+18</text>
            </g>
          )}
          {suerte && !estad && (
            <g transform={`translate(540 560) scale(${aparece(g, 280)})`}>
              {[0, 90, 180, 270].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 60} cy={Math.sin((a * Math.PI) / 180) * 60} r="60" fill="#3aa84a" stroke="#000" strokeWidth="5" />)}
              <path d="M0,40 C10,120 30,160 60,190" stroke="#2a7a3a" strokeWidth="14" fill="none" />
              <path d="M-170,-170 L170,170" stroke="#c8142c" strokeWidth="24" strokeLinecap="round" opacity={aparece(g, 300)} />
            </g>
          )}
          {estad && (
            <g transform={`translate(${cuervo ? 360 : 540} 560) scale(${aparece(g, 350)})`}>
              <rect x="-200" y="-160" width="400" height="300" fill="#efe8d8" stroke="#000" strokeWidth="6" />
              {[60, 140, 100, 220].map((h, i) => <rect key={i} x={-160 + i * 85} y={120 - h} width="60" height={h} fill="#3a3448" />)}
              <path d="M-180,120 L180,120" stroke="#000" strokeWidth="5" />
            </g>
          )}
          {cuervo && <g transform={`translate(760 640) scale(${1.6 * aparece(g, 415)})`}><Cuervo graznido={entre(g, 420, 432) ? 1 : 0} /></g>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Fermín la compra cada año en El Genio de la Lotería; le atienden igual de serio que él
export const Serio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const dentro = g >= 586;
  return (
    <AbsoluteFill>
      <Lienzo id="serio30">
        {!dentro ? (
          <g transform={camara(frame, [[0, 540, 1100, 1.0], [130, 540, 1050, 1.1]])}>
            <Cielo dia suelo="#6a6a70" />
            <Fachada id="lg2" />
            <g transform={`translate(${interpolate(frame, [0, 120], [380, 780], clamp)} 1780) scale(0.7)`}><Fermin cierre={0.45} mx={20} /></g>
          </g>
        ) : (
          <g transform={camara(frame, [[130, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <rect width="1080" height="1920" fill="#d8dce8" />
            <rect x="-20" y="1300" width="1120" height="650" fill="#1f2fd8" stroke="#000" strokeWidth="6" />
            <g transform="translate(540 560)"><Logo id="lg3" r={130} /></g>
            <g transform="translate(300 1800) scale(0.95)"><Lotero frame={frame} /></g>
            <g transform="translate(800 1820) scale(0.85)"><Fermin cierre={0.45} mx={-30} /></g>
            <text x="540" y="790" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1b1424" opacity={aparece(g, 600)}>serio = serio</text>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Esperaba una lámpara mágica; había décimos ordenados como lápidas. Me sentí en casa.
export const Decimos: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const decimos = g >= 806;
  const casa = g >= 1031;
  return (
    <AbsoluteFill>
      <Lienzo id="decimos30">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1000, 1.08]])}>
          <rect width="1080" height="1920" fill="#d8dce8" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#8a8aa0" />
          {!decimos && (
            <g opacity={aparece(g, 730)}>
              <circle cx="470" cy="1150" r="14" fill="#fff" stroke="#000" strokeWidth="3" />
              <circle cx="430" cy="1080" r="24" fill="#fff" stroke="#000" strokeWidth="3" />
              <ellipse cx="380" cy="820" rx="260" ry="200" fill="#fff" stroke="#000" strokeWidth="5" />
              <g transform="translate(380 860)">
                <path d="M-140,0 C-140,-60 120,-60 140,-10 L200,-60 L190,-30 L140,20 C100,60 -100,60 -140,0 Z" fill="#c9b04a" stroke="#000" strokeWidth="5" />
                <path d="M-150,-10 C-200,-30 -200,30 -150,10" stroke="#000" strokeWidth="6" fill="none" />
                <path d="M-20,-40 C-10,-90 10,-90 20,-40" fill="#c9b04a" stroke="#000" strokeWidth="5" />
              </g>
            </g>
          )}
          {decimos && (
            <g opacity={aparece(g, 806)}>
              <rect x="60" y="300" width="960" height="900" fill="#3a3a6a" stroke="#000" strokeWidth="6" />
              {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => (
                <g key={`${r}${c}`} transform={`translate(${220 + c * 320} ${400 + r * 170})`} opacity={aparece(g, 806 + (r * 3 + c) * 3)}>
                  <Decimo s={0.85} numero={["· · · · ·", "· · · · ·", "· · · · ·"][c]} />
                </g>
              )))}
            </g>
          )}
          <g transform={`translate(780 1790) scale(0.75)`}><EddaCuerpo id="edDe30" brazos="juntas" cierre={casa ? 0.75 : cierreAuto(g, 0.5)} mx={-30} /></g>
          <Nota x={780} y={1180} k={decimos && g < 1031 ? aparece(g, 830) : 0} fs={40} color="#1b1424">(como lápidas)</Nota>
          <Cartel x={540} y={230} w={460} k={casa ? aparece(g, 1031) : 0} texto="me sentí en casa" fs={48} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. ¿Concede deseos? Él vende la ilusión; los deseos, el bombo el 22. Muy honesto. Me cae bien.
export const Genio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const bombo = g >= 1260 && g < 1380;
  return (
    <AbsoluteFill>
      <Lienzo id="genio30">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#d8dce8" />
          <rect x="-20" y="1300" width="1120" height="650" fill="#1f2fd8" stroke="#000" strokeWidth="6" />
          <g transform="translate(300 1800) scale(0.95)"><Lotero frame={frame} boca={g >= 1180 && g < 1340 ? "o" : "linea"} /></g>
          <g transform="translate(800 1790) scale(0.75)"><EddaCuerpo id="edGe30" brazos="juntas" cierre={cierreAuto(g, 0.5)} mx={-40} /></g>
          <Bocadillo x={760} y={820} w={420} k={entre(g, 1086, 1179) ? aparece(g, 1086) : 0} fs={34}>«¿Concede deseos?»</Bocadillo>
          <Bocadillo x={340} y={520} w={480} k={entre(g, 1179, 1260) ? aparece(g, 1179) : 0} fs={34}>«Yo vendo la ilusión.»</Bocadillo>
          {bombo && (
            <g transform={`translate(540 640) scale(${aparece(g, 1260)})`}>
              <rect x="-20" y="150" width="40" height="160" fill="#c9b04a" stroke="#000" strokeWidth="5" />
              <g transform={`rotate(${frame * 6})`}>
                <circle r="170" fill="#e8d070" fillOpacity="0.5" stroke="#c9b04a" strokeWidth="14" />
                {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={Math.cos(i) * 90} cy={Math.sin(i * 1.7) * 90} r="18" fill="#f4efe0" stroke="#000" strokeWidth="3" />)}
              </g>
              <g transform="translate(250 -120)">
                <rect x="-80" y="-80" width="160" height="160" fill="#f4efe0" stroke="#000" strokeWidth="5" />
                <rect x="-80" y="-80" width="160" height="40" fill="#c8142c" />
                <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="70" fill="#1b1424">22</text>
              </g>
            </g>
          )}
          <Nota x={540} y={600} k={g >= 1383 && g < 1552 ? aparece(g, 1383) : 0} fs={52} color="#1b1424">(muy honesto)</Nota>
          <Cartel x={540} y={760} w={420} k={aparece(g, 1552)} texto="me cae bien" fs={56} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Fermín elige un número que acaba en 13. Mamá: mala suerte. Fermín: en su trabajo nunca le ha fallado.
export const Trece: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const trabajo = g >= 1774;
  return (
    <AbsoluteFill>
      <Lienzo id="trece30">
        {!trabajo ? (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <rect width="1080" height="1920" fill="#d8dce8" />
            <rect x="-20" y="1650" width="1120" height="300" fill="#8a8aa0" />
            <g transform="translate(250 1720) scale(0.95)"><Mama /></g>
            <g transform="translate(780 1800) scale(0.85)"><Fermin cierre={0.4} mx={-20} /></g>
            <g transform={`translate(700 700) rotate(-4) scale(${1.3 * aparece(g, 1610)})`}><Decimo numero="4 7 0 1 3" /></g>
            <Bocadillo x={300} y={460} w={460} k={g >= 1680 ? aparece(g, 1680) : 0} fs={32}>«El 13 da mala suerte.»</Bocadillo>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.06]])}>
            <Cielo suelo="#3a3a3e" />
            {[[150, 1500, 0.8, -3], [930, 1490, 0.8, 4]].map(([x, y, s, r], i) => <Lapida key={i} x={x} y={y} s={s} r={r} />)}
            <g transform="translate(540 1660) scale(0.95)"><CocheFunebre rueda={0} /></g>
            <g transform="translate(540 1560)">
              <rect x="-90" y="-30" width="180" height="60" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <text y="20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="46" fill="#1b1424">13</text>
            </g>
            <Cartel x={540} y={560} w={520} k={aparece(g, 1790)} texto="nunca le ha fallado" fs={50} fondo="#1b1424" color="#c9b04a" />
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. Mamá compra otro para la familia. Si toca: coche fúnebre nuevo, playa, panteón con vistas.
export const Familia: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const nube = (a: number, x: number, y: number, hijo: React.ReactNode) =>
    g >= a ? (
      <g transform={`translate(${x} ${y}) scale(${aparece(g, a)})`}>
        <ellipse rx="170" ry="120" fill="#fff" stroke="#000" strokeWidth="5" />
        {hijo}
      </g>
    ) : null;
  return (
    <AbsoluteFill>
      <Lienzo id="familia30">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1000, 1.06]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform="translate(200 1720) scale(0.8)"><Mama /></g>
          <g transform="translate(540 1780) scale(0.75)"><Fermin cierre={0.45} /></g>
          <g transform="translate(860 1700) scale(0.75)"><Remedios cierre={0.5} mx={-20} /></g>
          {g < 1981 && <g transform={`translate(540 700) scale(${1.2 * aparece(g, 1890)})`}><Decimo numero="2 2 1 2 6" /></g>}
          {g >= 1981 && g < 2030 && <Cartel x={540} y={600} w={300} k={aparece(g, 1981)} texto="si toca…" fs={56} />}
          {nube(2032, 540, 540, <g transform="scale(0.26) translate(0 60)"><CocheFunebre rueda={0} /></g>)}
          {nube(2128, 220, 900, <g><rect x="-120" y="10" width="240" height="60" fill="#e8d070" /><rect x="-120" y="-20" width="240" height="30" fill="#4a9ae8" /><circle cx="70" cy="-60" r="30" fill="#f2c03a" /></g>)}
          {nube(2230, 860, 900, <g transform="translate(0 70)"><path d="M-80,0 L-80,-90 L0,-140 L80,-90 L80,0 Z" fill="#b8b0c0" stroke="#000" strokeWidth="4" /><path d="M-90,10 L90,10" stroke="#3a7a3a" strokeWidth="10" /><text y="-40" textAnchor="middle" fontFamily={fuenteMano} fontSize="22" fill="#1b1424">con vistas</text></g>)}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Yo quiero que todo siga igual. (No lo digas en voz alta aquí.)
export const Igual: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const chis = g >= 2419;
  return (
    <AbsoluteFill>
      <Lienzo id="igual30">
        {!chis ? (
          <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.08]])}>
            <rect width="1080" height="1920" fill="#1b1826" />
            <circle cx="540" cy="820" r="520" fill="#2a2438" />
            <g transform={cabeza(540, 820, 1.4)}><EddaCabeza id="edIg30" cierre={cierreAuto(g, 0.55)} /></g>
          </g>
        ) : (
          <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
            <rect width="1080" height="1920" fill="#d8dce8" />
            <rect x="-20" y="1300" width="1120" height="650" fill="#1f2fd8" stroke="#000" strokeWidth="6" />
            <g transform="translate(300 1800) scale(0.95)"><Lotero frame={frame} boca="o" brazos="arriba" /></g>
            <g transform="translate(800 1790) scale(0.75)"><EddaCuerpo id="edIg30b" brazos="juntas" cierre={0.5} mx={-40} /></g>
            <Bocadillo x={340} y={480} w={300} k={aparece(g, 2425)} fs={44}>«¡Chssst!»</Bocadillo>
          </g>
        )}
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Si queréis vuestro décimo de Navidad, id a El Genio de la Lotería. Y si os toca, no me lo contéis.
export const IdA: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const logo = g >= 2645;
  const cuenta = g >= 2729;
  return (
    <AbsoluteFill>
      <Lienzo id="ida30">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.06]])}>
          <Cielo dia suelo="#6a6a70" />
          <g transform="translate(0 0)"><Fachada id="lg4" /></g>
          {logo && (
            <g transform={`translate(540 520) scale(${aparece(g, 2645, 12)})`}>
              <Logo id="lg5" r={190} />
            </g>
          )}
          <g transform="translate(820 1790) scale(0.75)"><EddaCuerpo id="edId30" brazos="juntas" cierre={cierreAuto(g, 0.55)} mx={-40} /></g>
          <Bocadillo x={760} y={900} w={430} k={cuenta ? aparece(g, 2729) : 0} fs={32}>«No me lo contéis.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes no juega. A él ya le tocó lo mejor: una caja forrada de terciopelo.
export const LunesTocado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes30">
        <g transform={camara(frame, [[0, 540, 1050, 1.0], [dur, 540, 1000, 1.15]])}>
          <rect width="1080" height="1920" fill="#1b1424" />
          <rect x="120" y="1260" width="840" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
          <g transform="translate(540 1150) scale(1.3)"><CajaLunes abierta /></g>
          {g >= 3038 && [0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={360 + i * 70} cy={1120 + Math.sin(frame * 0.3 + i) * 10} r="6" fill="#c9b04a" opacity={Math.abs(Math.sin(frame * 0.2 + i))} />
          ))}
          <Cartel x={540} y={600} w={420} k={aparece(g, 3038)} texto="terciopelo" fs={64} fondo="#5c1628" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Cierre: logo, +18 y juego responsable
export const Cierre: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill style={{ backgroundColor: "#fff" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920">
        <rect width="1080" height="1920" fill="#f4f2ee" />
        <g transform={`translate(540 760) scale(${aparece(g, desde, 14)})`}><Logo id="lg6" r={300} /></g>
        <text x="540" y="1220" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#1f2fd8" opacity={aparece(g, desde + 10)}>El Genio de la Lotería</text>
        <text x="540" y="1320" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="56" fill="#1b1424" opacity={aparece(g, desde + 18)}>Lotería de Navidad</text>
        <g opacity={aparece(g, desde + 26)}>
          <circle cx="330" cy="1560" r="56" fill="#c8142c" />
          <circle cx="330" cy="1560" r="44" fill="#fff" />
          <text x="330" y="1580" textAnchor="middle" fontFamily="sans-serif" fontWeight="700" fontSize="44" fill="#1b1424">+18</text>
          <text x="410" y="1576" fontFamily="sans-serif" fontWeight="700" fontSize="40" fill="#1b1424">Juega con responsabilidad</text>
        </g>
      </svg>
      <Fundir dur={dur} entrada={6} salida={8} />
    </AbsoluteFill>
  );
};
