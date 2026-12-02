import { slotComponent } from "@/lib/simple"

export { default as Combobox } from "./Combobox.vue"
export { default as ComboboxChip } from "./ComboboxChip.vue"
export { default as ComboboxChips } from "./ComboboxChips.vue"
export { default as ComboboxChipsInput } from "./ComboboxChipsInput.vue"
export { default as ComboboxCollection } from "./ComboboxCollection.vue"
export { default as ComboboxContent } from "./ComboboxContent.vue"
export { default as ComboboxEmpty } from "./ComboboxEmpty.vue"
export { default as ComboboxGroup } from "./ComboboxGroup.vue"
export { default as ComboboxInput } from "./ComboboxInput.vue"
export { default as ComboboxItem } from "./ComboboxItem.vue"
export { default as ComboboxLabel } from "./ComboboxLabel.vue"
export { default as ComboboxList } from "./ComboboxList.vue"
export { default as ComboboxTrigger } from "./ComboboxTrigger.vue"
export { default as ComboboxValue } from "./ComboboxValue.vue"
export type { ComboboxItems, ComboboxOption, ComboboxOptionGroup } from "./types"

// MGC: внутри listbox роль separator недопустима — разделитель декоративный
export const ComboboxSeparator = slotComponent("ComboboxSeparator", "div", "combobox-separator", "-mx-1 my-1 h-px bg-border", { role: "none" })
