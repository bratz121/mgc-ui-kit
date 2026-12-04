import { expect, test, type Locator, type Page } from "@playwright/test"

import { openPage, PAGE_IDS, type Theme } from "./helpers"

/*
 * Всплывающие окна: каждый триггер (меню, поповер, селект, комбобокс, диалог, панель, drawer)
 * открывает окно, окно видно целиком, имеет фон темы, не закрывается само и закрывается по Esc.
 * Настоящие клики Playwright — как у пользователя.
 */
const TRIGGERS =
  'main [data-slot$="-trigger"]:not([data-slot=tooltip-trigger]):not([data-slot=tabs-trigger]):not([data-slot=accordion-trigger]):not([data-slot=collapsible-trigger]):not([data-slot=hover-card-trigger]):not([data-slot=context-menu-trigger])'
const POPUPS =
  "[role=dialog]:visible, [role=alertdialog]:visible, [role=menu]:visible, [role=listbox]:visible, [data-slot=popover-content]:visible, [data-slot=navigation-menu-content]:visible"

/** Одинаковые триггеры (меню «⋯» в каждой строке таблицы) проверяем по одному разу. */
async function uniqueTriggers(page: Page) {
  const all = page.locator(TRIGGERS)
  const n = await all.count()
  const seen = new Set<string>()
  const out: { loc: Locator; name: string }[] = []
  for (let i = 0; i < n; i++) {
    const t = all.nth(i)
    if (!(await t.isVisible()) || (await t.isDisabled())) continue
    const slot = (await t.getAttribute("data-slot")) ?? ""
    const label = ((await t.getAttribute("aria-label")) ?? (await t.innerText())).trim().replace(/\d[\d\s-]*/g, "#").slice(0, 30)
    const key = `${slot}|${label}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push({ loc: t, name: `${slot} «${label}»` })
  }
  return out
}

const THEMES: Theme[] = ["light", "dark"]

for (const theme of THEMES) {
  for (const id of PAGE_IDS) {
    test(`окна · ${theme} · ${id}`, async ({ page }, info) => {
      test.skip(info.project.name !== "desktop" && theme === "dark", "мобильный — только светлая тема")
      await openPage(page, id, theme)
      const triggers = await uniqueTriggers(page)
      const problems: string[] = []

      for (const { loc, name } of triggers) {
        await page.keyboard.press("Escape")
        const before = await page.locator(POPUPS).count()
        await loc.scrollIntoViewIfNeeded()
        await loc.click()
        const popup = page.locator(POPUPS).nth(before)
        try {
          await popup.waitFor({ state: "visible", timeout: 2_000 })
        } catch {
          problems.push(`${name}: не открылось`)
          continue
        }
        // окно выезжает с анимацией: меряем, когда оно перестало двигаться — несколько одинаковых замеров подряд
        // (под нагрузкой анимация дольше обычных 400 мс). Ждать getAnimations() нельзя: у части окон есть
        // приостановленные анимации, и тест на каждом окне терял секунды до лимита.
        await popup
          .evaluate((el) => new Promise<void>((done) => {
            const t0 = performance.now()
            let last = ""
            let same = 0
            const tick = () => {
              const r = el.getBoundingClientRect()
              const now = `${r.x}|${r.y}|${r.width}|${r.height}|${getComputedStyle(el).opacity}`
              // кадр мог не отрисоваться между замерами — поэтому ещё и нет идущих анимаций у самого окна
              const moving = el.getAnimations().some((a) => a.playState === "running")
              same = now === last && !moving ? same + 1 : 0
              last = now
              if (same >= 3 || performance.now() - t0 > 3000) done()
              else setTimeout(tick, 50)
            }
            tick()
          }))
          .catch(() => {})
        if (!(await popup.isVisible())) {
          problems.push(`${name}: закрылось само`)
          continue
        }
        const box = await popup.boundingBox()
        const vp = page.viewportSize()!
        if (!box || box.width < 20 || box.height < 20) problems.push(`${name}: пустое окно`)
        else if (box.x < -1 || box.x + box.width > vp.width + 1) problems.push(`${name}: выходит за край экрана по ширине`)
        // фон окна: у самого окна или у его поверхности
        const opaque = await popup.evaluate((el) => {
          const alpha = (c: string) => (c === "transparent" ? 0 : c.startsWith("rgba") ? parseFloat(c.split(",")[3]) : c.includes("/") ? parseFloat(c.split("/")[1]) : 1)
          // фон может быть на самом окне, на первых потомках или на обёртке-viewport (NavigationMenu)
          const up: Element[] = []
          for (let p = el.parentElement; p && p !== document.body && up.length < 3; p = p.parentElement) up.push(p)
          const nodes = [el, ...[...el.querySelectorAll("*")].slice(0, 5), ...up]
          return nodes.some((n) => alpha(getComputedStyle(n).backgroundColor) > 0.5)
        })
        if (!opaque) problems.push(`${name}: прозрачный фон`)
        // Esc работает, когда фокус уже в окне — как у человека, который сначала видит окно.
        // Без этого под нагрузкой тест изредка жмёт Esc раньше, чем окно забрало фокус: при семи браузерах
        // параллельно фокус переходит дольше секунды, поэтому ждём до 3 с (на быстрой машине — кадр-другой).
        await popup
          .evaluate((el) => new Promise<void>((done) => {
            const t0 = performance.now()
            const tick = () => (el.contains(document.activeElement) || performance.now() - t0 > 3000 ? done() : requestAnimationFrame(tick))
            tick()
          }))
          .catch(() => {})
        await page.keyboard.press("Escape")
        // у drawer анимация выезда длиннее, чем у меню; под нагрузкой анимации тянутся — ждём до 3 с
        const closesOnEsc = () =>
          expect
            .poll(() => page.locator(POPUPS).count(), { timeout: 3_000 })
            .toBeLessThanOrEqual(before)
            .then(() => true, () => false)
        let closed = await closesOnEsc()
        if (!closed) {
          // фокус под нагрузкой мог так и не дойти до окна — тогда Esc ушёл мимо. Ставим фокус в окно и жмём ещё раз:
          // окно, которое не закрывается по Esc на самом деле, не закроется и сейчас
          await popup.evaluate((el) => (el.contains(document.activeElement) ? null : (el as HTMLElement).focus())).catch(() => {})
          await page.keyboard.press("Escape")
          closed = await closesOnEsc()
        }
        if (!closed) {
          problems.push(`${name}: не закрылось по Esc`)
          // закрыть и дождаться: иначе открытое окно помешает следующим триггерам, и одна ошибка даст несколько
          await page.mouse.click(2, 2)
          await expect.poll(() => page.locator(POPUPS).count(), { timeout: 3_000 }).toBeLessThanOrEqual(before).catch(() => {})
        }
      }
      expect(problems, problems.join("\n")).toEqual([])
    })
  }
}
