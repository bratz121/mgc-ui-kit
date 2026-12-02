import { expect, test } from "@playwright/test"

import { axe, EXAMPLE_PAGES, open, PAGES, THEMES } from "./helpers"

/*
 * Дымовой тест @mgc/ui-vue: витрина (или приложение с установленным пакетом) открывается в светлой и тёмной темах,
 * каждая страница отрисована без ошибок консоли и горизонтальной прокрутки, axe (WCAG 2.1 AA) не находит нарушений.
 */

for (const theme of THEMES) {
  for (const id of [...PAGES, ...EXAMPLE_PAGES]) {
    test(`страница ${id} · ${theme}`, async ({ page }) => {
      const errors = await open(page, theme, id)
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /dark/ : /^(?!.*dark)/)
      await expect(page.locator("main h2").first()).toBeVisible()
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, "горизонтальная прокрутка страницы").toBeLessThanOrEqual(0)
      const v = await axe(page)
      expect(v, v.join("\n")).toEqual([])
      expect(errors, errors.join("\n")).toEqual([])
    })
  }

  test(`каркас: меню, шапка · ${theme}`, async ({ page }, info) => {
    await open(page, theme)
    if (info.project.name === "desktop") {
      const sidebar = page.locator("[data-slot=sidebar-container]")
      await expect(sidebar).toBeVisible()
      await expect(sidebar.getByText("Производственный контур")).toBeVisible()
      await expect(sidebar.getByText("Площадка Липецк")).toBeVisible()
      await expect(sidebar.getByRole("link", { name: "Техобслуживание" })).toBeVisible()
      await expect(sidebar.locator("[aria-current=page]")).toHaveText("Кнопки и бейджи")
      await expect(sidebar.getByText("Иван Иванов")).toBeVisible()
      await expect(sidebar).toHaveClass(/dark/) // меню всегда графитовое
      // переход по разделу меню
      await sidebar.getByRole("link", { name: "Таблица данных" }).click()
      await expect(page.locator("header h1")).toHaveText("Таблица данных")
      await expect(page).toHaveURL(/#table$/)
    } else {
      // Уже 1024px меню — выезжающая панель
      await page.getByRole("button", { name: "Развернуть меню" }).click()
      const sheet = page.getByRole("dialog", { name: "Боковое меню" })
      await expect(sheet).toBeVisible()
      await expect(sheet.getByText("Площадка Липецк")).toBeVisible()
      await page.keyboard.press("Escape")
      await expect(sheet).toBeHidden()
    }
  })
}

test("меню сворачивается и разворачивается", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "только desktop")
  await open(page, "light")
  const sidebar = page.locator("[data-slot=sidebar]").first()
  await page.getByRole("button", { name: "Свернуть меню" }).click()
  await expect(sidebar).toHaveAttribute("data-state", "collapsed")
  await page.getByRole("button", { name: "Развернуть меню" }).click()
  await expect(sidebar).toHaveAttribute("data-state", "expanded")
})
