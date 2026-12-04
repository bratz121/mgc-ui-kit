import { parts } from "./parts"

/* Рецепт okNok — общие классы React (src/components) и Vue (packages/ui-vue). */
export const okNok = parts({
  root: "inline-flex items-center justify-center gap-1.5 rounded-lg border bg-card font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
  sizeLg: "h-14 min-w-24 px-4 text-base",
  sizeSm: "h-8 min-w-16 px-2.5 text-xs pointer-coarse:h-11",
})
