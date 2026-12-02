import type { Row } from "@tanstack/vue-table"
import type { InjectionKey, Ref } from "vue"

import type { FilterKind, FilterOption } from "./columns"

/** «Сегодня» для периодов в фильтрах по дате — задаётся у DataTable (для демо и тестов). */
export const TODAY_KEY: InjectionKey<Readonly<Ref<Date | undefined>>> = Symbol("mgc-table-today")

type AnyRow = Row<unknown>
export const facetFn = (row: AnyRow, id: string, value: string[]) => value.includes(String(row.getValue(id)))

/** filterFn по типу фильтра колонки. */
export const FILTER_FNS = {
  select: facetFn,
  text: (row: AnyRow, id: string, q: string) =>
    String(row.getValue(id) ?? "")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  range: (row: AnyRow, id: string, [min, max]: [number | undefined, number | undefined]) => {
    const v = Number(row.getValue(id))
    return (min === undefined || v >= min) && (max === undefined || v <= max)
  },
  date: (row: AnyRow, id: string, [from, to]: [number, number]) => {
    const v = Number(row.getValue(id))
    return v >= from && v <= to
  },
}

export const fmtNum = (n: number) => n.toLocaleString("ru-RU")
const fmtDay = (ms: number) => new Date(ms).toLocaleDateString("ru-RU")

/** Человеческое описание значения фильтра — для плашки над таблицей. */
export function describeFilter(kind: FilterKind | undefined, value: unknown, options?: FilterOption[], unit?: string) {
  if (kind === "range") {
    const [min, max] = value as [number | undefined, number | undefined]
    const u = unit ? ` ${unit}` : ""
    if (min !== undefined && max !== undefined) return `${fmtNum(min)}–${fmtNum(max)}${u}`
    return min !== undefined ? `от ${fmtNum(min)}${u}` : `до ${fmtNum(max!)}${u}`
  }
  if (kind === "date") {
    const [from, to] = value as [number, number]
    return fmtDay(from) === fmtDay(to) ? fmtDay(from) : `${fmtDay(from)} — ${fmtDay(to)}`
  }
  if (kind === "text") return `«${value as string}»`
  const labels = (value as string[]).map((v) => options?.find((o) => o.value === v)?.label ?? v)
  return labels.length > 2 ? `${labels.slice(0, 2).join(", ")} и ещё ${labels.length - 2}` : labels.join(", ")
}
