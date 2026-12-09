import { expect, test } from "@playwright/test"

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
