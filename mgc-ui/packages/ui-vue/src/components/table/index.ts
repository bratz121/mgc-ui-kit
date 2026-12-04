import { slotComponent } from "@/lib/simple"

import { table as tableClasses } from "@kit/recipes/table"

/* Классы — как у Table в React-ките (src/components/ui/table.tsx), включая правки MGC. */
export { default as Table } from "./Table.vue"

export const TableHeader = slotComponent("TableHeader", "thead", "table-header", "[&_tr]:border-b")
export const TableBody = slotComponent("TableBody", "tbody", "table-body", "[&_tr:last-child]:border-0")
export const TableFooter = slotComponent("TableFooter", "tfoot", "table-footer", tableClasses.footer)
// MGC: выбранная строка — нейтральная подложка --selected, темнее ховера
export const TableRow = slotComponent(
  "TableRow",
  "tr",
  "table-row",
  tableClasses.row
)
// MGC: scope="col" по умолчанию; шапка — 13px обычным регистром (читается в цеху), отступы 12px, крайние 16px
export const TableHead = slotComponent(
  "TableHead",
  "th",
  "table-head",
  tableClasses.head,
  { scope: "col" }
)
// MGC: плотность — data-density на <table>: comfortable (по умолчанию в DataTable, 15px) / default / compact (14px)
export const TableCell = slotComponent(
  "TableCell",
  "td",
  "table-cell",
  tableClasses.cell
)
export const TableCaption = slotComponent("TableCaption", "caption", "table-caption", "mt-4 text-sm text-muted-foreground")
