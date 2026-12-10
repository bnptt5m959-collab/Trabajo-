import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { DURACION_LUNES, FPS, Lunes } from "./lunes/Lunes";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="Lunes"
        component={Lunes}
        durationInFrames={DURACION_LUNES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ narracion: true }}
      />
    </>
  );
};
