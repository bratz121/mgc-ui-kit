import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/*
 * Каталог: свойства каждого компонента — из типов TypeScript (vite.props.ts, virtual:mgc-props), поиск по имени свойства.
 * Извлечение проверяет tests/unit/props.test.ts; здесь — что каталог показывает его и находит по свойству.
 */
test("поиск по свойству и таблица свойств компонента", async ({ page }) => {
  const errors = collectErrors(page)
  await openPage(page, "component-catalog")
  await page.getByRole("textbox", { name: "Поиск компонента" }).fill("rowCount")
  const list = page.getByRole("list", { name: "Экспорты компонентов" })
  const row = list.getByRole("listitem").filter({ hasText: "DataTable" })
  // свойства грузятся отдельным куском — ждём, пока поиск найдёт по свойству
  await expect(row).toContainText("свойство rowCount")

  const toggle = row.getByRole("button", { name: /^Свойства/ })
  await expect(toggle).toHaveAttribute("aria-expanded", "false")
  await toggle.click()
  await expect(toggle).toHaveAttribute("aria-expanded", "true")
  const api = row.getByLabel("Свойства DataTable").filter({ visible: true })
  await expect(api).toContainText("columns")
  await expect(api).toContainText("обязательное")
  await expect(api).toContainText("ColumnDef<TData, unknown>[]")
  await expect(api).toContainText('"Ничего не найдено"')
  // раскрытая таблица — тоже WCAG 2.1 AA (обычный axe страницы видит её свёрнутой)
  const axe = await new AxeBuilder({ page }).include(`#api-DataTable`).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()
  expect(axe.violations.map((v) => v.id)).toEqual([])
  await toggle.click()
  await expect(api).toHaveCount(0)
  expect(errors).toEqual([])
})

test("обёртка без своих свойств: подпись, откуда они", async ({ page }) => {
  await openPage(page, "component-catalog")
  await page.getByRole("textbox", { name: "Поиск компонента" }).fill("CardHeader")
  const row = page.getByRole("list", { name: "Экспорты компонентов" }).getByRole("listitem").filter({ hasText: /^CardHeader/ })
  await row.getByRole("button", { name: /^Свойства/ }).click()
  await expect(row).toContainText("Плюс атрибуты HTML и React")
})
