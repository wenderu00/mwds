import { metaOf } from "../catalog-meta";
import { MapViewDemo } from "../demos/map-view";
import { classNameProp, type ComponentDoc } from "./shared";

export const doc: ComponentDoc = {
  ...metaOf("map-view"),
  usage: {
    use: ["Mostrar por onde passam rotas, linhas ou trajetos sobre o mapa real da cidade.", "Comparar poucas rotas e destacar uma de cada vez."],
    avoid: [
      "Um endereço só: um link para o mapa do celular resolve melhor.",
      "Dados sem coordenadas reais: desenhar posição inventada engana. Prefira uma lista na ordem.",
      "Como única forma de ler o dado: o mapa sempre vem com uma alternativa em texto nos children.",
    ],
  },
  props: [
    { name: "title", type: "string", description: "Nome da região do mapa para o leitor de tela; diga o que está destacado." },
    { name: "data / dataUrl", type: "FeatureCollection | string", description: "GeoJSON com LineString, MultiLineString e Point, direto ou num arquivo do site." },
    { name: "groupKey", type: "string", default: '"group"', description: "Propriedade que identifica o grupo de cada feature, como a linha ou a rota." },
    { name: "highlight", type: "string | null", default: "null", description: "Grupo em accent-line, enquadrado no mapa; os outros ficam em ink-muted." },
    { name: "onSelect", type: "(grupo: string) => void", description: "Toque num traço. Com vários grupos no mesmo ponto, cada toque passa para o próximo." },
    { name: "dashedKey", type: "string", description: "Propriedade booleana que desenha tracejado, para trechos estimados." },
    { name: "basemap", type: "{ light, dark } | null", default: "openFreeMap", description: "Estilos do mapa de fundo por tema; null desenha só os dados, sobre fundo liso." },
    { name: "geolocate", type: "boolean", default: "false", description: "Botão mostrar onde estou." },
    { name: "height", type: "number | string", default: "480", description: "Altura do mapa; a largura acompanha o contêiner." },
    { name: "workerUrl", type: "string", description: "Endereço do worker do MapLibre, se o bundler não resolver o do pacote." },
    { name: "texts", type: "{ noBasemap, failed, tooltip }", description: "Avisos e dica, em português por padrão." },
    { name: "children", type: "ReactNode", description: "Alternativa em texto e controles, abaixo do mapa." },
    classNameProp,
  ],
  examples: [
    {
      title: "Rotas com uma destacada",
      description: "Mapa de fundo do OpenFreeMap. Os botões e o toque no traço trocam o destaque; o trecho final da rota A é estimado.",
      className: "w-full flex-col items-stretch",
      stacked: true,
      code: `const [rota, setRota] = useState<string | null>("A");\n\n<MapView\n  title={rota ? \`Mapa com a rota \${rota} destacada\` : "Mapa com as rotas"}\n  data={rotas}\n  groupKey="rota"\n  dashedKey="estimado"\n  highlight={rota}\n  onSelect={setRota}\n  tooltip={(rotas) => \`Rota \${rotas.join(", ")}\`}\n>\n  {/* botões das rotas e a descrição em texto */}\n</MapView>`,
      render: () => <MapViewDemo />,
    },
  ],
  a11y: [
    "O mapa é uma região rotulada pelo title; o canvas não é lido, então a informação também precisa estar em texto nos children.",
    "O destaque não depende só da cor: o traço destacado é mais grosso e tem contorno, e o tracejado marca o trecho estimado.",
    "O alvo de toque de cada traço tem 22px, maior que o traço.",
    "Gestos cooperativos: a rolagem da página não vira zoom sem Ctrl ou ⌘, e no celular o mapa move com dois dedos.",
    "Com movimento reduzido, o enquadramento troca sem animação.",
    "Sem internet, o mapa desenha os traços sobre fundo liso e avisa em role status.",
  ],
  keyboard: [
    { keys: "Tab", action: "Chega ao mapa e aos botões de zoom e localização." },
    { keys: "Setas", action: "Movem o mapa com o foco nele." },
    { keys: "+ / -", action: "Aproximam e afastam." },
  ],
};
