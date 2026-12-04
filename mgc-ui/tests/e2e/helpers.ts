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
  // анимации Recharts и появления страницы
  await page.waitForTimeout(700)
}

/** Собирать ошибки консоли и страницы. */
export function collectErrors(page: Page) {
  const errors: string[] = []
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text())
  })
  page.on("pageerror", (e) => errors.push(String(e)))
  return errors
}
