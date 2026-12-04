import { expect, test } from "@playwright/test"

import { collectErrors, openPage, PAGE_IDS, type Theme } from "./helpers"

/*
 * Вёрстка: нет горизонтальной прокрутки страницы, видимые элементы не вылезают
 * за свою карточку (если между ними нет прокручиваемого контейнера), нет ошибок консоли.
 * Запускается на desktop (1440) и mobile (Pixel 7) в обеих темах.
 */
const THEMES: Theme[] = ["light", "dark"]

for (const theme of THEMES) {
  for (const id of PAGE_IDS) {
    test(`вёрстка · ${theme} · ${id}`, async ({ page }) => {
      const errors = collectErrors(page)
      await openPage(page, id, theme)

      const problems = await page.evaluate(() => {
        const out: string[] = []
        const de = document.documentElement
        if (de.scrollWidth > de.clientWidth + 1) out.push(`горизонтальная прокрутка страницы: ${de.scrollWidth}px > ${de.clientWidth}px`)
        const visible = (e: Element) => {
          const s = getComputedStyle(e)
          if (s.opacity === "0" || s.visibility === "hidden" || s.clip !== "auto") return false
          if (e.tagName === "INPUT" && s.position === "absolute") return false
          const r = e.getBoundingClientRect()
          return r.width > 1 && r.height > 1
        }
        for (const card of document.querySelectorAll("main [data-slot=card], main .rounded-xl")) {
          const cr = card.getBoundingClientRect()
          // карточка, которая прокручивается сама (таблица в рамке), — содержимое шире неё по замыслу
          if (!cr.width || getComputedStyle(card).overflowX !== "visible") continue
          for (const e of card.querySelectorAll("*")) {
            const r = e.getBoundingClientRect()
            if (!(r.right > cr.right + 2 || r.left < cr.left - 2) || !visible(e)) continue
            let p = e.parentElement
            let scroll = false
            while (p && p !== card) {
              if (getComputedStyle(p).overflowX !== "visible") {
                scroll = true
                break
              }
              p = p.parentElement
            }
            if (scroll || e.closest(".recharts-tooltip-wrapper") || e.classList.contains("sr-only")) continue
            out.push(`вылезает за карточку: <${e.tagName.toLowerCase()} class="${String((e as HTMLElement).className).slice(0, 60)}">`)
            break
          }
          if (out.length > 5) break
        }
        return out
      })

      expect(problems, problems.join("\n")).toEqual([])
      expect(errors.filter((e) => !e.includes("favicon")), errors.join("\n")).toEqual([])
    })
  }
}
