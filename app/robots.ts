import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const site = "https://mwds.marciowendell.com.br";

export default function robots(): MetadataRoute.Robots {
  // As telas de exemplo (login, dashboard, configurações) são demonstrações, não páginas para busca.
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/login/", "/dashboard/", "/configuracoes/"] },
    sitemap: `${site}/sitemap.xml`,
  };
}
