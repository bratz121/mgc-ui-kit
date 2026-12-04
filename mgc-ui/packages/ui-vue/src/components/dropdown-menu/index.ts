import {
  DropdownMenuGroup as RekaGroup,
  DropdownMenuLabel as RekaLabel,
  DropdownMenuPortal as RekaPortal,
  DropdownMenuRadioGroup as RekaRadioGroup,
  DropdownMenuRoot,
  DropdownMenuSeparator as RekaSeparator,
  DropdownMenuSub as RekaSub,
  DropdownMenuTrigger as RekaTrigger,
} from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { contextMenu } from "@kit/recipes/context-menu"
import { combobox } from "@kit/recipes/combobox"

export { default as DropdownMenuContent } from "./DropdownMenuContent.vue"
export { default as DropdownMenuItem } from "./DropdownMenuItem.vue"
export { default as DropdownMenuCheckboxItem } from "./DropdownMenuCheckboxItem.vue"
export { default as DropdownMenuRadioItem } from "./DropdownMenuRadioItem.vue"
export { default as DropdownMenuSubTrigger } from "./DropdownMenuSubTrigger.vue"
export { default as DropdownMenuSubContent } from "./DropdownMenuSubContent.vue"

/** Корень меню — Reka DropdownMenuRoot: v-model:open, :modal. */
export const DropdownMenu = DropdownMenuRoot
/** Триггер: <DropdownMenuTrigger as-child><Button variant="outline">…</Button></DropdownMenuTrigger>. */
export const DropdownMenuTrigger = RekaTrigger
export const DropdownMenuGroup = RekaGroup
export const DropdownMenuPortal = RekaPortal
export const DropdownMenuRadioGroup: typeof RekaRadioGroup = RekaRadioGroup
export const DropdownMenuSub = RekaSub

export const DropdownMenuLabel = slotComponent(
  "DropdownMenuLabel",
  RekaLabel,
  "dropdown-menu-label",
  contextMenu.label
)
export const DropdownMenuSeparator = slotComponent("DropdownMenuSeparator", RekaSeparator, "dropdown-menu-separator", combobox.separator)
export const DropdownMenuShortcut = slotComponent(
  "DropdownMenuShortcut",
  "span",
  "dropdown-menu-shortcut",
  "ml-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/dropdown-menu-item:text-accent-foreground"
)
