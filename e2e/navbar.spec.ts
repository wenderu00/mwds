import { expect, open, test } from "./fixtures";

// O exemplo padrão recolhe os links abaixo de md; o outro usa collapseBelow="lg".
const padrao = 'header:has(nav[aria-label="Seções, exemplo no tema escuro"])';
const recolheNoTablet = 'header:has(nav[aria-label="Navegação com ações, exemplo no tema escuro"])';

test("Navbar: collapseBelow lg leva os links para o painel em tablet", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 900 });
  await open(page, "/componentes/navbar/");

  await expect(page.locator(padrao).getByRole("navigation")).toBeVisible();
  await expect(page.locator(padrao).getByRole("button", { name: "Menu" })).toBeHidden();

  await expect(page.locator(recolheNoTablet).getByRole("navigation")).toBeHidden();
  await expect(page.locator(recolheNoTablet).getByRole("button", { name: "Menu" })).toBeVisible();
});

test("Navbar: collapseBelow lg mostra os links a partir de lg", async ({ page }) => {
  await open(page, "/componentes/navbar/");

  await expect(page.locator(recolheNoTablet).getByRole("navigation")).toBeVisible();
  await expect(page.locator(recolheNoTablet).getByRole("button", { name: "Menu" })).toBeHidden();
});

const muitosLinks = 'header:has(nav[aria-label="Muitos links, exemplo no tema escuro"])';

test("Navbar: collapseBelow xl recolhe os links em notebook pequeno e mostra a partir de xl", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 900 });
  await open(page, "/componentes/navbar/");
  await expect(page.locator(muitosLinks).getByRole("navigation")).toBeHidden();
  await expect(page.locator(muitosLinks).getByRole("button", { name: /Menu com muitos links/ })).toBeVisible();

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.locator(muitosLinks).getByRole("navigation")).toBeVisible();
  await expect(page.locator(muitosLinks).getByRole("button", { name: /Menu com muitos links/ })).toBeHidden();
});

test("CommandPaletteTrigger: o atalho não quebra linha quando o cabeçalho aperta", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await open(page, "/componentes/navbar/");
  const botao = page.locator(muitosLinks).locator("[data-slot=command-palette-trigger]");
  const [caixa, atalho] = await Promise.all([botao.boundingBox(), botao.locator("kbd").boundingBox()]);
  expect(atalho!.height).toBeLessThanOrEqual(24);
  expect(atalho!.x + atalho!.width).toBeLessThanOrEqual(caixa!.x + caixa!.width);
});
