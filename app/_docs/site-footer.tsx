import NextLink from "next/link";
import pkg from "@/package.json";
import { CodeComment } from "@/registry/marcio/ui/code-comment";
import { componentMeta } from "./catalog-meta";
import { container } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-band">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-10`}>
        <CodeComment>{`@mw/ui v${pkg.version} · ${new Set(componentMeta.map((doc) => doc.file)).size} componentes`}</CodeComment>
        <NextLink href="/novidades" className="rounded-mark font-mono text-mono-xs text-accent-text underline-offset-4 hover:underline">
          o que mudou nesta versão
        </NextLink>
        <div className="w-full">
          <p className="max-w-prose text-sm text-ink-muted">
            Este site não usa cookies. Usa o Microsoft Clarity, que registra cliques, rolagem e uma gravação da navegação, para entender como as
            páginas são usadas; esses dados vão para a Microsoft.
          </p>
        </div>
      </div>
    </footer>
  );
}
