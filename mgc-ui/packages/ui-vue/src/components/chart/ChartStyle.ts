import { defineComponent, h, type PropType } from "vue"

import type { ChartConfig } from "./context"

/** Цвета серий как CSS-переменные --color-<ключ> для обеих тем. ChartContainer ставит его сам. */
export const ChartStyle = defineComponent({
  name: "ChartStyle",
  props: { id: { type: String, required: true }, config: { type: Object as PropType<ChartConfig>, required: true } },
  setup(props) {
    return () => {
      const entries = Object.entries(props.config).filter(([, c]) => c.theme ?? c.color)
      if (!entries.length) return null
      const block = (prefix: string, theme: "light" | "dark") =>
        `${prefix} [data-chart=${props.id}] {\n${entries.map(([key, c]) => `  --color-${key}: ${c.theme?.[theme] ?? c.color};`).join("\n")}\n}`
      return h("style", { innerHTML: `${block("", "light")}\n${block(".dark", "dark")}` })
    }
  },
})
