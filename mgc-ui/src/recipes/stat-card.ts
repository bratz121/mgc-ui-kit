import { parts } from "./parts"

/* Рецепт statCard — общие классы React (src/components) и Vue (packages/ui-vue). */
export const statCard = parts({
  miniChart: "relative h-[60px] w-[120px] shrink-0",
  miniChartLabel: "absolute inset-x-0 bottom-0 text-center text-[11px] leading-none text-(--stat-label)",
  shareBar: "h-1.5 overflow-hidden rounded-full bg-[color-mix(in_oklch,var(--stat-accent)_16%,transparent)]",
})

/* Состав показателя: тонкая полоса из 2–3 частей (chart-1…3) и подпись «QRCI 5 · Кайдзен 3». */
export const statCardComposition = parts({
  root: "flex flex-col gap-1.5",
  bar: "flex h-1.5 gap-0.5 overflow-hidden rounded-full",
  part: "h-full min-w-1 first:rounded-l-full last:rounded-r-full",
  caption: "truncate text-xs text-(--stat-label) tabular-nums",
})
