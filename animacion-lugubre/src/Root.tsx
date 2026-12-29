import { Portada } from "./Portadas";
import { Composition, Still } from "remotion";
import { Perfil } from "./Perfil";
import { Respuesta } from "./Respuesta";
import { Banner } from "./Banner";
import { BannerTikTok } from "./BannerTikTok";
import { MyComposition } from "./Composition";
import { DURACION_LUNES, FPS, Lunes } from "./lunes/Lunes";
import { Cita, DURACION_CITA } from "./cita/Cita";
import { Cumple, DURACION_CUMPLE } from "./cumple/Cumple";
import { DURACION_NOVIO, Novio } from "./novio/Novio";
import { DURACION_PSICO, Psico } from "./psico/Psico";
import { DURACION_FUNERARIA, Funeraria } from "./funeraria/Funeraria";
import { DURACION_PIJAMAS, Pijamas } from "./pijamas/Pijamas";
import { Abuela, DURACION_ABUELA } from "./abuela/Abuela";
import { Boda, DURACION_BODA } from "./boda/Boda";
import { DURACION_SOLA, Sola } from "./sola/Sola";
import { DURACION_FIEBRE, Fiebre } from "./fiebre/Fiebre";
import { Ballet, DURACION_BALLET } from "./ballet/Ballet";
import { DURACION_NOTAS, Notas } from "./notas/Notas";
import { DURACION_PELUQUERIA, Peluqueria } from "./peluqueria/Peluqueria";
import { Concierto, DURACION_CONCIERTO } from "./concierto/Concierto";
import { Canguro, DURACION_CANGURO } from "./canguro/Canguro";
import { DURACION_FERIA, Feria } from "./feria/Feria";
import { Comida, DURACION_COMIDA } from "./comida/Comida";
import { DURACION_TALENTOS, Talentos } from "./talentos/Talentos";
import { DURACION_INFLUENCER, Influencer } from "./influencer/Influencer";
import { DURACION_CONDUCIR, Conducir } from "./conducir/Conducir";
import { DURACION_ZOO, Zoo } from "./zoo/Zoo";
import { DURACION_INGLESA, Inglesa } from "./inglesa/Inglesa";
import { DURACION_MUSICA, Musica } from "./musica/Musica";
import { DURACION_PUERTAS, Puertas } from "./puertas/Puertas";
import { DURACION_NAVIDAD, Navidad } from "./navidad/Navidad";
import { DURACION_INTERNET, Internet } from "./internet/Internet";
import { DURACION_GATO, Gato } from "./gato/Gato";
import { Cancion, DURACION_CANCION } from "./cancion/Cancion";
import { DURACION_PROPOSITOS, Propositos } from "./propositos/Propositos";
import { DURACION_LOTERIA, Loteria } from "./loteria/Loteria";
import { DURACION_AMIGOINVISIBLE, AmigoInvisible } from "./amigo/AmigoInvisible";
import { DURACION_BELEN, Belen } from "./belen/Belen";
import { DURACION_NOCHEBUENA, Nochebuena } from "./nochebuena/Nochebuena";
import { DURACION_REGALOS, Regalos } from "./regalos/Regalos";
import { DURACION_CARTAREYES, CartaReyes } from "./reyes/CartaReyes";
import { DURACION_PARIS, Paris } from "./paris/Paris";
import { DURACION_FOTOMAMA, FotoMama } from "./foto/FotoMama";
import { DURACION_ACTUACION, Actuacion } from "./actuacion/Actuacion";
import { DURACION_DENTISTA, Dentista } from "./dentista/Dentista";
import { DURACION_NIEVE, Nieve } from "./nieve/Nieve";
import { DURACION_MIMOVIL, MiMovil } from "./movil/MiMovil";
import { DURACION_CUIDOBARON, CuidoBaron } from "./baron/CuidoBaron";
import { DURACION_MAMAFERMIN, MamaFermin } from "./conocieron/MamaFermin";
import { DURACION_DIACOLE, DiaCole } from "./cole/DiaCole";
import { DURACION_LIMPIEZACUARTO, LimpiezaCuarto } from "./limpieza/LimpiezaCuarto";
import { DURACION_EXCURSIONMUSEO, ExcursionMuseo } from "./museo/ExcursionMuseo";
import { DURACION_EXAMENSORPRESA, ExamenSorpresa } from "./examen/ExamenSorpresa";
import { DURACION_RESUMEN2026, Resumen2026 } from "./resumen/Resumen2026";
import { DURACION_NOCHEVIEJAREAL, NocheviejaReal } from "./nochevieja/NocheviejaReal";
import { DURACION_GRWMFUNERAL, GrwmFuneral } from "./grwm/GrwmFuneral";
import { DURACION_CALIFICOCOSAS, CalificoCosas } from "./califico/CalificoCosas";
import { DURACION_GENTENORMAL, GenteNormal } from "./gente/GenteNormal";
import { DURACION_MISREDFLAGS, MisRedFlags } from "./redflags/MisRedFlags";
import { DURACION_PREGUNTASNADIE, PreguntasNadie } from "./preguntas/PreguntasNadie";
import { DURACION_VIAJELONDRES, ViajeLondres } from "./londres/ViajeLondres";
import { EddaFoto, PropsFoto } from "./fotos/EddaFoto";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Still id="EddaFoto" component={EddaFoto} width={1080} height={1920} defaultProps={{ foto: "niebla.jpg", x: 540, y: 1800, s: 1 } as PropsFoto} />
      <Still id="Perfil" component={Perfil} width={1080} height={1080} />
      <Still id="Respuesta" component={Respuesta} width={1080} height={1920} />
      <Still id="Banner" component={Banner} width={2560} height={1440} />
      <Still id="BannerTikTok" component={BannerTikTok} width={3240} height={1920} />
      <Composition id="Portada" component={Portada} durationInFrames={5000} fps={30} width={1080} height={1920} defaultProps={{ ep: "41" }} />
      <Composition
        id="Lunes"
        component={Lunes}
        durationInFrames={DURACION_LUNES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Cita"
        component={Cita}
        durationInFrames={DURACION_CITA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Cumple"
        component={Cumple}
        durationInFrames={DURACION_CUMPLE}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Novio"
        component={Novio}
        durationInFrames={DURACION_NOVIO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Psico"
        component={Psico}
        durationInFrames={DURACION_PSICO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Funeraria"
        component={Funeraria}
        durationInFrames={DURACION_FUNERARIA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Pijamas"
        component={Pijamas}
        durationInFrames={DURACION_PIJAMAS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Abuela"
        component={Abuela}
        durationInFrames={DURACION_ABUELA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Boda"
        component={Boda}
        durationInFrames={DURACION_BODA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Sola"
        component={Sola}
        durationInFrames={DURACION_SOLA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Fiebre"
        component={Fiebre}
        durationInFrames={DURACION_FIEBRE}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Ballet"
        component={Ballet}
        durationInFrames={DURACION_BALLET}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Notas"
        component={Notas}
        durationInFrames={DURACION_NOTAS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Peluqueria"
        component={Peluqueria}
        durationInFrames={DURACION_PELUQUERIA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Concierto"
        component={Concierto}
        durationInFrames={DURACION_CONCIERTO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Canguro"
        component={Canguro}
        durationInFrames={DURACION_CANGURO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Feria"
        component={Feria}
        durationInFrames={DURACION_FERIA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Comida"
        component={Comida}
        durationInFrames={DURACION_COMIDA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Talentos"
        component={Talentos}
        durationInFrames={DURACION_TALENTOS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Influencer"
        component={Influencer}
        durationInFrames={DURACION_INFLUENCER}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Conducir"
        component={Conducir}
        durationInFrames={DURACION_CONDUCIR}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Zoo"
        component={Zoo}
        durationInFrames={DURACION_ZOO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Inglesa"
        component={Inglesa}
        durationInFrames={DURACION_INGLESA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Musica"
        component={Musica}
        durationInFrames={DURACION_MUSICA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Puertas"
        component={Puertas}
        durationInFrames={DURACION_PUERTAS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Navidad"
        component={Navidad}
        durationInFrames={DURACION_NAVIDAD}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Internet"
        component={Internet}
        durationInFrames={DURACION_INTERNET}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Gato"
        component={Gato}
        durationInFrames={DURACION_GATO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Cancion"
        component={Cancion}
        durationInFrames={DURACION_CANCION}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ musica: true }}
      />
      <Composition
        id="Propositos"
        component={Propositos}
        durationInFrames={DURACION_PROPOSITOS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Loteria"
        component={Loteria}
        durationInFrames={DURACION_LOTERIA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="AmigoInvisible"
        component={AmigoInvisible}
        durationInFrames={DURACION_AMIGOINVISIBLE}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Belen"
        component={Belen}
        durationInFrames={DURACION_BELEN}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Nochebuena"
        component={Nochebuena}
        durationInFrames={DURACION_NOCHEBUENA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Regalos"
        component={Regalos}
        durationInFrames={DURACION_REGALOS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="CartaReyes"
        component={CartaReyes}
        durationInFrames={DURACION_CARTAREYES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Paris"
        component={Paris}
        durationInFrames={DURACION_PARIS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="FotoMama"
        component={FotoMama}
        durationInFrames={DURACION_FOTOMAMA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Actuacion"
        component={Actuacion}
        durationInFrames={DURACION_ACTUACION}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Dentista"
        component={Dentista}
        durationInFrames={DURACION_DENTISTA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Nieve"
        component={Nieve}
        durationInFrames={DURACION_NIEVE}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="MiMovil"
        component={MiMovil}
        durationInFrames={DURACION_MIMOVIL}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="CuidoBaron"
        component={CuidoBaron}
        durationInFrames={DURACION_CUIDOBARON}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="MamaFermin"
        component={MamaFermin}
        durationInFrames={DURACION_MAMAFERMIN}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="DiaCole"
        component={DiaCole}
        durationInFrames={DURACION_DIACOLE}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="LimpiezaCuarto"
        component={LimpiezaCuarto}
        durationInFrames={DURACION_LIMPIEZACUARTO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="ExcursionMuseo"
        component={ExcursionMuseo}
        durationInFrames={DURACION_EXCURSIONMUSEO}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="ExamenSorpresa"
        component={ExamenSorpresa}
        durationInFrames={DURACION_EXAMENSORPRESA}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="Resumen2026"
        component={Resumen2026}
        durationInFrames={DURACION_RESUMEN2026}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="NocheviejaReal"
        component={NocheviejaReal}
        durationInFrames={DURACION_NOCHEVIEJAREAL}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="GrwmFuneral"
        component={GrwmFuneral}
        durationInFrames={DURACION_GRWMFUNERAL}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="CalificoCosas"
        component={CalificoCosas}
        durationInFrames={DURACION_CALIFICOCOSAS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="GenteNormal"
        component={GenteNormal}
        durationInFrames={DURACION_GENTENORMAL}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="MisRedFlags"
        component={MisRedFlags}
        durationInFrames={DURACION_MISREDFLAGS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="PreguntasNadie"
        component={PreguntasNadie}
        durationInFrames={DURACION_PREGUNTASNADIE}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
      <Composition
        id="ViajeLondres"
        component={ViajeLondres}
        durationInFrames={DURACION_VIAJELONDRES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
    </>
  );
};
