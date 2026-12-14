# milheiro

Extensão de browser que, na LATAM, anota cada voo e cada tarifa
com o **R$/milheiro** e o veredito contra o **seu baseline**, direto na interface
deles, no modo milhas (onde a LATAM esconde o preço em dinheiro).

![Chip de R$/milheiro num voo da LATAM](docs/screenshot.png)

## Stack

TypeScript + [WXT](https://wxt.dev).

## Instalar

### Safari (macOS)

Baixe o `Milheiro.dmg` dos [releases](https://github.com/mracos/milheiro/releases/latest)
e arraste pra `Applications` (ou `brew install --cask mracos/tap/milheiro`). Depois:

1. Abra o Milheiro.app uma vez, é o que registra a extensão.
2. Habilite em **Safari > Ajustes > Extensões**.

O app é assinado com Developer ID e notarizado pela Apple, então abre sem aviso
e o Safari 18.4 ou mais novo lista a extensão sem "Permitir extensões não
assinadas". Em Safari mais antigo esse toggle ainda é necessário.

### Chrome / Edge / Brave / Firefox

Baixe o zip dos **artefatos** dos releases.

## Build do zero

### Chrome / Edge / Brave

`npm run build` -> `chrome://extensions` -> Developer mode -> **Load unpacked** -> `.output/chrome-mv3`.

(Ou `npm run dev`: carregue `.output/chrome-mv3-dev` uma vez do mesmo jeito, e ele se recarrega a cada save. Não abre browser nenhum.)

### Firefox

`npm run build:firefox` -> `about:debugging` -> **Load Temporary Add-on** -> `.output/firefox-mv2/manifest.json`.

### Safari (macOS)

```sh
npm run build:safari    # build + assina o app (não instala)
npm run safari:install  # o mesmo, e copia pra /Applications e abre
```

Build local não passa por download, então não tem quarentena pra tirar. Mas
continua sendo adhoc: vale o mesmo "Permitir extensões não assinadas" de cima,
e aí habilite em Safari > Ajustes > Extensões.

## Testes

```sh
npm test
```
