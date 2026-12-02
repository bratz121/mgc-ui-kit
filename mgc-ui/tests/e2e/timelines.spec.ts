import { expect, test, type Page } from "@playwright/test"

import { buildGantt, formatSpan, hourTicks, placeSegments, resolveSteps } from "../../src/components/mgc/time-scale"
import { collectErrors, openPage } from "./helpers"

/* Таймлайны: расчёты и одинаковое поведение в React, Vue 3 и Vue 2. */

test.describe("расчёты", () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "достаточно одного прогона"))
  const at = (t: string) => `2026-11-30T${t}:00`

  test("отрезки: обрезка по шкале, незакрытый до now, порядок, пустые и вне шкалы", () => {
    const row = {
      id: "r",
      label: "Линия",
      segments: [
        { id: "open", state: "stop", start: at("11:00") },
        { id: "cut", state: "work", start: at("07:00"), end: at("09:00") },
        { id: "zero", state: "work", start: at("10:00"), end: at("10:00") },
        { id: "out", state: "work", start: at("13:00"), end: at("14:00") },
      ],
    }
    const s = placeSegments(row, { work: { label: "Работа" }, stop: { label: "Авария" } }, at("08:00"), at("12:00"), at("11:30"))
    expect(s.map((x) => x.id)).toEqual(["cut", "open"])
    expect(s[0]).toMatchObject({ left: 0, width: 25, range: "07:00–09:00", duration: "2 ч" })
    expect(s[1]).toMatchObject({ left: 75, width: 12.5, range: "с 11:00, ещё идёт", duration: "30 мин" })
    // шкала без длины не ломает страницу
    expect(placeSegments(row, {}, at("12:00"), at("12:00"))).toEqual([])
    expect(hourTicks(at("12:00"), at("12:00"), 72)).toEqual([])
  })

  test("смена через полночь, шаг подписей и длительность", () => {
    const ticks = hourTicks("2026-11-30T20:00:00", "2026-12-01T08:00:00", 30)
    expect(ticks.map((t) => t.label)).toEqual(["20:00", "22:00", "00:00", "02:00", "04:00", "06:00", "08:00"])
    expect(formatSpan(20_000)).toBe("< 1 мин")
    expect(formatSpan(59.6 * 60_000)).toBe("1 ч")
    expect(formatSpan(74 * 60_000)).toBe("1 ч 14 мин")
  })

  test("этапы: по положению, свой статус, завершённый и неизвестный этап", () => {
    const steps = [{ id: "a", title: "A" }, { id: "b", title: "B", status: "skipped" as const }, { id: "c", title: "C" }, { id: "d", title: "D" }]
    expect(resolveSteps(steps, "c").map((s) => s.status)).toEqual(["done", "skipped", "current", "upcoming"])
    expect(resolveSteps(steps, "c", true).map((s) => s.status)).toEqual(["done", "skipped", "done", "done"])
    expect(resolveSteps(steps, "нет").map((s) => s.status)).toEqual(["upcoming", "skipped", "upcoming", "upcoming"])
  })

  test("график: последний день включён, просрочка, веха, края шкалы", () => {
    const tasks = [
      { id: "1", title: "Срок сегодня", start: "2026-11-30", end: "2026-11-30", progress: 50 },
      { id: "2", title: "Просрочена", start: "2026-11-23", end: "2026-11-27", progress: 70 },
      { id: "3", title: "Готова", start: "2026-11-23", end: "2026-11-27", progress: 100 },
      { id: "4", title: "Веха", start: "2026-12-06" },
    ]
    const { columns, groups, width } = buildGantt(tasks, "week", "2026-11-30")
    expect(columns.map((c) => c.label)).toEqual(["23.11", "30.11"])
    expect(width).toBe(144)
    const rows = groups[0].rows
    expect(rows.map((r) => [r.late, r.tone])).toEqual([[0, "neutral"], [3, "warning"], [0, "success"], [0, "neutral"]])
    expect(rows[0].left).toBeCloseTo(50)
    expect(rows[0].width).toBeCloseTo(100 / 14)
    expect(rows[3].milestone).toBe(true)
    expect(buildGantt(tasks, "month").columns.map((c) => c.label)).toEqual(["нояб. 26", "дек. 26"])
    // задача целиком вне выбранного периода не рисуется
    expect(buildGantt(tasks, "day", undefined, "2026-12-01", "2026-12-03").groups[0].rows.map((r) => r.visible)).toEqual([false, false, false, false])
    expect(buildGantt([], "day", "2026-11-30").columns).toHaveLength(1)
  })
})

async function openIn(page: Page, framework: string, theme: "light" | "dark" = "light") {
  await page.addInitScript((f) => localStorage.setItem("mgc-ui-framework", f), framework)
  await openPage(page, "timelines", theme)
  await page.locator("main [data-slot=gantt]").waitFor()
}

