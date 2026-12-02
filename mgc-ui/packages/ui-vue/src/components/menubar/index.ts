import {
  MenubarCheckboxItem as RekaCheckboxItem,
  MenubarContent as RekaContent,
  MenubarGroup as RekaGroup,
  MenubarItem as RekaItem,
  MenubarItemIndicator,
  MenubarLabel as RekaLabel,
  MenubarMenu as RekaMenu,
  MenubarPortal as RekaPortal,
  MenubarRadioGroup as RekaRadioGroup,
  MenubarRadioItem as RekaRadioItem,
  MenubarRoot,
  MenubarSeparator as RekaSeparator,
  MenubarSub as RekaSub,
  MenubarSubContent as RekaSubContent,
  MenubarSubTrigger as RekaSubTrigger,
  MenubarTrigger as RekaTrigger,
} from "reka-ui"

import { menuCheckItem, menuContent, menuSubTrigger } from "@/lib/menu"
import { slotComponent } from "@/lib/simple"

/* Строка меню (как в настольных программах). Классы — как в React-ките (ui/menubar.tsx). */

const POPUP =
  "z-50 min-w-36 overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-lg border border-border duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
const CHECK_ITEM =
  "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-1.5 pl-7 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"
const CHECK_MARK = "pointer-events-none absolute left-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4"

export const Menubar = slotComponent("Menubar", MenubarRoot, "menubar", "flex h-8 items-center gap-0.5 rounded-lg border p-[3px]")
export const MenubarMenu = RekaMenu
export const MenubarGroup = RekaGroup
export const MenubarPortal = RekaPortal
export const MenubarSub = RekaSub
/** v-model — выбранный вариант. */
export const MenubarRadioGroup = RekaRadioGroup
export const MenubarTrigger = slotComponent(
  "MenubarTrigger",
  RekaTrigger,
  "menubar-trigger",
  "flex items-center rounded-sm px-1.5 py-[2px] text-sm font-medium outline-hidden select-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 aria-expanded:bg-muted data-open:bg-muted"
)
export const MenubarContent = menuContent("MenubarContent", RekaPortal, RekaContent, "menubar-content", POPUP, { align: "start", alignOffset: -4, sideOffset: 8 })
export const MenubarSubContent = menuContent("MenubarSubContent", RekaPortal, RekaSubContent, "menubar-sub-content", POPUP)
/** Пункт. Опасное действие: <MenubarItem data-variant="destructive">. */
export const MenubarItem = slotComponent(
  "MenubarItem",
  RekaItem,
  "menubar-item",
  "group/menubar-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive dark:data-[variant=destructive]:data-highlighted:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
)
export const MenubarCheckboxItem = menuCheckItem("MenubarCheckboxItem", RekaCheckboxItem, MenubarItemIndicator, "menubar-checkbox-item", CHECK_ITEM, CHECK_MARK)
export const MenubarRadioItem = menuCheckItem("MenubarRadioItem", RekaRadioItem, MenubarItemIndicator, "menubar-radio-item", CHECK_ITEM, CHECK_MARK)
export const MenubarSubTrigger = menuSubTrigger(
  "MenubarSubTrigger",
  RekaSubTrigger,
  "menubar-sub-trigger",
  "flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
)
export const MenubarLabel = slotComponent("MenubarLabel", RekaLabel, "menubar-label", "px-1.5 py-1 text-sm font-medium data-inset:pl-7")
export const MenubarSeparator = slotComponent("MenubarSeparator", RekaSeparator, "menubar-separator", "-mx-1 my-1 h-px bg-border")
export const MenubarShortcut = slotComponent(
  "MenubarShortcut",
  "span",
  "menubar-shortcut",
  "ml-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/menubar-item:text-accent-foreground"
)
