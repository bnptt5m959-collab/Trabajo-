import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, Dedo, EddaCabeza, EddaCuerpo, Fermin, Gato, Mama, Vela, cierreAuto, vozEn } from "../lunes/personajes";
import { Fundir, Lienzo, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Remedios } from "../abuela/escenas8";
import { Cuervo, Lapida } from "../cita/escenas2";
import { Ataud, Bocadillo, Cartel, Cielo, Cuarto, Nota, Organo, aparece } from "../serie2/piezas";
import BOCA from "../bocaC1.json";

export type PropsC = { desde: number; dur: number; k?: number };

// Pulso de la canción (~120 BPM, primer golpe en el fotograma 2)
const PULSO = 15.025;
const golpe = (g: number) => (g - 2) / PULSO;
const bote = (g: number) => Math.abs(Math.sin(Math.PI * golpe(g)));
const voz = (g: number) => vozEn(g, BOCA as number[]);
const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;

const Portador: React.FC<{ id: string; frame: number }> = ({ id, frame }) => (
  <Adulto id={id} frame={frame} ropa="#1b1b22" pantalon="#141418" boca="linea" brazos="arriba" cierre={0.5}
    pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#2a2a2a" stroke="#000" strokeWidth="5" />} />
);

// Edda andando con una vela
const EddaVela: React.FC<{ id: string; g: number; s?: number; vela?: boolean; canta?: boolean }> = ({ id, g, s = 0.6, vela = true, canta = false }) => (
  <g transform={`translate(0 ${-bote(g) * 14}) scale(${s})`}>
    <EddaCuerpo id={id} brazos="juntas" cierre={cierreAuto(g, 0.5)} paso={golpe(g) * Math.PI} voz={canta ? voz(g) : 0} />
    {vela && <g transform="translate(0 -300) scale(0.7)"><Vela luz={0.8 + 0.2 * Math.sin(g * 0.4)} alto={120} /></g>}
  </g>
);

// La procesión: Fermín delante, el ataúd con dos portadores, Edda con la vela; k=2 suma a la abuela, Mamá y Barón
const Procesion: React.FC<{ g: number; frame: number; k: number }> = ({ g, frame, k }) => {
  const b = bote(g);
  return (
    <g>
      <g transform={`translate(0 ${-b * 10}) scale(0.62)`}>
        <Fermin cierre={0.45} mx={20} />
      </g>
      <g transform={`translate(-380 ${-b * 16})`}>
        <g transform="translate(-130 0) scale(0.62)"><Portador id="port1" frame={frame} /></g>
        <g transform="translate(130 0) scale(0.62)"><Portador id="port2" frame={frame} /></g>
        <g transform={`translate(0 -470) rotate(${Math.sin(golpe(g) * Math.PI) * 3})`}><Ataud s={0.55} /></g>
      </g>
      <g transform="translate(-740 0)"><EddaVela id="edPr" g={g} canta={false} /></g>
      {k >= 2 && (
        <>
          <g transform={`translate(-1020 ${-b * 6}) scale(0.62)`}><Mama /></g>
          <g transform="translate(-1300 0) scale(0.75)"><Remedios cierre={0.5} mx={20} /></g>
          <g transform={`translate(-1560 ${-b * 10}) scale(1.1)`}>
            <path d="M-70,-120 C-110,-40 -110,0 -100,10 L100,10 C110,0 110,-40 70,-120 Z" fill="#5c1628" stroke="#000" strokeWidth="4" />
            <Gato fase={golpe(g) * 2} sentado />
            <path d="M-50,-110 L50,-110" stroke="#c9b04a" strokeWidth="8" />
          </g>
        </>
      )}
    </g>
  );
};

