import { slotComponent } from "@/lib/simple"

/* Классы — как у Table в React-ките (src/components/ui/table.tsx), включая правки MGC. */
export { default as Table } from "./Table.vue"

export const TableHeader = slotComponent("TableHeader", "thead", "table-header", "[&_tr]:border-b")
export const TableBody = slotComponent("TableBody", "tbody", "table-body", "[&_tr:last-child]:border-0")
export const TableFooter = slotComponent("TableFooter", "tfoot", "table-footer", "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0")
// MGC: выбранная строка — нейтральная подложка --selected, темнее ховера
export const TableRow = slotComponent(
  "TableRow",
  "tr",
  "table-row",
  "border-b transition-colors hover:bg-muted/60 has-aria-expanded:bg-muted/60 data-[state=selected]:bg-selected data-[state=selected]:hover:bg-selected"
)
// MGC: scope="col" по умолчанию; шапка — 13px обычным регистром (читается в цеху), отступы 12px, крайние 16px
export const TableHead = slotComponent(
  "TableHead",
  "th",
  "table-head",
  "h-10 bg-muted/60 px-3 text-left align-middle text-[13px] font-medium whitespace-nowrap text-muted-foreground first:pl-4 last:pr-4 group-data-[density=compact]/table:h-9 [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0",
  { scope: "col" }
)
// MGC: плотность — data-density на <table>: comfortable (по умолчанию в DataTable, 15px) / default / compact (14px)
export const TableCell = slotComponent(
  "TableCell",
  "td",
  "table-cell",
  "px-3 py-2.5 align-middle whitespace-nowrap first:pl-4 last:pr-4 group-data-[density=comfortable]/table:py-3.5 group-data-[density=comfortable]/table:text-[15px] group-data-[density=compact]/table:py-1.5 [&:has([role=checkbox])]:pr-0"
)
export const TableCaption = slotComponent("TableCaption", "caption", "table-caption", "mt-4 text-sm text-muted-foreground")
