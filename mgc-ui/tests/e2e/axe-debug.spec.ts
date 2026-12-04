import AxeBuilder from "@axe-core/playwright"
import { test } from "@playwright/test"

import { openPage } from "./helpers"

/* Отладка: печатает HTML элементов-нарушителей axe. Запуск: AXE_DEBUG=1 npx playwright test axe-debug */
test.skip(!process.env.AXE_DEBUG, "только для отладки")

for (const id of ["dropdowns", "forms", "colors", "layout"]) {
  test(`axe debug · ${id}`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop")
    await openPage(page, id)
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).exclude(".recharts-surface").analyze()
    for (const v of r.violations) {
      
      for (const n of v.nodes.slice(0, 4)) console.log(`[${id}] ${v.id}: ${n.html.slice(0, 220)}`)
    }
  })
}
