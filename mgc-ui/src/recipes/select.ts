import { parts } from "./parts"

/* Рецепт select — общие классы React (src/components) и Vue (packages/ui-vue). */
export const select = parts({
  trigger: "flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input shadow-2xs bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-warning aria-invalid:ring-3 aria-invalid:ring-warning/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-warning/50 dark:aria-invalid:ring-warning/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  label: "px-1.5 py-1 text-xs text-muted-foreground",
  item: "flex flex-1 shrink-0 gap-2 whitespace-nowrap",
  separator: "pointer-events-none -mx-1 my-1 h-px bg-border",
})
