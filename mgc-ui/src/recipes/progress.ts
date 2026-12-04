import { parts } from "./parts"

/* Рецепт progress — общие классы React (src/components) и Vue (packages/ui-vue). */
export const progress = parts({
  track: "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted",
  value: "ml-auto text-sm text-muted-foreground tabular-nums",
})
