import { expect, test } from "./fixtures";

// Roda no projeto "producao": o domínio real aponta para o servidor local. O clarity.ms é interceptado e
// respondido com um stub, então nada sai para a Microsoft.
test("no domínio de produção o Clarity do projeto carrega, uma vez por documento", async ({ page }) => {
  const chamadas: string[] = [];
  await page.route(/clarity\.ms/, (rota) => {
    chamadas.push(rota.request().url());
    return rota.fulfill({ contentType: "text/javascript", body: "window.__clarityStub = (window.__clarityStub || 0) + 1;" });
  });
  const ativo = () => page.evaluate(() => (window as Window & { __clarityStub?: number }).__clarityStub ?? 0);

  await page.goto("/");
  await expect.poll(ativo).toBe(1);
  expect(chamadas).toEqual(["https://www.clarity.ms/tag/zphah2bsb0"]);

  // Navegação interna (next/link) não carrega o script de novo.
  await page.getByRole("link", { name: "o que mudou nesta versão" }).click();
  await expect(page).toHaveURL(/\/novidades\/?$/);
  await page.waitForTimeout(500);
  expect(await ativo()).toBe(1);
  expect(chamadas).toHaveLength(1);
});
