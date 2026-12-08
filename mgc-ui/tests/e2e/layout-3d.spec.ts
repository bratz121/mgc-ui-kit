import { expect, test, type Page } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/* 3D-лэйаут: цех грузится, мало вызовов отрисовки, ракурсы и клавиатура двигают камеру, в покое кадры не рисуются. */

/** Первый цех грузится по кнопке — открываем страницу и нажимаем её. */
async function openPlant(page: Page) {
  await openPage(page, "layout-3d")
  await page.getByRole("button", { name: "Загрузить 3D-цех" }).click()
}
const stage = (page: Page) => page.getByRole("group", { name: /Цех в 3D/ })
const shot = (page: Page) => stage(page).locator("canvas").screenshot()
const frames = (page: Page) => stage(page).evaluate((el) => Number((el as HTMLElement).dataset.frames))

test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, "WebGL-сцена тяжёлая для эмуляции телефона; управление то же")
})

test("цех грузится, ракурсы перелетают камерой", async ({ page }) => {
  const errors = collectErrors(page)
  await openPlant(page)
  await expect(stage(page)).toHaveAttribute("data-status", "ready", { timeout: 60_000 })
  await expect(stage(page).locator("canvas")).toHaveCount(1)
  // сотни деталей — экземплярами: вызовов отрисовки немного
  await expect.poll(() => stage(page).evaluate((el) => Number((el as HTMLElement).dataset.calls))).toBeLessThan(60)

  const before = await shot(page)
  await page.getByRole("radio", { name: "Склад" }).or(page.getByRole("button", { name: "Склад" })).click()
  await expect.poll(async () => (await shot(page)).equals(before), { timeout: 20_000 }).toBe(false)

  // клик по цеху — карточка участка или объекта; Esc её закрывает
  const box = (await stage(page).boundingBox())!
  await page.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.55)
  const card = stage(page).getByRole("region", { name: /^Выбрано:/ })
  await expect(card).toBeVisible()
  await stage(page).focus()
  await page.keyboard.press("Escape")
  await expect(card).toBeHidden()
  expect(errors).toEqual([])
})

test("клавиатура, ночь и покой без лишних кадров", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await openPlant(page)
  await expect(stage(page)).toHaveAttribute("data-status", "ready", { timeout: 60_000 })
  // при уменьшении движения цех стоит — после загрузки сцена перестаёт рисовать
  await page.waitForTimeout(800)
  const idle = await frames(page)
  await page.waitForTimeout(1000)
  expect(await frames(page)).toBe(idle)

  const before = await shot(page)
  await stage(page).focus()
  await page.keyboard.press("+")
  await expect.poll(async () => (await shot(page)).equals(before), { timeout: 20_000 }).toBe(false)
  const zoomed = await shot(page)
  // «0» — назад к ракурсу (точное совпадение пикселей не ждём: после приближения камера пересчитывается с округлением)
  await page.keyboard.press("0")
  await expect.poll(async () => (await shot(page)).equals(zoomed), { timeout: 20_000 }).toBe(false)

  await page.getByRole("switch", { name: "Ночь" }).click()
  await expect(page.getByRole("switch", { name: "Ночь" })).toBeChecked()
  await expect.poll(async () => (await shot(page)).equals(before), { timeout: 20_000 }).toBe(false)
})

test("состояние станков, экскурсия и полёт на WASD", async ({ page }) => {
  const errors = collectErrors(page)
  await page.emulateMedia({ reducedMotion: "reduce" }) // без вступительного пролёта
  await openPlant(page)
  await expect(stage(page)).toHaveAttribute("data-status", "ready", { timeout: 60_000 })

  await page.getByRole("switch", { name: "Состояние станков" }).click()
  await expect(stage(page).getByText("Детали на линии · красные — затор")).toBeVisible()
  await expect(stage(page).getByText(/^(Простой|Вызов мастера) · \d+ мин$/).first()).toBeVisible()

  await page.getByRole("button", { name: "Экскурсия" }).click()
  await expect(stage(page).getByText(/Экскурсия · 1 из \d/)).toBeVisible()
  await page.getByRole("button", { name: "Остановить экскурсию" }).click()
  await expect(stage(page).getByText(/Экскурсия · 1 из \d/)).toBeHidden()

  // W — вперёд туда, куда смотрит камера
  const before = await shot(page)
  await stage(page).focus()
  await page.keyboard.down("KeyW")
  await page.waitForTimeout(500)
  await page.keyboard.up("KeyW")
  await expect.poll(async () => (await shot(page)).equals(before), { timeout: 20_000 }).toBe(false)
  expect(errors).toEqual([])
})

