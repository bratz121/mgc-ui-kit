import {
  ContextMenuCheckboxItem as RekaCheckboxItem,
  ContextMenuItemIndicator,
  ContextMenuPortal as RekaPortal,
  ContextMenuRadioGroup as RekaRadioGroup,
  ContextMenuRadioItem as RekaRadioItem,
  ContextMenuSub as RekaSub,
  ContextMenuSubContent as RekaSubContent,
  ContextMenuSubTrigger as RekaSubTrigger,
} from "reka-ui"

import { menuCheckItem, menuContent, menuSubTrigger } from "@/lib/menu"

/* Подменю, флажки и варианты контекстного меню. Классы — как в React-ките (ui/context-menu.tsx). */
const CHECK_ITEM =
  "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
const CHECK_MARK = "pointer-events-none absolute right-2"

export const ContextMenuPortal = RekaPortal
export const ContextMenuSub = RekaSub
/** v-model — выбранный вариант. */
export const ContextMenuRadioGroup = RekaRadioGroup
export const ContextMenuCheckboxItem = menuCheckItem(
  "ContextMenuCheckboxItem",
  RekaCheckboxItem,
  ContextMenuItemIndicator,
  "context-menu-checkbox-item",
  CHECK_ITEM,
  CHECK_MARK
)
export const ContextMenuRadioItem = menuCheckItem(
  "ContextMenuRadioItem",
  RekaRadioItem,
  ContextMenuItemIndicator,
  "context-menu-radio-item",
  CHECK_ITEM,
  CHECK_MARK
)
export const ContextMenuSubTrigger = menuSubTrigger(
  "ContextMenuSubTrigger",
  RekaSubTrigger,
  "context-menu-sub-trigger",
  "flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
)
export const ContextMenuSubContent = menuContent(
  "ContextMenuSubContent",
  RekaPortal,
  RekaSubContent,
  "context-menu-sub-content",
  "z-50 min-w-36 overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-lg border border-border duration-100 outline-none data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
)
