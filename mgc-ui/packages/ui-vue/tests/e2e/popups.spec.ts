import { expect, test, type Page } from "@playwright/test"

import { axe, open, THEMES } from "./helpers"

/*
 * Всплывающие окна: открываются, проходят axe изнутри, закрываются по Esc.
 */

async function checkInside(page: Page, selector: string) {
  const v = await axe(page, selector)
  expect(v, v.join("\n")).toEqual([])
}

for (const theme of THEMES) {
  test(`окна на «Окнах и меню» · ${theme}`, async ({ page }) => {
    test.setTimeout(120_000) // шесть окон, каждое проверяет axe
    await open(page, theme, "overlays")
    const main = page.locator("main")

    await main.getByRole("button", { name: "Открыть диалог" }).click()
    const dialog = page.getByRole("dialog", { name: "Закрыть заявку?" })
    await expect(dialog).toBeVisible()
    await checkInside(page, "[data-slot=dialog-content]")
    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()

    await main.getByRole("button", { name: "Удалить партию" }).click()
    const alert = page.getByRole("alertdialog", { name: /Удалить партию/ })
    await expect(alert).toBeVisible()
    await checkInside(page, "[data-slot=alert-dialog-content]")
    await alert.getByRole("button", { name: "Отмена" }).click()
    await expect(alert).toBeHidden()

    await main.getByRole("button", { name: "Фильтры" }).click()
    const sheet = page.getByRole("dialog", { name: "Фильтры" })
    await expect(sheet).toBeVisible()
    await checkInside(page, "[data-slot=sheet-content]")
    await page.keyboard.press("Escape")
    await expect(sheet).toBeHidden()

    await main.getByRole("button", { name: "Действия" }).click()
    const menu = page.getByRole("menu")
    await expect(menu.getByRole("menuitem", { name: /Дублировать/ })).toBeVisible()
    await checkInside(page, "[data-slot=dropdown-menu-content]")
    await page.keyboard.press("Escape")
    await expect(menu).toBeHidden()

    await main.getByText("Правый клик — меню строки").click({ button: "right" })
    const ctx = page.getByRole("menu")
    await expect(ctx.getByRole("menuitem", { name: /Копировать номер/ })).toBeVisible()
    await checkInside(page, "[data-slot=context-menu-content]")
    await page.keyboard.press("Escape")
    await expect(ctx).toBeHidden()

    await main.getByRole("button", { name: "Поповер" }).click()
    await expect(page.getByText("08:00–20:00, мастер — Сидорова А. В.")).toBeVisible()
    await checkInside(page, "[data-slot=popover-content]")
    await page.keyboard.press("Escape")

    // Уведомление
    await main.getByRole("button", { name: "Показать уведомление" }).click()
    await expect(page.getByText("Изменения сохранены")).toBeVisible()
  })

  test(`поиск по витрине (CommandDialog) · ${theme}`, async ({ page }) => {
    await open(page, theme)
    await page.keyboard.press("Control+k")
    const dialog = page.getByRole("dialog", { name: "Поиск по киту" })
    await expect(dialog).toBeVisible()
    await page.keyboard.type("табл")
    await expect(dialog.getByRole("option")).toHaveCount(1)
    await checkInside(page, "[data-slot=dialog-content]")
    await page.keyboard.press("Enter")
    await expect(dialog).toBeHidden()
    await expect(page.locator("header h1")).toHaveText("Таблица данных")
  })

  test(`окна на «Формах» · ${theme}`, async ({ page }) => {
    test.setTimeout(120_000)
    await open(page, theme, "forms")
    const main = page.locator("main")

    // Select
    await main.getByRole("combobox", { name: "Цех" }).click()
    await expect(page.getByRole("listbox")).toBeVisible()
    await checkInside(page, "[data-slot=select-content]")
    await page.getByRole("option", { name: "Сварочный цех" }).click()
    await expect(main.getByRole("combobox", { name: "Цех" })).toHaveText(/Сварочный цех/)

    // Combobox с поиском
    const type = main.getByRole("combobox", { name: "Тип оборудования (поиск)" })
    await type.click()
    await type.pressSequentially("фрез")
    await expect(page.locator("[data-slot=combobox-content]").getByRole("option")).toHaveCount(1)
    await checkInside(page, "[data-slot=combobox-content]")
    await page.getByRole("option", { name: "Фрезерный станок" }).click()
    await expect(type).toHaveValue("Фрезерный станок")

    // Множественный выбор — чипы
    const exec = main.getByRole("combobox", { name: "Исполнители" })
    await exec.click()
    await page.getByRole("option", { name: "Петров П. П." }).click()
    await page.keyboard.press("Escape")
    await expect(main.getByRole("button", { name: "Удалить: Петров П. П." })).toBeVisible()

    // DatePicker: ввод с клавиатуры и календарь
    const date = main.getByRole("textbox", { name: "Дата обнаружения" })
    await expect(date).toHaveValue("28.11.2026")
    await date.fill("01122026")
    await date.press("Enter")
    await expect(date).toHaveValue("01.12.2026")
    await main.getByRole("button", { name: "Открыть календарь" }).click()
    await expect(page.getByRole("grid", { name: /декабрь 2026/i })).toBeVisible()
    await checkInside(page, "[data-slot=popover-content]")
    await page.getByRole("button", { name: /15 декабря 2026/ }).click()
    await expect(date).toHaveValue("15.12.2026")

    // DateRangePicker: пресет
    await main.getByRole("button", { name: "Выберите период" }).click()
    await page.getByRole("button", { name: "Прошлый месяц" }).click()
    await page.getByRole("button", { name: "Применить" }).click()
    await expect(main.getByRole("button", { name: /01\.10 — 31\.10\.2026/ })).toBeVisible()
  })
}

test("формы: TagInput, OkNok, Switch", async ({ page }) => {
  await open(page, "light", "forms")
  const main = page.locator("main")

  const tags = main.getByRole("textbox", { name: "Коды деталей" })
  await tags.fill("пр-0200, пр-0201") // последний фрагмент остаётся в поле до Enter
  await tags.press("Enter")
  await expect(main.getByText("ПР-0200", { exact: true })).toBeVisible()
  await expect(main.getByText("ПР-0201", { exact: true })).toBeVisible()
  await tags.fill("ПР-0042")
  await tags.press("Enter")
  await expect(main.getByText("«ПР-0042» уже добавлено")).toBeVisible()

  const ok = main.getByRole("radiogroup", { name: "Утечки масла" })
  await ok.getByRole("radio", { name: /ОК/ }).first().click()
  await expect(ok.getByRole("radio", { checked: true })).toHaveText(/ОК/)
  await page.keyboard.press("ArrowRight")
  await expect(ok.getByRole("radio", { checked: true })).toHaveText(/НОК/)

  const sw = main.getByRole("switch", { name: "Уведомлять исполнителя" })
  await expect(sw).toBeChecked()
  await sw.click()
  await expect(sw).not.toBeChecked()
})

test("кнопки: AsyncButton", async ({ page }) => {
  await open(page, "light", "buttons")
  const btn = page.locator("main").getByRole("button", { name: "Сохранить" })
  await btn.click()
  await expect(page.locator("main").getByRole("button", { name: /Сохранение…/ })).toBeDisabled()
  await expect(page.locator("main").getByRole("button", { name: /Готово/ })).toBeVisible()
})
