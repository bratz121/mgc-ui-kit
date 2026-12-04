import { expect, test, type Page } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/*
 * DataTable: серверный режим и виртуальная прокрутка — одинаково в React, Vue 3 и Vue 2.
 * Примеры — страница «Таблицы»: «сервер» на 2 400 заявок с задержкой 0,45 с и журнал на 5 000 событий.
 * Поведение режимов (запрос, первая страница, окно строк) — в table-core.ts, его юнит-тесты — tests/unit/table-core.test.ts;
 * здесь — что React и Vue его правильно подключили.
 */
const FRAMEWORKS = ["react", "vue3", "vue2"] as const

async function openTables(page: Page, framework: (typeof FRAMEWORKS)[number]) {
  await page.addInitScript((f) => localStorage.setItem("mgc-ui-framework", f), framework)
  await openPage(page, "tables")
}

/** Пример серверной таблицы: блок с таблицей и строкой последнего запроса под ней. */
const serverBox = (page: Page) => page.getByLabel("Последний запрос к серверу").locator("xpath=..")
const lastQuery = async (page: Page) => JSON.parse((await page.getByLabel("Последний запрос к серверу").textContent()) ?? "{}")
/** Сколько запросов таблица отменила: пример считает сработавшие AbortSignal. */
const abortedCount = async (page: Page) => Number(await page.getByLabel("Последний запрос к серверу").getAttribute("data-aborted"))
const journal = (page: Page) => page.getByRole("region", { name: "Журнал событий линии" })

for (const framework of FRAMEWORKS) {
  test.describe(`DataTable · ${framework}`, () => {
    test("серверный режим: листание, поиск с первой страницы, устаревший ответ не затирает новый", async ({ page }, info) => {
      test.skip(info.project.name !== "desktop", "поведение одно — проверяем на десктопе")
      const errors = collectErrors(page)
      await openTables(page, framework)
      const box = serverBox(page)
      await box.scrollIntoViewIfNeeded()
      await expect(box.getByText(/^1–10 из 2\s400$/)).toBeVisible({ timeout: 10_000 })
      expect(await lastQuery(page)).toMatchObject({ pageIndex: 0, pageSize: 10, search: "" })
      const first = box.locator("tbody tr").first()
      await expect(first).toContainText("ЗН-2026-02400")

      // два клика подряд: таблица отменяет запрос «стр. 2», его ответ не затрёт «стр. 3»
      const abortedBefore = await abortedCount(page)
      const next = box.getByRole("button", { name: "Следующая страница" })
      // клики — внутри страницы подряд: через Playwright под нагрузкой второй мог прийти уже после ответа на первый
      await next.evaluate(async (b: HTMLElement) => {
        b.click()
        await new Promise((r) => setTimeout(r, 50))
        b.click()
      })
      await expect.poll(() => abortedCount(page)).toBeGreaterThan(abortedBefore)
      await expect(box.locator("[aria-busy]")).toHaveCount(0)
      await expect(box.getByText(/^21–30 из 2\s400$/)).toBeVisible()
      await expect(first).toContainText("ЗН-2026-02380")
      expect((await lastQuery(page)).pageIndex).toBe(2)

      // поиск: запрос уходит после паузы и сразу с первой страницы
      await box.getByRole("textbox").first().fill("ЗН-2026-01")
      await expect.poll(async () => (await lastQuery(page)).search).toBe("ЗН-2026-01")
      expect((await lastQuery(page)).pageIndex).toBe(0)
      await expect(box.getByText(/^1–10 из 1\s000$/)).toBeVisible()
      expect(errors).toEqual([])
    })

    test("виртуальная прокрутка: в DOM — только видимые строки, прокрутка до конца, поиск по всем", async ({ page }, info) => {
      test.skip(info.project.name !== "desktop", "на телефоне — карточки порциями, отдельный тест")
      const errors = collectErrors(page)
      await openTables(page, framework)
      const region = journal(page)
      await region.scrollIntoViewIfNeeded()
      const table = region.locator("table")
      await expect(table).toHaveAttribute("aria-rowcount", "5001")
      expect(await table.locator("tbody tr[data-row]").count()).toBeLessThan(60)
      await expect(page.getByText(/^Строк: 5\s000$/)).toBeVisible()

      await region.evaluate((el) => el.scrollTo(0, el.scrollHeight))
      await expect(table.locator("tbody tr[data-row]").last().locator("td").first()).toHaveText("1")
      await expect(table.locator("tbody tr[data-row]").last()).toHaveAttribute("aria-rowindex", "5001")

      await region.locator("xpath=ancestor::*[@data-slot='data-table' or contains(@class,'@container/dt')][1]").getByRole("textbox").first().fill("Авария")
      await expect(page.getByText(/^Строк: 833$/)).toBeVisible()
      await expect(table).toHaveAttribute("aria-rowcount", "834")
      // прокрутка была в конце, строк стало меньше — видны последние строки выборки, а не пустота
      await expect(table.locator("tbody tr[data-row]").last()).toHaveAttribute("aria-rowindex", "834")
      expect(errors).toEqual([])
    })

    test("виртуальная прокрутка на телефоне: карточки порциями по 50", async ({ page }, info) => {
      test.skip(info.project.name !== "mobile", "карточки — на узком экране")
      await openTables(page, framework)
      const list = page.getByRole("list", { name: "Журнал событий линии" })
      await list.scrollIntoViewIfNeeded()
      await expect(list.getByRole("listitem")).toHaveCount(50)
      await page.getByRole("button", { name: "Показать ещё 50" }).click()
      await expect(list.getByRole("listitem")).toHaveCount(100)
    })
  })
}