const Fondo: React.FC<{ k: number; g: number }> = ({ k, g }) => (
  <g>
    <Cielo dia={k === 0} suelo={k === 0 ? "#5a5a5e" : "#2a2a2e"} />
    {k === 1 && <rect width="1080" height="1650" fill="#b0503a" opacity="0.35" />}
    {k >= 1 && <circle cx="820" cy="360" r="110" fill={k === 1 ? "#e8a050" : "#e9e4d4"} opacity="0.9" />}
    {k >= 1 && [[120, 1500, 0.8, -4], [360, 1480, 0.7, 3], [640, 1510, 0.75, -2], [940, 1490, 0.8, 5]].map(([x, y, s, r], i) => (
      <Lapida key={i} x={x} y={y} s={s} r={r} />
    ))}
    {k === 0 && [0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${60 + i * 280} 1180)`}>
        <rect x="0" y="0" width="220" height="470" fill="#8a8a92" stroke="#000" strokeWidth="5" />
        <rect x="40" y="60" width="60" height="90" fill="#3a3a44" />
        <rect x="120" y="60" width="60" height="90" fill="#3a3a44" />
        <rect x="80" y="320" width="60" height="150" fill="#4a3426" />
      </g>
    ))}
    {k === 2 && [0, 1, 2].map((i) => {
      const t = (g * 4 + i * 300) % 1400;
      return <g key={i} transform={`translate(${t - 200} ${300 + i * 140 + Math.sin(g * 0.2 + i) * 30}) scale(0.8)`}><Cuervo graznido={0} /></g>;
    })}
  </g>
);

// 1. Intro: estandarte de la procesión y Edda llegando a paso de marcha
export const Intro: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(g, [90, 300], [-200, 540], clamp);
  const anda = g >= 90 && g < 300;
  return (
    <AbsoluteFill>
      <Lienzo id="introC1">
        <g transform={camara(frame, [[0, 540, 960, 1.15], [dur, 540, 1000, 1.02]])}>
          <Cielo suelo="#2a2a2e" />
          <rect width="1080" height="1650" fill="#3a1a2a" opacity="0.3" />
          {[[150, 1520, 0.8, -4], [900, 1500, 0.85, 4]].map(([lx, ly, s, r], i) => <Lapida key={i} x={lx} y={ly} s={s} r={r} />)}
          <g transform={`translate(540 ${interpolate(g, [0, 40], [-300, 520], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 })}) rotate(${Math.sin(g * 0.08) * 2})`}>
            <path d="M-330,-260 L330,-260" stroke="#c9b04a" strokeWidth="14" />
            <path d="M-300,-250 L300,-250 L300,160 L0,260 L-300,160 Z" fill="#3a0a1a" stroke="#c9b04a" strokeWidth="8" />
            <text y="-120" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="74" fill="#c9b04a">Marcha</text>
            <text y="-30" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="74" fill="#c9b04a">fúnebre</text>
            <text y="60" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="74" fill="#c9b04a">con prisa</text>
            <path d="M0,110 C-30,150 30,150 0,190" stroke="#c9b04a" strokeWidth="6" fill="none" />
          </g>
          {g < 90 && <Nota x={540} y={1100} k={aparece(g, 0)} fs={64}>{g < 30 ? "uno…" : g < 55 ? "uno, dos…" : "sin ganas."}</Nota>}
          <g transform={`translate(${x} 1720)`}>
            <EddaVela id="edIn" g={anda ? g : 300} s={0.7} vela />
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={1} />
    </AbsoluteFill>
  );
};

// 2. Me llamo Edda y no sonrío en las fotos (flash)
export const Foto: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const flash = interpolate(g, [405, 408, 420], [0, 1, 0], clamp);
  const polaroid = g >= 420;
  return (
    <AbsoluteFill>
      <Lienzo id="fotoC1">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.06]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          {!polaroid && <g transform={cabeza(540, 820, 1.3)}><EddaCabeza id="edFo" cierre={cierreAuto(g, 0.5)} voz={voz(g)} /></g>}
          {polaroid && (
            <g transform={`translate(540 860) rotate(${interpolate(g, [420, 440], [-12, -4], clamp)}) scale(${aparece(g, 420, 8)})`}>
              <rect x="-330" y="-400" width="660" height="800" fill="#f4efe0" stroke="#000" strokeWidth="6" />
              <rect x="-290" y="-360" width="580" height="580" fill="#2a2438" />
              <g transform={cabeza(0, -60, 0.95)}><EddaCabeza id="edFo2" cierre={0.5} /></g>
              <text y="310" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#1b1424">foto de clase</text>
            </g>
          )}
          <Nota x={540} y={300} k={g >= 360 && g < 405 ? 1 : 0} fs={60}>«¡Sonreíd!»</Nota>
          <rect x="-100" y="-100" width="1300" height="2200" fill="#fff" opacity={flash} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Un diario y un corazón con remiendos
export const Diario: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cosido = interpolate(g, [555, 600], [0, 6], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="diarioC1">
        <g transform={camara(frame, [[0, 540, 960, 1.0], [dur, 540, 960, 1.08]])}>
          <rect width="1080" height="1920" fill="#2a1d1e" />
          <g transform="translate(540 900) rotate(-3)">
            <rect x="-440" y="-340" width="880" height="680" rx="16" fill="#1b1424" stroke="#000" strokeWidth="8" />
            <rect x="-410" y="-310" width="400" height="620" fill="#efe8d8" stroke="#000" strokeWidth="4" />
            <rect x="10" y="-310" width="400" height="620" fill="#efe8d8" stroke="#000" strokeWidth="4" />
            <text x="-210" y="-220" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">Querido diario:</text>
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-380,${-140 + i * 70} L-40,${-140 + i * 70}`} stroke="#b8aec4" strokeWidth="3" />)}
            <g transform={`translate(210 0) scale(${aparece(g, 530)})`}>
              <path d="M0,120 C-200,-20 -140,-170 0,-80 C140,-170 200,-20 0,120 Z" fill="#5c1628" stroke="#000" strokeWidth="7" />
              <path d="M-20,-60 L10,-10 L-15,30 L15,80" stroke="#000" strokeWidth="5" fill="none" />
              {Array.from({ length: Math.floor(cosido) }).map((_, i) => (
                <path key={i} d={`M${-40 + (i % 2) * 30},${-50 + i * 22} L${20 + (i % 2) * 20},${-40 + i * 22}`} stroke="#e9e4d4" strokeWidth="5" />
              ))}
            </g>
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Mamá, una sombra que pide un poco de luz
export const Sombra: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const luz = g >= 680 && g < 712;
  return (
    <AbsoluteFill>
      <Lienzo id="sombraC1">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          {luz && <rect width="1080" height="1920" fill="#f2e4a0" opacity="0.5" />}
          <rect x="120" y="760" width="360" height="890" fill={luz ? "#f2e4a0" : "#5a5068"} stroke="#3a2418" strokeWidth="16" />
          <g transform="translate(300 1700) scale(0.95)"><Mama /></g>
          <g transform="translate(560 900)"><rect x="-25" y="-40" width="50" height="80" rx="6" fill="#e4dcc6" stroke="#000" strokeWidth="4" /><rect x="-8" y={luz ? -24 : 0} width="16" height="24" fill="#555" /></g>
          <g transform="translate(800 1720) scale(0.65)"><EddaCuerpo id="edSo" brazos="juntas" cierre={luz ? 0.85 : 0.5} mx={-30} /></g>
          <Bocadillo x={330} y={640} w={460} k={g >= 650 && g < 712 ? aparece(g, 650) : 0} fs={34}>«¿Un poquito de luz?»</Bocadillo>
          <Nota x={800} y={1000} k={g >= 712 ? aparece(g, 712) : 0} fs={48}>(clic)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Fermín mide a la gente sin decir ni mu
export const Mide: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cinta = interpolate(g, [740, 790], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="mideC1">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.08]])}>
          <Cielo dia suelo="#5a5a5e" />
          <g transform="translate(330 1720) scale(0.85)">
            <Adulto id="vecinoMi" frame={frame} ropa="#3a7a5a" pantalon="#3a3448" boca="nervios" brazos="abajo"
              pelo={<path d="M-105,-20 C-115,-140 115,-140 105,-20 C70,-80 -70,-80 -105,-20 Z" fill="#6a4a2a" stroke="#000" strokeWidth="5" />} />
          </g>
          <path d={`M440,${1720 - 0.85 * 760 * cinta} L440,1720`} stroke="#e8c84a" strokeWidth="18" />
          {[0, 1, 2, 3, 4, 5, 6, 7].filter((i) => i / 8 < cinta).map((i) => <path key={i} d={`M432,${1700 - i * 80} L448,${1700 - i * 80}`} stroke="#000" strokeWidth="3" />)}
          <g transform="translate(760 1760) scale(0.8)"><Fermin cierre={0.5} mx={-30} /></g>
          <Cartel x={330} y={600} w={300} k={aparece(g, 800)} texto="1,72" fs={64} />
          <Nota x={760} y={820} k={aparece(g, 790)} fs={48}>(ni mu)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Y si la vida va despacio, yo le pongo un poco de prisa (reloj)
