import { Sequence, useVideoConfig } from "remotion";
import { MobileView, Step } from "./Views";
export const ProblemV2 = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Sequence
        name="Informações dispersas"
        durationInFrames={7 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="O desafio"
          title="Onde está cada informação?"
          detail="Quando as etapas ficam dispersas, acompanhar o processo pode virar retrabalho."
          screen="screens/04-cadastro.png"
          scroll={320}
        >
          <Step number="01" label="Dados do cadastro" />
          <Step number="02" label="Documentos da atividade" />
          <Step number="03" label="Informações da motocicleta" />
        </MobileView>
      </Sequence>
      <Sequence
        name="Clareza para o entregador"
        from={7 * fps}
        durationInFrames={6.5 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="O desafio"
          title="O que falta para concluir?"
          detail="Quem entrega precisa saber em que etapa está e o que precisa corrigir."
          screen="v2/screens/04-pendencia-entregador.png"
        />
      </Sequence>
      <Sequence
        name="Conexão entre as equipes"
        from={13.5 * fps}
        durationInFrames={6.8 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="O desafio"
          title="Como conferir com confiança?"
          detail="Documentos organizados para quem analisa. Uma credencial verificável para quem está em campo."
          screen="screens/08-agente.png"
        >
          <Step number="01" label="Conferência documental" />
          <Step number="02" label="Verificação da credencial" />
        </MobileView>
      </Sequence>
    </>
  );
};
