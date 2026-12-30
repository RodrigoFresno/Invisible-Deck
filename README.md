# Invisible Deck

Recriação fiel do Invisible Deck 1.0 (Ellusionist) a partir do IPA original,
tudo em português, 5 baralhos (Vintage 1800 vermelho padrão), tela cheia no
iPhone e ícone HD da arte original `iTunesArtwork` 512×512 do próprio IPA,
sem o brilho diagonal antigo (jeito atual do iOS).

## Estrutura publicada

- `index.html` — o aplicativo inteiro (menu, Como Funciona, Treino
  Interativo, Praticar, Configurações, truque).
- `chunks/core-*.js` — imagens da interface em base64 (carregam com a
  página).
- `chunks/deck1-*.js` … `chunks/deck5-*.js` — cartas de cada baralho em
  base64, carregadas sob demanda quando o baralho é usado.
- `sw.js` — service worker com cache versionado (v5): a página busca a
  versão nova na rede primeiro e só usa cache offline; os chunks dos
  baralhos entram no cache no primeiro uso.

Os assets vão em chunks de texto porque a integração de publicação só
envia arquivos de texto — o comportamento, o visual, a tradução e a tela
cheia são os mesmos do pacote original com a pasta `assets/`.

## Pendente

- Subir os PNG reais do ícone em `assets/` (`apple-touch-icon-180-v4.png`
  e os demais tamanhos referenciados no `index.html`): o iOS precisa do
  arquivo PNG de verdade para o atalho da tela de início. As mesmas
  imagens também estão nos chunks core, mas isso não substitui o PNG.
- Ativar o GitHub Pages (Settings → Pages → branch `main`, raiz) e testar
  o endereço publicado no Safari do iPhone antes de adicionar à tela de
  início. Se um atalho antigo mostrar ícone ou versão velha: apague o
  atalho, abra o endereço no Safari, recarregue uma vez e adicione de
  novo — o iOS não atualiza ícone de atalho já criado.

## Tela cheia no iPhone

- Sem manifest: `apple-mobile-web-app-capable` + barra de status
  `black-translucent` + `viewport-fit=cover` = a cena cobre a tela
  inteira, inclusive atrás do notch e do indicador inferior.
- A altura da cena vem da tela física no modo tela-de-início
  (`screen.height` + `visualViewport`), não só do `100vh` — é isso que
  evita a faixa preta em cima/embaixo.
- Sem bounce, sem callout de toque longo, sem zoom de pinça/dois toques.