export const Reloj: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const empuja = g >= 955;
  const vel = empuja ? interpolate(g, [955, 1090], [0.5, 30], clamp) : 0.15;
  const ang = empuja ? 90 + ((g - 955) * vel) : 90 + (g - 835) * 0.15;
  const angH = ang / 12;
  return (
    <AbsoluteFill>
      <Lienzo id="relojC1">
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, empuja ? 1.2 : 1.0]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          {empuja && Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M${(i * 113 + g * 25) % 1200 - 60},${200 + i * 160} l200,0`} stroke="#e9e4d4" strokeWidth="6" opacity="0.3" />
          ))}
          <g transform="translate(540 820)">
            <circle r="360" fill="#efe8d8" stroke="#000" strokeWidth="12" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d="M0,-320 L0,-280" stroke="#000" strokeWidth="10" transform={`rotate(${i * 30})`} />
            ))}
            <path d="M0,0 L0,-180" stroke="#000" strokeWidth="18" strokeLinecap="round" transform={`rotate(${angH})`} />
            <path d="M0,0 L0,-280" stroke="#000" strokeWidth="10" strokeLinecap="round" transform={`rotate(${ang})`} />
            <circle r="18" fill="#5c1628" />
          </g>
          {!empuja && <Nota x={540} y={300} k={aparece(g, 840)} fs={56}>despacio…</Nota>}
          {empuja && <Cartel x={540} y={290} w={420} k={aparece(g, 955)} texto="prisa." fs={80} fondo="#1b1424" color="#c9b04a" />}
          <g transform="translate(860 1750) scale(0.6)"><EddaCuerpo id="edRe" brazos="juntas" cierre={0.5} mx={-40} voz={voz(g)} /></g>
          {empuja && <Dedo d="M800,1360 C720,1260 650,1120 600,960" grosor={22} />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// ESTRIBILLO (k = 0, 1, 2)
// a) Marcha fúnebre con prisa: la procesión cruza
export const CMarcha: React.FC<PropsC> = ({ desde, dur, k = 0 }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(frame, [0, dur], [k === 2 ? 900 : 700, k === 2 ? 1500 : 1150]);
  return (
    <AbsoluteFill>
      <Lienzo id={`cmarcha${k}`}>
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [dur, 540, 1150, 1.05]])}>
          <Fondo k={k} g={g} />
          <g transform={`translate(${x} 1720)`}><Procesion g={g} frame={frame} k={k} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={2} salida={2} />
    </AbsoluteFill>
  );
};

// b) Negro hasta la camisa: tendedero
export const CCamisa: React.FC<PropsC> = ({ desde, dur, k = 0 }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const b = Math.sin(golpe(g) * Math.PI);
  return (
    <AbsoluteFill>
      <Lienzo id={`ccamisa${k}`}>
        <g transform={camara(frame, [[0, 540, 1000, 1.05], [dur, 540, 1000, 1.0]])}>
          <Cielo dia={k === 0} suelo="#3a3a3e" />
          <path d="M40,700 C300,780 780,780 1040,700" stroke="#e9e4d4" strokeWidth="6" fill="none" />
          {[160, 370, 580, 790].map((cx, i) => (
            <g key={i} transform={`translate(${cx} ${745 + (i === 0 || i === 3 ? -10 : 10)}) rotate(${b * 6 * (i % 2 ? 1 : -1)} 0 0)`}>
              <path d="M-90,0 L-40,-10 L0,20 L40,-10 L90,0 L130,70 L90,95 L80,60 L80,250 L-80,250 L-80,60 L-90,95 L-130,70 Z" fill="#0d0c12" stroke="#4a4458" strokeWidth="5" />
              <path d="M-14,-6 L-24,-18 M14,-6 L24,-18" stroke="#4a4458" strokeWidth="6" />
            </g>
          ))}
          <g transform="translate(540 1720)"><EddaVela id={`edCa${k}`} g={g} s={0.7} vela={false} canta /></g>
          <Cartel x={540} y={360} w={460} k={aparece(g, desde + 4)} texto="colada: negra" fs={54} r={2} />
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={2} salida={2} />
    </AbsoluteFill>
  );
};

// c) La abuela pide sitio con vistas
export const CAbuela: React.FC<PropsC> = ({ desde, dur, k = 0 }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id={`cabuela${k}`}>
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 600, 1050, 1.08]])}>
          <rect width="1080" height="1920" fill={k === 2 ? "#141428" : "#c8643a"} />
          <circle cx="760" cy="900" r="150" fill={k === 2 ? "#e9e4d4" : "#f2a03a"} />
          <path d="M-20,1150 C300,1050 700,1080 1100,1150 L1100,1950 L-20,1950 Z" fill="#3a3a2a" stroke="#000" strokeWidth="6" />
          {[[650, 1240, 0.55, 3], [880, 1260, 0.5, -4]].map(([x, y, s, r], i) => <Lapida key={i} x={x} y={y} s={s} r={r} />)}
          <g transform="translate(330 1700)"><Remedios cierre={cierreAuto(g, 0.5, 2)} mx={30} brazo={1} /></g>
          <g transform={`translate(330 980) rotate(${Math.sin(golpe(g) * Math.PI) * 4})`}>
            <path d="M0,60 L0,280" stroke="#3a2418" strokeWidth="14" />
            <rect x="-210" y="-70" width="420" height="140" fill="#f4efe0" stroke="#000" strokeWidth="6" />
            <text y="-8" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#1b1424">SITIO</text>
            <text y="46" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="48" fill="#1b1424">CON VISTAS</text>
          </g>
          <Nota x={780} y={1420} k={aparece(g, desde + 40)} fs={44} color="#e9e4d4">reservado ✓</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={2} salida={2} />
    </AbsoluteFill>
  );
};

// d) Y yo no pierdo la sonrisa: primer plano
export const CSonrisa: React.FC<PropsC> = ({ desde, dur, k = 0 }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id={`csonrisa${k}`}>
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.12]])}>
          <rect width="1080" height="1920" fill="#1b1826" />
          <circle cx="540" cy="820" r="520" fill="#2a2438" />
          <g transform={cabeza(540, 820, 1.45)}><EddaCabeza id={`edSn${k}`} cierre={cierreAuto(g, 0.55, k)} voz={voz(g)} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={2} salida={2} />
    </AbsoluteFill>
  );
};

// e) Porque nunca la he tenido: cartel de SE BUSCA
export const CNunca: React.FC<PropsC> = ({ desde, dur, k = 0 }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const sello = aparece(g, desde + 45, 6);
  return (
    <AbsoluteFill>
      <Lienzo id={`cnunca${k}`}>
        <g transform={camara(frame, [[0, 540, 900, 1.0], [dur, 540, 900, 1.05]])}>
          <rect width="1080" height="1920" fill="#6a5a4a" />
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0,${i * 260} L1080,${i * 260}`} stroke="#5a4a3a" strokeWidth="8" />)}
          <g transform="translate(540 880) rotate(-2)">
            <rect x="-360" y="-480" width="720" height="960" fill="#e8dcb8" stroke="#000" strokeWidth="6" />
            <text y="-340" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="110" fill="#1b1424">SE BUSCA</text>
            <rect x="-250" y="-270" width="500" height="380" fill="#d8cca8" stroke="#000" strokeWidth="5" />
            <path d="M-120,-40 C-60,20 60,20 120,-40" stroke="#1b1424" strokeWidth="14" fill="none" strokeDasharray="22 18" />
            <text y="220" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="90" fill="#1b1424">SONRISA</text>
            <text y="320" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#1b1424">recompensa: ninguna</text>
            {sello > 0 && (
              <g transform={`rotate(-18) scale(${2 - sello})`} opacity={sello}>
                <rect x="-300" y="-90" width="600" height="160" fill="none" stroke="#b8142c" strokeWidth="12" />
                <text y="25" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#b8142c">NUNCA VISTA</text>
              </g>
            )}
          </g>
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={2} salida={2} />
    </AbsoluteFill>
  );
};

