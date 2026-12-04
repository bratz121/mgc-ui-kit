import { parts } from "./parts"

/* Рецепт combobox — общие классы React (src/components) и Vue (packages/ui-vue). */
export const combobox = parts({
  item: "pointer-events-none absolute right-2 flex size-4 items-center justify-center",
  label: "px-2 py-1.5 text-xs text-muted-foreground",
  separator: "-mx-1 my-1 h-px bg-border",
})
