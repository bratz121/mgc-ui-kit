import type { ColumnDef, RowData } from "@tanstack/vue-table"
import { h, type Component } from "vue"

import Checkbox from "@/components/checkbox/Checkbox.vue"
import DataTableColumnHeader from "./DataTableColumnHeader.vue"

/* Мета колонки (columnDef.meta) — как в React-ките (components/mgc/data-table.tsx). */
declare module "@tanstack/vue-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Подпись в меню колонок, карточках и плашках фильтров. */
    label?: string
    /** right — числа. */
    align?: "left" | "right"
    /** Роль колонки в карточке записи. */
    mobile?: "title" | "subtitle" | "badge" | "hidden"
    /** Порядок автоскрытия, когда колонки не помещаются: больше — скрывается раньше. 0 / нет — не скрывать. */
    priority?: number
    /** Колонка забирает остаток ширины и сжимается первой: длинный текст обрезается «…». */
    grow?: boolean
    /** Устаревшее (до 0.7): то же, что priority — xl = 3, lg = 2, md = 1. */
    hideBelow?: "md" | "lg" | "xl"
    /**
     * Фильтр в шапке колонки (воронка рядом с названием, шапка — sortableHeader / DataTableColumnHeader):
     * select — список значений с поиском и счётчиками; text — «содержит»;
     * range — число от–до; date — период (значение колонки — время в мс).
     */
    filter?: FilterKind
    /** Варианты для filter: "select" (иначе — уникальные значения колонки). count — число строк на сервере (в серверном режиме). */
    filterOptions?: FilterOption[]
    /** Единица для filter: "range" — в подписях («мин»). */
    unit?: string
  }
}

export type Density = "compact" | "default" | "comfortable"
export type { FilterKind } from "@kit/components/mgc/table-core"
import type { FilterKind } from "@kit/components/mgc/table-core"
/** count — число строк с этим значением; в серверном режиме таблица сама не знает его и показывает только переданное. */
export type FilterOption = { value: string; label: string; icon?: Component; count?: number }
export { runQuery, type TableQuery } from "@kit/components/mgc/table-core"
export type FacetFilter = { columnId: string; title: string; options: FilterOption[] }

/** Шапка колонки с сортировкой и фильтром: { header: sortableHeader("Статус") }. */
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
