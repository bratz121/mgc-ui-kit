import { parts } from "./parts"

/* Рецепт breadcrumb — общие классы React (src/components) и Vue (packages/ui-vue). */
export const breadcrumb = parts({
  list: "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground",
  ellipsis: "flex size-5 items-center justify-center [&>svg]:size-4",
})
