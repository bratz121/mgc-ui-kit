import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import type { Page } from "@playwright/test"

/** Страницы витрины — из реестра в App.tsx, чтобы новые страницы проверялись автоматически. */
export const PAGE_IDS: string[] = (() => {
  const src = readFileSync(fileURLToPath(new URL("../../src/App.tsx", import.meta.url)), "utf8")
  const block = src.slice(src.indexOf("const PAGES"), src.indexOf("function readHash"))
  return [...block.matchAll(/\{\s*id:\s*"([\w-]+)"/g)].map((m) => m[1])
})()

export type Theme = "light" | "dark"

/** Открыть страницу витрины в нужной теме и дождаться отрисовки. */
export async function openPage(page: Page, id: string, theme: Theme = "light") {
  await page.addInitScript((t) => {
    try {
      localStorage.setItem("mgc-ui-theme", t)
      localStorage.setItem("mgc-ui-module", "platform")
    } catch {
      /* ignore */
    }
  }, theme)
  await page.goto(`/#${id}`)
  await page.locator("main").first().waitFor()
  await page.waitForLoadState("networkidle")
  await waitForVue(page)
  // анимации Recharts и появления страницы
  await page.waitForTimeout(700)
}

/**
 * В режиме Vue дождаться, пока смонтируются все примеры страницы (VueMount ставит data-vue-ready).
 * Сборка примеров грузится и монтируется асинхронно; под нагрузкой параллельных браузеров это дольше
 * обычных 5 секунд ожидания — без этого шага тесты Vue падали случайно. В режиме React и на странице без примеров — сразу.
 */
export async function waitForVue(page: Page, timeout = 30_000) {
  await page.waitForFunction(
    () => {
      if (!/^vue/.test(localStorage.getItem("mgc-ui-framework") ?? "")) return true
      // пример упал — ждать нечего, ошибку покажет проверка теста
      if (document.querySelector("main")?.textContent?.includes("Пример не запустился")) return true
      if (document.querySelector('[aria-label="Пример загружается"]')) return false
      return [...document.querySelectorAll("[data-vue-example]")].every((e) => e.hasAttribute("data-vue-ready"))
    },
    null,
    { timeout }
  )
}

/** Собирать ошибки консоли и страницы. */
export function collectErrors(page: Page) {
  const errors: string[] = []
  page.on("console", (m) => {
    // смена сети в Windows посреди теста (ERR_NETWORK_CHANGED) — не ошибка витрины
    if (m.type() === "error" && !m.text().includes("net::ERR_NETWORK_CHANGED")) errors.push(m.text())
  })
  page.on("pageerror", (e) => errors.push(String(e)))
  return errors
}
