import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { Video } from "@remotion/media";
import { Stage, Heading, Eyebrow } from "../Elements";
import { C, clamp } from "../theme";
export type Footage = {
  prepFile: string;
  rideFile: string;
  deliveryFile: string;
};
const MissingFootage = ({ label }: { label: string }) => (
  <AbsoluteFill
    style={{
      background: "linear-gradient(145deg,#202624,#080909)",
      justifyContent: "center",
      alignItems: "center",
      color: "#898e87",
      fontFamily: "Jakarta",
    }}
  >
    <div style={{ fontSize: 28, letterSpacing: 3 }}>
      PRÉVIA DE MONTAGEM · FILMAGEM PENDENTE
    </div>
    <div style={{ fontSize: 55, marginTop: 22 }}>{label}</div>
    <div style={{ fontSize: 23, marginTop: 22 }}>
      Aguardando seleção e verificação da licença no banco de vídeo.
    </div>
  </AbsoluteFill>
);
export const OpeningV2 = ({
  prepFile = "",
  rideFile = "",
  deliveryFile = "",
}: Footage) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <Sequence
        name="Preparação do motociclista"
        durationInFrames={5 * fps}
        premountFor={fps}
      >
        {prepFile ? (
          <Video
            name="Motociclista se preparando"
            src={staticFile(prepFile)}
            muted
            premountFor={fps}
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <MissingFootage label="Capacete, luvas e preparação da moto" />
        )}
      </Sequence>
      <Sequence
        name="Motociclista na cidade"
        from={5 * fps}
        durationInFrames={5 * fps}
        premountFor={fps}
      >
        {rideFile ? (
          <Video
            name="Deslocamento urbano seguro"
            src={staticFile(rideFile)}
            muted
            premountFor={fps}
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <MissingFootage label="Motociclista em deslocamento urbano" />
        )}
      </Sequence>
      <Sequence
        name="Trabalho e comércio"
        from={10 * fps}
        durationInFrames={5.3 * fps}
        premountFor={fps}
      >
        {deliveryFile ? (
          <Video
            name="Entrega e comércio"
            src={staticFile(deliveryFile)}
            muted
            premountFor={fps}
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <MissingFootage label="Uma entrega conectando pessoas e comércio" />
        )}
      </Sequence>
      <AbsoluteFill
        style={{
          background: "linear-gradient(0deg,#060808dd,transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 145,
          bottom: 180,
          maxWidth: 1800,
          opacity: interpolate(f, [0.5 * fps, 1.2 * fps], [0, 1], clamp),
        }}
      >
        <Eyebrow>Quem move a cidade</Eyebrow>
        <div style={{ marginTop: 26 }}>
          <Heading size={125}>
            Cada trajeto
            <br />
            <span style={{ color: C.yellow }}>conecta uma história.</span>
          </Heading>
        </div>
        <div style={{ fontSize: 20, color: "#aaa", marginTop: 32 }}>
          Imagens de banco: ilustrativas, sem atribuição de localização ou
          endosso.
        </div>
      </div>
    </Stage>
  );
};
