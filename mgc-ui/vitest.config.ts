import { resolve } from "node:path"
import { defineConfig } from "vitest/config"

/*
 * Юнит-тесты общей логики кита (без браузера): npm test
 * Тесты лежат в tests/unit — не в src/components, иначе build-lib-entry.mjs выставит их в пакет.
 * Вёрстка, доступность и сценарии — в Playwright (tests/e2e, npm run test:e2e).
 */
export default defineConfig({
  resolve: { alias: { "@": resolve(import.meta.dirname, "./src") } },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
    // Даты таймлайнов считаются в местном времени — фиксируем пояс, чтобы тесты не зависели от машины
    env: { TZ: "Europe/Moscow" },
  },
})
