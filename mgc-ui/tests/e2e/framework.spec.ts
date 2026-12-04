import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

import { collectErrors, openPage, type Theme, waitForVue } from "./helpers"

/*
 * Переключатель «React / Vue 3 / Vue 2»: запоминает выбор, примеры действительно запущены на выбранной версии,
 * код — для неё же; каждая страница примеров открывается без ошибок и нарушений доступности.
 * Примеры собирает npm run build:vue-examples.
 */
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8")
const META = JSON.parse(read("../../packages/ui-vue/examples/meta.json")) as Record<string, [string, string, string][]>
const VUE = ["vue3", "vue2"] as const

async function openIn(page: Page, framework: (typeof VUE)[number] | "react", id: string, theme: Theme = "light") {
  await page.addInitScript((f) => {
    if (!localStorage.getItem("mgc-ui-framework")) localStorage.setItem("mgc-ui-framework", f)
  }, framework)
  await openPage(page, id, theme)
}
const example = (page: Page, id: string) => page.locator(`[data-vue-example="${id}"]`)

async function choose(page: Page, label: string) {
  const radio = page.getByRole("radiogroup", { name: "Фреймворк" }).getByRole("radio", { name: label })
  if (await radio.isVisible()) return radio.click()
  await page.getByRole("button", { name: /^Фреймворк:/ }).click()
  await page.getByRole("menuitemradio", { name: label }).click()
}

test("переключатель: настоящая Vue нужной версии, свой код, выбор сохраняется", async ({ page }) => {
  await openIn(page, "react", "selection")
  await expect(page.locator("[data-vue-example]")).toHaveCount(0)

  await choose(page, "Vue 3")
  const checks = example(page, "selection/checks")
  // метка приложения: __vue_app__ ставит Vue 3, __vue__ — Vue 2. Ждём её, а не просто переключатель:
  // сборка примеров грузится асинхронно, а при смене версии на месте ещё может стоять старый пример
  const mounted = (version: 2 | 3) =>
    expect
      .poll(() => checks.evaluate((el, v) => (v === 3 ? !!el.firstElementChild && "__vue_app__" in el.firstElementChild : [...el.querySelectorAll("*")].some((e) => "__vue__" in e)), version), { timeout: 30_000 })
      .toBe(true)
  await mounted(3)
  await expect(checks.getByRole("switch")).toBeVisible()
  await page.getByRole("button", { name: "Код", exact: true }).first().click()
  await expect(page.getByLabel("Код примера").first()).toContainText('from "@mgc/ui-vue"')

  await choose(page, "Vue 2")
  await mounted(2)
  await expect(checks.getByRole("switch")).toBeVisible()
  await expect(checks.getByRole("switch")).toHaveCount(1)

  await page.reload()
  await mounted(2)
  await expect(checks.getByRole("switch")).toBeVisible()
  await page.getByRole("button", { name: "Код", exact: true }).first().click()
  await expect(page.getByLabel("Код примера").first()).toContainText('from "@mgc/ui-vue2"')
  await expect(page.getByLabel("Код примера").first()).toContainText("<MgcSwitch")

  await choose(page, "React")
  await expect(page.locator("[data-vue-example]")).toHaveCount(0)
})

test("переключатель работает с клавиатуры", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "сегменты — на широком экране")
  await openIn(page, "react", "buttons")
  const group = page.getByRole("radiogroup", { name: "Фреймворк" })
  await group.getByRole("radio", { name: "React" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(group.getByRole("radio", { name: "Vue 3" })).toBeChecked()
  await expect(group.getByRole("radio", { name: "Vue 3" })).toBeFocused()
})

test("экран без версии Vue честно об этом говорит, общие страницы не меняются", async ({ page }) => {
  await openIn(page, "vue2", "tpl-registry")
  await expect(page.getByText("Этот экран показан на React")).toBeVisible()
  await page.goto("/#colors")
  await waitForVue(page)
  await expect(page.getByRole("heading", { level: 1, name: "Цвета" })).toBeVisible()
  await expect(page.getByText("Этот экран показан на React")).toHaveCount(0)
})

