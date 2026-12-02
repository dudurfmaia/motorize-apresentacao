import { OpeningV2 } from "./v2/Opening";
import { ProblemV2 } from "./v2/Problem";
import { BrandV2 } from "./v2/Brand";
import { RegistrationV2 } from "./v2/Registration";
import { CredentialV2 } from "./v2/Credential";
import { InspectionV2 } from "./v2/Inspection";
import { ManagementV2 } from "./v2/Management";
import { EndingV2 } from "./v2/Ending";
import { FilmV2 } from "./v2/FilmV2";
import { Composition, Folder } from "remotion";
export const RemotionRoot = () => (
  <>
    <Composition
      id="MotorizeV2"
      component={FilmV2}
      width={2560}
      height={1440}
      fps={60}
      durationInFrames={9900}
      defaultProps={{
        footagePrepFile: "v2/01-preparacao.png",
        footageRideFile: "v2/02-cidade.png",
        footageDeliveryFile: "v2/03-entrega.png",
        voiceoverFile: "v2/audio/mix-com-locucao.wav",
        draft: false,
      }}
    />
    <Composition
      id="MotorizeV2Preview"
      component={FilmV2}
      width={2560}
      height={1440}
      fps={30}
      durationInFrames={4950}
      defaultProps={{
        footagePrepFile: "v2/01-preparacao.png",
        footageRideFile: "v2/02-cidade.png",
        footageDeliveryFile: "v2/03-entrega.png",
        voiceoverFile: "v2/audio/mix-com-locucao.wav",
        draft: false,
      }}
    />
    <Folder name="MotorizeV2-Cenas">
      <Composition
        id="V2-Cidade"
        component={OpeningV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={918}
        defaultProps={{ prepFile: "v2/01-preparacao.png", rideFile: "v2/02-cidade.png", deliveryFile: "v2/03-entrega.png" }}
      />
      <Composition
        id="V2-Problematica"
        component={ProblemV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={1218}
      />
      <Composition
        id="V2-Marca"
        component={BrandV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={498}
      />
      <Composition
        id="V2-Cadastro"
        component={RegistrationV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={1638}
      />
      <Composition
        id="V2-Credencial"
        component={CredentialV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={1218}
      />
      <Composition
        id="V2-Fiscalizacao"
        component={InspectionV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={1578}
      />
      <Composition
        id="V2-Gestao"
        component={ManagementV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={2058}
      />
      <Composition
        id="V2-Assinatura"
        component={EndingV2}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={900}
      />
    </Folder>
  </>
);
