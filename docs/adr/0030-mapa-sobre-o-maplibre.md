# 0030. MapView sobre o MapLibre e o OpenFreeMap

Status: aceito.

## Contexto

O site de ônibus de Jaboatão precisou desenhar linhas sobre o mapa real da cidade, com uma linha destacada e trechos estimados tracejados. A primeira versão ficou no projeto. Ela resolveu problemas que qualquer mapa no sistema vai ter: cores dos tokens num canvas WebGL, fundo claro e escuro, falta de internet, toque em traços finos e o worker do MapLibre servido com o tipo errado.

## Decisão

- `registry/marcio/ui/map-view.tsx` usa o MapLibre GL 6 e é instalado com `npx shadcn@latest add @marcio/map-view`. O nome é `MapView`, não `Map`, para não esconder o `Map` nativo do JavaScript em quem importa.
- **Mapa de fundo:** OpenFreeMap (positron no claro, dark no escuro). É gratuito, sem chave e com dados do OpenStreetMap; a atribuição fica no controle compacto do mapa. A prop `basemap` aceita outros estilos, e `null` desenha só os dados.
- **Cores:** vêm dos tokens lidos no próprio elemento, então um `data-theme` local vale. Traços sem destaque em `ink-muted`; o destaque em `accent-line` com contorno `ground`, mais grosso, para não depender só da cor (ADR 0003). O MapLibre não entende oklch: cada cor passa por um canvas 2D e vira rgb.
- **Tracejado** pela prop `dashedKey`, para trechos estimados.
- **Interação:** faixa invisível de 22 px como alvo de toque; o toque escolhe o grupo e, com vários grupos no mesmo ponto, alterna entre eles. A dica do hover é desenhada em HTML com os tokens. Gestos cooperativos, para a rolagem da página não virar zoom.
- **Sem internet:** se o estilo do fundo não carrega, o mapa usa fundo liso em `surface` e avisa em `role="status"`. Sem WebGL, avisa que o mapa não abre.
- **Worker:** o Turbopack publica o worker do pacote como `.mjs`, que o nginx padrão serve como `application/octet-stream`, e o navegador recusa worker de módulo assim. O componente baixa o worker e o entrega ao MapLibre como `blob:` com tipo JavaScript, o que funciona em qualquer servidor sem configuração. A prop `workerUrl` troca o endereço.
- **Alternativa em texto:** o canvas não é lido. O componente recebe `children` abaixo do mapa, e a documentação pede ali a informação em texto, como a tabela do Chart (ADR 0019).
- **Testes:** os e2e bloqueiam os tiles do OpenFreeMap, e a captura visual mascara o canvas, que depende da placa de vídeo.

## Consequências

- O MapLibre pesa cerca de 1 MB, mais 0,5 MB do worker, só nas telas que usam MapView. O worker fica no cache do navegador depois da primeira visita.
- O fundo depende de um serviço externo e gratuito. Se o OpenFreeMap sair do ar, o mapa continua com os traços sobre fundo liso, e o projeto pode passar outro estilo em `basemap`.
- Uma MAJOR do MapLibre pode pedir uma versão do @mw/ui com Como migrar.