for (const framework of VUE) {
  for (const id of Object.keys(META)) {
    for (const theme of ["light", "dark"] as const) {
      test(`${framework} · ${id} · ${theme}: запускается, помещается, axe`, async ({ page }) => {
        const errors = collectErrors(page)
        await openIn(page, framework, id, theme)
        for (const [name] of META[id]) {
          const box = example(page, `${id}/${name}`)
          await box.scrollIntoViewIfNeeded()
          await expect(box.locator("div > *").first()).toBeAttached()
          expect((await box.boundingBox())!.height, `${id}/${name}`).toBeGreaterThan(15)
        }
        await page.evaluate(() => scrollTo(0, 0))
        await page.waitForTimeout(400)
        const ids = await page.evaluate(() => {
          const all = [...document.querySelectorAll("main [id]")].map((e) => e.id)
          return all.filter((x, i) => all.indexOf(x) !== i)
        })
        expect(ids, "повторяющиеся id").toEqual([])
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(overflow, "горизонтальная прокрутка").toBeLessThanOrEqual(0)
        const { violations } = await new AxeBuilder({ page })
          .include("main")
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .exclude("[disabled], [aria-disabled='true'], [data-disabled]")
          .analyze()
        expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([])
        expect(errors).toEqual([])
      })
    }
  }

  test(`${framework}: поведение — формы, таблица, окна, меню, графики, перетаскивание`, async ({ page }, info) => {
    test.setTimeout(120_000)
    const errors = collectErrors(page)
    await openIn(page, framework, "forms")
    const form = example(page, "forms/request")
    await expect(form.getByText("Формат: две буквы")).toBeVisible()
    await form.getByLabel("Инвентарный номер").fill("ПР-0042")
    await expect(form.getByText("Формат: две буквы")).toHaveCount(0)
    await expect(form.getByRole("button", { name: "Создать" })).toBeEnabled()
    await form.getByRole("combobox", { name: "Цех" }).click()
    await page.getByRole("option", { name: "Сварочный цех" }).click()
    await expect(form.getByRole("combobox", { name: "Цех" })).toHaveText("Сварочный цех")

    await page.goto("/#tables")
    await waitForVue(page)
    const table = example(page, "tables/data-table")
    await table.getByRole("textbox", { name: "Поиск по заявкам" }).fill("Течь")
    await expect(table.getByText("1–6 из 6")).toBeVisible()
    await table.locator("tbody tr, [role=list] [role=listitem]").first().click({ position: { x: 200, y: 12 } })
    await expect(table.getByText("Открыта заявка: ЗН-2026-482")).toBeVisible()

    await page.goto("/#overlays")
    await waitForVue(page)
    await example(page, "overlays/dialog").getByRole("button", { name: "Закрыть заявку" }).click()
    const dialog = page.getByRole("dialog", { name: "Закрыть заявку?" })
    await dialog.getByLabel("Что сделано").fill("Замена")
    await dialog.getByRole("button", { name: "Закрыть заявку" }).click()
    await expect(dialog).toHaveCount(0)
    await example(page, "overlays/drawer").getByRole("button", { name: "Зафиксировать простой" }).click()
    await page.getByRole("dialog", { name: "Причина простоя" }).getByRole("button", { name: "Наладка" }).click()
    await page.getByRole("dialog", { name: "Причина простоя" }).getByRole("button", { name: "Сохранить" }).click()
    await expect(example(page, "overlays/drawer")).toContainText("Причина: Наладка")

    await page.goto("/#dropdowns")
    await waitForVue(page)
    const menu = example(page, "dropdowns/menu")
    await menu.getByRole("button", { name: "Действия с заявкой" }).click()
    await page.getByRole("menuitem", { name: "Дублировать" }).click()
    await expect(menu.getByText("Выбрано: Дублировать")).toBeVisible()
    const cb = example(page, "dropdowns/combobox")
    await cb.getByRole("combobox", { name: "Оборудование" }).click()
    await cb.getByRole("combobox", { name: "Оборудование" }).pressSequentially("робот")
    await expect(page.locator("[data-slot=combobox-content]").getByRole("option")).toHaveCount(2)
    await page.keyboard.press("Escape")

    await page.goto("/#charts")
    await waitForVue(page)
    const chart = example(page, "charts/output")
    await chart.scrollIntoViewIfNeeded()
    await expect(chart.locator(".v-charts-x-axis")).toContainText("ПнВтСрЧтПт")
    await expect(chart.locator("g[aria-hidden=true] > line")).toHaveCount(10)
    await chart.getByRole("button", { name: "Таблица" }).click()
    await expect(chart.getByRole("cell", { name: "455" })).toBeVisible()

    await page.goto("/#feedback")
    await waitForVue(page)
    await example(page, "feedback/toast").getByRole("button", { name: "Успех" }).click()
    await expect(page.getByText("Заявка создана")).toBeVisible()

    if (info.project.name === "desktop") {
      await page.goto("/#widgets")
      await waitForVue(page)
      const list = example(page, "widgets/list")
      await list.getByRole("button", { name: "Переместить: Резка" }).focus()
      await page.keyboard.press("Space")
      await page.keyboard.press("ArrowDown")
      await page.waitForTimeout(400)
      await page.keyboard.press("Space")
      await expect(list.locator("li span.mgc\\:font-medium")).toHaveText(["Гибка", "Резка", "Сварка", "Окраска"])
    }
    expect(errors).toEqual([])
  })
}

