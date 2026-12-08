import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

import { expect, test, type Page } from "@playwright/test"

import { openPage } from "./helpers"

/*
 * Слои цвета (docs/01-principles.md → «Красный — сигнал»):
 * красный — «Критично», опасные действия и счётчик просроченного; акцент модуля — логотип, маркер модуля
 * и «где я»: слеш активного раздела, активная вкладка, прогресс, нижнее меню (--module-accent, у платформы графитовый).
 */
const ROOT = fileURLToPath(new URL("../../", import.meta.url))
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : /\.(tsx?|vue)$/.test(e.name) ? [join(dir, e.name)] : []
  )
const SOURCES = ["src/components", "src/recipes", "packages/ui-vue/src"]
  .flatMap((d) => walk(join(ROOT, d)))
  .map((p) => ({ name: p.slice(ROOT.length).replaceAll("\\", "/"), code: readFileSync(p, "utf8") }))

/** Маркер модуля и окно входа модуля — там цвет модуля и есть смысл. Маркер заполненного раздела записи — тоже (section-panel). */
const MARKER = /ui\/badge\.tsx$|recipes\/(badge|module-login|section-panel)\.ts$|badge\/variants\.ts$|platform\/module-login\.tsx$|platform\/ModuleLogin\.vue$/
/** Где разрешён --module-accent: «где я» в навигации и прогрессе (шкала этапов StageMeter — тоже прогресс). */
const WHERE_AM_I = /ui\/(tabs|progress)\.tsx$|recipes\/(tabs|progress|platform-sidebar|module-login|module-loader|stage-meter)\.ts$|tabs\/index\.ts$|ProgressIndicator\.vue$|mobile\/mobile\.tsx$|BottomNav\.vue$|platform-sidebar\.tsx$|PageLink\.vue$|platform\/module-(login|loader)\.tsx$|Module(Login|Loader)\.vue$|mgc\/ring-progress\.tsx$|RingProgress\.vue$/
/**
 * Где красный разрешён: опасные действия, «Критично», счётчик просроченного.
 * И критичные состояния мониторинга: простой, критичный приоритет, точки вне контроля и выбросы, падение на водопаде.
 * Просрочка в реестре: OverdueBadge (status-badge), быстрый фильтр «Только с просрочкой» (data-table);
 * этап и раздел записи с проблемой (stage-meter, section-panel).
 */
const RED = /recipes\/(status-badge|data-table|stage-meter|section-panel)\.ts$|mgc[/]time-scale[.]ts$|mgc\/(dispatch-monitoring|statistics-charts)\.tsx$|dispatch\/(labels\.ts|UptimeHistory\.vue)$|statistics\/(BoxPlot|ControlChart|WaterfallChart)\.vue$|ui\/(badge|button|alert|dropdown-menu|context-menu|menubar)\.tsx$|(badge|button|display)\/variants\.ts$|recipes\/(badge|button|alert|dropdown-menu|context-menu|menubar|platform-sidebar)\.ts$|(context-menu|menubar)\/index\.ts$|DropdownMenuItem\.vue$|platform-sidebar\.tsx$|PlatformSidebar\.vue$|CountPill\.vue$|mobile\/mobile\.tsx$|recipes\/mobile\.ts$|BottomNav\.vue$/

