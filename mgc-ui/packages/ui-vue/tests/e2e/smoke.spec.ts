import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

/*
 * Дымовой тест @mgc/ui-vue: витрина (или приложение с установленным пакетом) открывается
 * в светлой и тёмной темах, каркас и компоненты отрисованы и работают, axe не находит нарушений
 * WCAG 2.1 AA — ни на странице, ни в открытых окнах (меню, выбор, диалог).
 */
type Theme = "light" | "dark"
const THEMES: Theme[] = ["light", "dark"]

async function open(page: Page, theme: Theme) {
  const errors: string[] = []
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text())
  })
  page.on("pageerror", (e) => errors.push(String(e)))
  await page.goto(`/?theme=${theme}`)
  await page.locator("main").first().waitFor()
  await page.waitForLoadState("networkidle")
  await page.waitForTimeout(300)
  return errors
}

/**
 * axe по странице или только по открытому окну (include).
 * Пока модальное окно Reka открыто, фон помечен aria-hidden, а фокус заперт в окне (как в Radix/shadcn) —
 * axe считает фон нарушением aria-hidden-focus. Поэтому открытые окна проверяем изнутри, страницу — целиком.
 */
async function axe(page: Page, include?: string) {
  const scope = (b: AxeBuilder) => (include ? b.include(include) : b)
  const result = await scope(new AxeBuilder({ page }))
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .disableRules(["color-contrast"])
    .analyze()
  // Контраст — без неактивных элементов: WCAG 1.4.3 их не требует
  const contrast = await scope(new AxeBuilder({ page }))
    .withRules(["color-contrast"])
    .exclude("[disabled], [aria-disabled='true'], [data-disabled], :disabled")
    .analyze()
  return [...result.violations, ...contrast.violations].map(
    (v) =>
      `${v.id} (${v.impact}): ${v.help}\n` +
      v.nodes
        .slice(0, 3)
        .map((n) => `   → ${n.target.join(" ")} — ${n.failureSummary?.split("\n")[1] ?? ""}`)
        .join("\n")
  )
}

for (const theme of THEMES) {
  test.describe(`${theme}`, () => {
    test(`каркас и компоненты отрисованы · ${theme}`, async ({ page }, info) => {
      const errors = await open(page, theme)
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /dark/ : /^(?!.*dark)/)

      if (info.project.name === "desktop") {
        // Боковое меню: знак ПК, площадка, модули, разделы текущего модуля, пользователь
        const sidebar = page.locator("[data-slot=sidebar-container]")
        await expect(sidebar).toBeVisible()
        await expect(sidebar.getByText("Производственный контур")).toBeVisible()
        await expect(sidebar.getByText("Площадка Липецк")).toBeVisible()
        await expect(sidebar.getByRole("link", { name: "Техобслуживание" })).toBeVisible()
        await expect(sidebar.locator("[aria-current=page]")).toHaveText("Кнопки и бейджи")
        await expect(sidebar.getByText("p.zheludkov")).toBeVisible()
        // Меню всегда графитовое (тёмная схема)
        await expect(sidebar).toHaveClass(/dark/)
      } else {
        // Уже 1024px меню — выезжающая панель
        await page.getByRole("button", { name: "Развернуть меню" }).click()
        const sheet = page.getByRole("dialog", { name: "Боковое меню" })
        await expect(sheet).toBeVisible()
        await expect(sheet.getByText("Площадка Липецк")).toBeVisible()
        await page.keyboard.press("Escape")
        await expect(sheet).toBeHidden()
      }

      const main = page.locator("main")
      await expect(main.getByRole("button", { name: "Создать заявку" })).toBeVisible()
      await expect(main.getByText("Выполнена").first()).toBeVisible()
      await expect(main.locator("[data-slot=card]")).toBeVisible()
      await expect(main.getByRole("textbox", { name: "Название" })).toHaveValue("Пресс П-400")
      await expect(main.getByRole("combobox", { name: "Цех" })).toBeVisible()
      await expect(main.getByText("1–10 из 23")).toBeVisible()

      // Страница не шире экрана
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, "горизонтальная прокрутка страницы").toBeLessThanOrEqual(0)
      expect(errors, errors.join("\n")).toEqual([])
    })

    test(`доступность страницы · ${theme}`, async ({ page }) => {
      await open(page, theme)
      const v = await axe(page)
      expect(v, v.join("\n")).toEqual([])
    })

    test(`окна: выбор, меню, диалог · ${theme}`, async ({ page }) => {
      await open(page, theme)
      const main = page.locator("main")

      // Select
      await main.getByRole("combobox", { name: "Цех" }).click()
      const listbox = page.getByRole("listbox")
      await expect(listbox).toBeVisible()
      let v = await axe(page, "[data-slot=select-content]")
      expect(v, v.join("\n")).toEqual([])
      await page.getByRole("option", { name: "Сварочный цех" }).click()
      await expect(main.getByRole("combobox", { name: "Цех" })).toHaveText(/Сварочный цех/)

      // DropdownMenu
      await main.getByRole("button", { name: "Действия" }).click()
      const menu = page.getByRole("menu")
      await expect(menu.getByRole("menuitem", { name: "Назначить исполнителя" })).toBeVisible()
      v = await axe(page, "[data-slot=dropdown-menu-content]")
      expect(v, v.join("\n")).toEqual([])
      await page.keyboard.press("Escape")
      await expect(menu).toBeHidden()

      // Dialog
      await main.getByRole("button", { name: "Открыть диалог" }).click()
      const dialog = page.getByRole("dialog", { name: "Закрыть заявку?" })
      await expect(dialog).toBeVisible()
      await expect(dialog.getByRole("button", { name: "Закрыть", exact: true })).toBeVisible()
      v = await axe(page, "[data-slot=dialog-content]")
      expect(v, v.join("\n")).toEqual([])
      await page.keyboard.press("Escape")
      await expect(dialog).toBeHidden()
    })

    test(`таблица: поиск, фильтр, выделение · ${theme}`, async ({ page }, info) => {
      await open(page, theme)
      const main = page.locator("main")
      const counter = main.getByText(/^\d+–\d+ из \d+$/)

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
