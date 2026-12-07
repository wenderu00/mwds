# 0031. Clarity: analytics só em produção e fora das rotas sensíveis

Status: aceito.

## Contexto

Os sites precisam saber como as páginas são usadas: onde as pessoas clicam, até onde rolam, onde desistem. O Microsoft Clarity faz isso sem custo, com mapas de calor e gravação da navegação. É um script de terceiro que manda dados para a Microsoft, então a forma de instalar importa tanto quanto a escolha.

O site de ônibus tem uma página de mapa com o botão "mostrar onde estou" e promete que a localização não sai do aparelho. A gravação do Clarity poderia captar o marcador de posição.

## Decisão

- `registry/marcio/ui/clarity.tsx`, instalado com `npx shadcn@latest add @marcio/clarity`, num grupo novo, Integrações. Como Movimento, fica fora do `marcio-ui`: ninguém recebe analytics sem pedir.
- **Um projeto do Clarity por site,** com o ID direto no código. O ID é público, vai no HTML de qualquer jeito, e variável de ambiente só complicaria o build estático.
- **Só no domínio de produção.** O componente compara `location.hostname` com a prop `dominio`. Em localhost, nos testes do Playwright e em prévias, nada carrega e nenhum dado falso entra no painel.
- **Depois do load,** como o `lazyOnload` do `next/script`, para não atrasar a primeira pintura. O script é injetado por um efeito, e não pelo `next/script`, porque precisa reagir à navegação interna.
- **Rotas excluídas (`excluir`).** A documentação oficial não tem chamada para parar ou retomar a gravação: a API do cliente tem só `consent`, `identify`, `set`, `event` e `upgrade`, e o FAQ manda tirar o código das páginas que não devem ser gravadas. Então:
  - abrir uma rota excluída direto: o script não carrega;
  - chegar nela pela navegação interna com o Clarity rodando: a página recarrega inteira, sem ele. Três camadas cobrem os caminhos: um ouvinte de clique em captura no `window`, que troca o clique num link para a rota por `location.assign` antes do React; um ouvinte de `popstate`, para voltar e avançar; e o efeito de rota, que recarrega em qualquer outro caso (`router.push`, por exemplo);
  - ao sair da rota pela navegação interna, o script volta a carregar.
- **Sem a API de consentimento.** Os cookies do Clarity ficam desligados no painel de cada projeto (Settings > Setup), e o site conta na página de privacidade que usa o Clarity.

## Consequências

- Entrar numa rota excluída depois de navegar pelo site custa um carregamento completo da página.
- Quem usar o componente precisa desligar os cookies no painel e atualizar o texto de privacidade do site: o componente não faz isso.
- Sites voltados a menores de 18 anos não usam o Clarity, pelos termos do serviço.
- Se o Clarity ganhar uma chamada oficial de pausa, as três camadas podem dar lugar a ela, sem mudar a API do componente.
