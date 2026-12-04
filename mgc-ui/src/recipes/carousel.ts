import { parts } from "./parts"

/* Рецепт carousel — общие классы React (src/components) и Vue (packages/ui-vue). */
export const carousel = parts({
  item: "min-w-0 shrink-0 grow-0 basis-full",
  previous: "-top-12 left-1/2 -translate-x-1/2 rotate-90",
  next: "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
})
