import {
  DrawerClose as RekaClose,
  DrawerDescription as RekaDescription,
  DrawerOverlay as RekaOverlay,
  DrawerPortal as RekaPortal,
  DrawerTitle as RekaTitle,
  DrawerTrigger as RekaTrigger,
} from "reka-ui"

import { slotComponent } from "@/lib/simple"

/* Части панели. Классы — как в React-ките (ui/drawer.tsx). */
export const DrawerTrigger = RekaTrigger
export const DrawerPortal = RekaPortal
export const DrawerClose = RekaClose
export const DrawerOverlay = slotComponent(
  "DrawerOverlay",
  RekaOverlay,
  "drawer-overlay",
  "fixed inset-0 z-50 min-h-dvh bg-black/10 opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress,0)))] duration-300 select-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 data-snap-points:[--drawer-overlay-min-opacity:0.5] supports-backdrop-filter:backdrop-blur-xs"
)
export const DrawerSwipeHandle = slotComponent(
  "DrawerSwipeHandle",
  "div",
  "drawer-swipe-handle",
  "relative z-10 flex shrink-0 cursor-grab transition-opacity duration-200 group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-[swipe-axis=x]/drawer-popup:h-full group-data-[swipe-axis=x]/drawer-popup:w-3 group-data-[swipe-axis=x]/drawer-popup:items-center group-data-[swipe-axis=y]/drawer-popup:h-3 group-data-[swipe-axis=y]/drawer-popup:w-full group-data-[swipe-axis=y]/drawer-popup:justify-center group-data-[swipe-direction=down]/drawer-popup:items-end group-data-[swipe-direction=left]/drawer-popup:order-last group-data-[swipe-direction=left]/drawer-popup:justify-start group-data-[swipe-direction=right]/drawer-popup:justify-end group-data-[swipe-direction=up]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:items-start after:block after:shrink-0 after:rounded-full after:bg-muted group-data-[swipe-axis=x]/drawer-popup:after:h-24 group-data-[swipe-axis=x]/drawer-popup:after:w-1 group-data-[swipe-axis=y]/drawer-popup:after:h-1 group-data-[swipe-axis=y]/drawer-popup:after:w-24 active:cursor-grabbing",
  { "aria-hidden": "true" }
)
export const DrawerHeader = slotComponent(
  "DrawerHeader",
  "div",
  "drawer-header",
  "flex shrink-0 flex-col gap-0.5 p-4 pb-0 group-data-[swipe-axis=y]/drawer-popup:text-center md:gap-0.5 md:text-left"
)
export const DrawerFooter = slotComponent("DrawerFooter", "div", "drawer-footer", "mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0")
export const DrawerTitle = slotComponent("DrawerTitle", RekaTitle, "drawer-title", "font-heading text-base font-medium text-foreground")
export const DrawerDescription = slotComponent("DrawerDescription", RekaDescription, "drawer-description", "text-sm text-balance text-muted-foreground")
