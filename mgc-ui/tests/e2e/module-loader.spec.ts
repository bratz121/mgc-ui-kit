import { expect, test, type Page } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/* Фирменный лоадер: логотип раздвигается вместе с процентом, без процента — по кругу, без анимации при reduced motion. */

const loader = (page: Page) => page.locator('[data-slot="module-loader"]')
/** Обёртка логотипа: её clip-path раскрывает логотип слева направо. */
const stage = (page: Page) => loader(page).locator("img").first().locator("xpath=..")
const clip = (page: Page): Promise<string> => stage(page).evaluate((el) => getComputedStyle(el).clipPath)

test("с процентом: логотип раскрывается вместе с загрузкой", async ({ page }) => {
  const errors = collectErrors(page)
  await openPage(page, "module-loader")
  const bar = loader(page).getByRole("progressbar", { name: "Загрузка заявок…" })
  // процент и clip-path читаем одним снимком: скрытая справа доля = 100 − процент
  const snapshot = () => loader(page).evaluate((el) => ({
    value: Number(el.querySelector("[role=progressbar]")?.getAttribute("aria-valuenow")),
    hidden: Number(/inset\(0px ([\d.]+)%/.exec(getComputedStyle(el.querySelector("img")!.parentElement!).clipPath)?.[1] ?? 0),
  }))
  await expect.poll(async () => (await snapshot()).value).toBeGreaterThan(0)
  const mid = await snapshot()
  // clip-path догоняет процент плавно (160 мс) — допуск 10%
  if (mid.value < 100) expect(Math.abs(mid.hidden - (100 - mid.value))).toBeLessThanOrEqual(10)
  await expect(bar).toHaveAttribute("aria-valuenow", "100", { timeout: 10_000 })
  await expect.poll(() => clip(page)).toMatch(/^inset\(0px( 0(px|%))*\)$|^none$/)
  await expect(loader(page).getByRole("img", { name: "Управление изменениями" })).toBeVisible()
  expect(errors).toEqual([])
})

test("без процента: бегущая полоса и раздвижение по кругу", async ({ page }) => {
  await openPage(page, "module-loader")
  await page.getByRole("button", { name: "Без процента" }).click()
  await expect(loader(page).getByRole("progressbar")).not.toHaveAttribute("aria-valuenow")
  expect(await stage(page).evaluate((el) => getComputedStyle(el).animationName)).toBe("logo-reveal")
})

test("уменьшение движения: логотип целиком, без анимации", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await openPage(page, "module-loader")
  await page.getByRole("button", { name: "Без процента" }).click()
  expect(await stage(page).evaluate((el) => getComputedStyle(el).animationName)).toBe("none")
  expect(await stage(page).evaluate((el) => getComputedStyle(el).opacity)).toBe("1")
})
