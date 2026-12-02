import { expect, test } from "@playwright/test"

import { openPage } from "./helpers"

/* Сценарии, на которых уже ловили ошибки. Каждый новый баг — новый тест здесь. */

test("календарь: месяц и год выбираются внутри поповера, поповер не закрывается", async ({ page }) => {
  await openPage(page, "inputs")
  await page.getByRole("button", { name: "Открыть календарь" }).first().click()
  const pop = page.locator("[data-slot=popover-content]")
  await expect(pop).toBeVisible()
  await pop.getByRole("button", { name: /выбрать месяц и год/ }).click()
  await pop.getByRole("button", { name: "март" }).click()
  await expect(pop).toBeVisible()
  await expect(pop.getByRole("button", { name: /март 2026/ })).toBeVisible()
  // через год
  await pop.getByRole("button", { name: /выбрать месяц и год/ }).click()
  await pop.getByRole("button", { name: /^2026$/ }).click()
  await pop.getByRole("button", { name: "2028" }).click()
  await pop.getByRole("button", { name: "янв" }).click()
  await expect(pop.getByRole("button", { name: /январь 2028/ })).toBeVisible()
  // в календаре нет системных <select>
  await expect(pop.locator("select")).toHaveCount(0)
})

test("нигде в витрине нет системных select и полей даты/времени", async ({ page }) => {
  for (const id of ["inputs", "forms", "dropdowns", "overlays", "mobile-screens"]) {
    await openPage(page, id)
    await expect(page.locator("main select:not([data-slot=native-select]), main input[type=date], main input[type=time]")).toHaveCount(0)
  }
})

test("меню «⋯» в строке таблицы не обрезает пункты", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "таблица на телефоне — карточки")
  await openPage(page, "tables")
  await page.getByRole("button", { name: /Действия с ЗН-2026-00481/ }).first().click()
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  const item = menu.getByRole("menuitem", { name: "Назначить исполнителя" })
  const box = await item.boundingBox()
  // пункт в одну строку: высота как у обычного пункта меню
  expect(box!.height).toBeLessThan(48)
})

test("акцент модуля перекрашивает меню, тема переключается", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "достаточно desktop")
  await openPage(page, "accents")
  await page.locator("main button[aria-pressed]", { hasText: "Техобслуживание" }).first().click()
  await expect(page.locator("html")).toHaveAttribute("data-module", "maintenance")
  const color = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--module-strong").trim())
  expect(color).toContain("261.9")
})

test("проваливание в аналитике: завод → участок", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "достаточно desktop")
  await openPage(page, "analytics")
  const card = page.locator("[data-slot=card]", { hasText: "Простои:" }).first()
  await card.scrollIntoViewIfNeeded()
  await page.waitForTimeout(600)
  await card.locator(".recharts-bar-rectangle path").first().click({ force: true })
  await expect(card.locator("[data-slot=breadcrumb-page]")).not.toHaveText("Завод")
  await expect(card.getByRole("button", { name: "Назад" })).toBeVisible()
})

test("мобильный экран: чипы фильтров не сжимаются", async ({ page }) => {
  await openPage(page, "mobile-screens")
  // main main — сама страница: в шапке витрины есть своя группа, переключатель фреймворка
  const chips = page.locator("main main [role=radiogroup]").first()
  const h = (await chips.boundingBox())!.height
  expect(h).toBeGreaterThan(40)
})
