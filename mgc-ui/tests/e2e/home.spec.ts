import { expect, test } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/* Главная витрины: цифры кита считаются из сборки, живой экран работает. */

for (const theme of ["light", "dark"] as const) {
  test(`${theme}: первый экран и цифры кита`, async ({ page }) => {
    const errors = collectErrors(page)
    await openPage(page, "overview", theme)
    await expect(page.getByRole("heading", { level: 1, name: "Один UI-кит для всех систем производства" })).toBeVisible()
    const stat = (label: string) => page.locator("dl dt", { hasText: label }).locator("xpath=preceding-sibling::dd[1]")
    // компонентов — из virtual:mgc-catalog, а не вписаны руками
    expect(Number((await stat("компонентов").textContent())?.replace(/\D/g, ""))).toBeGreaterThan(100)
    await expect(stat("модулей платформы")).toHaveText("14")
    await expect(page.getByRole("button", { name: "Скопировать команду установки" })).toBeVisible()
    // без горизонтальной прокрутки на любом устройстве
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
    expect(errors).toEqual([])
  })
}

test("живой экран: заявка, контроль качества и тревога нажимаются", async ({ page }) => {
  await openPage(page, "overview")
  const live = page.locator("section", { has: page.getByRole("heading", { name: "Живой экран мастера смены" }) })
  await live.getByRole("button", { name: "Создать заявку" }).click()
  await expect(live.getByRole("status").filter({ hasText: "ЗН-2026-00482" })).toBeVisible()
  await expect(live.getByText("Проверено 1 из 3")).toBeVisible()
  await live.getByRole("radiogroup", { name: "Герметичность соединения" }).getByRole("radio", { name: "НОК" }).click()
  await expect(live.getByText("Есть несоответствие — изделие на карантин")).toBeVisible()
  await live.getByRole("button", { name: "Принять" }).first().click()
  await expect(live.getByText("Принята").first()).toBeVisible()
  // подпись компонента ведёт на его страницу
  await live.getByRole("button", { name: "Документация компонента StatCard" }).click()
  await expect(page).not.toHaveURL(/#overview$/)
})
