import { Sequence, useVideoConfig } from "remotion";
import { MobileView, Step } from "./Views";
import { Credential } from "../Elements";
export const CredentialV2 = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Sequence
        name="Aprovação e emissão"
        durationInFrames={8 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="02 / Credencial digital"
          title="Depois da aprovação."
          detail="A credencial é emitida e assinada. Os dados são reunidos em uma identificação digital."
          screen="v2/screens/10-nova-credencial.png"
        >
          <Step number="01" label="Foto e identificação" done />
          <Step number="02" label="Motocicleta e validade" done />
          <Step number="03" label="QR Code" done />
        </MobileView>
      </Sequence>
      <Sequence
        name="Detalhes da credencial"
        from={8 * fps}
        durationInFrames={6 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="02 / Identificação"
          title="Informações que acompanham o trajeto."
          detail="Campos e QR demonstrativos na peça, preservando o desenho e a finalidade da interface real."
          screen="v2/screens/10-nova-credencial.png"
        >
          <div
            style={{
              marginTop: 20,
              transform: "perspective(1800px) rotateY(-8deg)",
              scale: 0.62,
              transformOrigin: "left top",
            }}
          >
            <Credential />
          </div>
        </MobileView>
      </Sequence>
      <Sequence
        name="Cópia salva no aparelho"
        from={14 * fps}
        durationInFrames={6.3 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="02 / No aparelho"
          title="Pronta para apresentar."
          detail="A cópia da credencial fica salva no aparelho e pode ser aberta sem internet."
          screen="v2/screens/10-nova-credencial.png"
        >
          <Step number="01" label="Consulta no próprio celular" done />
          <Step number="02" label="Verificação feita pelo agente" done />
        </MobileView>
      </Sequence>
    </>
  );
};