// f) Marcha fúnebre con prisa: todos salen corriendo; Edda pasa detrás, igual de rápida y sin inmutarse
export const CFinal: React.FC<PropsC> = ({ desde, dur, k = 0 }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(frame, [0, 45], [600, 2600], clamp);
  const xe = interpolate(frame, [50, dur - 10], [-200, 1300], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id={`cfinal${k}`}>
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [dur, 540, 1150, 1.0]])}>
          <Fondo k={k} g={g} />
          {frame < 50 && <g transform={`translate(${x} 1720)`}><Procesion g={g * 2} frame={frame} k={k} /></g>}
          {frame >= 30 && frame < 90 && [0, 1, 2, 3].map((i) => (
            <circle key={i} cx={900 - i * 140} cy={1660 - (i % 2) * 30} r={60 + (frame - 30) * 1.2} fill="#8a8a8a" opacity={interpolate(frame, [30, 90], [0.6, 0], clamp)} />
          ))}
          <g transform={`translate(${xe} 1720)`}><EddaVela id={`edFi${k}`} g={g * 1.5} s={0.62} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} entrada={2} salida={3} />
    </AbsoluteFill>
  );
};

// 7. Mi mejor amigo es Lunes
export const Lunes: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunesC1">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [140, 540, 1100, 1.05], [150, 540, 1150, 1.0], [dur, 540, 1150, 1.08]])}>
          <Cuarto />
          <rect x="230" y="1290" width="440" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
          <rect x="250" y="1330" width="30" height="320" fill="#3a2418" />
          <rect x="620" y="1330" width="30" height="320" fill="#3a2418" />
          <g transform="translate(450 1210) scale(0.85)"><CajaLunes abierta antena={Math.sin(g * 0.05) * 0.2} /></g>
          <g transform="translate(260 1290)"><Vela luz={0.85 + 0.15 * Math.sin(g * 0.3)} alto={120} /></g>
          <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edLu" brazos="juntas" cierre={cierreAuto(g, 0.5)} mx={-40} voz={voz(g)} /></g>
          <Nota x={450} y={1010} k={g >= 1814 && g < 1876 ? 1 : 0} fs={44}>(no habla)</Nota>
          <Nota x={450} y={1010} k={g >= 1876 ? 1 : 0} fs={44}>(no se queja)</Nota>
          <Cartel x={540} y={480} w={520} k={aparece(g, 1676)} texto="mejor amigo" fs={56} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Los cuervos me saludan cuando paso por la tapia
