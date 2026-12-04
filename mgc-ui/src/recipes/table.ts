import { parts } from "./parts"

/* Рецепт table — общие классы React (src/components) и Vue (packages/ui-vue). */
export const table = parts({
  container: "relative w-full overflow-x-auto rounded-[inherit] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
  root: "group/table w-full caption-bottom text-sm",
  footer: "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
  row: "border-b transition-colors hover:bg-muted/60 has-aria-expanded:bg-muted/60 data-[state=selected]:bg-selected data-[state=selected]:hover:bg-selected",
  head: "h-10 bg-muted/60 px-3 text-left align-middle text-[13px] font-medium whitespace-nowrap text-muted-foreground first:pl-4 last:pr-4 group-data-[density=compact]/table:h-9 [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0",
  cell: "px-3 py-2.5 align-middle whitespace-nowrap first:pl-4 last:pr-4 group-data-[density=comfortable]/table:py-3.5 group-data-[density=comfortable]/table:text-[15px] group-data-[density=compact]/table:py-1.5 [&:has([role=checkbox])]:pr-0",
})
