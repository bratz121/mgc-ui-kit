import { defineConfig, devices } from "@playwright/test"

/* Автотесты @mgc/ui-vue2: мост Vue 2.7 → Vue 3. Спецификация: mgc-ui/docs/10-vue2.md. */
const PORT = 4175

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 60_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure", screenshot: "only-on-failure", locale: "ru-RU" },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1600 } } }],
  webServer: {
    command: `npx vite build --mode development && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
})
