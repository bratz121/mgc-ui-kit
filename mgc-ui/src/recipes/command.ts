import { parts } from "./parts"

/* Рецепт command — общие классы React (src/components) и Vue (packages/ui-vue). */
export const command = parts({
  root: "flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground",
  dialog: "top-1/3 translate-y-0 overflow-hidden rounded-xl! p-0",
  list: "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
  item: "ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100",
})