export const Cuervos: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = interpolate(frame, [0, dur], [-100, 1150]);
  return (
    <AbsoluteFill>
      <Lienzo id="cuervosC1">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.04]])}>
          <Cielo suelo="#2a2a2e" />
          <rect x="-20" y="1150" width="1120" height="500" fill="#5a5560" stroke="#000" strokeWidth="6" />
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 100},1150 L${i * 100},1650`} stroke="#3a3540" strokeWidth="4" />)}
          {[150, 400, 650, 900].map((cx, i) => {
            const cerca = Math.abs(x - cx) < 160;
            return (
              <g key={i} transform={`translate(${cx} 1150) rotate(${cerca ? 20 : 0} 0 0) scale(${i % 2 ? -1.1 : 1.1} 1.1)`}>
                <Cuervo graznido={cerca && Math.floor(frame / 4) % 2 ? 1 : 0} />
              </g>
            );
          })}
          <g transform={`translate(${x} 1720)`}><EddaVela id="edCu" g={g} s={0.6} vela={false} /></g>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. El gato del vecino ya no juega, ahora me acompaña
export const Baron: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const acompana = g >= 2123;
  const x = acompana ? interpolate(g, [2123, desde + dur], [300, 760], clamp) : 300;
  return (
    <AbsoluteFill>
      <Lienzo id="baronC1">
        <g transform={camara(frame, [[0, 540, 1100, 1.02], [dur, 540, 1100, 1.06]])}>
          <Cielo dia suelo="#5a5a5e" />
          <g transform="translate(200 1650)"><circle r="50" cy="-50" fill="#c8142c" stroke="#000" strokeWidth="5" /><path d="M-40,-70 C0,-40 20,-90 40,-50" stroke="#fff" strokeWidth="4" fill="none" /></g>
          <Nota x={200} y={1520} k={!acompana ? 1 : 0} fs={40}>(ovillo)</Nota>
          <g transform={`translate(${acompana ? x : 520} 1720)`}><EddaVela id="edBa" g={acompana ? g : 0} s={0.6} vela={false} /></g>
          <g transform={`translate(${acompana ? x - 230 : 760} 1700) scale(1.1)`}>
            <path d="M-70,-120 C-110,-40 -110,0 -100,10 L100,10 C110,0 110,-40 70,-120 Z" fill="#5c1628" stroke="#000" strokeWidth="4" />
            <Gato fase={acompana ? g * 0.3 : 0} sentado />
            <path d="M-50,-110 L50,-110" stroke="#c9b04a" strokeWidth="8" />
          </g>
          <Cartel x={540} y={480} w={360} k={aparece(g, desde + 6)} texto="Barón" fs={70} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Y si el mundo va en colores, yo lo pinto todo en gris
export const Gris: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const pinta = interpolate(g, [2277, 2390], [-100, 1200], clamp);
  const colores = ["#e84a6a", "#f2a03a", "#f2e04a", "#5ac85a", "#4a9ae8", "#9a5ae8"];
  return (
    <AbsoluteFill>
      <Lienzo id="grisC1">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 540, 1000, 1.06]])}>
          <rect width="1080" height="1920" fill="#8ad0f0" />
          {colores.map((c, i) => <path key={i} d={`M-60,1300 A600,600 0 0 1 1140,1300`} stroke={c} strokeWidth="40" fill="none" transform={`translate(0 ${i * 40})`} />)}
          <rect x="-20" y="1650" width="1120" height="300" fill="#5ac85a" />
          {[150, 330, 760, 940].map((x, i) => (
            <g key={i} transform={`translate(${x} 1650)`}>
              <path d="M0,0 L0,-120" stroke="#2a8a2a" strokeWidth="8" />
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 30} cy={-120 + Math.sin((a * Math.PI) / 180) * 30} r="22" fill={colores[i]} />)}
              <circle cy="-120" r="18" fill="#f2e04a" />
            </g>
          ))}
          {[[250, 500], [800, 420]].map(([x, y], i) => (
            <g key={i}><path d={`M${x},${y + 90} L${x},${y + 300}`} stroke="#000" strokeWidth="3" /><ellipse cx={x} cy={y} rx="70" ry="90" fill={colores[i * 3]} stroke="#000" strokeWidth="4" /></g>
          ))}
          <rect x="-20" y="-20" width={Math.max(0, pinta + 20)} height="1960" fill="#6a6a70" />
          {g >= 2277 && <g transform={`translate(${pinta} 1720)`}>
            <EddaVela id="edGr" g={g} s={0.6} vela={false} />
            <path d="M40,-420 L40,-1000" stroke="#3a2418" strokeWidth="14" />
            <rect x="-10" y="-1080" width="100" height="80" rx="16" fill="#6a6a70" stroke="#000" strokeWidth="5" />
          </g>}
          {g < 2277 && <g transform="translate(540 1720)"><EddaVela id="edGr0" g={0} s={0.6} vela={false} /></g>}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. Puente: Fermín dice «Niña, toca algo alegre»
export const FerminPide: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="ferminC1">
        <g transform={camara(frame, [[0, 540, 1000, 1.02], [dur, 560, 900, 1.15]])}>
          <Cuarto />
          <g transform="translate(560 1800) scale(0.95)"><Fermin cierre={0.45} mx={0} habla={g >= 3048 ? voz(g) : 0} /></g>
          <Bocadillo x={540} y={420} w={620} k={aparece(g, 3048)} fs={42}>«Niña, toca algo alegre.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Le toco esto. (silencio)
export const Toco: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const silencio = g >= 3185;
  return (
    <AbsoluteFill>
      <Lienzo id="tocoC1">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.06]])}>
          <rect width="1080" height="1920" fill="#1b0a10" />
          <rect x="-20" y="1650" width="1120" height="300" fill="#2a1d1e" />
          <g transform={`translate(540 1650) scale(0.95) translate(${silencio ? 0 : Math.sin(frame * 3) * 3} 0)`}><Organo brillo={silencio ? 0 : 0.3 + 0.3 * Math.sin(frame * 0.3)} /></g>
          <g transform="translate(540 1760) scale(0.62)"><EddaCuerpo id="edTo" brazos="juntas" cierre={0.6} my={-20} /></g>
          {!silencio && [0, 1, 2, 3].map((i) => (
            <text key={i} x={200 + i * 230} y={600 - ((frame * 6 + i * 70) % 300)} fontSize="90" fill="#c9b04a" fontFamily={fuenteTitulo}>{i % 2 ? "♫" : "♪"}</text>
          ))}
          {silencio && <rect width="1080" height="1920" fill="#000" opacity="0.45" />}
          <Nota x={540} y={380} k={silencio ? 1 : 0} fs={70}>(silencio)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 13. Dice que vale
export const Vale: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const asiente = g >= 3244 ? Math.sin((g - 3244) * 0.5) * 5 : 0;
  return (
    <AbsoluteFill>
      <Lienzo id="valeC1">
        <g transform={camara(frame, [[0, 560, 900, 1.15], [dur, 560, 900, 1.2]])}>
          <Cuarto />
          <g transform={`translate(560 1800) scale(0.95) rotate(${asiente} 0 -1000)`}><Fermin cierre={0.3} mx={0} /></g>
          <Bocadillo x={560} y={420} w={300} k={aparece(g, 3244)} fs={46}>«Vale.»</Bocadillo>
          {g >= 3250 && <path d={`M610,${interpolate(g, [3250, 3265], [800, 900], clamp)} q10,20 0,30 q-10,-10 0,-30`} fill="#9ad0f0" stroke="#000" strokeWidth="3" />}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 14. Querido diario… hoy también ha sido un día
export const Outro: React.FC<PropsC> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const apaga = interpolate(g, [4110, 4140], [1, 0], clamp);
  const titulo = aparece(g, 4150, 15);
  return (
    <AbsoluteFill>
      <Lienzo id="outroC1">
        <g transform={camara(frame, [[0, 540, 1100, 1.0], [dur, 540, 1100, 1.1]])}>
          <Cuarto />
          <rect x="140" y="1290" width="800" height="40" fill="#3a2418" stroke="#000" strokeWidth="5" />
          <g transform="translate(260 1290)"><Vela luz={(0.85 + 0.15 * Math.sin(g * 0.3)) * apaga} llama={apaga} alto={140} /></g>
          <g transform="translate(470 1260) scale(0.5)"><CajaLunes abierta /></g>
          <g transform="translate(720 1290) rotate(-4)">
            <rect x="-120" y="-30" width="240" height="30" fill="#1b1424" stroke="#000" strokeWidth="4" />
            <rect x="-110" y="-36" width="220" height="10" fill="#efe8d8" />
          </g>
          <g transform="translate(760 1720) scale(0.62)"><EddaCuerpo id="edOu" brazos="juntas" cierre={cierreAuto(g, 0.5)} mx={-30} voz={voz(g)} /></g>
          <Nota x={720} y={1180} k={g >= 3832 && g < 3975 ? aparece(g, 3832) : 0} fs={44}>Querido diario…</Nota>
          <Nota x={720} y={1180} k={g >= 3975 && g < 4110 ? aparece(g, 3975) : 0} fs={40}>hoy también ha sido un día.</Nota>
          <rect width="1080" height="1920" fill="#000" opacity={0.75 * (1 - apaga)} />
          {titulo > 0 && (
            <g opacity={titulo}>
              <text x="540" y="760" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#c9b04a">Marcha fúnebre</text>
              <text x="540" y="860" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="80" fill="#c9b04a">con prisa</text>
              <text x="540" y="960" textAnchor="middle" fontFamily={fuenteMano} fontSize="44" fill="#e9e4d4">Diario de Edda</text>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} salida={20} />
    </AbsoluteFill>
  );
};
