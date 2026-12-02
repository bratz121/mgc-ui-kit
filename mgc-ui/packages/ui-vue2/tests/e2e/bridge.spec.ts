import { expect, test, type Page } from "@playwright/test"

/*
 * Мост Vue 2.7 → Vue 3 (src/bridge.ts) на настоящем Vue 2: tests/fixture/main.ts.
 * Любая ошибка или предупреждение Vue в консоли — провал.
 */
const messages = new WeakMap<Page, string[]>()

test.beforeEach(async ({ page }) => {
  const list: string[] = []
  messages.set(page, list)
  page.on("console", (m) => /error|warning/.test(m.type()) && list.push(m.text()))
  page.on("pageerror", (e) => list.push(String(e)))
  await page.goto("/")
})
test.afterEach(({ page }) => {
  expect(messages.get(page)).toEqual([])
})

test("кнопка: классы, атрибуты, событие, иконка — прямой потомок", async ({ page }) => {
  const b = page.getByTestId("btn")
  await expect(b).toHaveClass(/my-class/)
  await expect(page.locator(".my-class")).toHaveCount(1)
  await expect(b.locator("> svg")).toHaveCount(1)
  await b.click()
  await b.click()
  await expect(b).toContainText("Нажато 2")
})

test("v-model: ввод и изменение из приложения", async ({ page }) => {
  const s = page.locator("#model")
  await s.getByLabel("Название").fill("Кран")
  await expect(s.locator("output").first()).toHaveText("Кран")
  await page.click("#set-text")
  await expect(s.getByLabel("Название")).toHaveValue("Станок")
  await s.getByLabel("Готово").click()
  await expect(s.locator(".c")).toHaveText("true")
})

test("слот: реактивность, v-model, v-show, v-if, v-for, v-html, директива, ref", async ({ page }) => {
  const s = page.locator("#slot-native")
  await s.getByLabel("Своё поле").fill("абв")
  await expect(s.locator(".echo")).toHaveText("абв")
  await expect(s.getByLabel("Своё поле")).toHaveAttribute("data-mark", "абв")
  await page.click("#push")
  await expect(s.locator("li")).toHaveText(["Пресс", "Линия 1"])
  await page.click("#rename")
  await expect(s.locator("li").first()).toHaveText("Прокат")
  await page.click("#toggle")
  await expect(s.locator(".show")).toBeHidden()
  await page.click("#toggle")
  await expect(s.locator(".show")).toBeVisible()
  await expect(s.locator(".vif")).toHaveCount(0)
  await page.getByTestId("btn").click({ clickCount: 2 })
  await expect(s.locator(".vif")).toBeVisible()
  await expect(s.locator("[data-slot=card-title]")).toHaveText("Карточка 2")
  await expect(s.locator(".html i")).toHaveText("html")
  await page.click("#ref")
  await expect(s.locator(".log")).toHaveText("INPUT")
})

test("вкладки: связь частей и клавиатура", async ({ page }) => {
  const s = page.locator("#tabs")
  await expect(s.getByText("Первая")).toBeVisible()
  await s.getByRole("tab", { name: "Один" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(s.getByText("Вторая")).toBeVisible()
  await expect(s.locator("output")).toHaveText("two")
})

test("окно: .sync, поле и чужой компонент внутри, фокус и Esc", async ({ page }) => {
  await page.getByRole("button", { name: "Открыть окно" }).click()
  const d = page.getByRole("dialog", { name: "Окно 0" })
  await expect(d).toBeVisible()
  await expect(page.locator("#dialog output")).toHaveText("true")
  await d.getByLabel("Поле окна").fill("Робот")
  await expect(page.locator("#model output").first()).toHaveText("Робот")
  const foreign = d.getByRole("button", { name: /Цех 1 · 0/ })
  await foreign.click()
  await expect(d.getByRole("button", { name: /Цех 1 · 1/ })).toBeVisible()
  // перерисовка окна не сбрасывает состояние чужого компонента
  await d.getByLabel("Поле окна").fill("Робот-2")
  await expect(d.getByRole("button", { name: /Цех 1 · 1/ })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(d).toHaveCount(0)
  await expect(page.locator("#dialog output")).toHaveText("false")
  await expect(page.getByRole("button", { name: "Открыть окно" })).toBeFocused()
})

test("чужой компонент — триггер окна, а части окна — внутри чужого компонента", async ({ page }) => {
  const trigger = page.locator("#foreign-dialog .foreign")
  await expect(trigger).toHaveAttribute("aria-haspopup", "dialog")
  await trigger.click()
  const d = page.getByRole("dialog", { name: "Заказ 0" })
  await expect(d).toBeVisible()
  await expect(trigger).toHaveAttribute("data-state", "open")
  await d.getByRole("button", { name: "Готово" }).click()
  await expect(d).toHaveCount(0)
})

test("меню стоит у чужого триггера и выбирает пункт с клавиатуры", async ({ page }) => {
  const trigger = page.locator("#menu .foreign")
  await page.click("#push")
  await trigger.click()
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  const [t, m] = [(await trigger.boundingBox())!, (await menu.boundingBox())!]
  expect(Math.abs(m.x - t.x)).toBeLessThan(8)
  expect(Math.min(Math.abs(m.y - (t.y + t.height)), Math.abs(m.y + m.height - t.y))).toBeLessThan(10)
  await expect(page.getByRole("menuitem")).toHaveCount(2)
  await page.getByRole("menuitem", { name: "Линия 1" }).click()
  await expect(page.locator("#menu output")).toHaveText("Линия 1")
})

test("список выбора и массив в v-model (push на месте)", async ({ page }) => {
  await page.getByRole("combobox", { name: "Размер" }).click()
  await page.getByRole("option", { name: "Большой" }).click()
  await expect(page.locator("#select output")).toHaveText("l")
  await expect(page.locator("#select").getByRole("combobox")).toHaveText("Большой")
  await page.click("#push-tag")
  await expect(page.locator("#tags output")).toHaveText("а,б")
  await expect(page.locator("#tags").getByText("б", { exact: true }).first()).toBeVisible()
})

test("удаление: компоненты Vue 2 внутри слота уничтожаются", async ({ page }) => {
  await expect(page.locator(".tracker")).toBeVisible()
  await page.click("#destroy")
  await expect(page.locator(".tracker")).toHaveCount(0)
  expect(await page.evaluate(() => (window as never as { destroyed: number }).destroyed)).toBe(1)
})

test("id у разных компонентов не повторяются", async ({ page }) => {
  await page.getByRole("button", { name: "Открыть окно" }).click()
  await expect(page.getByRole("dialog", { name: "Окно 0" })).toBeVisible()
  const repeated = await page.evaluate(() => {
    const all = [...document.querySelectorAll("[id]")].map((e) => e.id)
    return all.filter((x, i) => all.indexOf(x) !== i)
  })
  expect(repeated).toEqual([])
})
