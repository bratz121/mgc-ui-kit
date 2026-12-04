import { parts } from "./parts"

/* Рецепт chartLegend — общие классы React (src/components) и Vue (packages/ui-vue). */
export const chartLegend = parts({
  root: "flex gap-x-1 gap-y-1 text-sm",
  item: "inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 text-left transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
})
