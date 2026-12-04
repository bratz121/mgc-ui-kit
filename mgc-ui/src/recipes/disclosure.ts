import { parts } from "./parts"

/* Рецепт disclosure — общие классы React (src/components) и Vue (packages/ui-vue). */
export const disclosure = parts({
  root: "flex flex-col items-start gap-1",
  toggle: "rounded-sm text-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50",
})
