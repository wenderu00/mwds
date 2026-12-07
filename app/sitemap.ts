import type { MetadataRoute } from "next";
import { componentMeta } from "@/app/_docs/catalog-meta";

export const dynamic = "force-static";

const site = "https://mwds.marciowendell.com.br";

const paginas = ["/", "/primeiros-passos/", "/componentes/", "/blocos/", "/escrita/", "/icones/", "/exemplos/", "/novidades/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paginas.map((caminho) => ({ url: `${site}${caminho}`, changeFrequency: "weekly" as const, priority: caminho === "/" ? 1 : 0.8 })),
    ...componentMeta.map((c) => ({ url: `${site}/componentes/${c.slug}/`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
