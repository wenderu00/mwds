import { CodeComment } from "@/registry/marcio/ui/code-comment";
import { metaOf } from "../catalog-meta";
import { type ComponentDoc } from "./shared";

export const doc: ComponentDoc = {
  ...metaOf("clarity"),
  usage: {
    use: [
      "Uma vez no layout raiz, para entender como as páginas são usadas: cliques, rolagem e gravação da navegação.",
      "Com o hostname de produção em dominio: em localhost, nos testes e nas prévias o script não carrega.",
      "Com excluir nas rotas que mostram dados sensíveis, como a localização da pessoa num mapa.",
    ],
    avoid: [
      "Sites voltados a menores de 18 anos: os termos do Clarity não permitem.",
      "Esquecer de contar na página de privacidade que o site usa o Clarity e que os dados vão para a Microsoft.",
      "Confiar só no mascaramento para esconder dados sensíveis: exclua a rota inteira.",
    ],
  },
  props: [
    { name: "id", type: "string", description: "ID do projeto no Clarity (Settings > Setup). É público: vai no HTML de qualquer jeito." },
    { name: "dominio", type: "string", description: "Hostname de produção, sem protocolo, como \"onibus.marciowendell.com.br\". Em outro hostname nada carrega." },
    {
      name: "excluir",
      type: "string[]",
      default: "[]",
      description:
        "Caminhos que nunca são gravados, como aparecem na barra de endereço. \"/mapa\" vale para /mapa, /mapa/ e /mapa/... Nessas rotas o script não carrega e, se ele já estiver rodando, a entrada pela navegação interna recarrega a página sem ele.",
    },
  ],
  examples: [
    {
      title: "No layout raiz",
      code: `// app/layout.tsx\n<body>\n  {children}\n  <Clarity id="abc123xyz" dominio="meusite.marciowendell.com.br" excluir={["/mapa"]} />\n</body>`,
      render: () => <CodeComment>analytics, sem saída visual</CodeComment>,
    },
  ],
  a11y: [
    "Não renderiza nada e não muda foco nem leitura de tela.",
    "Carrega depois do evento load, então não atrasa a primeira pintura.",
    "O Clarity não tem chamada oficial para parar a gravação: por isso, ao entrar numa rota excluída com o script já carregado (link, voltar ou avançar), a página recarrega inteira, sem ele. Ao sair da rota, o script volta a carregar.",
    "Não chama a API de consentimento. Desligue os cookies no painel do projeto (Settings > Setup) para o Clarity não gravar nada no navegador da pessoa.",
  ],
};
