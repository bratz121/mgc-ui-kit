import { SelectGroup as RekaSelectGroup, SelectLabel as RekaSelectLabel, SelectRoot, SelectSeparator as RekaSelectSeparator, SelectValue as RekaSelectValue } from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { select as selectClasses } from "@kit/recipes/select"

export { default as SelectTrigger } from "./SelectTrigger.vue"
export { default as SelectContent } from "./SelectContent.vue"
export { default as SelectItem } from "./SelectItem.vue"

/** Корень выбора — Reka SelectRoot: v-model, :default-value, :disabled, :multiple. */
export const Select = SelectRoot

export const SelectValue = slotComponent("SelectValue", RekaSelectValue, "select-value", "flex flex-1 text-left")
export const SelectGroup = slotComponent("SelectGroup", RekaSelectGroup, "select-group", "scroll-my-1 p-1")
export const SelectLabel = slotComponent("SelectLabel", RekaSelectLabel, "select-label", selectClasses.label)
export const SelectSeparator = slotComponent("SelectSeparator", RekaSelectSeparator, "select-separator", selectClasses.separator)

export { SelectScrollDownButton, SelectScrollUpButton } from "./scroll-buttons"