for (const framework of ["react", "vue3", "vue2"]) {
  test(`${framework}: история — вложенные списки, текущее событие`, async ({ page }) => {
    const errors = collectErrors(page)
    await openIn(page, framework)
    const list = page.locator("main [data-slot=timeline]")
    await expect(list.getByRole("listitem").filter({ hasText: "Ремонт начат" }).last()).toHaveAttribute("aria-current", "step")
    // список содержит только li: обёрток между ol и li нет
    expect(await list.evaluate((el) => [el, ...el.querySelectorAll("ol")].every((ol) => [...ol.children].every((c) => c.tagName === "LI")))).toBe(true)
    expect(errors).toEqual([])
  })

  test(`${framework}: этапы — статусы, клик по пройденному, будущий не нажимается, раскладка`, async ({ page }, info) => {
    await openIn(page, framework)
    const steps = page.getByRole("list", { name: "Этапы запроса" })
    await expect(steps.getByRole("listitem")).toHaveCount(5)
    await expect(steps.locator("[aria-current=step]")).toContainText("Согласование")
    await steps.getByRole("button", { name: /Оценка ?, есть замечания/ }).click()
    await expect(page.getByText("Открыт этап: Оценка")).toBeVisible()
    await expect(steps.getByRole("button", { name: /Внедрение/ })).toHaveCount(0)
    const [a, b] = await steps.getByRole("listitem").evaluateAll((els) => els.slice(0, 2).map((e) => e.getBoundingClientRect().top))
    if (info.project.name === "desktop") expect(Math.abs(a - b)).toBeLessThan(1)
    else expect(b).toBeGreaterThan(a)
  })

  test(`${framework}: лента — одна остановка Tab, стрелки, подробности, клик`, async ({ page }) => {
    await openIn(page, framework)
    const tl = page.getByRole("group", { name: "Смена 30.11.2026" })
    const line = tl.getByRole("group", { name: "Линия сборки №1" })
    const details = tl.locator("[data-slot=state-timeline-details]")
    await expect(line.getByRole("button")).toHaveCount(6)
    await expect(line.locator("button[tabindex='0']")).toHaveCount(1)
    await line.getByRole("button").first().focus()
    await expect(details).toContainText("08:00–09:40")
    await page.keyboard.press("ArrowRight")
    await expect(details).toContainText("Переналадка на ГМ-41")
    await page.keyboard.press("End")
    await expect(details).toContainText("с 14:18, ещё идёт")
    await expect(details).toContainText("24 мин")
    await expect(line.locator("button[tabindex='0']")).toHaveAttribute("aria-label", /Нет комплектующих/)
    await line.getByRole("button", { name: /Авария/ }).click()
    await expect(page.getByText("Открыт отрезок: Течь гидравлики, пресс ПР-114")).toBeVisible()
    // «Модель» не в обозначениях: её подписи — на самих отрезках
    await expect(tl.getByRole("list", { name: "Обозначения" }).getByRole("listitem")).toHaveText(["Работа", "Авария", "Наладка", "Нет комплектующих"])
  })

  test(`${framework}: лента на телефоне прокручена к текущему времени, кнопки листают`, async ({ page }, info) => {
    test.skip(info.project.name === "desktop", "на широком экране лента помещается")
    await openIn(page, framework)
    const region = page.getByRole("region", { name: /шкала времени/ })
    const left = () => region.evaluate((el) => el.scrollLeft)
    await expect.poll(left).toBeGreaterThan(100)
    const before = await left()
    await page.getByRole("button", { name: "На час назад" }).click()
    await expect.poll(left).toBeLessThan(before)
    await page.getByRole("button", { name: "Сейчас", exact: true }).click()
    await expect.poll(async () => Math.abs((await left()) - before)).toBeLessThan(2)
  })

  test(`${framework}: график — просрочка, веха, масштаб, клик, закреплённая колонка`, async ({ page }) => {
    await openIn(page, framework)
    const gantt = page.getByRole("region", { name: "План запуска линии" })
    await expect(gantt.getByRole("listitem").filter({ hasText: "Закупка" })).toContainText("просрочено на 3 дн.")
    await expect(gantt.locator("[data-slot=gantt-bar]")).toHaveCount(4)
    await expect(gantt.locator("[data-slot=gantt-milestone]")).toHaveCount(1)
    await gantt.getByRole("button", { name: "Монтаж оснастки" }).click()
    await expect(page.getByText("Открыта задача: Монтаж оснастки")).toBeVisible()
    await page.getByRole("radio", { name: "Дни" }).or(page.getByRole("button", { name: "Дни", exact: true })).first().click()
    await expect(gantt.getByText("02.11", { exact: true })).toBeAttached()
    const title = gantt.getByRole("button", { name: "Монтаж оснастки" })
    const x = (await title.boundingBox())!.x
    await gantt.evaluate((el) => { el.scrollLeft = 400 })
    expect(Math.abs((await title.boundingBox())!.x - x)).toBeLessThan(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
  })
}
