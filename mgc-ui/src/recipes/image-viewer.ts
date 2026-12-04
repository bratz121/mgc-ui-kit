import { parts } from "./parts"

/* Рецепт imageViewer — общие классы React (src/components) и Vue (packages/ui-vue). */
export const imageViewer = parts({
  body: "flex min-h-0 flex-1 flex-col",
  header: "flex flex-col gap-0.5 border-b border-sidebar-border px-4 py-3 pr-12",
})
