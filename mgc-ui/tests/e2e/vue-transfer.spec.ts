import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"
import { collectErrors, waitForVue } from "./helpers"

type Framework = "vue3" | "vue2"
const pages = {
  "workflow-selection": ["selection"],
  "workflow-records": ["fields", "record"],
  "interface-lab": ["register", "operations", "fields"],
  "inspection-bench": ["exchange", "views", "handoff"],
  "form-studio": ["acceptance", "schedule", "documents", "annotations"],
  "dispatch-desk": ["monitor"],
  "statistics-bench": ["quality"],
} as const
type Route = keyof typeof pages
const example = (page: Page, route: Route, name: string) => page.locator(`[data-vue-example="${route}/${name}"]`)
async function open(page: Page, framework: Framework, route: Route, theme = "light") {
  await page.addInitScript(({ framework, theme }) => {
    localStorage.setItem("mgc-ui-framework", framework)
    localStorage.setItem("mgc-ui-theme", new URLSearchParams(location.search).get("theme") === "dark" ? "dark" : theme)
    localStorage.setItem("mgc-ui-module", "platform")
  }, { framework, theme })
  await page.goto("/#" + route)
  await waitForVue(page)
  await expect(page.getByText("компоненты — из", { exact: false })).toBeVisible()
}
test.use({ actionTimeout: 7_000 })

