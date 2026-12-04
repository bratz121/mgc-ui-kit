import { parts } from "./parts"

/* Рецепт versionBadge — общие классы React (src/components) и Vue (packages/ui-vue). */
export const versionBadge = parts({
  root: "inline-flex min-h-7 items-center justify-center gap-1.5 rounded-md px-2 text-[13px] text-muted-foreground tabular-nums transition-colors outline-none hover:bg-foreground/8 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11",
  compact: "flex-col gap-0.5 px-1 py-1 text-xs leading-tight",
  env: "rounded-sm px-1.5 py-0.5 text-xs leading-none font-medium",
  details: "grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm",
  detailsValue: "min-w-0 text-right font-medium break-words tabular-nums",
})
