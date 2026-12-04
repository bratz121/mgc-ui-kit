import { parts } from "./parts"

/* Рецепт gantt — общие классы React (src/components) и Vue (packages/ui-vue). */
export const gantt = parts({
  empty: "w-full rounded-lg border px-4 py-8 text-center text-sm text-muted-foreground",
  root: "w-full min-w-0 overflow-x-auto rounded-lg border bg-card text-card-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [--gantt-title:9rem] sm:[--gantt-title:15rem]",
})
