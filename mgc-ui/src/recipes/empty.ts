import { parts } from "./parts"

/* Рецепт empty — общие классы React (src/components) и Vue (packages/ui-vue). */
export const empty = parts({
  root: "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance",
  header: "flex max-w-sm flex-col items-center gap-2",
  mediaBase: "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  mediaVariantIcon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4",
  title: "font-heading text-sm font-medium tracking-tight",
  description: "text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
  content: "flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance",
})

/* Empty variant="inline": строка с пунктирной рамкой — подсказка слева, кнопка «Добавить» справа (пустой раздел записи). */
export const emptyInline = parts({
  root: "flex-row flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed p-4 text-left *:data-[slot=empty-header]:items-start *:data-[slot=empty-content]:w-auto *:data-[slot=empty-content]:items-end",
})
