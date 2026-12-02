import { Sequence, useVideoConfig } from "remotion";
import { MobileView, Step } from "./Views";
export const InspectionV2 = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Sequence
        name="Preparar o pacote offline"
        durationInFrames={7 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="03 / Agente em campo"
          title="Prepare antes de sair."
          detail="O agente baixa o pacote para uso sem sinal. Ele contém a chave pública e as informações necessárias à consulta local."
          screen="screens/08-agente.png"
        >
          <Step number="01" label="Atualizar pacote com conexão" done />
          <Step number="02" label="Dados disponíveis no aparelho" done />
        </MobileView>
      </Sequence>
      <Sequence
        name="Consulta com conexão"
        from={7 * fps}
        durationInFrames={6 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="03 / Verificação"
          title="Leia e confira."
          detail="A leitura do QR inicia a consulta. Com conexão, a validação é feita online."
          screen="screens/09-verificacao.png"
        >
          <Step number="01" label="Leitura do QR por imagem testada" done />
          <Step number="02" label="Resultado conferido na aplicação" done />
        </MobileView>
      </Sequence>
      <Sequence
        name="Assinatura sem internet"
        from={13 * fps}
        durationInFrames={7 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="03 / Sem sinal"
          title="A assinatura continua verificável."
          detail="Com o pacote previamente baixado, a aplicação confere a assinatura digital localmente."
          screen="screens/10-offline.png"
        >
          <Step number="01" label="Assinatura digital autêntica" done />
          <Step number="02" label="Conferência visual de foto e placa" />
          <Step number="03" label="Consulta guardada no aparelho" done />
        </MobileView>
      </Sequence>
      <Sequence
        name="Retomar a sincronização"
        from={20 * fps}
        durationInFrames={6.3 * fps}
        premountFor={fps}
      >
        <MobileView
          chapter="03 / Conexão restabelecida"
          title="O fluxo segue conectado."
          detail="As consultas pendentes podem ser sincronizadas quando a conexão volta."
          screen="screens/08-agente.png"
        >
          <Step number="01" label="Consulta realizada sem sinal" done />
          <Step number="02" label="Conexão disponível" done />
          <Step number="03" label="Sincronização das pendências" done />
        </MobileView>
      </Sequence>
    </>
  );
};