test("машина времени, карта перемещений и OEE участков", async ({ page }) => {
  const errors = collectErrors(page)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await openPlant(page)
  await expect(stage(page)).toHaveAttribute("data-status", "ready", { timeout: 60_000 })
  const panel = page.getByRole("group", { name: "Машина времени" })
  await expect(panel.locator("output")).toHaveText("10:30")

  // перемотка в конец смены — цех перерисовывается
  const before = await shot(page)
  await panel.getByRole("slider").focus()
  await page.keyboard.press("End")
  await expect(panel.locator("output")).toHaveText("20:00")
  await expect.poll(async () => (await shot(page)).equals(before), { timeout: 20_000 }).toBe(false)

  await page.getByRole("switch", { name: "OEE участков" }).click()
  await expect(stage(page).getByText(/^Склад · \d+ %$/)).toBeVisible()
  await expect(stage(page).getByRole("list", { name: "Легенда OEE" })).toBeVisible()
  // панель OEE смены: число на 20:00, разложение и участки; щелчок по тренду — переход к моменту смены
  const oee = page.getByRole("region", { name: "OEE смены" })
  await expect(oee.getByText(/^OEE цеха на 20:00$/)).toBeVisible()
  await expect(oee.getByText(/^Доступность ·/)).toBeVisible()
  await expect(oee.getByRole("list", { name: "OEE участков" }).getByRole("button")).toHaveCount(3)
  await oee.getByRole("button", { name: /^Склад: OEE/ }).hover()
  const trend = oee.getByRole("img", { name: /^OEE цеха по смене/ })
  const box = (await trend.boundingBox())!
  await trend.click({ position: { x: box.width / 2, y: box.height / 2 } })
  await expect(panel.locator("output")).toHaveText("14:00")

  await page.getByRole("switch", { name: "Карта перемещений" }).click()
  await expect(stage(page).getByRole("group", { name: "Легенда карты перемещений" })).toBeVisible()
  await expect(stage(page).getByText("Риск пересечения").first()).toBeVisible()
  expect(errors).toEqual([])
})

test("цех превращается в диаграмму OEE и обратно, сутки за 20 секунд", async ({ page }) => {
  const errors = collectErrors(page)
  await page.emulateMedia({ reducedMotion: "reduce" }) // перелёт станков — сразу, без анимации
  await openPlant(page)
  await expect(stage(page)).toHaveAttribute("data-status", "ready", { timeout: 60_000 })

  const before = await shot(page)
  await page.getByRole("button", { name: "Цех → диаграмма OEE" }).click()
  await expect(stage(page).getByText(/^Хуже всех: .+ · \d+ %$/)).toHaveCount(3)
  await expect(stage(page).getByText("Цель OEE 85 %").last()).toBeVisible()
  await expect.poll(async () => (await shot(page)).equals(before), { timeout: 20_000 }).toBe(false)
  await page.getByRole("button", { name: "Вернуть станки на места" }).click()
  await expect(stage(page).getByText(/^Хуже всех:/).first()).toBeHidden()

  // сутки недоступны при уменьшении движения — включаем обычное движение
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.getByRole("button", { name: "Сутки за 20 секунд" }).click()
  await expect(stage(page).getByText(/^Сутки · \d\d:\d\d$/)).toBeVisible()
  await page.getByRole("button", { name: "Остановить сутки" }).click()
  await expect(stage(page).getByText(/^Сутки ·/)).toBeHidden()
  expect(errors).toEqual([])
})
