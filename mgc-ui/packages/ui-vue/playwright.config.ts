import { defineConfig, devices } from "@playwright/test"

/*
 * Автотесты @mgc/ui-vue: каркас, компоненты, доступность (axe) в светлой и тёмной темах.
 *   npm run test:e2e        — соберёт витрину (showcase-dist) и проверит её
 *   MGC_BASE_URL=http://localhost:4300 npx playwright test
 *                           — проверить уже запущенное приложение (так делает scripts/check-consumer.mjs)
 * Спецификация: mgc-ui/docs/09-vue.md → «Автотесты».
 */
const PORT = 4174
const external = process.env.MGC_BASE_URL

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 60_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: external ?? `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    locale: "ru-RU",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: external
    ? undefined
    : {
        command: `npm run build:showcase && npx vite preview --port ${PORT} --strictPort`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
      },
})
