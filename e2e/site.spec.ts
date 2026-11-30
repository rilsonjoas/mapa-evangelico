import { expect, test, type Page } from "@playwright/test";

/** Falha o teste se a página registrar erro de console, exceção ou violação de CSP. */
function vigiarConsole(page: Page) {
  const problemas: string[] = [];
  page.on("console", (msg) => {
    const texto = msg.text();
    if (msg.type() === "error" || /Content Security Policy/i.test(texto)) problemas.push(texto);
  });
  page.on("pageerror", (erro) => problemas.push(erro.message));
  return problemas;
}

test("home: hero, mapa do Censo e estante", async ({ page }) => {
  const problemas = vigiarConsole(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("O mosaico da fé evangélica");
  await expect(page.getByRole("img", { name: /percentual de evangélicos por estado/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "Censo 2022, IBGE" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Explore por categoria" })).toBeVisible();
  expect(problemas).toEqual([]);
});

test("sem rolagem horizontal", async ({ page }) => {
  for (const rota of ["/", "/denominacoes", "/criterios", "/busca?q=igreja"]) {
    await page.goto(rota);
    const estouro = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(estouro, rota).toBeLessThanOrEqual(0);
  }
});

test("ficha publicada mostra verificação e fontes", async ({ page }) => {
  const problemas = vigiarConsole(page);
  await page.goto("/denominacoes/igreja-presbiteriana-do-brasil");
  await expect(page.getByRole("heading", { level: 1, name: "Igreja Presbiteriana do Brasil" })).toBeVisible();
  await expect(page.getByText("00.118.331/0001-20")).toBeVisible();
  await expect(page.getByText(/Verificado em \d{2}\/\d{2}\/\d{4}/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fontes" })).toBeVisible();
  expect(problemas).toEqual([]);
});

test("rotas inexistentes e categorias retiradas dão 404", async ({ page }) => {
  for (const rota of ["/livros", "/podcasts", "/denominacoes/nao-existe", "/categoria-falsa"]) {
    const resposta = await page.goto(rota);
    expect(resposta?.status(), rota).toBe(404);
  }
});

test("busca encontra pelo vínculo, sem acento", async ({ page }) => {
  await page.goto("/busca?q=luterana");
  await expect(page.getByRole("link", { name: /Pella Bethânia/ })).toBeVisible();
  await page.goto("/busca?q=presbiteriana");
  await expect(page.getByText(/1 resultado/)).toBeVisible();
});

test("busca do cabeçalho leva aos resultados", async ({ page, isMobile }) => {
  test.skip(isMobile, "no celular a busca do cabeçalho é um link para /busca");
  await page.goto("/sobre");
  const campo = page.getByRole("search").first().getByRole("searchbox");
  await campo.fill("pella");
  await campo.press("Enter");
  await expect(page).toHaveURL(/\/busca\?q=pella/);
  await expect(page.getByRole("link", { name: /Pella Bethânia/ })).toBeVisible();
});

test("tema alterna entre claro e escuro", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: "Usar tema escuro" }).click();
  await expect(html).toHaveClass(/dark/);
});

test("cabeçalhos de segurança", async ({ request }) => {
  const resposta = await request.get("/");
  const headers = resposta.headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});
