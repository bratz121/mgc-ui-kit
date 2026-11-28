import type { ColumnDef, RowData } from "@tanstack/vue-table"
import { h } from "vue"

import Checkbox from "@/components/checkbox/Checkbox.vue"
import DataTableColumnHeader from "./DataTableColumnHeader.vue"

/*
 * Мета колонки (columnDef.meta) — как в React-ките:
 * label — подпись в меню колонок и карточках, align: "right" — числа,
 * mobile: "title" | "subtitle" | "badge" | "hidden" — роль в карточке,
 * hideBelow — скрывать колонку в узком контейнере.
 */
declare module "@tanstack/vue-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    label?: string
    align?: "left" | "right"
    mobile?: "title" | "subtitle" | "badge" | "hidden"
    /** Скрывать колонку, когда контейнер таблицы уже порога: "md" < 768px, "lg" < 896px, "xl" < 1024px. */
    hideBelow?: "md" | "lg" | "xl"
  }
}

export type Density = "compact" | "default" | "comfortable"

export type FacetFilter = {
  columnId: string
  title: string
  options: { value: string; label: string }[]
}

/** Шапка колонки с сортировкой: { header: sortableHeader("Статус") }. */
export function sortableHeader<TData>(title: string): ColumnDef<TData, unknown>["header"] {
  return ({ column }) => h(DataTableColumnHeader, { column: column as never, title })
}

/** Колонка выбора строк (чекбоксы). */
export function selectColumn<TData>(): ColumnDef<TData, unknown> {
  return {
    id: "select",
    header: ({ table }) =>
      h(Checkbox, {
        modelValue: table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "indeterminate" : false,
        "onUpdate:modelValue": (v?: boolean | "indeterminate") => table.toggleAllPageRowsSelected(v === true),
        "aria-label": "Выбрать все на странице",
      }),
    cell: ({ row }) =>
      h(Checkbox, {
        modelValue: row.getIsSelected(),
        "onUpdate:modelValue": (v?: boolean | "indeterminate") => row.toggleSelected(v === true),
        onClick: (e: MouseEvent) => e.stopPropagation(),
        "aria-label": "Выбрать строку",
      }),
    enableSorting: false,
    enableHiding: false,
    meta: { mobile: "hidden" },
  }
}
