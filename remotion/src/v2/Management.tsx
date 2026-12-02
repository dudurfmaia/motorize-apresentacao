import { Sequence, useVideoConfig } from "remotion";
import { DesktopView } from "./Views";
export const ManagementV2 = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Sequence
        name="Fila de solicitações"
        durationInFrames={7 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Gestão municipal"
          title="Uma fila organizada para analisar."
          screen="v2/screens/01-fila.png"
          detail="Aguardando · Em análise · Com pendência · Aprovadas — estados da aplicação real."
        />
      </Sequence>
      <Sequence
        name="Análise documental"
        from={7 * fps}
        durationInFrames={8 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Análise documental"
          title="Cada documento no seu contexto."
          screen="v2/screens/02-analise.png"
          pan={120}
          detail="Visualização e avaliação de arquivos. Dados pessoais ocultados na peça."
        />
      </Sequence>
      <Sequence
        name="Motivo da pendência"
        from={15 * fps}
        durationInFrames={6 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Decisão registrada"
          title="A correção começa com uma orientação clara."
          screen="v2/screens/03-documento-pendente.png"
          pan={140}
          detail="A pendência e seu motivo foram registrados e conferidos no app do entregador."
        />
      </Sequence>
      <Sequence
        name="Aprovar e emitir"
        from={21 * fps}
        durationInFrames={6 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Credenciamento"
          title="Da análise à credencial digital."
          screen="v2/screens/09-aprovada.png"
          detail="Fluxo demonstrativo executado: documentos aceitos, aprovação e emissão assinada."
        />
      </Sequence>
      <Sequence
        name="Indicadores e mapa agregado"
        from={27 * fps}
        durationInFrames={7.3 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Visão integrada"
          title="Informação agregada para acompanhar o processo."
          screen="v2/screens/11-dashboard-atual.png"
          pan={250}
          detail="Valores fictícios do ambiente de demonstração. Nenhuma alegação de adoção municipal."
        />
      </Sequence>
    </>
  );
};
