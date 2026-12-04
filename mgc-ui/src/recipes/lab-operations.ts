import { parts } from "./parts"

/* Рецепт labOperations — общие классы React (src/components) и Vue (packages/ui-vue). */
export const labOperations = parts({
  viewModes: "inline-flex w-fit max-w-full flex-wrap gap-1 rounded-lg border bg-muted p-1",
  viewMode: "relative flex min-h-8 items-center gap-1.5 rounded-md px-2 text-sm font-medium pointer-coarse:min-h-11 hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring",
})
