import { expect, test, type Page } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/* Окно входа: одна вёрстка, цвет — модуля; вход, ошибка и вложенный data-module в тёмной зоне. */

const login = (page: Page) => page.locator('[data-slot="module-login"]')
const accent = (page: Page) => login(page).evaluate((el) => getComputedStyle(el).getPropertyValue("--module-accent").trim())

test("цвет — из модуля, у платформы кнопка не красная", async ({ page }) => {
  const errors = collectErrors(page)
  await openPage(page, "module-login")
  // на <html> — другой модуль: окно всё равно берёт свой цвет
  await page.evaluate(() => document.documentElement.setAttribute("data-module", "maintenance"))
  await page.getByRole("button", { name: "Андон", exact: true }).click()
  const andon = await accent(page)
  await page.getByRole("button", { name: "Изменения", exact: true }).click()
  const change = await accent(page)
  await page.getByRole("button", { name: "Контур", exact: true }).click()
  const platform = await accent(page)
  expect(new Set([andon, change, platform]).size).toBe(3)
  expect(andon).toContain("136.1")
  // у платформы — без насыщенности, то есть не фирменный красный
  expect(platform).toMatch(/^oklch\(\S+ 0 0\)$/)
  await expect(login(page).getByRole("img", { name: "Производственный контур" })).toBeVisible()
  expect(errors).toEqual([])
})

test("ошибка входа и успешный вход", async ({ page }) => {
  await openPage(page, "module-login")
  const form = login(page)
  await form.getByRole("textbox", { name: "Имя пользователя" }).fill("demo")
  await form.getByLabel("Пароль", { exact: true }).fill("wrong")
  await form.getByRole("button", { name: "Войти", exact: true }).click()
  await expect(form.getByRole("alert")).toHaveText("Неверное имя пользователя или пароль")
  await form.getByLabel("Пароль", { exact: true }).fill("demo")
  await form.getByRole("button", { name: "Войти", exact: true }).click()
  await expect(page.getByRole("status").filter({ hasText: "Вход выполнен" })).toBeVisible()
  // окно «Инфо» с контактами поддержки
  await form.getByRole("button", { name: "Информация и поддержка" }).click()
  await expect(page.getByRole("dialog", { name: "Поддержка" })).toBeVisible()
})
