import { parts } from "./parts"

/*
 * Рецепт SectionPanel / SectionAccordion — панель раздела записи поверх Accordion.
 * Вся строка шапки нажимается (растянутый ::before у кнопки-триггера), действие справа — поверх, вне триггера.
 * Раскрытая — рамка темнее, без акцента модуля. Маркер: заполнено — подложка модуля, пусто — пунктир, проблема — destructive-soft.
 */
export const sectionPanel = parts({
  list: "flex w-full flex-col gap-2",
  toolbar: "flex flex-wrap items-center gap-x-3 gap-y-2",
  toolbarStat: "mr-auto text-sm text-muted-foreground tabular-nums",
  item: "group/section rounded-lg border bg-card text-card-foreground transition-colors data-open:border-foreground/30",
  row: "relative flex min-h-14 items-center gap-3 px-4 py-2.5",
  heading: "m-0 flex min-w-0 flex-1",
  trigger: "flex min-w-0 flex-1 items-center gap-3 text-left outline-none before:absolute before:inset-0 before:rounded-[inherit] focus-visible:before:ring-3 focus-visible:before:ring-ring/50",
  marker: "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums [&_svg]:size-3.5",
  markerFilled: "bg-module-soft text-module-strong",
  markerEmpty: "border border-dashed border-muted-foreground/70 text-muted-foreground",
  markerProblem: "bg-destructive-soft text-destructive",
  text: "flex min-w-0 flex-col",
  title: "truncate text-[15px] leading-5 font-semibold",
  summary: "truncate text-sm leading-5 text-muted-foreground group-data-open/section:hidden",
  actions: "relative z-10 flex shrink-0 items-center gap-1",
  chevron: "pointer-events-none size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-open/section:rotate-180 motion-reduce:transition-none",
  panel: "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none",
  body: "border-t px-4 py-4 text-sm",
})
