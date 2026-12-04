import { parts } from "./parts"

/* Рецепт statCard — общие классы React (src/components) и Vue (packages/ui-vue). */
export const statCard = parts({
  miniChart: "relative h-[60px] w-[120px] shrink-0",
  miniChartLabel: "absolute inset-x-0 bottom-0 text-center text-[11px] leading-none text-(--stat-label)",
  shareBar: "h-1.5 overflow-hidden rounded-full bg-[color-mix(in_oklch,var(--stat-accent)_16%,transparent)]",
})
