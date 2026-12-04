import { parts } from "./parts"

/* Рецепт scrollArea — общие классы React (src/components) и Vue (packages/ui-vue). */
export const scrollArea = parts({
  viewport: "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
  scrollbar: "flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent",
  thumb: "relative flex-1 rounded-full bg-border",
})
