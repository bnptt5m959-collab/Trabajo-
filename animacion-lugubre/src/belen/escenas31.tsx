import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../comun";
import { EddaCuerpo, Fermin, Mama, Polilla, cierreAuto } from "../lunes/personajes";
import { Fundir, Lienzo, PropsEscena, camara } from "../lunes/escenas";
import { Bocadillo, Cartel, Cuarto, Nota, aparece, entre } from "../serie2/piezas";
import { Catedral } from "../navidad/escenas26";
import { Lapida } from "../cita/escenas2";
import { Mesa, Senora } from "../serie3/piezas3";

type Dio = { normal?: boolean; niebla?: number; catedral?: number; gargolas?: number; cementerio?: number; pastores?: number; estrella?: "oro" | "plata" | "no"; luna?: number; lunes?: number; frame: number };

const Portal: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <ellipse cx="0" cy="-90" rx="150" ry="110" fill="#f2c04a" opacity={0.25 + 0.05 * Math.sin(frame * 0.2)} />
    <rect x="-120" y="-170" width="240" height="170" fill="#4a3018" stroke="#000" strokeWidth="5" />
    <rect x="-90" y="-140" width="180" height="140" fill="#2a1a0e" />
    <ellipse cx="0" cy="-20" rx="70" ry="22" fill="#c9a050" />
    <path d="M-150,-160 L0,-250 L150,-160 Z" fill="#6a4a28" stroke="#000" strokeWidth="5" />
    {[-100, 100].map((x) => <rect key={x} x={x - 10} y="-170" width="20" height="170" fill="#5a3a20" stroke="#000" strokeWidth="3" />)}
  </g>
);

const Pastor: React.FC<{ capa: boolean }> = ({ capa }) => (
  <g>
    <path d="M-22,0 L-18,-70 L18,-70 L22,0 Z" fill={capa ? "#141218" : "#a07a4a"} stroke="#000" strokeWidth="3" />
    <circle cx="0" cy="-84" r="16" fill="#e6c7a8" stroke="#000" strokeWidth="3" />
    <path d="M28,0 L28,-110 C28,-125 44,-125 44,-112" stroke="#6a4a28" strokeWidth="5" fill="none" />
  </g>
);

const Ciprés: React.FC = () => <path d="M0,0 C-26,-40 -22,-140 0,-200 C22,-140 26,-40 0,0 Z" fill="#1f3a2a" stroke="#000" strokeWidth="3" />;

const Castillo: React.FC = () => (
  <g>
    <rect x="-90" y="-150" width="180" height="150" fill="#c8b8a0" stroke="#000" strokeWidth="4" />
    {[-90, 50].map((x) => <rect key={x} x={x} y="-210" width="40" height="60" fill="#c8b8a0" stroke="#000" strokeWidth="4" />)}
    <path d="M-20,0 L-20,-60 C-20,-80 20,-80 20,-60 L20,0 Z" fill="#5a3a22" />
  </g>
);

