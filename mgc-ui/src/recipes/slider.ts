import { parts } from "./parts"

/* Рецепт slider — общие классы React (src/components) и Vue (packages/ui-vue). */
export const slider = parts({
  track: "relative grow overflow-hidden rounded-full bg-muted select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1",
})
