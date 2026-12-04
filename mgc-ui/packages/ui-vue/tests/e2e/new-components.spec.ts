import { expect, test, type Page } from "@playwright/test"

import { axe, open } from "./helpers"

/* Поведение компонентов, добавленных в 0.3.0: меню, панель, код, карусель, перетаскивание, графики. */

const example = (page: Page, id: string) => page.locator(`[data-example="${id}"]`)
const desktopOnly = (name: string) => test.skip(name !== "desktop", "только desktop")

test("Menubar: флажок, вариант, подменю, клавиатура", async ({ page }, info) => {
  desktopOnly(info.project.name)
  await open(page, "light", "examples/navigation")
  const bar = example(page, "navigation/menubar")
  await bar.getByRole("menuitem", { name: "Вид" }).click()
  const grid = page.getByRole("menuitemcheckbox", { name: "Показывать сетку" })
  await expect(grid).toBeChecked()
  expect(await axe(page, "[data-slot=menubar-content]")).toEqual([])
  await page.getByRole("menuitemradio", { name: "150%" }).click()
  await bar.getByRole("menuitem", { name: "Вид" }).click()
  await expect(page.getByRole("menuitemradio", { name: "150%" })).toBeChecked()
})

test("Menubar: клавиатура — открыть, соседнее меню, подменю", async ({ page }, info) => {
  desktopOnly(info.project.name)
  await open(page, "light", "examples/navigation")
  await example(page, "navigation/menubar").getByRole("menuitem", { name: "Вид" }).focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menuitemcheckbox", { name: "Показывать сетку" })).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(page.getByRole("menuitem", { name: /Новый отчёт/ })).toBeVisible()
  await page.getByRole("menuitem", { name: "Экспорт" }).hover()
  await expect(page.getByRole("menuitem", { name: "PDF" })).toBeVisible()
})

test("NavigationMenu: панель открывается под пунктом и не выходит за экран", async ({ page }, info) => {
  await open(page, "light", "examples/navigation")
  const nav = example(page, "navigation/navigation-menu")
  await nav.getByRole("button", { name: "Отчёты" }).click()
  const link = nav.getByRole("link", { name: /Простои/ })
  await expect(link).toBeVisible()
  const box = (await page.locator("[data-slot=navigation-menu-viewport]").boundingBox())!
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width)
  if (info.project.name === "desktop") {
    await page.keyboard.press("Escape")
    await expect(link).toBeHidden()
  }
})

test("InputOTP: ввод, вставка с пробелом, удаление, только цифры", async ({ page, context }, info) => {
  await open(page, "light", "examples/inputs")
  const otp = example(page, "inputs/otp")
  const input = otp.getByLabel("Код подтверждения")
  await input.focus()
  await page.keyboard.type("12a3")
  await expect(input).toHaveValue("123")
  await expect(otp.locator("[data-slot=input-otp-slot]").nth(2)).toHaveText("3")
  await expect(otp.locator("[data-slot=input-otp-slot]").nth(3)).toHaveAttribute("data-active", "true")
  await page.keyboard.press("Backspace")
  await expect(input).toHaveValue("12")
  await page.keyboard.type("3456")
  await expect(otp.getByText("Введён код 123456")).toBeVisible()
  if (info.project.name !== "desktop") return
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.evaluate(() => navigator.clipboard.writeText("654 321"))
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.press("ControlOrMeta+v")
  await expect(input).toHaveValue("654321")
})

test("Drawer: выбор, закрытие кнопкой, по Esc и свайпом", async ({ page }) => {
  await open(page, "light", "examples/overlays")
  const box = example(page, "overlays/drawer")
  const trigger = box.getByRole("button", { name: "Зафиксировать простой" })
  const drawer = page.getByRole("dialog", { name: "Причина простоя" })

  await trigger.click()
  await expect(drawer).toBeVisible()
  await page.waitForTimeout(500)
  const r = (await drawer.boundingBox())!
  expect(Math.abs(r.y + r.height - page.viewportSize()!.height)).toBeLessThan(2) // прижата к низу
  expect(await axe(page, "[data-slot=drawer-popup]")).toEqual([])
  await drawer.getByRole("button", { name: "Наладка" }).click()
  await drawer.getByRole("button", { name: "Сохранить" }).click()
  await expect(drawer).toHaveCount(0)
  await expect(box.getByText("Причина: Наладка")).toBeVisible()

  await trigger.click()
  await expect(drawer).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(drawer).toHaveCount(0)

  await trigger.click()
  await page.waitForTimeout(500)
  const h = (await drawer.boundingBox())!
  await page.mouse.move(h.x + h.width / 2, h.y + 6)
  await page.mouse.down()
  await page.mouse.move(h.x + h.width / 2, h.y + 60, { steps: 4 })
  await page.mouse.move(h.x + h.width / 2, h.y + h.height * 0.8, { steps: 10 })
  await page.mouse.up()
  await expect(drawer).toHaveCount(0)
})

