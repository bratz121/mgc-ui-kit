import { parts } from "./parts"

/* Рецепт dataTable — общие классы DataTable в React (src/components/mgc/data-table.tsx) и Vue (packages/ui-vue/…/data-table). */
export const dataTable = parts({
  /** Подвал: «1–10 из 134», размер страницы, листание; в виртуальной прокрутке — число строк. */
  footer: "flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t px-4 py-3 text-sm",
  /** Строки, пока сервер грузит следующую страницу: видны, но приглушены и не нажимаются. */
  busy: "pointer-events-none opacity-60 transition-opacity duration-150",
  /** Пустой отступ виртуальной прокрутки — держит высоту невидимых строк. */
  spacer: "border-0 p-0 hover:bg-transparent",
  /** «Показать ещё» под карточками в виртуальной прокрутке. */
  more: "flex justify-center border-t p-3",
})

/* Раскрываемая строка, чипы фильтров, вкладки статусов и быстрые фильтры панели DataTable. */
export const dataTableExpand = parts({
  head: "w-10 pr-0",
  cell: "w-10 pr-0",
  button: "inline-flex size-7 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-200 aria-expanded:text-foreground aria-expanded:[&_svg]:rotate-90 motion-reduce:[&_svg]:transition-none",
  row: "bg-selected! hover:bg-selected!",
  panelRow: "bg-selected! hover:bg-selected!",
  panelCell: "px-4 pt-1 pb-4 whitespace-normal first:pl-14",
  panel: "animate-in fade-in slide-in-from-top-2 duration-250 ease-out motion-reduce:animate-none",
  sheetBody: "overflow-y-auto px-4 pb-6 text-sm",
})

export const dataTableToolbar = parts({
  chips: "flex flex-wrap items-center gap-1.5 border-b px-3 py-2",
  chip: "inline-flex h-7 items-center gap-1 rounded-md bg-selected pr-0.5 pl-2.5 text-[13px]",
  chipLabel: "text-muted-foreground",
  chipText: "max-w-64 truncate font-medium",
  chipRemove: "inline-flex size-6 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-background/70 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-3.5",
  tabCount: "text-xs text-muted-foreground tabular-nums group-aria-pressed/toggle:text-foreground",
  quick: "border-dashed aria-pressed:border-solid aria-pressed:bg-selected",
  quickDestructive: "aria-pressed:border-destructive/40 aria-pressed:bg-destructive-soft aria-pressed:text-destructive aria-pressed:hover:bg-destructive-soft",
})
