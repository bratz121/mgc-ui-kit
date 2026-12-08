import { expect, test } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/* «Записи и этапы» (React): раскрываемая строка, распределение по этапам, быстрый фильтр, разделы записи. */

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mgc-ui-framework", "react"))
})

test("раскрывает только шеврон, клик по строке открывает запись", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "таблица — на широком экране")
  const errors = collectErrors(page)
  await openPage(page, "records")
  const table = page.getByRole("table", { name: "Реестр улучшений" })
  const chevron = table.getByRole("button", { name: "Свернуть улучшение 12" })
  await expect(chevron).toHaveAttribute("aria-expanded", "true")
  await expect(table.getByRole("region", { name: "Сводка: улучшение 12" })).toContainText("Петрова А. С.")

  await table.getByRole("button", { name: "Развернуть улучшение 14" }).click()
  await expect(table.getByRole("region")).toHaveCount(2)
  await expect(page.getByText("раскрыто строк: 2")).toBeVisible()

  // клик по строке открывает запись и ничего не раскрывает
  await table.getByRole("row", { name: /Стандарт уборки/ }).click()
  await expect(page.getByText("Открыта запись: Стандарт уборки участка окраски")).toBeVisible()
  await expect(table.getByRole("region")).toHaveCount(2)
  // у строки без сводки шеврона нет
  await expect(table.getByRole("button", { name: /улучшение 17$/ })).toHaveCount(0)

  const registry = page.locator("#реестр-с-раскрытием-строк")
  await registry.getByRole("button", { name: "Развернуть все" }).click()
  await expect(table.getByRole("region")).toHaveCount(7)
  await registry.getByRole("button", { name: "Свернуть все" }).click()
  await expect(table.getByRole("region")).toHaveCount(0)
  expect(errors).toEqual([])
})

test("этап, вкладки статусов и быстрый фильтр сужают реестр, чип снимает этап", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "таблица — на широком экране")
  await openPage(page, "records")
  const table = page.getByRole("table", { name: "Реестр улучшений" })
  const stage = page.getByRole("group", { name: "Открытые улучшения по этапам" }).getByRole("button", { name: /8\. План действий/ })
  await stage.click()
  await expect(stage).toHaveAttribute("aria-pressed", "true")
  await expect(table.getByRole("row")).toHaveCount(1 + 2 + 1) // шапка, две строки, сводка раскрытой
  const chip = page.getByRole("group", { name: "Включённые фильтры" })
  await expect(chip).toContainText("Этап:8. План действий")

  await page.getByRole("button", { name: "Только с просрочкой" }).click()
  await expect(page.getByRole("button", { name: "Только с просрочкой" })).toHaveAttribute("aria-pressed", "true")
  await expect(table.getByRole("button", { name: /улучшение 20$/ })).toHaveCount(0)

  await chip.getByRole("button", { name: "Убрать фильтр «Этап: 8. План действий»" }).click()
  await expect(stage).toHaveAttribute("aria-pressed", "false")
  await expect(table.getByRole("button", { name: /улучшение 14$/ })).toHaveCount(1)

  await page.getByRole("group", { name: "Статус" }).getByRole("button", { name: /^Закрыта/ }).click()
  await expect(page.getByRole("group", { name: "Включённые фильтры" })).toContainText("Статус:Закрыта")
})

test("на телефоне сводка открывается снизу", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "карточки — на телефоне")
  await openPage(page, "records")
  await page.getByRole("button", { name: "Сводка: улучшение 12" }).click()
  const sheet = page.getByRole("dialog")
  await expect(sheet).toContainText("Петрова А. С.")
  await expect(sheet).toContainText("улучшение 12")
})

test("разделы записи: шаг открывает раздел, скрыть пустые, развернуть все", async ({ page: tab }) => {
  await openPage(tab, "records")
  const page = tab.locator("#разделы-записи")
  const nav = page.getByRole("list", { name: "Разделы записи" })
  await nav.getByRole("button", { name: /План действий/ }).click()
  await expect(nav.getByRole("button", { name: /План действий/ })).toHaveAttribute("aria-pressed", "true")
  const trigger = page.getByRole("heading", { level: 3, name: /План действий/ }).getByRole("button")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByText("Мероприятий пока нет")).toBeVisible()
  await page.getByRole("button", { name: "Добавить" }).click()
  await expect(page.getByText("Действие: Добавить: План действий")).toBeVisible()

  await page.getByRole("button", { name: "Скрыть пустые" }).click()
  await expect(page.getByRole("button", { name: "Скрыть пустые" })).toHaveAttribute("aria-pressed", "true")
  await expect(page.getByRole("heading", { level: 3, name: /План действий/ })).toHaveCount(0)
  await page.getByRole("button", { name: "Развернуть все" }).click()
  for (const title of ["Описание проблемы", "Команда", "Анализ причин"]) {
    await expect(page.getByRole("heading", { level: 3, name: new RegExp(title) }).getByRole("button")).toHaveAttribute("aria-expanded", "true")
  }
  // действие справа — вне триггера: не сворачивает раздел
  await page.getByRole("button", { name: "Редактировать: Команда" }).click()
  await expect(page.getByText("Действие: Редактировать: Команда")).toBeVisible()
  await expect(page.getByRole("heading", { level: 3, name: /Команда/ }).getByRole("button")).toHaveAttribute("aria-expanded", "true")
})
