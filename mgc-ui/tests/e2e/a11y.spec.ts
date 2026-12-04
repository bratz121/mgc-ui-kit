import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { openPage, PAGE_IDS, type Theme } from "./helpers"

/*
 * Доступность (axe-core, WCAG 2.1 AA) на каждой странице в обеих темах:
 * контраст текста, подписи полей и кнопок, роли ARIA, порядок заголовков и т. п.
 * Только desktop — на мобильной ширине правила те же, а прогон вдвое дольше.
 */
const THEMES: Theme[] = ["light", "dark"]

for (const theme of THEMES) {
  for (const id of PAGE_IDS) {
    test(`доступность · ${theme} · ${id}`, async ({ page }, info) => {
      test.skip(info.project.name !== "desktop", "только desktop")
      await openPage(page, id, theme)
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        // Декоративные SVG графиков Recharts и превью-«телефоны» витрины не входят в продукт
        .exclude(".recharts-surface")
        // контраст проверяем отдельно: неактивные элементы WCAG 1.4.3 не требует
        .disableRules(["color-contrast"])
        .analyze()
      const contrast = await new AxeBuilder({ page })
        .withRules(["color-contrast"])
        .exclude(".recharts-surface")
        .exclude("[disabled], [aria-disabled='true'], [data-disabled], :disabled")
        .analyze()
      const violations = [...result.violations, ...contrast.violations].map(
        (v) => `${v.id} (${v.impact}): ${v.help}\n` + v.nodes.slice(0, 3).map((n) => `   → ${n.target.join(" ")} — ${n.failureSummary?.split("\n")[1] ?? ""}`).join("\n")
      )
      expect(violations, violations.join("\n")).toEqual([])
    })
  }
}