test("Carousel: кнопки и стрелки", async ({ page }) => {
  await open(page, "light", "examples/layout")
  const c = example(page, "layout/carousel")
  const prev = c.getByRole("button", { name: "Предыдущий слайд" })
  await expect(prev).toBeDisabled()
  await c.getByRole("button", { name: "Следующий слайд" }).click()
  await expect(prev).toBeEnabled()
  await c.getByRole("button", { name: "Следующий слайд" }).focus()
  await page.keyboard.press("ArrowLeft")
  await expect(prev).toBeDisabled()
})

test("Resizable: граница двигается с клавиатуры", async ({ page }) => {
  await open(page, "light", "examples/layout")
  const r = example(page, "layout/resizable")
  const panel = r.locator("[data-slot=resizable-panel]").first()
  const before = (await panel.boundingBox())!.width
  await r.getByRole("separator").focus()
  await page.keyboard.press("ArrowRight")
  await expect.poll(async () => (await panel.boundingBox())!.width).toBeGreaterThan(before + 5)
})

test("Combobox из частей: группы, поиск, пустая группа скрыта, очистка", async ({ page }) => {
  await open(page, "light", "examples/dropdowns")
  const box = example(page, "dropdowns/combobox")
  const input = box.getByRole("combobox", { name: "Оборудование" })
  await input.click()
  await expect(page.locator("[data-slot=combobox-content]").getByRole("option")).toHaveCount(4)
  await input.pressSequentially("робот")
  await expect(page.locator("[data-slot=combobox-content]").getByRole("option")).toHaveCount(2)
  await expect(page.getByText("Прессовый цех")).toBeHidden()
  await page.getByRole("option", { name: "Робот сварки R-2" }).click()
  await expect(input).toHaveValue("Робот сварки R-2")
  await box.getByRole("button", { name: "Очистить" }).click()
  await expect(input).toHaveValue("")

  const team = box.getByRole("combobox", { name: "Бригада" })
  await team.click()
  await page.getByRole("option", { name: "Петров П. П." }).click()
  await expect(box.locator("[data-slot=combobox-chip]")).toHaveCount(2)
  await team.press("Backspace")
  await expect(box.locator("[data-slot=combobox-chip]")).toHaveCount(1)
})

test("ContextMenu: флажок и подменю с вариантами", async ({ page }, info) => {
  desktopOnly(info.project.name)
  await open(page, "light", "examples/dropdowns")
  const area = example(page, "dropdowns/context-menu").getByText("Правый клик по строке")
  await area.click({ button: "right" })
  await expect(page.getByRole("menuitemcheckbox", { name: "Следить" })).toBeChecked()
  await page.getByRole("menuitem", { name: "Приоритет" }).click()
  await page.getByRole("menuitemradio", { name: "Высокий" }).click()
  await area.click({ button: "right" })
  await page.getByRole("menuitem", { name: "Приоритет" }).click()
  await expect(page.getByRole("menuitemradio", { name: "Высокий" })).toBeChecked()
})

test("мобильные: шапка, чипы, нижняя навигация, клавиатура терминала", async ({ page }) => {
  await open(page, "light", "examples/mobile-components")
  const s = example(page, "mobile-components/screen")
  await s.getByRole("button", { name: "Назад" }).click()
  await expect(s.getByText("Нажато «Назад»")).toBeVisible()
  await s.getByRole("radio", { name: /Мои/ }).click()
  await expect(s.getByRole("radio", { name: /Мои/ })).toBeChecked()
  await s.getByRole("button", { name: /События/ }).click()
  await expect(s.locator("[aria-current=page]")).toHaveText("События")
  for (const b of await s.getByRole("navigation").getByRole("button").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44)

  const n = example(page, "mobile-components/numpad")
  for (const d of ["1", "2", "3", "0"]) await n.getByRole("button", { name: d, exact: true }).click()
  await n.getByRole("button", { name: "Стереть" }).click()
  await expect(n.getByText("Введено цифр: 3 из 4")).toBeVisible()
  await n.getByRole("button", { name: "4", exact: true }).click()
  await n.getByRole("button", { name: "Войти" }).click()
  await expect(n.getByText("Вход выполнен")).toBeVisible()
})

test("SortableList: порядок меняется с клавиатуры, объявления по-русски", async ({ page }, info) => {
  desktopOnly(info.project.name)
  await open(page, "light", "examples/widgets")
  const list = example(page, "widgets/list")
  const names = list.locator("li span.font-medium")
  await expect(names).toHaveText(["Резка", "Гибка", "Сварка", "Окраска"])
  const handle = list.getByRole("button", { name: "Переместить: Резка" })
  await handle.focus()
  await page.keyboard.press("Space")
  await expect(page.getByText("Взят элемент «Резка».")).toBeAttached()
  await page.keyboard.press("ArrowDown")
  await page.waitForTimeout(400)
  await page.keyboard.press("Space")
  await expect(names).toHaveText(["Гибка", "Резка", "Сварка", "Окраска"])
  await expect(list.locator("li span.tabular-nums").first()).toHaveText("1")
  await expect(page.getByText("«Резка» перемещён.")).toBeAttached()

  // Esc возвращает на место
  await page.waitForTimeout(400)
  await list.getByRole("button", { name: "Переместить: Окраска" }).focus()
  await page.keyboard.press("Space")
  await page.keyboard.press("ArrowUp")
  await page.waitForTimeout(400)
  await page.keyboard.press("Escape")
  await expect(names).toHaveText(["Гибка", "Резка", "Сварка", "Окраска"])
})