for (const framework of ["vue3", "vue2"] as const) {
  test.describe(framework, () => {
    test("семь разделов: все пятнадцать примеров запускаются на выбранной Vue", async ({ page }) => {
      const errors = collectErrors(page)
      let first = true
      for (const [route, ids] of Object.entries(pages) as [Route, readonly string[]][]) {
        if (first) { await open(page, framework, route); first = false }
        else await page.goto("/#" + route)
        await waitForVue(page)
        for (const id of ids) {
          await expect(example(page, route, id).locator("button, input, figure, table").first()).toBeAttached({ timeout: 15_000 })
        }
        await expect(page.locator("main").last()).not.toContainText("Пример не запустился")
      }
      expect(errors).toEqual([])
    })

    test("отбор: v-model поиска, фильтры, чек-лист и слот массового назначения", async ({ page }) => {
      await open(page, framework, "workflow-selection")
      const search = page.getByRole("textbox", { name: "Поиск оборудования" }).first()
      await search.fill("насос")
      await expect(page.getByRole("button", { name: "Очистить поиск" }).first()).toBeVisible()
      const save = page.getByRole("button", { name: "Назначить обслуживание" })
      await expect(save).toBeDisabled()
      await page.getByRole("checkbox", { name: "Сверить номера" }).click()
      await page.getByRole("checkbox", { name: "Уведомить смену" }).click()
      await save.click()
      await expect(page.getByText("Назначено активов: 1")).toBeVisible()
    })

    test("стенд диагностики: файл CSV, сопоставление, экспорт, раскрытие и приёмка смены", async ({ page }) => {
      await open(page, framework, "inspection-bench")
      const csv = example(page, "inspection-bench", "exchange")
      await csv.getByRole("combobox", { name: "Разделитель CSV" }).selectOption(",")
      await csv.getByRole("textbox", { name: "Текст CSV" }).fill("Оборудование,Замер\nШлюз,184")
      await csv.getByRole("button", { name: "Принять данные" }).click()
      await expect(csv.getByText("Принято строк: 1")).toBeVisible()
      await csv.getByRole("combobox", { name: /Колонка для поля «Актив»/ }).selectOption("Оборудование")
      await csv.getByRole("combobox", { name: /Колонка для поля «Показание»/ }).selectOption("Замер")
      const downloaded = page.waitForEvent("download")
      await csv.getByRole("button", { name: "Скачать CSV" }).click()
      expect((await downloaded).suggestedFilename()).toBe("замеры.csv")
      const tree = page.getByRole("region", { name: "Иерархическая таблица" })
      await tree.getByRole("button", { name: "Линия А" }).click()
      await expect(tree.getByRole("rowheader", { name: "Шлюз Юг" })).toBeVisible()
      const handoff = page.getByRole("region", { name: "Передача смены" })
      const accept = handoff.getByRole("button", { name: "Принять смену" })
      await expect(accept).toBeDisabled()
      await handoff.getByRole("checkbox", { name: "Проверить блокировку" }).click()
      await handoff.getByRole("checkbox", { name: "Сверить показания" }).click()
      await accept.click()
      await expect(handoff.getByRole("status")).toHaveText("Смена принята.")
    })

    test("приёмка: маска, сканер, валидация слота и подпись", async ({ page }, testInfo) => {
      await open(page, framework, "form-studio")
      const wizard = page.getByRole("region", { name: "Приёмка оборудования" })
      await wizard.getByRole("button", { name: "Далее" }).click()
      await expect(wizard.getByRole("alert")).toContainText("Заполните все шесть цифр")
      const number = wizard.getByRole("textbox", { name: "Номер заявки" })
      await number.fill("240482")
      await expect(number).toHaveValue("24-0482")
      await number.evaluate((el) => (el as HTMLInputElement).setSelectionRange(3, 3))
      await number.press("Backspace")
      await expect(number).toHaveValue("20-482")
      await number.fill("240482")
      const barcode = wizard.getByRole("textbox", { name: "Код оборудования" })
      await barcode.fill("не код")
      await barcode.press("Enter")
      await expect(barcode).toHaveAttribute("aria-invalid", "true")
      await barcode.fill("ПР-114")
      await barcode.press("Enter")
      await expect(wizard).toContainText("Принят: ПР-114")
      await wizard.getByRole("button", { name: "Далее" }).click()
      await expect(wizard.getByRole("heading", { name: "Подпись сотрудника" })).toBeFocused()
      const pad = wizard.getByRole("img", { name: "Область рукописной подписи" })
      if (testInfo.project.name === "mobile") await pad.tap({ position: { x: 50, y: 40 } })
      else await pad.click({ position: { x: 50, y: 40 } })
      await expect(wizard.getByText("Штрихов: 1")).toBeVisible()
      await wizard.getByRole("button", { name: "Убрать последний штрих" }).click()
      await expect(wizard.getByText("Подпись пока пустая.")).toBeVisible()
      await wizard.getByRole("textbox", { name: "Или введите имя" }).fill("Тестовый оператор")
      await wizard.getByRole("button", { name: "Далее" }).click()
      await expect(wizard).toContainText("Тестовый оператор")
      await wizard.getByRole("button", { name: "Завершить" }).click()
      await expect(page.getByText("Приёмка сохранена в демо.")).toBeVisible()
    })

    test("формы: пересечения и история; листы, цвет, очереди и порядок полей", async ({ page }) => {
      await open(page, framework, "form-studio")
      const schedule = example(page, "form-studio", "schedule")
      await expect(schedule).toContainText("FREQ=WEEKLY;INTERVAL=1;BYDAY=TU,TH")
      await schedule.getByLabel("Начало окна 2").fill("08:30")
      await expect(schedule.getByText("Интервал пересекается с другим.")).toHaveCount(2)
      await expect(schedule.getByRole("button", { name: "Зафиксировать план" })).toBeDisabled()
      await schedule.getByRole("button", { name: "Отменить правку" }).click()
      await expect(schedule.getByRole("button", { name: "Зафиксировать план" })).toBeEnabled()
      await schedule.getByRole("button", { name: "Вернуть правку" }).click()
      await expect(schedule.getByRole("button", { name: "Зафиксировать план" })).toBeDisabled()
      const documents = example(page, "form-studio", "documents")
      await documents.getByRole("button", { name: "Следующая страница" }).click()
      await expect(documents.getByRole("region", { name: "Страница: Карта контроля" })).toContainText("затяжку крепежа")
      await documents.getByRole("button", { name: "Увеличить масштаб" }).click()
      await expect(documents.getByRole("button", { name: "Сбросить масштаб: 125%" })).toBeVisible()
      await expect(documents.getByRole("progressbar", { name: "Загрузка: Показания прибора.csv" })).toHaveAttribute("aria-valuenow", "45")
      await documents.getByRole("button", { name: "Приостановить: Показания прибора.csv" }).click()
      await expect(documents.getByRole("button", { name: "Продолжить: Показания прибора.csv" })).toBeVisible()
      const annotations = example(page, "form-studio", "annotations")
      await annotations.getByRole("button", { name: "Добавить в центре" }).click()
      await expect(annotations.getByRole("list", { name: "Список отметок" }).getByRole("listitem")).toHaveCount(3)
      await annotations.getByRole("button", { name: "Охра" }).click()
      await expect(annotations.getByRole("button", { name: "Охра" })).toHaveAttribute("aria-pressed", "true")
      const fields = annotations.getByRole("group", { name: "Работы по схеме" })
      await fields.getByRole("button", { name: "Добавить позицию" }).click()
      await fields.getByRole("textbox", { name: "Работа 2" }).fill("Сверить шкалу")
      await fields.getByRole("button", { name: "Поднять позицию 2" }).click()
      await expect(fields.getByRole("textbox", { name: "Работа 1" })).toHaveValue("Сверить шкалу")
    })

    test("диспетчер: уведомления, пауза, журнал, выбор ресурса и порог", async ({ page }) => {
      await open(page, framework, "dispatch-desk")
      const desk = example(page, "dispatch-desk", "monitor")
      const alarms = desk.getByRole("region", { name: "Тревоги" })
      await alarms.getByRole("combobox", { name: "Приоритет тревог" }).selectOption("critical")
      await alarms.getByRole("button", { name: "Принять: Шлюз не отвечает" }).click()
      await alarms.getByRole("button", { name: "Закрыть: Шлюз не отвечает" }).click()
      await expect(alarms).toContainText("Подходящих тревог нет")
      const feed = desk.getByRole("region", { name: "Лента событий (UTC)" })
      await feed.getByRole("button", { name: "Остановить ленту" }).click()
      await desk.getByRole("button", { name: "Симулировать замер" }).click()
      await expect(feed.getByRole("status")).toHaveText("Пауза · новых: 1")
      await expect(feed).not.toContainText("Новый замер: 208 мс")
      await feed.getByRole("button", { name: "Возобновить ленту" }).click()
      await expect(feed).toContainText("Новый замер: 208 мс")
      await desk.getByRole("button", { name: "Зафиксировать время" }).click()
      await desk.getByRole("button", { name: "Симулировать замер" }).click()
      await expect(feed).not.toContainText("Новый замер: 114 мс")
      await desk.getByRole("button", { name: "Вернуться к текущему" }).click()
      await expect(feed).toContainText("Новый замер: 114 мс")
      const log = desk.getByRole("region", { name: "Диагностический журнал" })
      await log.getByRole("searchbox").fill("OPERATOR_ACTION")
      await expect(log.getByRole("listitem")).toHaveCount(2)
      await desk.getByRole("region", { name: "Топология контура" }).getByRole("button", { name: /Шлюз Юг/ }).click()
      await expect(desk.getByRole("region", { name: "Доступность: Шлюз Юг" })).toContainText("нет данных")
      await expect(desk.getByRole("region", { name: "Проверка порога: Шлюз Юг" })).toContainText("Нет измерения")
      await desk.getByRole("region", { name: "Состояние узлов" }).getByRole("button", { name: /Линия А/ }).click()
      const threshold = desk.getByRole("region", { name: "Проверка порога: Линия А" })
      await threshold.getByRole("spinbutton", { name: "Порог (мс)" }).fill("100")
      await expect(threshold.getByRole("status")).toContainText("условие выполнено")
    })

    test("статистика: числа обновляются, таблицы и пропуски доступны", async ({ page }) => {
      await open(page, framework, "statistics-bench")
      const stats = example(page, "statistics-bench", "quality")
      await expect(stats.getByRole("figure")).toHaveCount(6)
      const histogram = stats.getByRole("figure", { name: /Распределение размеров/ })
      await histogram.getByText("Данные графика", { exact: true }).click()
      await expect(histogram.getByRole("row")).toHaveCount(7)
      await stats.getByRole("slider", { name: /Интервалы/ }).press("End")
      await expect(histogram.getByRole("row")).toHaveCount(13)
      const waterfall = stats.getByRole("figure", { name: /Изменение выпуска/ })
      await expect(waterfall).toContainText("итог: 114")
      await stats.getByRole("button", { name: "Вечерняя смена" }).click()
      await expect(waterfall).toContainText("итог: 99")
      const control = stats.getByRole("figure", { name: /Стабильность процесса/ })
      await stats.getByRole("spinbutton", { name: /Верхняя граница/ }).fill("46")
      await expect(control).toContainText("вне границ: 2 из 20")
      const heatmap = stats.getByRole("figure", { name: /Замечания по дням/ })
      await heatmap.getByText("Данные графика", { exact: true }).click()
      await expect(heatmap.getByRole("cell", { name: "Нет данных" })).toHaveCount(3)
      await expect(heatmap.getByRole("cell", { name: "0", exact: true }).first()).toBeVisible()
    })

    for (const [route, target] of [["dispatch-desk", "monitor"], ["statistics-bench", "quality"]] as const) {
      test(`${route}: axe и отсутствие горизонтальной прокрутки в обеих темах`, async ({ page }) => {
        const errors = collectErrors(page)
        for (const theme of ["light", "dark"]) {
          if (theme === "light") await open(page, framework, route, theme)
          else {
            // Новый запрос: hash-only переход не применяет init script.
            await page.goto("/?theme=dark#" + route)
            await waitForVue(page)
          }
          const host = example(page, route, target)
          await expect(host.getByRole("button").first()).toBeVisible()
          await page.addStyleTag({ content: "section[data-toc]{content-visibility:visible!important}" })
          expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
          const scan = await new AxeBuilder({ page }).include(`[data-vue-example="${route}/${target}"]`).exclude("[disabled], [aria-disabled='true']")
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()
          expect(scan.violations.map((item) => [item.id, item.nodes.map((node) => node.target)])).toEqual([])
        }
        expect(errors).toEqual([])
      })
    }
  })
}