test.describe("код", () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "достаточно одного прогона"))

  test("акцент модуля — только у маркера модуля", () => {
    const bad = SOURCES.filter((f) => !MARKER.test(f.name) && /(-|--)module-(strong|soft|solid)\b/.test(f.code)).map((f) => f.name)
    expect(bad).toEqual([])
  })

  test("акцент «где я» — только у слеша меню, вкладки, прогресса и нижнего меню", () => {
    const bad = SOURCES.filter((f) => !WHERE_AM_I.test(f.name) && /module-accent\b/.test(f.code)).map((f) => f.name)
    expect(bad).toEqual([])
  })

  test("красный — только у «Критично», опасных действий и просроченного", () => {
    const bad = SOURCES.filter((f) => !RED.test(f.name) && /(bg|text|border|ring|fill|stroke)-destructive|var\(--destructive|(bg|border|ring)-brand\b|var\(--brand/.test(f.code)).map((f) => f.name)
    expect(bad).toEqual([])
    const fields = SOURCES.filter((f) => /invalid[^\s"'`]*:(border|ring|text)-destructive/.test(f.code)).map((f) => f.name)
    expect(fields, "ошибки полей — warning").toEqual([])
  })
})

/** Цвета элементов страницы «Акценты» и меню для выбранного модуля. */
async function layers(page: Page, module: string) {
  // цвет полосы прогресса плавно меняется — меряем без анимаций
  await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important }" })
  await page.evaluate((m) => document.documentElement.setAttribute("data-module", m), module)
  // пример внутри страницы красится своим data-module
  await page.evaluate((m) => document.querySelectorAll("main div[data-module]").forEach((el) => el.setAttribute("data-module", m)), module)
  await page.mouse.move(0, 0)
  await page.waitForTimeout(400)
  return page.evaluate(() => {
    const css = (sel: string, prop: string, pseudo?: string) => {
      const el = document.querySelector(sel)
      if (!el) throw new Error(`нет элемента ${sel}`)
      return getComputedStyle(el, pseudo).getPropertyValue(prop)
    }
    return {
      marker: css('main div[data-module] [data-slot="badge"]', "color"),
      neutral: {
        row: css('main tr[data-state="selected"]', "background-color"),
        checkbox: css('main [data-slot="checkbox"][data-checked]', "background-color"),
      },
      accent: {
        progress: css('main [data-slot="progress-indicator"]', "background-color"),
        tab: css('main [data-slot="tabs-trigger"][data-active]', "background-color", "::after"),
        menu: css('[data-slot="sidebar"] a[aria-current="page"]', "background-color", "::before"),
      },
    }
  })
}

for (const theme of ["light", "dark"] as const) {
  test(`${theme}: выделение и чекбокс одинаковы в модулях; маркер, прогресс, вкладка и меню — цвета модуля`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "боковое меню — на широком экране")
    await openPage(page, "accents", theme)
    const red = await layers(page, "platform")
    const green = await layers(page, "andon")
    expect(green.neutral).toEqual(red.neutral)
    expect(green.marker).not.toBe(red.marker)
    for (const key of Object.keys(green.accent) as (keyof typeof green.accent)[]) {
      expect(green.accent[key], `${key}: цвет модуля`).not.toBe(red.accent[key])
    }
    // нейтральные и акцент платформы — без насыщенности: oklch(L 0 H) или rgb с равными каналами
    for (const [name, value] of Object.entries({ ...red.neutral, ...red.accent })) {
      const n = (value.match(/[\d.]+(?:e-?\d+)?/g) ?? []).map(Number)
      const grey = value.startsWith("rgb") ? n[0] === n[1] && n[1] === n[2] : Math.abs(n[1]) < 0.002
      expect(grey, `${name}: ${value}`).toBe(true)
    }
  })

  test(`${theme}: красный счётчик только у просроченного`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "боковое меню — на широком экране")
    await openPage(page, "overview", theme)
    const pill = (name: string) =>
      page.locator('[data-slot="sidebar"] a', { hasText: name }).locator("span.tabular-nums").evaluate((el) => ({ bg: getComputedStyle(el).backgroundColor, text: el.textContent }))
    const overdue = await pill("Простои и дефекты")
    const plain = await pill("Техобслуживание")
    expect(overdue.text).toContain("просрочено")
    expect(overdue.bg).not.toBe("rgba(0, 0, 0, 0)")
    expect(plain.text).toBe("12")
    expect(plain.bg).toBe("rgba(0, 0, 0, 0)")
  })
}
