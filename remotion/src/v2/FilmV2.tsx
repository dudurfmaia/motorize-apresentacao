import { UserCaptionsV2 } from "./UserCaptions";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { OpeningV2 } from "./Opening";
import { ProblemV2 } from "./Problem";
import { BrandV2 } from "./Brand";
import { RegistrationV2 } from "./Registration";
import { CredentialV2 } from "./Credential";
import { InspectionV2 } from "./Inspection";
import { ManagementV2 } from "./Management";
import { EndingV2 } from "./Ending";
export type PropsV2 = {
  footagePrepFile: string;
  footageRideFile: string;
  footageDeliveryFile: string;
  voiceoverFile: string;
  draft: boolean;
};
export const FilmV2 = ({
  footagePrepFile = "",
  footageRideFile = "",
  footageDeliveryFile = "",
  voiceoverFile = "",
  draft = true,
}: PropsV2) => {
  const { fps } = useVideoConfig();
  if (
    !draft &&
    (!footagePrepFile ||
      !footageRideFile ||
      !footageDeliveryFile ||
      !voiceoverFile)
  )
    throw new Error(
      "V2 final requires all three original illustrations and the voice supplied by the user.",
    );
  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01 — Cidade em movimento"
          durationInFrames={15.3 * fps}
          premountFor={fps}
        >
          <OpeningV2
            prepFile={footagePrepFile}
            rideFile={footageRideFile}
            deliveryFile={footageDeliveryFile}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 0.3 * fps })}
        />
        <TransitionSeries.Sequence
          name="02 — Problemática"
          durationInFrames={20.3 * fps}
          premountFor={fps}
        >
          <ProblemV2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 0.3 * fps })}
        />
        <TransitionSeries.Sequence
          name="03 — Motorize"
          durationInFrames={8.3 * fps}
          premountFor={fps}
        >
          <BrandV2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 0.3 * fps })}
        />
        <TransitionSeries.Sequence
          name="04 — Cadastro, documentos e acompanhamento"
          durationInFrames={27.3 * fps}
          premountFor={fps}
        >
          <RegistrationV2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 0.3 * fps })}
        />
        <TransitionSeries.Sequence
          name="05 — Credencial digital"
          durationInFrames={20.3 * fps}
          premountFor={fps}
        >
          <CredentialV2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 0.3 * fps })}
        />
        <TransitionSeries.Sequence
          name="06 — Fiscalização online e offline"
          durationInFrames={26.3 * fps}
          premountFor={fps}
        >
          <InspectionV2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 0.3 * fps })}
        />
        <TransitionSeries.Sequence
          name="07 — Gestão e indicadores"
          durationInFrames={34.3 * fps}
          premountFor={fps}
        >
          <ManagementV2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 0.3 * fps })}
        />
        <TransitionSeries.Sequence
          name="08 — Ecossistema e assinatura"
          durationInFrames={15 * fps}
          premountFor={fps}
        >
          <EndingV2 />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      {voiceoverFile && (
        <Sequence name="Locução e legendas sincronizadas" premountFor={fps}>
          <Audio
            name="Mixagem com a locução ElevenLabs fornecida pelo usuário"
            src={staticFile(voiceoverFile)}
            premountFor={fps}
          />
          <UserCaptionsV2 />
        </Sequence>
      )}{" "}
      {draft && (
        <div
          style={{
            position: "absolute",
            bottom: 35,
            left: 140,
            fontSize: 16,
            color: "#a6a69b",
            fontFamily: "Jakarta",
            letterSpacing: 2,
          }}
        >
          {voiceoverFile
            ? "V2 · MONTAGEM EM DESENVOLVIMENTO · FILMAGENS PENDENTES"
            : "V2 · MONTAGEM EM DESENVOLVIMENTO · FILMAGENS E NOVA LOCUÇÃO PENDENTES"}
        </div>
      )}
    </AbsoluteFill>
  );
};
