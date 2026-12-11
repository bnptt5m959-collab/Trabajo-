import { Composition, Still } from "remotion";
import { Perfil } from "./Perfil";
import { MyComposition } from "./Composition";
import { DURACION_LUNES, FPS, Lunes } from "./lunes/Lunes";
import { Cita, DURACION_CITA } from "./cita/Cita";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Still id="Perfil" component={Perfil} width={1080} height={1080} />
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
    </>
  );
};
