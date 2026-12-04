import { parts } from "./parts"

/* Рецепт inspectionViews — общие классы React (src/components) и Vue (packages/ui-vue). */
export const inspectionViews = parts({
  diff: "min-w-0 overflow-hidden rounded-xl border bg-card",
  diffSummary: "border-b px-3 py-2 text-sm text-muted-foreground",
  diffLine: "grid grid-cols-[2ch_2ch_1ch_minmax(0,1fr)] gap-2 px-3 py-1.5 font-mono text-xs sm:grid-cols-[3ch_3ch_1ch_minmax(0,1fr)]",
  jsonList: "divide-y divide-border rounded-xl border bg-card",
  jsonRow: "flex min-w-0 flex-wrap items-center gap-1 p-1.5",
})