for (const framework of ["react", ...VUE] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`заголовки · ${framework} · ${theme}: графитовая плашка, белый текст, ничего не выходит за край`, async ({ page }) => {
      await openIn(page, framework, "layout", theme)
      const section = page.locator("section[data-toc='Заголовки страницы и раздела']")
      await section.scrollIntoViewIfNeeded()
      const plate = section.locator("[data-slot=page-title-plate][data-variant=solid]").first()
      await expect(plate.getByRole("heading", { name: "Мониторинг почты" })).toBeVisible()
      const lightness = (css: "backgroundColor" | "color") =>
        plate.evaluate((el, prop) => {
          const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!
          canvas.fillStyle = getComputedStyle(el)[prop]
          canvas.fillRect(0, 0, 1, 1)
          return canvas.getImageData(0, 0, 1, 1).data[0]
        }, css)
      expect(await lightness("backgroundColor")).toBeLessThan(70)
      expect(await lightness("color")).toBeGreaterThan(200)
      const box = (await section.boundingBox())!
      for (const el of await section.locator("[data-slot=page-title], [data-slot=section-title], [data-slot=page-title] button").all()) {
        const b = (await el.boundingBox())!
        expect(b.x + b.width).toBeLessThanOrEqual(box.x + box.width + 1)
      }
      await section.getByRole("button", { name: "Вернуться" }).click()
      await expect(page.getByText("Возврат к списку заявок")).toBeVisible()
      await expect(page.locator("main h1")).toHaveCount(1)
    })
  }
}

test("«Установка»: команды, запрос для ИИ и вкладки — для выбранного фреймворка, архивы на месте", async ({ page, request }) => {
  await openIn(page, "react", "install")
  const prompt = page.getByLabel("Запрос для ИИ", { exact: true }).first()
  await expect(prompt).toContainText("Фреймворк: React")
  await expect(prompt).not.toContainText("mgc-ui-vue")
  await expect(page.getByRole("tab", { name: "Next.js" })).toBeVisible()

  await choose(page, "Vue 3")
  await expect(prompt).toContainText(/mgc-tokens-[\d.]+\.tgz \S+mgc-ui-vue-[\d.]+\.tgz/)
  await page.getByRole("tab", { name: "Vue 3 + Vuetify" }).click()
  await expect(page.getByText('import "@mgc/ui-vue/isolated.css"')).toBeVisible()

  await choose(page, "Vue 2")
  await expect(prompt).toContainText(/mgc-tokens-[\d.]+\.tgz \S+mgc-ui-vue2-[\d.]+\.tgz/)
  await expect(page.getByRole("tab", { name: "Vue 2 + Vuetify" })).toHaveAttribute("aria-selected", "true")
  await expect(page.getByText('import "@mgc/ui-vue2/styles.css"').first()).toBeVisible()
  await expect(page.getByRole("tab", { name: "Next.js" })).toHaveCount(0)

  const latest = (await (await request.get("/download/latest.json")).json()) as { packages: Record<string, { file: string }> }
  expect(Object.keys(latest.packages)).toEqual(["@mgc/ui", "@mgc/tokens", "@mgc/ui-vue", "@mgc/ui-vue2"])
  for (const { file } of Object.values(latest.packages)) {
    const response = await request.get(`/download/${file}`)
    expect(response.headers()["content-type"], file).not.toContain("text/html")
    await expect(page.locator(`a[href$="${file}"]`)).toHaveCount(1)
  }
})
