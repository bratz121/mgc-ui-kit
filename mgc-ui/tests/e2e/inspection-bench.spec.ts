import { readFile } from "node:fs/promises"

import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

test.use({ actionTimeout: 8_000 })

test("каталог: полный счётчик, подгрузка, поиск, копирование импорта и переход к примеру", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await openPage(page, "component-catalog")
  const list = page.getByRole("list", { name: "Экспорты компонентов" })
  await expect(list.getByRole("listitem")).toHaveCount(36)
  await page.getByRole("button", { name: "Показать ещё" }).click()
  await expect(list.getByRole("listitem")).toHaveCount(72)
  await page.getByRole("combobox", { name: "Раздел компонентов" }).selectOption("platform")
  await expect(list).toContainText("Logo")
  await expect(list).not.toContainText("VirtualResults")
  await page.getByRole("combobox", { name: "Раздел компонентов" }).selectOption("")
  await page.getByRole("textbox", { name: "Поиск компонента" }).fill("MeasurementGauge")
  await expect(list.getByRole("listitem")).toHaveCount(1)
  await list.getByRole("button", { name: "Копировать импорт: MeasurementGauge из @mgc/ui" }).click()
  await expect(list.getByText("Скопировано")).toBeAttached()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('import { MeasurementGauge } from "@mgc/ui"')
  await list.getByRole("link", { name: "Пример: MeasurementGauge" }).click()
  await expect(page.getByRole("heading", { name: "Стенд диагностики", level: 1 })).toBeVisible()
})

test("CSV: разбор локального файла, кавычки, назначение полей и загрузка результата", async ({ page }) => {
  await openPage(page, "inspection-bench")
  const region = page.getByRole("region", { name: "Импорт CSV" })
  await region.getByRole("textbox", { name: "Текст CSV" }).fill('Код;Описание\nПР-114;"Не закрыта кавычка')
  await expect(region.getByText("Закройте кавычки в последней записи.")).toBeVisible()
  await expect(region.getByRole("button", { name: "Принять данные" })).toBeDisabled()
  await region.getByLabel("Файл для импорта").setInputFiles({
    name: "смена.csv", mimeType: "text/csv", buffer: Buffer.from('Код;Описание;Давление\r\nПР-114;"Пресс; линия №1";6,1\r\nКО-03;"Камера ""Окраска""";7,4'),
  })
  const preview = region.getByRole("table", { name: "Предпросмотр CSV" })
  await expect(preview.getByRole("cell", { name: "Пресс; линия №1" })).toBeVisible()
  await expect(preview.getByRole("cell", { name: 'Камера "Окраска"' })).toBeVisible()
  await region.getByRole("button", { name: "Принять данные" }).click()
  const mapping = page.getByRole("group", { name: "Сопоставление полей" })
  await mapping.getByRole("combobox", { name: "Колонка для поля «Код»" }).selectOption("Код")
  await mapping.getByRole("combobox", { name: "Колонка для поля «Наименование»" }).selectOption("Описание")
  await expect(mapping).toContainText("Сопоставлено обязательных: 2 из 2")
  const downloading = page.waitForEvent("download")
  await page.getByRole("button", { name: "Скачать CSV" }).click()
  const download = await downloading
  expect(download.suggestedFilename()).toBe("осмотр-смены.csv")
  expect(await readFile(await download.path(), "utf8")).toContain('"ПР-114";"Пресс; линия №1"')
})

test("инспекторы: diff, поиск по JSON, раскрытие таблицы и виртуализация", async ({ page }) => {
  await openPage(page, "inspection-bench")
  const diff = page.getByRole("region", { name: "Сравнение текста" })
  await expect(diff).toContainText("Добавлено: 3")
  await expect(diff).toContainText("target-min: 5")
  await page.getByRole("button", { name: "Только изменения строк" }).click()
  await expect(diff).not.toContainText("target-min: 5")
  const json = page.getByRole("region", { name: "Структура JSON" })
  await json.getByRole("button", { name: "Развернуть $.equipment", exact: true }).click()
  await expect(json.getByText("pressure", { exact: true })).toBeVisible()
  await json.getByRole("textbox", { name: "Поиск по пути JSON" }).fill("equipment.pressure")
  await expect(json.getByRole("listitem")).toHaveCount(1)
  await expect(json.getByText("$.equipment.pressure", { exact: true })).toBeVisible()
  const tree = page.getByRole("table", { name: "Иерархическая таблица" })
  await tree.getByRole("button", { name: "Участок сборки" }).click()
  await expect(tree.getByRole("rowheader", { name: "Пресс ПР-114" })).toBeVisible()
  const archive = page.getByRole("region", { name: "Архив осмотров" })
  const rows = archive.getByRole("listitem")
  await expect(archive).toContainText(/Записей: 8\s000/)
  expect(await rows.count()).toBeLessThan(20)
  await archive.locator('div[tabindex="0"]').evaluate((el) => { el.scrollTop = 4000 })
  await expect(rows.getByText("ЗН-4001", { exact: true })).toHaveCount(0)
  await page.getByRole("textbox", { name: "Поиск в архиве осмотров" }).fill("ЗН-11999")
  await expect(rows).toHaveCount(1)
  await expect(rows).toContainText("ЗН-11999")
})

test("сравнение и передача смены: клавиатура, порог, просрочка и блокировки", async ({ page }) => {
  await openPage(page, "inspection-bench")
  const slider = page.getByRole("slider", { name: "Положение разделителя" })
  await slider.press("End")
  await expect(slider).toHaveValue("100")
  const meter = page.getByRole("meter", { name: "Давление гидросистемы" })
  await expect(meter).toHaveAttribute("aria-valuenow", "6.1")
  await page.getByRole("button", { name: "Подставить 7,4 бар" }).click()
  await expect(meter).toHaveAttribute("aria-valuetext", "7,4 бар, вне целевого диапазона")
  const timer = page.getByRole("timer", { name: "Срок реакции" })
  await expect(timer).toContainText("00:01:30")
  await page.getByRole("button", { name: "Перемотать минуту" }).click({ clickCount: 2 })
  await expect(timer).toContainText("Просрочено")
  const review = page.getByRole("button", { name: "Завершить: Проверить протокол" })
  await expect(review).toBeDisabled()
  await page.getByRole("button", { name: "Завершить: Снять показания" }).click()
  await expect(review).toBeEnabled()
  const accept = page.getByRole("button", { name: "Принять смену" })
  await expect(accept).toBeDisabled()
  await page.getByRole("checkbox", { name: "Журнал смены просмотрен" }).check()
  await page.getByRole("checkbox", { name: "Протокол передан" }).check()
  await accept.click()
  await expect(page.getByText("Смена принята.")).toBeVisible()
})

for (const theme of ["light", "dark"] as const) {
  test(`каталог и стенд · ${theme}: контраст, роли и ширина`, async ({ page }) => {
    const errors = collectErrors(page)
    for (const id of ["component-catalog", "inspection-bench"]) {
      await openPage(page, id, theme)
      await page.addStyleTag({ content: "section[data-toc]{content-visibility:visible!important}" })
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
      const scan = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).exclude("[disabled], [aria-disabled='true']").analyze()
      expect(scan.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`)).toEqual([])
    }
    expect(errors).toEqual([])
  })
}
