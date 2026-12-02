# Motorize V2 — projeto Remotion editável

165 segundos · 2560 × 1440 · 60 fps. Composição principal: `MotorizeV2`.

```sh
npm ci
npm run dev -- --no-open
node scripts/render-v2.cjs
```

O renderizador usa `/usr/bin/chromium`; ajuste o caminho em outro computador. Para prévia: `node scripts/render-v2.cjs --preview`.

O projeto é independente do QuantumOne. A V1 de 75 segundos foi preservada na raiz.

A abertura contém três imagens originais geradas por IA, animadas com movimento de câmera e dissoluções. As cenas são ilustrativas e não são filmagens reais nem comprovam localização, cliente ou implantação municipal. O aviso correspondente aparece na abertura. Não são usados clipes de bancos cuja licença não foi verificada.

A voz foi fornecida pelo usuário, com duração original de 124,839 segundos. Foram acrescentadas pausas para demonstrar os aplicativos até 165 segundos; não foi alterada a velocidade nem o tom. As legendas acompanham a voz editada. Trilha e efeitos foram sintetizados originalmente para esta montagem. As faixas separadas estão em `public/v2/audio`.

As telas são capturas da aplicação real em ambiente local com dados fictícios. Foram executados cadastro, pendência, correção, reenvio, análise, aprovação, emissão de credencial e verificações online/offline. O QR exibido é uma demonstração sem validade. Logo oficial preservado. Os indicadores exibidos são dados de demonstração, não resultados de uma implantação real. O mapa mostra os agrupamentos do banco demonstrativo sobre fundo neutro; os tiles externos não estavam disponíveis.

Os parâmetros `footagePrepFile`, `footageRideFile` e `footageDeliveryFile` apontam para as imagens originais locais. `voiceoverFile` aponta para a mixagem com a voz. Não são necessárias credenciais ou chaves de API para renderizar.
