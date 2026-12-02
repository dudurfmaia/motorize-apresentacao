# Motorize V2 — projeto Remotion em desenvolvimento

165 segundos · 2560 × 1440 · 60 fps. A composição principal é `MotorizeV2` e a prévia é `MotorizeV2Preview`.

```sh
npm ci
npm run dev -- --no-open
```

O projeto é independente do QuantumOne. O MP4 original de 75 segundos continua na raiz do repositório, preservado.

## Estado da revisão

- Nova abertura com três slots de filmagem real; a moto vetorial da V1 não é usada na V2.
- Problemática antes da marca e 107 segundos dedicados às aplicações.
- Onze capturas adicionais do fluxo real: pendência, correção, reenvio, análise, aprovação e nova credencial.
- Interfaces e logo originais preservados. Identificadores ocultados; QR das novas capturas substituído por código de demonstração sem validade.
- A versão de montagem ainda não tem filmagens licenciadas nem a voz ElevenLabs que o usuário fornecerá. Abertura sem arquivos exibe aviso de pendência. Não é uma versão final renderizada.

## Concluir

Salve clipes licenciados em `public/v2/stock` e o áudio do usuário em `public/v2/audio`. Informe os caminhos relativos a `public/` nas props `footagePrepFile`, `footageRideFile`, `footageDeliveryFile` e `voiceoverFile`. Ajuste as durações das cenas à locução natural, respeitando o limite total de 180 segundos. A imagem da tela e as animações de demonstração permanecem determinísticas.

Para solicitar uma exportação final, use `draft:false`: a composição exige os três clipes e a nova locução. O aviso de montagem desaparece nessa configuração. Antes de exportar, revisar a licença de cada clipe, sincronizar legendas e mixar música/efeitos conforme o roteiro.

A música e a locução Gemini da V1 não são reutilizadas como se fossem a nova faixa ElevenLabs. Não são necessárias chaves de API para abrir este projeto com os materiais locais.

Consulte `../revisao-v2/ElevenLabs_Motorize_165s.md`, `Storyboard_Motorize_165s.md` e `Bancos_de_video.md` para roteiro, direção de voz e situação da pesquisa de filmagens.
