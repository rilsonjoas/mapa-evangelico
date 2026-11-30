import { defineConfig, devices } from "@playwright/test";

// Testes de ponta a ponta contra o build de produção (inclui a CSP aplicada).
// Local: usa o Edge instalado (PW_CHANNEL=msedge, padrão no Windows) e um build em
// .next-e2e, sem tocar no .next de um `pnpm dev` aberto. CI: Chromium do Playwright.
const PORT = 3200;
const isWindows = process.platform === "win32";
const channel = process.env.PW_CHANNEL ?? (isWindows ? "msedge" : undefined);

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 2,
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: {
    command: `pnpm build && pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 240_000,
    reuseExistingServer: !process.env.CI,
    env: { NEXT_DIST_DIR: ".next-e2e", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
