import { parts } from "./parts"

/* Рецепт editInPlace — общие классы React (src/components) и Vue (packages/ui-vue). */
export const editInPlace = parts({
  trigger: "group/edit -mx-2 inline-flex min-h-8 max-w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none pointer-coarse:min-h-11",
})
