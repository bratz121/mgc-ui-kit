import { PopoverRoot, PopoverTrigger as RekaPopoverTrigger } from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { popover as popoverClasses } from "@kit/recipes/popover"

export { default as PopoverContent } from "./PopoverContent.vue"

export const Popover = PopoverRoot
/** Триггер: <PopoverTrigger as-child><Button>…</Button></PopoverTrigger>. */
export const PopoverTrigger = RekaPopoverTrigger
export const PopoverHeader = slotComponent("PopoverHeader", "div", "popover-header", popoverClasses.header)
export const PopoverTitle = slotComponent("PopoverTitle", "div", "popover-title", "font-medium")
export const PopoverDescription = slotComponent("PopoverDescription", "p", "popover-description", "text-muted-foreground")
