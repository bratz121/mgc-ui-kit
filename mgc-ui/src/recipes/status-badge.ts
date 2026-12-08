import { parts } from "./parts"

/* Рецепт statusBadge — общие классы React (src/components) и Vue (packages/ui-vue). */
export const statusBadge = parts({
  cancelled: "border-dashed border-border bg-transparent text-muted-foreground line-through decoration-muted-foreground/60",
})

/* Счётчик просрочки у названия записи: значок часов и число, destructive-soft + destructive. */
export const overdueBadge = parts({
  root: "h-5 gap-1 px-1.5 font-mono text-xs tabular-nums [&>svg]:size-3!",
  unknown: "border-dashed border-border bg-transparent text-muted-foreground",
})
