import { SelectGroup as RekaSelectGroup, SelectLabel as RekaSelectLabel, SelectRoot, SelectSeparator as RekaSelectSeparator, SelectValue as RekaSelectValue } from "reka-ui"

import { slotComponent } from "@/lib/simple"

export { default as SelectTrigger } from "./SelectTrigger.vue"
export { default as SelectContent } from "./SelectContent.vue"
export { default as SelectItem } from "./SelectItem.vue"

/** Корень выбора — Reka SelectRoot: v-model, :default-value, :disabled, :multiple. */
export const Select = SelectRoot

export const SelectValue = slotComponent("SelectValue", RekaSelectValue, "select-value", "flex flex-1 text-left")
export const SelectGroup = slotComponent("SelectGroup", RekaSelectGroup, "select-group", "scroll-my-1 p-1")
export const SelectLabel = slotComponent("SelectLabel", RekaSelectLabel, "select-label", "px-1.5 py-1 text-xs text-muted-foreground")
export const SelectSeparator = slotComponent("SelectSeparator", RekaSelectSeparator, "select-separator", "pointer-events-none -mx-1 my-1 h-px bg-border")

export { SelectScrollDownButton, SelectScrollUpButton } from "./scroll-buttons"
