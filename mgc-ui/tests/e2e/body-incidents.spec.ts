import { expect, test } from "@playwright/test"

test("шкала перемещает к этапу на паузе, итог можно повторить из ленты", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/#body-incidents")
  const stage = page.getByRole("group", { name: /3D.*событиями/ })
  await expect(stage).toHaveAttribute("data-status", "ready", { timeout: 90_000 })
  await page.getByRole("button", { name: "На весь экран" }).click()
  await page.getByRole("switch", { name: "По кругу" }).click()
  await page.getByRole("button", { name: "3. Брак (НОК)", exact: true }).click()
  const rail = stage.getByRole("list", { name: "Шкала события" })
  const isolated = rail.getByRole("button", { name: /Изолировано/ })
  const inspection = rail.getByRole("button", { name: /Проверка шва/ })
  await expect(rail).toBeVisible()
  await page.getByRole("button", { name: "Пауза", exact: true }).click()

  await isolated.click()
  await expect(isolated).toHaveAttribute("aria-current", "step")
  await expect(page.getByRole("button", { name: "Пуск", exact: true })).toBeVisible()
  await inspection.focus()
  await page.keyboard.press("Enter")
  await expect(inspection).toHaveAttribute("aria-current", "step")
  await expect(page.getByRole("button", { name: "Пуск", exact: true })).toBeVisible()

  await isolated.click()
  await page.getByRole("button", { name: "Пуск", exact: true }).click()
  const replay = page.getByRole("button", { name: "Повторить «Брак (НОК)»" })
  await expect(replay).toBeVisible({ timeout: 15_000 })
  await replay.click()
  await expect(rail.getByRole("button", { name: /Отметка НОК/ })).toHaveAttribute("aria-current", "step")
  await expect(replay).toHaveCount(1)
})

test("оборудование движется при уменьшенном движении, пуск и пауза работают", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/#body-incidents")
  const stage = page.getByRole("group", { name: /3D.*событиями/ })
  await expect(stage).toHaveAttribute("data-status", "ready", { timeout: 90_000 })
  await page.getByRole("switch", { name: "Камера к событию" }).click()
  await page.getByRole("button", { name: "1. Поломка робота", exact: true }).click()
  await expect(stage).toBeInViewport()
  const frame = () => stage.locator("canvas").screenshot()
  // В безголовом браузере сцена рисуется программно: один снимок canvas занимает 2–3 с,
  // поэтому лимиты здесь — с запасом на несколько снимков, а не на «быстро ли движется».
  const SHOTS = { timeout: 20_000 }
  const initial = await frame()
  await expect.poll(async () => (await frame()).equals(initial), SHOTS).toBe(false)

  await page.getByRole("button", { name: "Пауза" }).click()
  await expect.poll(async () => {
    const before = await frame()
    await page.waitForTimeout(350)
    return (await frame()).equals(before)
  }, SHOTS).toBe(true)
  const paused = await frame()

  await page.getByRole("button", { name: "Пуск" }).click()
  await expect(stage).toBeInViewport()
  await expect.poll(async () => (await frame()).equals(paused), SHOTS).toBe(false)
})

test("следующий сценарий после паузы запускается, карточка целиком видна", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/#body-incidents")
  const stage = page.getByRole("group", { name: /3D.*событиями/ })
  await expect(stage).toHaveAttribute("data-status", "ready", { timeout: 90_000 })
  await page.getByRole("button", { name: "На весь экран" }).click()
  await page.getByRole("switch", { name: "По кругу" }).click()
  await page.getByRole("button", { name: "1. Поломка робота", exact: true }).click()
  await page.getByRole("button", { name: "Пауза" }).click()
  await page.getByRole("button", { name: "Следующий" }).click()
  await stage.scrollIntoViewIfNeeded()
  await expect(page.getByRole("button", { name: "Пауза" })).toBeVisible()
  const card = page.locator("[data-incident-card]")
  await expect(card).toContainText("Нарушение безопасности", { timeout: 45_000 })
  await page.getByRole("button", { name: "Пауза" }).click()
  await expect(card).toBeVisible()
  await expect.poll(async () => {
    const [c, s, t] = await Promise.all([card.boundingBox(), stage.boundingBox(), stage.locator("[data-incident-timeline]").boundingBox()])
    if (!c || !s || !t || c.x < s.x - 1 || c.x + c.width > s.x + s.width + 1) return false
    if (!isMobile) return c.y >= s.y && c.y + c.height <= t.y
    const buttons = await page.getByRole("region", { name: "Проиграть сценарий" }).boundingBox()
    return !!buttons && c.y >= s.y + s.height - 1 && c.y + c.height <= buttons.y
  }).toBe(true)
  await page.keyboard.press("Escape")
  await expect(page.getByRole("button", { name: "На весь экран" })).toBeVisible()
  await expect(stage.locator("canvas")).toHaveCount(1)
})
