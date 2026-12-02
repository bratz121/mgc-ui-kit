import { expect, test, type Page } from "@playwright/test"

/* «Что нового»: после коммита и перезапуска витрина показывает изменения с прошлого захода (CHANGELOG + новые компоненты). */

async function open(page: Page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem("mgc-ui-theme", "light")
      if (!sessionStorage.getItem("seeded")) {
        sessionStorage.setItem("seeded", "1")
        localStorage.removeItem("mgc-ui-seen-changes")
        localStorage.removeItem("mgc-ui-seen-components")
      }
    } catch { /* ignore */ }
  })
  await page.goto("/#overview")
  await page.locator("main").first().waitFor()
}

test("первый заход: счётчик без уведомления; после просмотра — тихо", async ({ page }) => {
  await open(page)
  const button = page.getByRole("button", { name: /^Что нового \d+$/ })
  await expect(button).toBeVisible()
  // первый заход: сравнивать не с чем — уведомление не мешает
  await expect(page.getByText("Обновление витрины")).toBeHidden()
  await button.click()
  const panel = page.getByRole("dialog", { name: "Что нового" })
  await expect(panel).toContainText(/Версия \d+\.\d+\.\d+/)
  await expect(panel.getByText("Новое").first()).toBeVisible()
  await expect(panel).toContainText(/коммит \w+|без git/)
  await page.keyboard.press("Escape")
  await expect(page.getByRole("button", { name: "Что нового", exact: true })).toBeVisible()
  await page.reload()
  await page.locator("main").first().waitFor()
  await expect(page.getByRole("button", { name: "Что нового", exact: true })).toBeVisible()
  await expect(page.getByText("Обновление витрины")).toBeHidden()
})

test("новый компонент с прошлого захода — в панели и ведёт на свою страницу", async ({ page }) => {
  // прошлый заход: всё просмотрели (открыли и закрыли панель)…
  await open(page)
  await page.getByRole("button", { name: /^Что нового/ }).click()
  await page.keyboard.press("Escape")
  // …а QrCode тогда ещё не было
  const known = await page.evaluate(() => JSON.parse(localStorage.getItem("mgc-ui-seen-components") ?? "[]") as string[])
  const changes = await page.evaluate(() => JSON.parse(localStorage.getItem("mgc-ui-seen-changes") ?? "[]") as string[])
  expect(known.length).toBeGreaterThan(100)
  await page.evaluate(([c, k]) => {
    localStorage.setItem("mgc-ui-seen-changes", JSON.stringify(c))
    localStorage.setItem("mgc-ui-seen-components", JSON.stringify(k.filter((name) => name !== "QrCode")))
  }, [changes, known] as const)
  await page.reload()
  await page.locator("main").first().waitFor()
  // уже заходили — после обновления всплывает уведомление со ссылкой на панель
  await expect(page.getByText("Обновление витрины")).toBeVisible()
  await page.getByRole("button", { name: "Что нового 1" }).click()
  const panel = page.getByRole("dialog", { name: "Что нового" })
  await expect(panel.getByRole("heading", { name: "Новые компоненты · 1" })).toBeVisible()
  await panel.getByRole("button", { name: "QrCode" }).click()
  await expect(page).toHaveURL(/#states$/)
})