/** Перетащить мышью: from → to с промежуточными шагами. */
async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x + 10, from.y + 10, { steps: 3 })
  await page.mouse.move(to.x, to.y, { steps: 20 })
  await page.waitForTimeout(300)
  await page.mouse.up()
  await page.waitForTimeout(500)
}
const center = (b: { x: number; y: number; width: number; height: number }) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 })

test("WidgetBoard: ручки только в настройке, перенос мышью", async ({ page }, info) => {
  desktopOnly(info.project.name)
  await open(page, "light", "examples/widgets")
  const board = example(page, "widgets/board")
  await board.scrollIntoViewIfNeeded()
  const titles = board.locator("[data-slot=card-title]")
  await expect(board.getByRole("button", { name: /Переместить/ })).toHaveCount(0)
  await board.getByRole("button", { name: "Настроить дашборд" }).click()
  const handles = board.getByRole("button", { name: /Переместить/ })
  await expect(handles).toHaveCount(4)
  await expect(board.locator("[role=button]")).toHaveCount(0) // сам виджет кнопкой не становится
  await drag(page, center((await handles.first().boundingBox())!), center((await handles.nth(1).boundingBox())!))
  await expect(titles).toHaveText(["Простои", "Выпуск за смену", "OEE", "Заявки"])
})

test("KanbanBoard: карточка переходит в пустую колонку и обратно не теряется", async ({ page }, info) => {
  desktopOnly(info.project.name)
  await open(page, "light", "examples/widgets")
  const board = example(page, "widgets/kanban")
  await board.scrollIntoViewIfNeeded()
  const lane = (name: string) => board.getByRole("region", { name })
  const handle = board.getByRole("button", { name: "Переместить: Калибровка" })
  await drag(page, center((await handle.boundingBox())!), center((await lane("Выполнены").boundingBox())!))
  await expect(lane("Выполнены")).toContainText("Калибровка")
  await expect(lane("В работе")).toContainText("Перетащите сюда")
  await expect(board.getByText("Калибровка")).toHaveCount(1)
  await expect(lane("Новые").locator("header")).toContainText("2")
})

test("графики: размер рамки, столбцы, подсказка, таблица, легенда", async ({ page }, info) => {
  const errors = await open(page, "light", "examples/charts")
  await page.waitForTimeout(1500)
  const out = example(page, "charts/output")
  const chart = out.locator("[data-chart]")
  const [box, svg] = [(await chart.boundingBox())!, (await chart.locator("svg.v-charts-surface").first().boundingBox())!]
  expect(Math.abs(svg.width - box.width)).toBeLessThan(2)
  expect(Math.abs(svg.height - 256)).toBeLessThan(2)
  await expect(chart.locator("[data-slot=chart]")).toHaveAttribute("aria-label", "График")
  // подписи осей есть у каждого графика
  for (const [id, x, y] of [["charts/output", "ПнВтСрЧтПт", "0100200300400500"], ["charts/threshold", "8:00", "050100150200"]]) {
    await expect(example(page, id!).locator(".v-charts-x-axis")).toContainText(x!)
    await expect(example(page, id!).locator(".v-charts-y-axis")).toHaveText(y!)
  }
  // план — засечками: по две линии на каждую
  await expect(chart.locator("g[aria-hidden=true] > line")).toHaveCount(10)
  await expect(chart.locator("[data-slot=chart-legend-content]")).toContainText("Факт")
  if (info.project.name === "desktop") {
    await chart.scrollIntoViewIfNeeded()
    const b = (await chart.boundingBox())!
    await page.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.5)
    await page.mouse.move(b.x + b.width * 0.52, b.y + b.height * 0.5)
    await expect(chart.locator("[data-slot=chart-tooltip-content]")).toContainText("455 шт")
    await expect(chart.locator("[data-slot=chart-tooltip-content]")).toContainText("Ср")
  }
  await out.getByRole("button", { name: "Таблица" }).click()
  await expect(out.getByRole("cell", { name: "455" })).toBeVisible()
  expect(errors, errors.join("\n")).toEqual([])
})

test("InteractiveLegend: скрывает серию", async ({ page }) => {
  const errors = await open(page, "light", "examples/analytics")
  await page.waitForTimeout(1000)
  const legend = example(page, "analytics/legend")
  await expect(legend.locator(".v-charts-y-axis")).toHaveText("60708090")
  const lines = legend.locator("path.v-charts-line-curve, .v-charts-line path")
  const before = await lines.count()
  expect(before).toBeGreaterThanOrEqual(3)
  await legend.getByRole("button", { name: "Линия 2" }).click()
  await expect(legend.getByRole("button", { name: "Линия 2" })).toHaveAttribute("aria-pressed", "false")
  await expect.poll(() => lines.count()).toBeLessThan(before)
  expect(errors, errors.join("\n")).toEqual([])
})
