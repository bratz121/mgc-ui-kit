import { expect, test, type Page } from "@playwright/test"

import { openPage, type Theme } from "./helpers"

/*
 * Эталонные скриншоты страниц компонентов: вид не должен сдвигаться незаметно
 * (например, при переносе классов в общие рецепты src/recipes — docs/03-components.md).
 * Эталоны лежат рядом (screenshots.spec.ts-snapshots/) и сняты на Windows в Chromium:
 * шрифты и сглаживание на других ОС отличаются, там тест пропускается.
 *
 *   npx playwright test screenshots                     — сравнить
 *   npx playwright test screenshots --update-snapshots  — обновить эталоны (отдельным коммитом, с причиной)
 */
const PAGES = ["buttons", "forms", "inputs", "selection", "dropdowns", "statuses", "tables", "cards", "navigation", "layout"]
const FRAMEWORKS = ["react", "vue3"] as const

async function open(page: Page, framework: (typeof FRAMEWORKS)[number], id: string, theme: Theme) {
  await page.addInitScript((f) => localStorage.setItem("mgc-ui-framework", f), framework)
  // вся страница сразу в окне: блоки ниже первого экрана проявляются при прокрутке и съёмка «по кускам» плывёт
  await page.setViewportSize({ width: 1440, height: 5000 })
  // живые демо (часы, таймеры, спиннеры) зависят от времени — время фиксированное, перед съёмкой оно останавливается
  await page.clock.install({ time: new Date("2026-12-01T09:00:00+03:00") })
  await openPage(page, id, theme)
  const content = page.locator("main main").first()
  // примеры Vue монтируются асинхронно: ждём, пока у каждого появится высота
  for (const box of await page.locator("[data-vue-example]").all()) {
    await box.scrollIntoViewIfNeeded()
    await expect.poll(async () => (await box.boundingBox())?.height ?? 0, { timeout: 15_000 }).toBeGreaterThan(15)
  }
  await page.evaluate(() => scrollTo(0, 0))
  await page.waitForLoadState("networkidle")
  // картинки и шрифты догружаются лениво
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => img.addEventListener("load", r, { once: true })))))
  })
  // высота содержимого не меняется три замера подряд — всё отрисовано
  let stable = 0
  let last = -1
  await expect
    .poll(
      async () => {
        const height = (await content.boundingBox())?.height ?? 0
        stable = height === last ? stable + 1 : 0
        last = height
        return stable
      },
      { intervals: [700], timeout: 20_000 }
    )
    .toBeGreaterThanOrEqual(3)
  await page.clock.pauseAt(new Date("2026-12-01T09:10:00+03:00"))
}

test.describe("скриншоты", () => {
  test.beforeEach(({ browserName }, info) => {
    test.skip(process.platform !== "win32" || browserName !== "chromium" || info.project.name !== "desktop", "эталоны — Windows, Chromium, desktop")
  })

  for (const framework of FRAMEWORKS) {
    for (const id of PAGES) {
      for (const theme of ["light", "dark"] as const) {
        test(`${framework} · ${id} · ${theme}`, async ({ page }) => {
          test.setTimeout(90_000)
          await open(page, framework, id, theme)
          // содержимое страницы без шапки и меню: там часы сессии и счётчики
          await expect(page.locator("main main").first()).toHaveScreenshot(`${framework}-${id}-${theme}.png`, {
            animations: "disabled",
            caret: "hide",
            maxDiffPixelRatio: 0.001,
            // липкая шапка при съёмке длинной страницы наползает на содержимое
            style: "[role=banner] { visibility: hidden !important }",
            timeout: 20_000,
          })
        })
      }
    }
  }
})
