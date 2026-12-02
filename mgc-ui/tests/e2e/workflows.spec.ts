import { readFile } from "node:fs/promises"

import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

test("поиск, очистка и активные фильтры реально меняют выдачу", async ({ page }) => {
  await openPage(page, "workflow-selection")
  const search = page.getByRole("textbox", { name: "Поиск оборудования" })
  const results = page.getByRole("list", { name: "Результаты поиска" })
  await expect(results.getByRole("listitem")).toHaveCount(2)
  await search.fill("робот")
  await expect(results).toContainText("Ничего не найдено")
  await page.getByRole("button", { name: /Убрать фильтр «Смена/ }).click()
  await expect(results).toContainText("Робот РС-07")
  await expect(results.getByRole("listitem")).toHaveCount(1)
  await page.getByRole("button", { name: "Очистить поиск", exact: true }).click()
  await expect(search).toBeFocused()
  await expect(search).toHaveValue("")
  await expect(results.getByRole("listitem")).toHaveCount(3)
  await search.fill("пресс")
  await search.press("Escape")
  await expect(search).toHaveValue("")
  await page.getByRole("button", { name: "Вернуть фильтры" }).click()
  await page.getByRole("button", { name: "Сбросить все" }).click()
  await expect(results.getByRole("listitem")).toHaveCount(4)
})

test("перенос, массовые действия и чек-лист", async ({ page }) => {
  await openPage(page, "workflow-selection")
  const transfer = page.getByRole("region", { name: "Оборудование для обхода" })
  const available = transfer.getByRole("list", { name: "Доступные" })
  const picked = transfer.getByRole("list", { name: "Выбранные" })
  await expect(available.getByRole("button", { name: "Добавить: Камера КО-03" })).toBeDisabled()
  await transfer.getByRole("textbox", { name: "Поиск: доступные" }).fill("ГМ-41")
  await transfer.getByRole("button", { name: "Добавить видимые (1)" }).click()
  await expect(picked).toContainText("Гайковёрт ГМ-41")
  await expect(picked).not.toContainText("Пресс ПР-114")
  await picked.getByRole("button", { name: "Убрать: Гайковёрт ГМ-41" }).click()
  await expect(available).toContainText("Гайковёрт ГМ-41")

  await page.getByRole("checkbox", { name: "Отметить Пресс ПР-114" }).check()
  const bulk = page.locator('[data-slot="bulk-action-bar"]')
  await expect(bulk).toContainText("Выбрано: 1")
  await bulk.getByRole("button", { name: "Подтвердить осмотр" }).click()
  await expect(page.getByText("Осмотр подтверждён: 1")).toBeVisible()
  await expect(bulk.getByRole("button")).toHaveCount(0)

  const check = page.getByRole("region", { name: "Чек-лист приёмки смены" })
  await expect(check.getByRole("checkbox", { name: "Подтверждение мастером" })).toBeDisabled()
  const step = check.getByRole("checkbox", { name: "Осмотреть защитные кожухи" })
  await step.press("Space")
  await expect(step).toBeChecked()
  await expect(check.getByRole("progressbar")).toHaveAttribute("value", "2")
})

test("поля, радиокарточки и оценка поддерживают keyboard и form semantics", async ({ page }) => {
  await openPage(page, "workflow-records")
  const password = page.getByLabel("Пароль", { exact: true })
  await password.fill("Пример-42")
  await expect(password).toHaveAttribute("type", "password")
  const show = page.getByRole("button", { name: "Показать пароль" })
  await show.click()
  await expect(password).toHaveAttribute("type", "text")
  await expect(password).toHaveValue("Пример-42")
  await expect(show).toHaveAttribute("aria-pressed", "true")
  await show.click()
  await expect(password).toHaveAttribute("type", "password")

  const reason = page.getByRole("textbox", { name: "Причина остановки" })
  await reason.fill("А".repeat(140))
  await expect(reason).toHaveValue("А".repeat(120))
  await expect(reason).toHaveAccessibleDescription("Длина текста: 120 / 120")

  const choice = page.getByRole("radiogroup", { name: "Вид работ" })
  await choice.getByRole("radio", { name: "Плановый осмотр" }).press("ArrowRight")
  await expect(choice.getByRole("radio", { name: "Ремонт" })).toBeChecked()
  await expect(choice.getByRole("radio", { name: "Закрытие заявки" })).toBeDisabled()
  const rating = page.getByRole("radiogroup", { name: "Оценка ремонта" })
  await rating.getByRole("radio", { name: "3 из 5" }).press("ArrowRight")
  await expect(rating.getByRole("radio", { name: "4 из 5" })).toBeChecked()
  await expect(page.getByRole("img", { name: "Оценка из отчёта: 4 из 5" })).toBeVisible()
})

test("история, уведомления и настоящее скачивание вложения", async ({ page }) => {
  await openPage(page, "workflow-records")
  const changes = page.getByRole("region", { name: "Изменения полей" })
  await expect(changes).toContainText("Не задано")
  await expect(changes).toContainText("Иванов И. И.")
  const inbox = page.getByRole("region", { name: "Входящие уведомления" })
  await expect(inbox).toContainText("Новых: 2")
  await inbox.getByRole("button", { name: "Прочитать: Назначена заявка" }).click()
  await expect(inbox).toContainText("Новых: 1")
  await inbox.getByRole("button", { name: "Вернуть в новые: Назначена заявка" }).click()
  await expect(inbox).toContainText("Новых: 2")
  await inbox.getByRole("button", { name: "Прочитать все" }).click()
  await expect(inbox).toContainText("Новых: 0")
  await inbox.getByRole("button", { name: "Назначена заявка", exact: true }).click()
  await expect(page.getByText("Открыто: Назначена заявка")).toBeVisible()
  const attachment = page.getByRole("region", { name: "Вложения" })
  const downloading = page.waitForEvent("download")
  await attachment.getByRole("button", { name: "Скачать Отчёт осмотра.txt" }).click()
  const download = await downloading
  expect(download.suggestedFilename()).toBe("Отчёт осмотра.txt")
  expect(await readFile(await download.path(), "utf8")).toContain("Осмотр пройден.")
  await attachment.getByRole("button", { name: "Убрать Отчёт осмотра.txt" }).click()
  await expect(attachment.getByText("Отчёт осмотра.txt")).toHaveCount(0)
})

for (const theme of ["light", "dark"] as const) {
  test(`витрина · ${theme}: оба раздела помещаются, контраст и семантика проходят axe`, async ({ page }) => {
    const errors = collectErrors(page)
    for (const id of ["workflow-selection", "workflow-records"]) {
      await openPage(page, id, theme)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
      const result = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .exclude("[disabled], [aria-disabled='true']").analyze()
      expect(result.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`)).toEqual([])
    }
    expect(errors).toEqual([])
  })
}

test("выбор Vue явно помечает новый раздел как React", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mgc-ui-framework", "vue3"))
  await openPage(page, "workflow-records")
  await expect(page.getByText("Этот экран показан на React")).toBeVisible()
  await expect(page.getByText(/Новые компоненты этого раздела пока доступны в @mgc\/ui/)).toBeVisible()
})
