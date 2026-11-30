import { expect, test } from "@playwright/test"

import { axe, open, THEMES } from "./helpers"

/* DataTable: поиск, фильтр по статусу со счётчиками, сброс, выделение строк. */
for (const theme of THEMES) {
  test(`таблица: поиск, фильтр, выделение · ${theme}`, async ({ page }, info) => {
    await open(page, theme, "table")
    const main = page.locator("main")
    const counter = main.getByText(/^\d+–\d+ из \d+$/)
    await expect(counter).toHaveText("1–10 из 23")

    await main.getByRole("searchbox", { name: "Поиск по заявкам" }).fill("Течь")
    await expect(counter).toHaveText("1–5 из 5")
    await main.getByRole("button", { name: "Очистить поиск" }).click()
    await expect(counter).toHaveText("1–10 из 23")

    await main.getByRole("button", { name: "Статус" }).click()
    await page.getByRole("menuitemcheckbox", { name: /Остановка/ }).click()
    await page.keyboard.press("Escape")
    await expect(counter).toHaveText("1–4 из 4")
    await main.getByRole("button", { name: "Сбросить", exact: true }).click()
    await expect(counter).toHaveText("1–10 из 23")

    if (info.project.name === "desktop") {
      await main.getByRole("checkbox", { name: "Выбрать строку" }).first().click()
      await expect(main.getByText("Выбрано: 1")).toBeVisible()
      const v = await axe(page)
      expect(v, v.join("\n")).toEqual([])
    }
  })
}
