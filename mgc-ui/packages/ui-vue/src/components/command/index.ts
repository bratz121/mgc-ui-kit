import { ListboxContent } from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { command as commandClasses } from "@kit/recipes/command"

export { default as Command } from "./Command.vue"
export { default as CommandInput } from "./CommandInput.vue"
export { default as CommandItem } from "./CommandItem.vue"
export { default as CommandGroup } from "./CommandGroup.vue"
export { default as CommandEmpty } from "./CommandEmpty.vue"
export { default as CommandDialog } from "./CommandDialog.vue"

/* MGC: у списка есть доступное имя «Результаты» (в cmdk по умолчанию — английское «Suggestions»). */
export const CommandList = slotComponent(
  "CommandList",
  ListboxContent,
  "command-list",
  commandClasses.list,
  { "aria-label": "Результаты" }
)
// MGC: role=separator недопустим внутри listbox — разделитель декоративный
export const CommandSeparator = slotComponent("CommandSeparator", "div", "command-separator", "-mx-1 h-px bg-border", { role: "none" })
export const CommandShortcut = slotComponent(
  "CommandShortcut",
  "span",
  "command-shortcut",
  "ml-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/command-item:text-foreground"
)
