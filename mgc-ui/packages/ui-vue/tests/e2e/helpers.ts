import { readdirSync } from "node:fs"
import { join } from "node:path"

import AxeBuilder from "@axe-core/playwright"
import type { Page } from "@playwright/test"

export type Theme = "light" | "dark"
export const THEMES: Theme[] = ["light", "dark"]
/** Страницы витрины (showcase/Demo.vue → PAGES). */
export const PAGES = ["buttons", "forms", "overlays", "display", "table", "navigation"]
/** Примеры (examples/<папка>/<имя>.vue) — по странице на папку. */
export const EXAMPLE_PAGES = readdirSync(join(import.meta.dirname, "../../examples")).filter((d) => !d.includes(".")).map((d) => `examples/${d}`)

/** Открыть страницу витрины в теме; вернуть список ошибок консоли. */
export async function open(page: Page, theme: Theme, id = "buttons") {
  const errors: string[] = []
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text())
  })
  page.on("pageerror", (e) => errors.push(String(e)))
  await page.goto(`/?theme=${theme}#${id}`)
  await page.locator("main").first().waitFor()
  await page.waitForLoadState("networkidle")
  await page.waitForTimeout(300)
  return errors
}

/**
 * axe по странице или только по открытому окну (include).
 * Пока модальное окно Reka открыто, фон помечен aria-hidden, а фокус заперт в окне (как в Radix/shadcn) —
 * axe считает фон нарушением aria-hidden-focus. Поэтому открытые окна проверяем изнутри, страницу — целиком.
 */
export async function axe(page: Page, include?: string) {
  const scope = (b: AxeBuilder) => (include ? b.include(include) : b)
  const result = await scope(new AxeBuilder({ page }))
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .disableRules(["color-contrast"])
    .analyze()
  // Контраст — без неактивных элементов: WCAG 1.4.3 их не требует
  const contrast = await scope(new AxeBuilder({ page }))
    .withRules(["color-contrast"])
    .exclude("[disabled], [aria-disabled='true'], [data-disabled], :disabled")
    .analyze()
  return [...result.violations, ...contrast.violations].map(
    (v) =>
      `${v.id} (${v.impact}): ${v.help}\n` +
      v.nodes
        .slice(0, 3)
        .map((n) => `   → ${n.target.join(" ")} — ${n.failureSummary?.split("\n")[1] ?? ""}`)
        .join("\n")
  )
}
