import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETA, clamp, fuenteMano, fuenteTitulo } from "../comun";
import { CajaLunes, Dedo, EddaCabeza, EddaCuerpo, Fermin, Mama, Vela, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Adulto } from "../notas/escenas13";
import { Cuervo, Lapida } from "../cita/escenas2";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";

type Boca = "o" | "linea" | "sonrisa" | "nervios";
const cabeza = (x: number, y: number, s: number) => `translate(${x - 960 * s} ${y - 430 * s}) scale(${s})`;
const PELOS = ["#c8a050", "#6a3a22", "#1b1424", "#c8542a"];

const Router: React.FC<{ ok: boolean; frame: number }> = ({ ok, frame }) => (
  <g>
    <rect x="-160" y="-60" width="320" height="120" rx="20" fill="#e8e4ee" stroke="#000" strokeWidth="6" />
    {[-80, 80].map((x) => <rect key={x} x={x - 8} y="-160" width="16" height="100" rx="6" fill="#3a3a44" />)}
    {[-90, -40, 10, 60, 110].map((x, i) => <circle key={x} cx={x - 10} cy="0" r="12" fill={ok ? (Math.floor(frame / 4 + i) % 3 ? "#3aca5a" : "#1a6a2a") : i === 0 ? "#e8445a" : "#5a5a5a"} />)}
  </g>
);

const Tecnico: React.FC<{ frame: number; boca?: Boca; brazos?: "abajo" | "arriba" | "papel" }> = ({ frame, boca = "linea", brazos = "abajo" }) => (
  <Adulto id="tecnico27" frame={frame} ropa="#2a5a9a" pantalon="#2a5a9a" boca={boca} brazos={brazos}
    pelo={<g><path d="M-110,-50 C-110,-150 110,-150 110,-50 Z" fill="#e8445a" stroke="#000" strokeWidth="5" /><path d="M60,-60 L170,-50 L110,-80 Z" fill="#e8445a" stroke="#000" strokeWidth="5" /></g>} />
);

const Amiga: React.FC<{ frame: number; i: number; boca?: Boca; s?: number }> = ({ frame, i, boca = "linea", s = 0.5 }) => (
  <g transform={`scale(${s})`}>
    <Adulto id={`amiga27${i}`} frame={frame} ropa={["#3a3448", "#4a2a3a", "#2a3a4a", "#3a2a2a"][i]} boca={boca}
      pelo={<path d="M-110,-10 C-130,-160 130,-160 110,-10 C130,60 120,120 100,140 L80,40 C60,-60 -60,-60 -80,40 L-100,140 C-120,120 -130,60 -110,-10 Z" fill={PELOS[i]} stroke="#000" strokeWidth="5" />} />
  </g>
);

const Carta: React.FC<{ lacre?: boolean; texto?: number }> = ({ lacre = false, texto = 1 }) => (
  <g>
    <rect x="-180" y="-120" width="360" height="240" fill="#efe6d0" stroke="#000" strokeWidth="5" />
    <path d="M-180,-120 L0,20 L180,-120" stroke="#000" strokeWidth="4" fill="none" />
    {texto > 0 && Array.from({ length: Math.ceil(4 * texto) }).map((_, i) => <path key={i} d={`M-140,${40 + i * 18} C-80,${32 + i * 18} 20,${48 + i * 18} 140,${40 + i * 18}`} stroke="#2a2234" strokeWidth="3" fill="none" opacity="0.6" />)}
    {lacre && <g transform="translate(0 20)"><circle r="34" fill="#0d0c12" stroke="#000" strokeWidth="4" /><path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke="#3a3448" strokeWidth="4" /></g>}
  </g>
);

const Tablero: React.FC<{ frame: number; vaso?: [number, number] }> = ({ frame, vaso = [0, 0] }) => (
  <g>
    <rect x="-360" y="-200" width="720" height="400" rx="30" fill="#c8a06a" stroke="#000" strokeWidth="6" />
    <text x="-260" y="-120" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#3a2418">SÍ</text>
    <text x="210" y="-120" fontFamily={fuenteTitulo} fontWeight="700" fontSize="44" fill="#3a2418">NO</text>
    <text y="-20" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#3a2418" letterSpacing="6">ABCDEFGHIJKLM</text>
    <text y="40" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="40" fill="#3a2418" letterSpacing="6">NOPQRSTUVWXYZ</text>
    <text y="140" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="36" fill="#3a2418">ADIÓS</text>
    <g transform={`translate(${vaso[0] + Math.sin(frame * 0.07) * 4} ${vaso[1]})`}>
      <path d="M-40,-50 L40,-50 L34,40 L-34,40 Z" fill="#dfeef6" stroke="#000" strokeWidth="4" opacity="0.8" />
    </g>
  </g>
);

