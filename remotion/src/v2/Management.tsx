import { Sequence, useVideoConfig } from "remotion";
import { DesktopView } from "./Views";
export const ManagementV2 = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Sequence
        name="Fila de solicitações"
        durationInFrames={3.3 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Gestão municipal"
          title="Uma fila organizada para analisar."
          screen="v2/screens/01-fila.png"
          detail="Estados e dados da aplicação real, em ambiente de demonstração."
        />
      </Sequence>
      <Sequence
        name="Análise documental"
        from={3.3 * fps}
        durationInFrames={6.4 * fps}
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
        from={9.7 * fps}
        durationInFrames={2.3 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Decisão registrada"
          title="A correção começa com uma orientação clara."
          screen="v2/screens/03-documento-pendente.png"
          pan={60}
          detail="A pendência e seu motivo foram conferidos no app do entregador."
        />
      </Sequence>
      <Sequence
        name="Aprovar e emitir"
        from={12 * fps}
        durationInFrames={5.5 * fps}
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
        name="Indicadores"
        from={17.5 * fps}
        durationInFrames={5.6 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Indicadores"
          title="Acompanhe o processo."
          screen="v2/screens/11-dashboard-atual.png"
          detail="Valores fictícios de demonstração, sem alegação de resultados de implantação."
        />
      </Sequence>
      <Sequence
        name="Mapa agregado"
        from={23.1 * fps}
        durationInFrames={7.5 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Visão agregada"
          title="Informação por área, com atenção à privacidade."
          screen="v2/screens/11-dashboard-atual.png"
          pan={260}
          detail="Agrupamentos do banco demonstrativo. Áreas com menos de três pessoas ficam ocultas."
        />
      </Sequence>
      <Sequence
        name="Fluxo integrado"
        from={30.6 * fps}
        durationInFrames={3.7 * fps}
        premountFor={fps}
      >
        <DesktopView
          chapter="04 / Plataforma integrada"
          title="Tudo conectado ao mesmo fluxo."
          screen="v2/screens/11-dashboard-atual.png"
          detail="Entregador, fiscalização e gestão municipal conectados à mesma API."
        />
      </Sequence>
    </>
  );
};
