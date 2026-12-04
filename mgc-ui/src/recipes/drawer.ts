import { parts } from "./parts"

/* Рецепт drawer — общие классы React (src/components) и Vue (packages/ui-vue). */
export const drawer = parts({
  popup: "after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--color-popover)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full",
  header: "flex shrink-0 flex-col gap-0.5 p-4 pb-0 group-data-[swipe-axis=y]/drawer-popup:text-center md:gap-0.5 md:text-left",
  footer: "mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0",
  title: "font-heading text-base font-medium text-foreground",
})
