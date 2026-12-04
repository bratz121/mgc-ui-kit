import { parts } from "./parts"

/* Рецепт navigationMenu — общие классы React (src/components) и Vue (packages/ui-vue). */
export const navigationMenu = parts({
  root: "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
  list: "group flex flex-1 list-none items-center justify-center gap-0",
  link: "flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4",
  indicator: "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in",
  indicatorArrow: "relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-lg",
})
