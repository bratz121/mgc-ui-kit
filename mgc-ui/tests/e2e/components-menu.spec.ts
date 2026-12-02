import { expect, test } from "@playwright/test"

import { openPage } from "./helpers"

/* Меню «Все компоненты»: разделы по задаче со счётчиками; сумма = число компонентов на главной; раздел фильтрует каталог. */

test("разделы со счётчиками: сумма — все компоненты, никто не потерян", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "боковое меню — на широком экране")
  await openPage(page, "overview")
  const total = Number((await page.locator("dl dt", { hasText: "компонентов" }).locator("xpath=preceding-sibling::dd[1]").textContent())?.replace(/\D/g, ""))
  const sidebar = page.locator('[data-slot="sidebar"]')
  await sidebar.getByRole("button", { name: /^Все компоненты/ }).click()
  const links = sidebar.locator('a[href^="#catalog:"]')
  await expect(links).toHaveCount(11)
  const counts = await links.locator("span.tabular-nums").allTextContents()
  // не сходится — значит, у нового компонента нет раздела: добавьте его в KIT_SECTIONS (src/showcase/kit-components.ts)
  expect(counts.map((n) => Number(n.replace(/\D/g, ""))).reduce((a, b) => a + b, 0)).toBe(total)
  await sidebar.getByRole("link", { name: /Ввод и формы/ }).click()
  await expect(page).toHaveURL(/#catalog:inputs$/)
  await expect(page.getByRole("combobox", { name: "Раздел компонентов" })).toHaveValue("inputs")
  await expect(page.getByRole("list", { name: "Экспорты компонентов" })).toContainText("Checkbox")
  await expect(page.getByRole("list", { name: "Экспорты компонентов" })).not.toContainText("DataTable")
})
