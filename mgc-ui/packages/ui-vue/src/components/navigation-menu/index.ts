import {
  NavigationMenuContent as RekaContent,
  NavigationMenuItem as RekaItem,
  NavigationMenuLink as RekaLink,
  NavigationMenuList as RekaList,
} from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { navigationMenu } from "@kit/recipes/navigation-menu"

export { default as NavigationMenu } from "./NavigationMenu.vue"
export { default as NavigationMenuTrigger } from "./NavigationMenuTrigger.vue"
export { default as NavigationMenuIndicator } from "./NavigationMenuIndicator.vue"
export { default as NavigationMenuPositioner } from "./NavigationMenuPositioner.vue"
export { navigationMenuTriggerStyle } from "./variants"

export const NavigationMenuList = slotComponent(
  "NavigationMenuList",
  RekaList,
  "navigation-menu-list",
  navigationMenu.list
)
export const NavigationMenuItem = slotComponent("NavigationMenuItem", RekaItem, "navigation-menu-item", "relative")
export const NavigationMenuContent = slotComponent(
  "NavigationMenuContent",
  RekaContent,
  "navigation-menu-content",
  "top-0 left-0 w-max max-w-[calc(100vw-2rem)] p-1 data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:absolute data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out"
)
/** Ссылка: <NavigationMenuLink href="…" :active="…">. */
export const NavigationMenuLink = slotComponent(
  "NavigationMenuLink",
  RekaLink,
  "navigation-menu-link",
  navigationMenu.link
)
