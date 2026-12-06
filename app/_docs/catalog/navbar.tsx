import { Badge } from "@/registry/marcio/ui/badge";
import { CommandPaletteTrigger } from "@/registry/marcio/ui/command-palette";
import { LogoBlock } from "@/registry/marcio/ui/logo-block";
import { Navbar } from "@/registry/marcio/ui/navbar";
import { ThemeToggle } from "@/registry/marcio/ui/theme-toggle";
import { metaOf } from "../catalog-meta";
import { type ComponentDoc } from "./shared";

export const doc: ComponentDoc = {
  ...metaOf("navbar"),
  usage: {
    use: ["Navegação principal de sites públicos e landing pages. Com seis ou mais links, recolha abaixo de xl.", "Links para as seções de uma página longa, como no portfólio."],
    avoid: ["Sistemas internos com muitas telas: use AppShell.", "Ações da página, como salvar: elas ficam no conteúdo, não na navegação."],
  },
  props: [
    { name: "brand", type: "ReactNode", description: "Marca à esquerda, normalmente um LogoBlock com link para o início." },
    { name: "links", type: "{ href, label, current? }[]", description: "Links da navegação. current marca a página atual com aria-current." },
    { name: "actions", type: "ReactNode", description: "Ações à direita, como ThemeToggle ou um Button." },
    { name: "menuFooter", type: "ReactNode", description: "Conteúdo extra no fim do painel do celular." },
    { name: "label / menuLabel", type: "string", default: '"Principal" / "Menu"', description: "Nome da navegação e do botão do painel." },
    { name: "sticky", type: "boolean", default: "true", description: "Fixa no topo, na camada z-sticky." },
    {
      name: "collapseBelow",
      type: '"md" | "lg" | "xl"',
      default: '"md"',
      description:
        "Largura abaixo da qual os links vão para o painel. Use lg quando links e ações não cabem juntos no tablet, e xl com seis ou mais links, busca e seletor de tema, que não cabem juntos em 1024px.",
    },
  ],
  examples: [
    {
      title: "Site com seções",
      className: "w-full",
      stacked: true,
      code: `<Navbar\n  brand={<LogoBlock asChild size="sm"><a href="#topo" aria-label="MW, Márcio Wendell, início">MW</a></LogoBlock>}\n  links={[\n    { href: "#quem-sou", label: "01 Quem sou eu", current: true },\n    { href: "#o-que-faco", label: "02 O que faço" },\n    { href: "#trabalhos", label: "03 Trabalhos" },\n  ]}\n  actions={<ThemeToggle />}\n/>`,
      render: (theme) => (
        <Navbar
          sticky={false}
          className="w-full"
          label={`Seções, exemplo no tema ${theme === "dark" ? "escuro" : "claro"}`}
          brand={
            <LogoBlock asChild size="sm">
              <a href="#topo" aria-label="MW, Márcio Wendell, início">
                MW
              </a>
            </LogoBlock>
          }
          links={[
            { href: "#quem-sou", label: "01 Quem sou eu", current: true },
            { href: "#o-que-faco", label: "02 O que faço" },
            { href: "#trabalhos", label: "03 Trabalhos" },
          ]}
        />
      ),
    },
    {
      title: "Links e ações recolhidos no tablet",
      className: "w-full",
      stacked: true,
      code: `<Navbar\n  collapseBelow="lg"\n  brand={<LogoBlock asChild size="sm"><a href="#topo" aria-label="XP, XPomodoro, início">XP</a></LogoBlock>}\n  links={[\n    { href: "#sessao", label: "sessão", current: true },\n    { href: "#manual", label: "manual xp" },\n    { href: "#filosofia", label: "a filosofia" },\n  ]}\n  actions={<Badge tone="accent">12 XP</Badge>}\n/>`,
      render: (theme) => (
        <Navbar
          sticky={false}
          collapseBelow="lg"
          className="w-full"
          label={`Navegação com ações, exemplo no tema ${theme === "dark" ? "escuro" : "claro"}`}
          menuLabel={`Menu, exemplo no tema ${theme === "dark" ? "escuro" : "claro"}`}
          brand={
            <LogoBlock asChild size="sm">
              <a href="#topo" aria-label="XP, XPomodoro, início">
                XP
              </a>
            </LogoBlock>
          }
          links={[
            { href: "#sessao", label: "sessão", current: true },
            { href: "#manual", label: "manual xp" },
            { href: "#filosofia", label: "a filosofia" },
          ]}
          actions={<Badge tone="accent">12 XP</Badge>}
        />
      ),
    },
    {
      title: "Muitos links, busca e tema: recolhidos abaixo de xl",
      className: "w-full",
      stacked: true,
      code: `<Navbar\n  collapseBelow="xl"\n  brand={<LogoBlock asChild size="sm"><a href="#topo" aria-label="ON, Ônibus, início">ON</a></LogoBlock>}\n  links={[\n    { href: "#inicio", label: "Início", current: true },\n    { href: "#linhas", label: "Linhas" },\n    { href: "#trajeto", label: "Trajeto" },\n    { href: "#mapa", label: "Mapa" },\n    { href: "#ruas", label: "Ruas" },\n    { href: "#barra", label: "Barra" },\n    { href: "#sobre", label: "Sobre" },\n  ]}\n  actions={<><CommandPalette trigger={<CommandPaletteTrigger />}>…</CommandPalette><ThemeToggle className="hidden xl:inline-flex" /></>}\n  menuFooter={<ThemeToggle className="mt-6" />}\n/>`,
      render: (theme) => (
        <Navbar
          sticky={false}
          collapseBelow="xl"
          className="w-full"
          label={`Muitos links, exemplo no tema ${theme === "dark" ? "escuro" : "claro"}`}
          menuLabel={`Menu com muitos links, exemplo no tema ${theme === "dark" ? "escuro" : "claro"}`}
          brand={
            <LogoBlock asChild size="sm">
              <a href="#topo" aria-label="ON, Ônibus, início">
                ON
              </a>
            </LogoBlock>
          }
          links={[
            { href: "#inicio", label: "Início", current: true },
            { href: "#linhas", label: "Linhas" },
            { href: "#trajeto", label: "Trajeto" },
            { href: "#mapa", label: "Mapa" },
            { href: "#ruas", label: "Ruas" },
            { href: "#barra", label: "Barra" },
            { href: "#sobre", label: "Sobre" },
          ]}
          actions={
            <>
              <CommandPaletteTrigger label="Buscar" className="hidden sm:inline-flex" />
              <ThemeToggle className="hidden xl:inline-flex" />
            </>
          }
          menuFooter={<ThemeToggle className="mt-6" />}
        />
      ),
    },
  ],
  a11y: [
    "É um header (banner) com um nav rotulado; o link da página ou seção atual tem aria-current page e ganha sublinhado, não só cor.",
    "No celular, o botão Menu abre um Sheet que prende o foco; escolher um link fecha o painel.",
    "Se a página tiver mais de uma navegação, dê um label diferente a cada uma.",
  ],
  keyboard: [
    { keys: "Tab", action: "Percorre a marca, os links e as ações." },
    { keys: "Enter", action: "Segue o link com foco." },
    { keys: "Enter / Espaço no Menu", action: "Abre o painel no celular; Esc fecha e devolve o foco ao botão." },
  ],
};
