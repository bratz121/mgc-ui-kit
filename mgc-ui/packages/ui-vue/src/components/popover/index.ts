import { PopoverRoot, PopoverTrigger as RekaPopoverTrigger } from "reka-ui"

import { slotComponent } from "@/lib/simple"

export { default as PopoverContent } from "./PopoverContent.vue"

export const Popover = PopoverRoot
/** Триггер: <PopoverTrigger as-child><Button>…</Button></PopoverTrigger>. */
export const PopoverTrigger = RekaPopoverTrigger
export const PopoverHeader = slotComponent("PopoverHeader", "div", "popover-header", "flex flex-col gap-0.5 text-sm")
export const PopoverTitle = slotComponent("PopoverTitle", "div", "popover-title", "font-medium")
export const PopoverDescription = slotComponent("PopoverDescription", "p", "popover-description", "text-muted-foreground")
