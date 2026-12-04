import { parts } from "./parts"

/* Рецепт crossNav — общие классы React (src/components) и Vue (packages/ui-vue). */
export const crossNav = parts({
  switcherGrid: "grid grid-cols-2 gap-1 sm:grid-cols-3",
  switcherTile: "flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-lg p-2 text-center text-xs leading-tight transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
  moduleLink: "group inline-flex max-w-full items-center gap-2 rounded-lg border bg-card py-1.5 pr-2.5 pl-1.5 text-sm transition-colors outline-none hover:border-foreground/30 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
  linkText: "flex min-w-0 flex-col leading-tight",
  relatedRecords: "flex flex-col divide-y rounded-xl border bg-card",
})