// Belén sobre la mesa (coordenadas absolutas; la mesa en y=1250)
const Diorama: React.FC<Dio> = ({ normal = false, niebla = 0, catedral = 0, gargolas = 0, cementerio = 0, pastores = 0, estrella = "no", luna = 0, lunes = 0, frame }) => (
  <g>
    <rect x="60" y="1180" width="960" height="70" fill={normal ? "#3a7a3a" : "#4a4a52"} stroke="#000" strokeWidth="4" />
    {normal && <path d="M100,1240 C260,1200 380,1250 520,1215 C660,1190 760,1240 980,1210" stroke="#c8d0d8" strokeWidth="18" fill="none" />}
    {normal && <g transform="translate(860 1200) scale(0.9)"><Castillo /></g>}
    {catedral > 0 && <g transform={`translate(860 1210) scale(${0.26 * catedral})`}><Catedral /></g>}
    {gargolas > 0 && [[780, 1010], [940, 1010]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="5" fill="#c8142c" opacity={gargolas} /><circle cx={x + 12} cy={y} r="5" fill="#c8142c" opacity={gargolas} /></g>)}
    {cementerio > 0 && (
      <g opacity={cementerio}>
        <g transform="translate(110 1220)"><Ciprés /></g>
        <g transform="translate(300 1220)"><Ciprés /></g>
        <Lapida x={170} y={1225} s={0.28} />
        <Lapida x={240} y={1225} s={0.22} r={-6} />
        <Lapida x={200} y={1240} s={0.18} r={5} />
      </g>
    )}
    <g transform="translate(540 1220)"><Portal frame={frame} /></g>
    {pastores > 0 && [[380, 1235], [690, 1238], [450, 1245]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i === 2 ? -0.9 : 1} 1)`}><Pastor capa={!normal} /></g>)}
    {estrella !== "no" && (
      <g>
        <path d={`M540,0 L540,${880 + Math.sin(frame * 0.05) * 6}`} stroke="#c8c8c8" strokeWidth="2" />
        <g transform={`translate(540 ${900 + Math.sin(frame * 0.05) * 6})`}>
          <path d="M0,-40 L12,-12 L40,-12 L18,6 L26,36 L0,18 L-26,36 L-18,6 L-40,-12 L-12,-12 Z" fill={estrella === "oro" ? "#e8c040" : "#d8dce8"} stroke="#000" strokeWidth="3" />
        </g>
      </g>
    )}
    {luna > 0 && (
      <g transform="translate(220 760)" opacity={luna}>
        <circle r="60" fill="#e8e8f0" stroke="#000" strokeWidth="4" />
        <circle cx="25" cy="-12" r="56" fill="#1b1826" />
        <circle cx="-30" cy="-5" r="5" fill="#1b1424" />
        <path d="M-40,25 C-32,18 -24,18 -18,24" stroke="#1b1424" strokeWidth="3" fill="none" />
      </g>
    )}
    {niebla > 0 && [0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={(i * 260 + frame * (0.6 + i * 0.1)) % 1240 - 80} cy={1170 - (i % 2) * 40} rx="180" ry="40" fill="#b8b8c4" opacity={0.55 * niebla} />
    ))}
    {lunes > 0 && <g transform="translate(540 970) scale(0.5)" opacity={lunes}><Polilla ala={Math.sin(frame * 0.15) * 0.3} /></g>}
  </g>
);

const SalonBelen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <Cuarto />
    <Mesa y={1250} />
    {children}
  </g>
);

// 1. Mamá dice que el belén lo monto yo, para integrarme. Buena idea, al principio.
export const Monta: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="monta31">
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [dur, 540, 1150, 1.06]])}>
          <SalonBelen>
            <g transform="translate(540 1250)">
              <rect x="-160" y="-150" width="320" height="150" fill="#a07a4a" stroke="#000" strokeWidth="5" />
              <text y="-60" textAnchor="middle" fontFamily="serif" fontWeight="700" fontSize="44" fill="#1b1424">BELÉN</text>
            </g>
          </SalonBelen>
          <g transform="translate(230 1730) scale(0.95)"><Mama sonrisa={g < 301 ? 1 : 0} /></g>
          <g transform="translate(840 1780) scale(0.8)"><EddaCuerpo id="edMo31" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>
          <Bocadillo x={300} y={560} w={480} k={entre(g, 150, 300) ? aparece(g, 150) : 0} fs={32}>«Así te integras, hija.»</Bocadillo>
          <Nota x={540} y={700} k={aparece(g, 301)} fs={52}>(al principio)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 2. Empecé por el portal. Lo dejé tal cual. El portal no se toca.
export const PortalTal: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="portal31">
        <g transform={camara(frame, [[0, 540, 1150, 1.5], [dur, 540, 1150, 1.6]])}>
          <SalonBelen><Diorama normal frame={frame} /></SalonBelen>
          <Cartel x={540} y={880} w={600} k={aparece(g, 475)} texto="EL PORTAL NO SE TOCA" fs={40} fondo="#1b1424" color="#e9e4d4" />
          <Nota x={540} y={790} k={entre(g, 411, 475) ? aparece(g, 411) : 0} fs={40}>(tal cual)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 3. Los belenes normales: musgo, río, castillo. El mío: niebla de algodón gris.
export const Paisaje: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const mio = g >= 808;
  const niebla = interpolate(g, [837, 880], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="paisaje31">
        <g transform={camara(frame, [[0, 540, 1100, 1.15], [dur, 540, 1100, 1.22]])}>
          <SalonBelen><Diorama normal={!mio} niebla={niebla} pastores={1} frame={frame} /></SalonBelen>
          {!mio && (
            <g>
              <Cartel x={540} y={620} w={600} k={aparece(g, 650)} texto="BELÉN NORMAL" fs={44} fondo="#3a7a3a" color="#f4efe0" />
              {([["musgo", 691, 300, 1320], ["río de plata", 726, 540, 1320], ["castillo", 768, 860, 1000]] as [string, number, number, number][]).map(([t, d, x, y]) => <Nota key={t} x={x} y={y} k={aparece(g, d)} fs={34}>{t}</Nota>)}
            </g>
          )}
          {mio && <Cartel x={540} y={620} w={600} k={aparece(g, 808)} texto="EL MÍO" fs={50} fondo="#1b1424" color="#b8b8c4" />}
          <Nota x={540} y={760} k={mio && g >= 878 ? aparece(g, 878) : 0} fs={40}>(algodón teñido de gris)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 4. El castillo lo cambié por una catedral gótica con gárgolas que vigilan el portal
export const Gargolas: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cat = interpolate(g, [1000, 1030], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const vigila = interpolate(g, [1146, 1165], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="gargolas31">
        <g transform={camara(frame, [[0, 760, 1050, 1.3], [1119 - desde, 760, 1000, 1.6], [dur, 700, 1050, 1.5]])}>
          <SalonBelen><Diorama niebla={1} catedral={cat} gargolas={vigila} pastores={1} frame={frame} /></SalonBelen>
          {cat < 0.5 && <g transform="translate(860 1200) scale(0.9)" opacity={1 - cat * 2}><Castillo /></g>}
          <Nota x={760} y={700} k={aparece(g, 1064)} fs={38}>(con gárgolas)</Nota>
          <Nota x={720} y={1340} k={aparece(g, 1208)} fs={32}>desde la Edad Media</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 5. Al lado, un cementerio pequeño con cipreses; Mamá pregunta; todos los pueblos tienen uno
export const Cementerio: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const cem = interpolate(g, [1316, 1345], [0, 1], clamp);
  const gente = g >= 1413;
  return (
    <AbsoluteFill>
      <Lienzo id="cementerio31">
        <g transform={camara(frame, [[0, 300, 1100, 1.6], [1413 - desde, 330, 1100, 1.7], [1440 - desde, 540, 1100, 1.0], [dur, 540, 1100, 1.04]])}>
          <SalonBelen><Diorama niebla={1} catedral={1} cementerio={cem} pastores={1} frame={frame} /></SalonBelen>
          {gente && <g transform="translate(200 1780) scale(0.9)"><Mama susto={g < 1535 ? 0.5 : 0} /></g>}
          {gente && <g transform="translate(880 1790) scale(0.78)"><EddaCuerpo id="edCe31" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>}
          <Bocadillo x={330} y={560} w={600} k={entre(g, 1430, 1530) ? aparece(g, 1430) : 0} fs={32}>«¿Qué pinta un cementerio en un belén?»</Bocadillo>
          <Bocadillo x={700} y={560} w={620} k={entre(g, 1541, 1620) ? aparece(g, 1541) : 0} fs={32}>«Todos los pueblos tienen uno.»</Bocadillo>
          <Bocadillo x={660} y={560} w={600} k={g >= 1633 ? aparece(g, 1633) : 0} fs={32}>«Belén no iba a ser menos.»</Bocadillo>
          <Nota x={300} y={920} k={!gente ? aparece(g, 1366) : 0} fs={36}>(con cipreses)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 6. Los pastores llevan capa negra: hace frío en diciembre, hasta en Belén
export const Pastores: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="pastores31">
        <g transform={camara(frame, [[0, 540, 1180, 2.0], [dur, 540, 1180, 2.15]])}>
          <SalonBelen><Diorama niebla={1} catedral={1} cementerio={1} pastores={1} frame={frame} /></SalonBelen>
          {g >= 1802 && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={330 + ((i * 47) % 420)} cy={1000 + ((i * 89 + frame * 2) % 240)} r="4" fill="#f4f4fa" />)}
          <Nota x={540} y={1010} k={aparece(g, 1756)} fs={30}>(capa negra)</Nota>
          <Nota x={540} y={1300} k={aparece(g, 1867)} fs={26}>(hasta en Belén)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 7. La estrella, plateada; como la luna, que también estaba y nadie la menciona
export const Estrella: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const plata = g >= 2036;
  const luna = interpolate(g, [2086, 2110], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Lienzo id="estrella31">
        <g transform={camara(frame, [[0, 540, 950, 1.5], [2086 - desde, 540, 950, 1.6], [2110 - desde, 400, 950, 1.15], [dur, 400, 950, 1.2]])}>
          <SalonBelen><Diorama niebla={1} catedral={1} cementerio={1} pastores={1} estrella={plata ? "plata" : "oro"} luna={luna} frame={frame} /></SalonBelen>
          <Nota x={540} y={780} k={entre(g, 1999, 2086) ? aparece(g, 1999) : 0} fs={36}>{plata ? "plateada" : "¿dorada?"}</Nota>
          <Nota x={220} y={620} k={g >= 2195 ? aparece(g, 2195) : 0} fs={40}>(nadie la menciona)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 8. Fermín vino a verlo: diez minutos en silencio; iluminación muy profesional; encargo
export const Encargo: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const min = Math.min(10, Math.max(0, Math.floor((g - 2321) / 6)));
  return (
    <AbsoluteFill>
      <Lienzo id="encargo31">
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [dur, 540, 1150, 1.05]])}>
          <SalonBelen><Diorama niebla={1} catedral={1} cementerio={1} pastores={1} estrella="plata" luna={1} frame={frame} /></SalonBelen>
          <g transform="translate(860 1800) scale(0.8)"><Fermin cierre={0.4} mx={-50} habla={entre(g, 2398, 2510) ? 1 : 0} /></g>
          {g >= 2321 && g < 2398 && (
            <g transform="translate(860 420)">
              <circle r="80" fill="#efe8d8" stroke="#000" strokeWidth="6" />
              <path d={`M0,0 L0,-60`} stroke="#000" strokeWidth="6" transform={`rotate(${min * 36})`} />
              <text y="140" textAnchor="middle" fontFamily="serif" fontSize="40" fill="#e9e4d4">{min} min</text>
            </g>
          )}
          <Bocadillo x={600} y={560} w={760} k={entre(g, 2420, 2515) ? aparece(g, 2420) : 0} fs={34}>«La iluminación es muy profesional.»</Bocadillo>
          <Cartel x={540} y={480} w={640} k={g >= 2542 ? aparece(g, 2542) : 0} texto="ENCARGO: 1 BELÉN · FUNERARIA" fs={34} fondo="#1b1424" color="#c9b04a" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 9. Mamá lo tapa con una sábana; la vecina la levantó y se santiguó; mala o buena señal
export const Sabana: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  const levanta = interpolate(g, [2743, 2770], [0, 1], clamp);
  const vecina = g >= 2714 && g < 2827;
  const tapado = g < 2714 || g >= 2827;
  return (
    <AbsoluteFill>
      <Lienzo id="sabana31">
        <g transform={camara(frame, [[0, 540, 1150, 1.0], [dur, 540, 1150, 1.05]])}>
          <SalonBelen><Diorama niebla={1} catedral={1} cementerio={1} pastores={1} estrella="plata" luna={1} frame={frame} /></SalonBelen>
          {(tapado || levanta < 1) && (
            <path d={`M40,1260 C40,${1000 + levanta * -300} 200,${780 - levanta * 300} 540,${760 - levanta * 300} C880,${780 - levanta * 300} 1040,${1000 + levanta * -300} 1040,1260 Z`} fill="#efeae0" stroke="#000" strokeWidth="5" opacity={tapado ? 1 : 1 - levanta} />
          )}
          {vecina && <g transform="translate(230 1800) scale(0.92)"><Senora id="vecina31" frame={frame} boca={levanta >= 1 ? "o" : "sonrisa"} cierre={levanta >= 1 ? 0 : undefined} /></g>}
          <Nota x={240} y={680} k={vecina && g >= 2782 ? aparece(g, 2782) : 0} fs={42}>(se santiguó)</Nota>
          {!vecina && g >= 2827 && <g transform="translate(220 1730) scale(0.95)"><Mama niega={g < 2906 ? Math.sin(frame * 0.35) * 0.6 : 0} /></g>}
          {!vecina && <g transform="translate(860 1790) scale(0.78)"><EddaCuerpo id="edSa31" brazos="juntas" cierre={cierreAuto(g, 0.6)} mx={-40} /></g>}
          <Bocadillo x={320} y={520} w={480} k={entre(g, 2839, 2900) ? aparece(g, 2839) : 0} fs={32}>«Es mala señal.»</Bocadillo>
          <Bocadillo x={760} y={520} w={440} k={entre(g, 2915, 2970) ? aparece(g, 2915) : 0} fs={32}>«Es buena.»</Bocadillo>
          <Cartel x={540} y={420} w={760} k={g >= 2971 ? aparece(g, 2971) : 0} texto="NINGÚN BELÉN LO HABÍA CONSEGUIDO" fs={34} fondo="#1b1424" color="#e9e4d4" />
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};

// 10. Lunes también está en el belén, encima del portal, haciendo de ángel. Nadie se ha dado cuenta.
export const Angel: React.FC<PropsEscena> = ({ desde, dur }) => {
  const frame = useCurrentFrame();
  const g = frame + desde;
  return (
    <AbsoluteFill>
      <Lienzo id="angel31">
        <g transform={camara(frame, [[0, 540, 1100, 1.3], [3139 - desde, 540, 1000, 2.2], [dur, 540, 990, 2.5]])}>
          <SalonBelen><Diorama niebla={1} catedral={1} cementerio={1} pastores={1} estrella="plata" luna={1} lunes={1} frame={frame} /></SalonBelen>
          <ellipse cx="540" cy="935" rx="26" ry="7" fill="none" stroke="#e8d890" strokeWidth="3" opacity={aparece(g, 3206)} />
          <Nota x={540} y={1060} k={aparece(g, 3271)} fs={22}>(nadie se ha dado cuenta)</Nota>
        </g>
      </Lienzo>
      <Fundir dur={dur} />
    </AbsoluteFill>
  );
};
