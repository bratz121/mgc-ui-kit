import { parts } from "./parts"

/* Рецепт timeline — общие классы React (src/components) и Vue (packages/ui-vue). */
export const timeline = parts({
  root: "flex w-full min-w-0 flex-col",
  group: "mb-3 text-xs font-semibold text-muted-foreground",
  item: "group/item relative flex min-w-0 gap-3 pb-6 last:pb-0",
  connector: "absolute top-9 bottom-1 left-4 w-px -translate-x-1/2 bg-border group-last/item:hidden",
  dot: "flex size-8 items-center justify-center rounded-full [&_svg]:size-4",
  body: "flex min-w-0 flex-1 flex-col gap-1 pt-1.5",
  heading: "flex flex-wrap items-center gap-x-2 gap-y-1",
  title: "min-w-0 text-sm leading-5 font-medium break-words",
  meta: "flex flex-wrap gap-x-2 text-xs text-muted-foreground",
  content: "mt-1 min-w-0 text-sm text-pretty break-words",
})
