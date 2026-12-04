import { expect, test } from "@playwright/test"

import { axe, open, THEMES } from "./helpers"

/* DataTable: поиск, фильтр по статусу со счётчиками, сброс, выделение строк. */
for (const theme of THEMES) {
  test(`таблица: поиск, фильтр, выделение · ${theme}`, async ({ page }, info) => {
    await open(page, theme, "table")
    const main = page.locator("main")
    const counter = main.getByText(/^\d+–\d+ из \d+$/)
    await expect(counter).toHaveText("1–10 из 23")

    await main.getByRole("textbox", { name: "Поиск по заявкам" }).fill("Течь")
    await expect(counter).toHaveText("1–5 из 5")
    await main.getByRole("button", { name: "Очистить поиск" }).click()
    await expect(counter).toHaveText("1–10 из 23")

    await main.getByRole("button", { name: "Статус", exact: true }).first().click()
    await page.getByRole("option", { name: /Остановка/ }).click()
    await page.keyboard.press("Escape")
    await expect(counter).toHaveText("1–4 из 4")
    await expect(main.getByRole("group", { name: "Включённые фильтры" })).toContainText("Остановка")
    await main.getByRole("button", { name: "Сбросить", exact: true }).click()
    await expect(counter).toHaveText("1–10 из 23")

    // пустой результат: сообщение и никакой пагинации
    await main.getByRole("textbox", { name: "Поиск по заявкам" }).fill("нет такого")
    await expect(main.getByText("Ничего не найдено")).toBeVisible()
    await expect(counter).toHaveCount(0)
    await main.getByRole("button", { name: "Сбросить фильтры" }).click()
    await expect(counter).toHaveText("1–10 из 23")

    if (info.project.name === "desktop") {
      await main.getByRole("checkbox", { name: "Выбрать строку" }).first().click()
      await expect(main.getByText("Выбрано: 1")).toBeVisible()
      await expect(main.getByText("Открыта заявка: —")).toBeVisible() // флажок строку не открывает
      const v = await axe(page)
      expect(v, v.join("\n")).toEqual([])
    }
  })
}

test("таблица: фильтры в шапке — список, текст, число, период", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "шапка таблицы есть только на широком экране")
  await open(page, "light", "table")
  const main = page.locator("main")
  const counter = main.getByText(/^\d+–\d+ из \d+$/)
  const chips = main.getByRole("group", { name: "Включённые фильтры" })
  const filter = (name: string) => main.getByRole("button", { name: `Фильтр: ${name}` })
  const resetAll = async () => {
    await page.keyboard.press("Escape")
    await chips.getByRole("button", { name: "Сбросить все" }).click()
    await expect(counter).toHaveText("1–10 из 23")
  }

  await filter("Цех").click()
  await page.getByRole("option", { name: /Сварочный цех/ }).click()
  await expect(counter).toHaveText("1–8 из 8")
  await expect(chips).toContainText("Сварочный цех")
  await resetAll()

  await filter("Работа").click()
  await page.getByLabel("Содержит").fill("датчик")
  await expect(counter).toHaveText("1–5 из 5")
  await page.keyboard.press("Enter")
  await expect(page.getByLabel("Содержит")).toHaveCount(0)
  await resetAll()

  await filter("Часы").click()
  await page.getByLabel("От, ч").fill("10")
  await expect(chips).toContainText("от 10 ч")
  await page.getByLabel("До, ч").fill("15")
  await expect(chips).toContainText("10–15 ч")
  await resetAll()

  await filter("Дата").click()
  await page.getByRole("button", { name: "Сегодня", exact: true }).click()
  await expect(chips).toContainText("24.11.2026")
  await page.getByRole("button", { name: /^понедельник, 2 ноября|2 ноября 2026/ }).first().click()
  await page.getByRole("button", { name: /(^|\D)5 ноября 2026/ }).first().click()
  await expect(chips).toContainText("02.11.2026 — 05.11.2026")
  await expect(counter).toHaveText("1–4 из 4")
})

test("таблица: колонки прячутся по приоритету и возвращаются, дальше — карточки", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "ширину меняем на десктопе")
  await open(page, "light", "table")
  const main = page.locator("main")
  const date = main.getByRole("columnheader", { name: /Дата/ })
  const order = main.locator("[data-slot=data-table]")
  await expect(date).toBeVisible()
  await order.evaluate((el) => ((el as HTMLElement).style.width = "760px"))
  await expect(date).toHaveCount(0)
  await expect(main.getByRole("columnheader", { name: /Работа/ })).toBeVisible()
  expect(await order.evaluate((el) => el.querySelector("table")!.scrollWidth <= el.clientWidth + 1)).toBe(true)
  await order.evaluate((el) => ((el as HTMLElement).style.width = "480px"))
  await expect(main.getByRole("list", { name: "Заявки на ремонт" })).toBeVisible()
  await order.evaluate((el) => ((el as HTMLElement).style.width = ""))
  await expect(date).toBeVisible()
})

test("таблица: строка открывается с клавиатуры", async ({ page }) => {
  await open(page, "light", "table")
  const main = page.locator("main")
  const row = main.locator("tbody tr, [role=list] [role=listitem]").first()
  await row.focus()
  await page.keyboard.press("Enter")
  await expect(main.getByText("Открыта заявка: ЗН-2026-00481")).toBeVisible()
})
