import { expect, test } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/* «Состояния и подтверждения»: ResultState, RingProgress, QrCode, ConfirmPopover, LoadingOverlay. */

test("экран результата, кольцо и QR", async ({ page }) => {
  const errors = collectErrors(page)
  await openPage(page, "states")
  await page.getByRole("button", { name: "Ошибка сервера", exact: true }).click()
  await expect(page.getByRole("alert").filter({ hasText: "Ошибка сервера" })).toBeVisible()
  await expect(page.getByText("ID запроса 7f3a-41c2")).toBeVisible()
  const ring = page.getByRole("progressbar", { name: "Выполнение плана смены" })
  await expect(ring).toHaveAttribute("aria-valuenow", "1248")
  await expect(ring).toHaveAttribute("aria-valuetext", "69%, план 85%")
  const qr = page.getByRole("img", { name: /^QR-код: ПР-114/ })
  await expect(qr).toBeVisible()
  // версия 1–40: сторона матрицы 21…177 модулей + поле 4 с каждой стороны
  const side = await qr.evaluate((el) => Number(el.getAttribute("viewBox")?.split(" ")[2]))
  expect((side - 8 - 17) % 4).toBe(0)
  expect(errors).toEqual([])
})

test("подтверждение у кнопки: фокус на «Отмена», удаление после подтверждения", async ({ page }) => {
  await openPage(page, "states")
  await page.getByRole("button", { name: "Удалить заявку" }).click()
  const pop = page.getByRole("dialog", { name: "Удалить заявку ЗН-2026-00481?" })
  await expect(pop).toBeVisible()
  await expect(pop.getByRole("button", { name: "Отмена" })).toBeFocused()
  await pop.getByRole("button", { name: "Удалить" }).click()
  await expect(pop).toBeHidden()
  await expect(page.getByText("Заявка удалена")).toBeVisible()
})

test("блокировка блока: содержимое недоступно, пока идёт сохранение", async ({ page }) => {
  await openPage(page, "states")
  await page.getByRole("button", { name: "Сохранить" }).click()
  await expect(page.getByRole("status").filter({ hasText: "Сохраняем показания…" })).toBeVisible()
  // содержимое под слоем — inert: не нажать и не попасть фокусом
  expect(await page.getByRole("textbox", { name: "Электроэнергия, кВт·ч", includeHidden: true }).evaluate((el) => !!el.closest("[inert]"))).toBe(true)
  await expect(page.getByRole("status").filter({ hasText: "Сохраняем показания…" })).toBeHidden({ timeout: 5000 })
})
