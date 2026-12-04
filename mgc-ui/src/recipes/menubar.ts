import { parts } from "./parts"

/* Рецепт menubar — общие классы React (src/components) и Vue (packages/ui-vue). */
export const menubar = parts({
  root: "flex h-8 items-center gap-0.5 rounded-lg border p-[3px]",
  checkMark: "pointer-events-none absolute left-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
  label: "px-1.5 py-1 text-sm font-medium data-inset:pl-7",
})