// 1. Se va internet. Mamá entra en duelo.
export const SinInternet: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const duelo = g >= 248;
  return (
    <AbsoluteFill>
      <Lienzo id="sin27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          {!duelo ? (
            <g>
              <g transform="translate(540 760) scale(1.4)"><Router ok={g < 54} frame={frame} /></g>
              {g >= 54 && <path d="M380,620 L700,900 M700,620 L380,900" stroke="#c8142c" strokeWidth="26" strokeLinecap="round" opacity={aparece(g, 54)} />}
              <g transform="translate(760 1720) scale(0.85)"><Tecnico frame={frame} boca={entre(g, 136, 240) ? "nervios" : "linea"} /></g>
              <Cartel x={300} y={1150} w={340} k={aparece(g, 190)} texto="1 semana" fs={52} />
            </g>
          ) : (
            <g>
              <g transform="translate(540 1720) scale(1.1)"><Mama llora={frame} /></g>
              <path d="M470,920 C430,1000 420,1100 440,1160 L640,1160 C660,1100 650,1000 610,920 Z" fill="#0d0c12" opacity="0.7" />
              <Cartel x={540} y={500} w={360} k={aparece(g, 255)} texto="EN DUELO" fs={60} fondo="#0d0c12" color="#e9e4d4" />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Mamá buscando cobertura
export const Cobertura: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const x = 540 + Math.sin(frame * 0.035) * 330;
  const y = 1720 - Math.abs(Math.sin(frame * 0.02)) * 120;
  return (
    <AbsoluteFill>
      <Lienzo id="cobertura27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 150} y={1650 - i * 40} width="160" height={40 + i * 40} fill="#3a2418" stroke="#000" strokeWidth="4" opacity="0.8" />)}
          <g transform={`translate(${x} ${y})`}>
            <Mama />
            <g transform="translate(40 -900)">
              <rect x="-26" y="-50" width="52" height="96" rx="8" fill="#1b1424" stroke="#e9e4d4" strokeWidth="4" />
              <rect x="-18" y="-40" width="36" height="70" fill="#5a6a8a" />
              {[0, 1, 2].map((i) => <rect key={i} x={-12 + i * 10} y={-10 - i * 8} width="6" height={14 + i * 8} fill={i === 0 && Math.floor(frame / 8) % 2 ? "#e9e4d4" : "#2a2a34"} />)}
              <Dedo d="M-40,180 C-40,100 -30,60 -10,40" grosor={18} color="#08070b" />
            </g>
          </g>
          <Nota x={540} y={500} k={aparece(g, 513)} fs={44}>un fantasma buscando su habitación</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Fermín no sabe qué es internet
export const FerminNo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="fermin27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <g transform="translate(360 1720) scale(0.85)"><Fermin cierre={0.45} mx={0} /></g>
          <g transform="translate(360 1330)">
            <rect x="-180" y="-130" width="360" height="260" fill="#e8e0d0" stroke="#000" strokeWidth="5" />
            <text y="-70" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#1b1424">ESQUELAS</text>
            {[0, 1, 2, 3].map((i) => <rect key={i} x="-140" y={-40 + i * 40} width="280" height="14" fill="#a8a094" />)}
          </g>
          <g transform="translate(820 1720)"><Mama llora={frame} /></g>
          <Bocadillo x={360} y={600} w={380} k={entre(g, 668, 743) ? aparece(g, 668) : 0} fs={32}>«¿Inter… qué?»</Bocadillo>
          {g >= 743 && (
            <g>
              <Bocadillo x={500} y={600} w={540} k={aparece(g, 743)} fs={28}>«¿Es contagioso?»</Bocadillo>
              <g transform="translate(700 1060) rotate(-20)"><rect x="-60" y="-12" width="120" height="24" rx="12" fill="#f4efe0" stroke="#000" strokeWidth="4" /><rect x="-60" y="-6" width="60" height="12" fill="#c8142c" /></g>
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. Cartas: a mano, con pluma, lacre negro
export const Cartas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const escribe = interpolate(g, [935, 1020], [0, 1], clamp);
  const lacre = g >= 1050;
  return (
    <AbsoluteFill>
      <Lienzo id="cartas27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1000, 1.2]])}>
          <Cuarto />
          <rect x="-20" y="1250" width="1120" height="60" fill="#3a2418" stroke="#000" strokeWidth="6" />
          <g transform="translate(900 1250)"><Vela luz={0.8 + 0.2 * Math.sin(frame * 0.3)} /></g>
          <g transform={cabeza(400, 780, 0.75)}><EddaCabeza id="edCa27" cierre={0.55} mx={10} my={20} /></g>
          <path d="M210,1250 C220,1040 300,980 400,970 C500,980 580,1040 590,1250 Z" fill="#4a1f3a" stroke="#000" strokeWidth="6" />
          <g transform={`translate(540 1180) scale(${aparece(g, 890)})`}><Carta texto={escribe} lacre={lacre} /></g>
          {g >= 935 && g < 1050 && (
            <g transform={`translate(${400 + escribe * 280} ${1160 + Math.sin(frame) * 6}) rotate(30)`}>
              <path d="M0,0 L-10,-160 C-40,-220 20,-260 30,-200 Z" fill="#1b1424" stroke="#000" strokeWidth="3" />
            </g>
          )}
          <Cartel x={540} y={360} w={300} k={aparece(g, 890)} texto="Cartas." fs={60} />
          <Nota x={540} y={500} k={aparece(g, 935)} fs={40}>a mano · con pluma</Nota>
          <Nota x={540} y={570} k={aparece(g, 1030)} fs={40}>lacre negro</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Enviarlas: Correos tarda; las palomas son demasiado blancas
export const Enviar: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="enviar27">
        <g transform={camara(frame, [[0, 540, 960, 1], [dur, 540, 960, 1.04]])}>
          <Cuarto />
          <g transform={`translate(300 620) scale(${aparece(g, 1170)})`}>
            <rect x="-170" y="-200" width="340" height="400" rx="40" fill="#f2c23a" stroke="#000" strokeWidth="6" />
            <text y="-110" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="54" fill="#1b1424">CORREOS</text>
            <rect x="-110" y="-60" width="220" height="30" fill="#1b1424" />
            <text y="110" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="60" fill="#c8142c">3 días</text>
          </g>
          {g >= 1242 && (
            <g transform={`translate(780 620) scale(${aparece(g, 1242)})`}>
              <ellipse rx="140" ry="90" fill="#fff" stroke="#000" strokeWidth="5" />
              <circle cx="120" cy="-70" r="56" fill="#fff" stroke="#000" strokeWidth="5" />
              <path d="M170,-70 L210,-60 L170,-50 Z" fill="#c8842a" />
              <circle cx="130" cy="-80" r="8" fill="#000" />
              <path d="M-200,-180 L200,180 M200,-180 L-200,180" stroke="#c8142c" strokeWidth="18" opacity={aparece(g, 1290)} />
              <text y="200" textAnchor="middle" fontFamily={fuenteMano} fontSize="40" fill="#e9e4d4">demasiado blancas</text>
            </g>
          )}
          <g transform="translate(540 1720) scale(0.75)"><EddaCuerpo id="edEn27" brazos="caja" cierre={0.5} mx={0} /></g>
          <Cartel x={540} y={240} w={480} k={entre(g, 1097, 1170) ? aparece(g, 1097) : 0} texto="el problema" fs={56} />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Los cuervos del cementerio: nueces, y al tercer día se lleva la carta
export const CuervosEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const dia = g < 1470 ? 1 : g < 1519 ? 2 : 3;
  const vuela = interpolate(g, [1556, 1620], [0, 1], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <Lienzo id="cuervos27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#3a3a48" />
          <circle cx="840" cy="300" r="90" fill="#e9e4d4" />
          {[[160, 1500, 0.8], [880, 1520, 0.9], [360, 1350, 0.5]].map(([x, y, s], i) => <Lapida key={i} x={x} y={y} s={s} />)}
          <rect x="-20" y="1500" width="1120" height="440" fill="#2a2a30" />
          <path d="M-20,760 L1100,700" stroke="#1b1424" strokeWidth="30" />
          {[[220, 0], [480, 1], [760, 2]].map(([x, i]) => (
            <g key={i} transform={i === 1 && vuela > 0 ? `translate(${x + vuela * 700} ${740 - vuela * 600}) scale(2)` : `translate(${x} ${752 - x * 0.055}) scale(2)`}>
              <Cuervo graznido={0} />
              {i === 1 && g >= 1556 && <g transform="translate(70 -10) scale(0.18)"><Carta lacre /></g>}
            </g>
          ))}
          <g transform="translate(540 1480)">
            {[0, 1, 2].map((i) => <ellipse key={i} cx={-40 + i * 40} cy="0" rx="18" ry="14" fill="#8a5a2a" stroke="#000" strokeWidth="3" />)}
          </g>
          <g transform="translate(860 1720) scale(0.62)"><EddaCuerpo id="edCv27" brazos="juntas" cierre={0.5} mx={-30} my={-15} /></g>
          <Cartel x={220} y={300} w={260} k={g >= 1434 ? 1 : 0} texto={`día ${dia}`} fs={56} />
          <Cartel x={540} y={480} w={420} k={aparece(g, 1619)} texto="20 minutos" fs={56} fondo="#1b1424" color="#c9b04a" />
          <Nota x={540} y={590} k={aparece(g, 1702)} fs={40}>más rápido que el wifi</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La respuesta, también en cuervo; se queda a cenar
export const Cena: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cena = g >= 1906;
  return (
    <AbsoluteFill>
      <Lienzo id="cena27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          {!cena ? (
            <g>
              <rect x="320" y="400" width="440" height="560" fill="#141428" stroke="#3a2418" strokeWidth="20" />
              <path d="M540,400 L540,960 M320,680 L760,680" stroke="#3a2418" strokeWidth="14" />
              <g transform="translate(540 900) scale(2.2)"><Cuervo graznido={g >= 1845 ? 1 : 0} /></g>
              <g transform="translate(640 880) scale(0.4)"><Carta lacre /></g>
              <g transform="translate(540 1720) scale(0.75)"><EddaCuerpo id="edRe27" brazos="juntas" cierre={0.5} mx={0} my={-20} /></g>
            </g>
          ) : (
            <g>
              <rect x="-20" y="1250" width="1120" height="60" fill="#3a2418" stroke="#000" strokeWidth="6" />
              <g transform="translate(220 1720) scale(0.8)"><Fermin brazos="mesa" cierre={0.45} mx={20} /></g>
              <g transform="translate(860 1720) scale(0.9)"><Mama /></g>
              <g transform="translate(540 1240) scale(2.2)"><Cuervo graznido={Math.floor(frame / 10) % 4 === 0 ? 1 : 0} /></g>
              <path d="M560,1160 L620,1160 L590,1210 Z" fill="#f4efe0" stroke="#000" strokeWidth="3" />
              <ellipse cx="420" cy="1240" rx="80" ry="16" fill="#f4efe0" stroke="#000" strokeWidth="4" />
              <Cartel x={540} y={480} w={480} k={aparece(g, 1906)} texto="invitado a cenar" fs={48} />
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. La ouija: un grupo de WhatsApp
export const OuijaEsc: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const letras = "HOLA";
  const t = Math.floor((g - 2163) / 15);
  const pos = [[-150, -20], [40, 40], [-50, -20], [-280, -20]];
  const p = t >= 0 ? pos[Math.min(t, 3)] : [0, 60];
  return (
    <AbsoluteFill>
      <Lienzo id="ouija27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#141218" />
          <g transform="translate(540 1200)"><Tablero frame={frame} vaso={[p[0], p[1]]} /></g>
          <g transform="translate(180 1150)"><Vela luz={0.9} alto={120} /></g>
          <g transform="translate(900 1150)"><Vela luz={0.9} alto={120} /></g>
          {[[150, 0], [380, 1], [700, 2], [930, 3]].map(([x, i]) => <g key={i} transform={`translate(${x} 1000)`}><Amiga frame={frame} i={i} s={0.42} /></g>)}
          {g >= 2129 && (
            <g transform={`translate(540 480) scale(${aparece(g, 2129)})`}>
              <rect x="-260" y="-200" width="520" height="400" rx="30" fill="#e8f4e0" stroke="#000" strokeWidth="5" />
              <rect x="-260" y="-200" width="520" height="70" rx="30" fill="#2a8a5a" />
              <text y="-150" textAnchor="middle" fontFamily={fuenteTitulo} fontWeight="700" fontSize="34" fill="#fff">Grupo: Más allá</text>
              <rect x="-220" y="-100" width="260" height="60" rx="16" fill="#fff" stroke="#000" strokeWidth="3" />
              <text x="-200" y="-60" fontFamily={fuenteMano} fontSize="28" fill="#1b1424">{t >= 0 ? letras.slice(0, Math.min(4, t + 1)) : "…"}</text>
              {g >= 2241 && <g><rect x="-40" y="10" width="260" height="60" rx="16" fill="#dcf8c6" stroke="#000" strokeWidth="3" /><text x="-20" y="50" fontFamily={fuenteMano} fontSize="26" fill="#1b1424">0 stickers</text></g>}
            </g>
          )}
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Mamá entra: «es una videollamada»
export const Videollamada: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="video27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <rect width="1080" height="1920" fill="#141218" />
          <rect x="-20" y="0" width="300" height="1650" fill="#c8a06a" opacity={0.25} />
          <g transform="translate(140 1720)"><Mama susto={g >= 2353 ? 1 : 0} /></g>
          <g transform="translate(640 1300) scale(0.6)"><Tablero frame={frame} /></g>
          {[[440, 0], [560, 1], [720, 2]].map(([x, i]) => <g key={i} transform={`translate(${x} 1180)`}><Amiga frame={frame} i={i} s={0.36} boca="o" /></g>)}
          <g transform="translate(900 1720) scale(0.62)"><EddaCuerpo id="edVi27" brazos="juntas" cierre={0.5} mx={-30} /></g>
          <Bocadillo x={600} y={700} w={420} k={entre(g, 2486, 2538) ? aparece(g, 2486) : 0} fs={30}>«¿Hay alguien ahí?»</Bocadillo>
          <Bocadillo x={760} y={1060} w={460} k={entre(g, 2538, 2616) ? aparece(g, 2538) : 0} fs={30} oscuro>«Es una videollamada.»</Bocadillo>
          <Nota x={600} y={520} k={aparece(g, 2616)} fs={44}>sin vídeo</Nota>
          <Nota x={600} y={600} k={aparece(g, 2660)} fs={44}>y sin llamada</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Vuelve internet: Mamá llora de alegría; ¿ya está curada?
export const Vuelve: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="vuelve27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <g transform="translate(540 520) scale(1.1)"><Router ok frame={frame} /></g>
          <g transform="translate(320 1720)"><Mama sonrisa={1} llora={g >= 2767 ? frame : -1} /></g>
          <g transform="translate(780 1720) scale(0.85)"><Fermin cierre={0.45} mx={-30} habla={g >= 2844 ? 1 : 0} /></g>
          <Bocadillo x={720} y={780} w={460} k={aparece(g, 2844)} fs={30}>«¿Ya está curada?»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 11. El técnico no puede llevárselo; los cuervos sí
export const Llevarselo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cuervos = g >= 3097;
  return (
    <AbsoluteFill>
      <Lienzo id="llevar27">
        <g transform={camara(frame, [[0, 540, 1050, 1.02], [dur, 540, 1050, 1.06]])}>
          <Cuarto />
          <rect x="620" y="360" width="400" height="520" fill="#141428" stroke="#3a2418" strokeWidth="20" />
          <g transform="translate(300 1720) scale(0.85)"><Tecnico frame={frame} boca={entre(g, 3028, 3097) ? "nervios" : "linea"} /></g>
          <g transform="translate(560 1720) scale(0.62)"><EddaCuerpo id="edLl27" brazos="juntas" cierre={0.5} mx={30} /></g>
          <Bocadillo x={300} y={720} w={360} k={entre(g, 3028, 3097) ? aparece(g, 3028) : 0} fs={30}>«No puedo.»</Bocadillo>
          {cuervos && [[700, 600], [820, 560], [940, 620]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 200}) scale(1.6)`}><Cuervo graznido={Math.abs(Math.sin(frame * 0.3 + i)) > 0.8 ? 1 : 0} /></g>)}
          <Bocadillo x={800} y={420} w={380} k={aparece(g, 3110)} fs={32} oscuro>«Nosotros sí.»</Bocadillo>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 12. Lunes, desconectado y tranquilo
export const LunesDesconectado: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="lunes27">
        <g transform={camara(frame, [[0, 540, 1000, 1.3], [dur, 540, 1000, 1.5]])}>
          <rect x="-400" y="-400" width="1880" height="2720" fill={PALETA.noche} />
          <g transform="translate(540 1080)"><CajaLunes abierta /></g>
          <g transform={`translate(540 760) scale(${aparece(g, 3255)})`}>
            <rect x="-26" y="-50" width="52" height="96" rx="8" fill="#1b1424" stroke="#e9e4d4" strokeWidth="4" />
            <path d="M-60,-80 L60,60" stroke="#c8142c" strokeWidth="10" />
          </g>
          <Nota x={540} y={1440} k={aparece(g, 3332)} fs={46}>el más tranquilo</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

export { cierreAuto };
