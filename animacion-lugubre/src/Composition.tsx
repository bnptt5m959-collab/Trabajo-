import { AbsoluteFill, Composition, Sequence } from "remotion";
import { GranoYViñeta } from "./comun";
import { DURACION_EXTERIOR, Exterior } from "./escenas/Exterior";
import { DURACION_DIARIO, Diario } from "./escenas/Diario";
import { DURACION_RETRATO, Retrato } from "./escenas/Retrato";

const TOTAL = DURACION_EXTERIOR + DURACION_DIARIO + DURACION_RETRATO;

export const MyComposition = () => {
  return (
    <Composition
      id="Edda"
      component={EddaVideo}
      durationInFrames={TOTAL}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

export const EddaVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence name="Exterior" durationInFrames={DURACION_EXTERIOR}>
        <Exterior />
      </Sequence>
      <Sequence name="Diario" from={DURACION_EXTERIOR} durationInFrames={DURACION_DIARIO}>
        <Diario />
      </Sequence>
      <Sequence name="Retrato" from={DURACION_EXTERIOR + DURACION_DIARIO} durationInFrames={DURACION_RETRATO}>
        <Retrato />
      </Sequence>
      <GranoYViñeta />
    </AbsoluteFill>
  );
};
