import { Sequence, useVideoConfig } from "remotion";
import { MobileView, Step } from "./Views";
import { Field, Pill } from "../Elements";
export const RegistrationV2 = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Sequence name="Criar conta" durationInFrames={6 * fps} premountFor={fps}>
        <MobileView
          chapter="01 / Entregador"
          title="O começo está no celular."
          detail="Conta e cadastro em etapas, com informações claras e acesso ao termo de uso de dados."
          screen="screens/02-registro.png"
        >
          <div
            style={{
              width: 690,
              padding: 26,
              borderRadius: 22,
              background: "#fafafa",
              color: "#0a0a0a",
              marginTop: 30,
            }}
          >
            <Field
              label="Nome completo"
              value="Pessoa de demonstração"
              delay={0.25}
            />
            <Field label="Celular" value="•• •••••-••••" delay={0.6} />
            <Pill>Criar conta</Pill>
          </div>
        </MobileView>
      </Sequence>
      <Sequence
        name="Dados e motocicleta"
        from={6 * fps}
        durationInFrames={7 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="01 / Cadastro"
          title="Etapa por etapa."
          detail="Dados da atividade, habilitação e motocicleta. O cadastro pode ser retomado depois."
          screen="screens/04-cadastro.png"
          scroll={920}
        >
          <Step number="01" label="Dados da atividade" done />
          <Step number="02" label="Motocicleta" done />
          <Step number="03" label="Documentos" />
        </MobileView>
      </Sequence>
      <Sequence
        name="Enviar documentos"
        from={13 * fps}
        durationInFrames={7 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="01 / Documentos"
          title="Envie. Revise. Conclua."
          detail="Fotos ou PDFs conforme o documento. A aplicação organiza cada arquivo na sua etapa."
          screen="screens/05-documentos.png"
          scroll={100}
        >
          <Step number="01" label="CNH" done />
          <Step number="02" label="Documento da motocicleta" done />
          <Step number="03" label="Foto para a credencial" done />
        </MobileView>
      </Sequence>
      <Sequence
        name="Acompanhar e corrigir"
        from={20 * fps}
        durationInFrames={7.3 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="01 / Acompanhamento"
          title="A pendência tem um motivo."
          detail="Veja o que precisa corrigir, envie uma nova imagem e acompanhe o reenvio."
          screen="v2/screens/05-corrigir-documento.png"
          scroll={70}
        >
          <Step number="01" label="Motivo da pendência" done />
          <Step number="02" label="Correção e reenvio" done />
          <Step number="03" label="Histórico atualizado" done />
        </MobileView>
      </Sequence>
    </>
  );
};
