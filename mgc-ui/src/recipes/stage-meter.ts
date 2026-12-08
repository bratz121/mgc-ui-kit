import { parts } from "./parts"

/*
 * Рецепт этапов процесса: StageMeter (шкала в ячейке) и StageDistribution (распределение над реестром).
 * Цвета: пройдено — приглушённый акцент модуля, текущий — акцент модуля, впереди — muted, замечания — destructive.
 * Выбранный этап в распределении — графит и selected, не акцент модуля.
 */
export const stageMeter = parts({
  root: "flex w-full max-w-52 min-w-0 flex-col gap-1",
  track: "flex h-1.5 gap-0.5",
  segment: "min-w-0.5 flex-1 rounded-[1px]",
  done: "bg-[color-mix(in_oklch,var(--module-accent)_38%,var(--muted))]",
  current: "bg-module-accent",
  upcoming: "bg-muted shadow-[inset_0_0_0_1px_var(--border)]",
  problem: "bg-destructive",
  caption: "flex min-w-0 items-baseline gap-1.5 text-xs leading-4 text-muted-foreground",
  count: "shrink-0 font-mono text-foreground tabular-nums",
  name: "min-w-0 truncate",
})

export const stageDistribution = parts({
  root: "flex w-full min-w-0 items-stretch gap-1 overflow-x-auto pb-0.5",
  item: "group/stage flex min-w-14 flex-1 cursor-pointer flex-col items-center gap-1 rounded-md px-1 pt-1.5 pb-2 text-center outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-selected aria-pressed:hover:bg-selected",
  count: "text-sm leading-5 font-semibold tabular-nums",
  plot: "flex h-14 w-full items-end justify-center",
  bar: "w-full max-w-8 rounded-t-sm bg-[color-mix(in_oklch,var(--foreground)_16%,transparent)] transition-[height] duration-300 ease-out group-hover/stage:bg-[color-mix(in_oklch,var(--foreground)_26%,transparent)] group-aria-pressed/stage:bg-primary motion-reduce:transition-none",
  label: "line-clamp-2 text-[11px] leading-tight text-muted-foreground group-aria-pressed/stage:font-medium group-aria-pressed/stage:text-foreground",
})
