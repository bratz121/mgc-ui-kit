import { useId, useMemo, useState, type ReactNode } from "react"
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "cn"

import { CopyButton } from "@/components/mgc/copy-button"
import { SearchField } from "@/components/mgc/workflow-controls"
import { Button } from "@/components/ui/button"

type DiffLine = { kind: "same" | "removed" | "added"; text: string; old?: number; next?: number }

function diffLines(before: string, after: string): { rows: DiffLine[]; limited: boolean } {
  const lines = (text: string) => text === "" ? [] : text.replaceAll("\r\n", "\n").split("\n")
  const left = lines(before)
  const right = lines(after)
  const limited = (left.length + 1) * (right.length + 1) > 200_000
  if (limited) {
    const rows: DiffLine[] = []
    for (let index = 0; index < Math.max(left.length, right.length); index++) {
      if (index < left.length && left[index] === right[index]) rows.push({ kind: "same", text: left[index], old: index + 1, next: index + 1 })
      else {
        if (index < left.length) rows.push({ kind: "removed", text: left[index], old: index + 1 })
        if (index < right.length) rows.push({ kind: "added", text: right[index], next: index + 1 })
      }
    }
    return { rows, limited }
  }
  const width = right.length + 1
  const matrix = new Uint32Array((left.length + 1) * width)
  for (let i = left.length - 1; i >= 0; i--) {
    for (let j = right.length - 1; j >= 0; j--) {
      matrix[i * width + j] = left[i] === right[j]
        ? matrix[(i + 1) * width + j + 1] + 1 : Math.max(matrix[(i + 1) * width + j], matrix[i * width + j + 1])
    }
  }
  let i = 0
  let j = 0
  const rows: DiffLine[] = []
  while (i < left.length || j < right.length) {
    if (i < left.length && j < right.length && left[i] === right[j]) rows.push({ kind: "same", text: left[i], old: ++i, next: ++j })
    else if (i < left.length && (j === right.length || matrix[(i + 1) * width + j] >= matrix[i * width + j + 1])) rows.push({ kind: "removed", text: left[i], old: ++i })
    else rows.push({ kind: "added", text: right[j], next: ++j })
  }
  return { rows, limited }
}

export function TextDiff({ before, after, changesOnly = false, label = "Сравнение текста" }: { before: string; after: string; changesOnly?: boolean; label?: string }) {
  const { rows, limited } = useMemo(() => diffLines(before, after), [before, after])
  const added = rows.filter((row) => row.kind === "added").length
  const removed = rows.filter((row) => row.kind === "removed").length
  const visible = changesOnly ? rows.filter((row) => row.kind !== "same") : rows
  return (
    <section aria-label={label} className="min-w-0 overflow-hidden rounded-xl border bg-card">
      <p className="border-b px-3 py-2 text-sm text-muted-foreground">Добавлено: {added} · Удалено: {removed}{limited && " · Сравнение по номерам строк"}</p>
      <ul aria-label="Изменения строк" className="divide-y divide-border">
        {visible.map((row, index) => (
          <li key={index} className={cn("grid grid-cols-[2ch_2ch_1ch_minmax(0,1fr)] gap-2 px-3 py-1.5 font-mono text-xs sm:grid-cols-[3ch_3ch_1ch_minmax(0,1fr)]", row.kind === "added" && "bg-success-soft", row.kind === "removed" && "bg-warning-soft")}>
            <span className="text-muted-foreground">{row.old}</span><span className="text-muted-foreground">{row.next}</span>
            <span aria-hidden="true">{row.kind === "added" ? "+" : row.kind === "removed" ? "−" : ""}</span>
            <code className="min-w-0 break-words whitespace-pre-wrap"><span className="sr-only">{row.kind === "added" ? "Добавлено: " : row.kind === "removed" ? "Удалено: " : "Без изменений: "}</span>{row.text || " "}</code>
          </li>
        ))}
      </ul>
      {!visible.length && <p className="p-3 text-sm text-muted-foreground">Различий нет.</p>}
    </section>
  )
}

export type JsonValue = null | boolean | number | string | readonly JsonValue[] | { readonly [prop: string]: JsonValue }

function jsonChildren(value: JsonValue, path: string) {
  if (Array.isArray(value)) return value.map((child: JsonValue, index: number) => ({ label: String(index), value: child, path: `${path}[${index}]` }))
  if (!value || typeof value !== "object") return []
  return Object.entries(value).map(([key, child]) => ({ label: key, value: child, path: /^[a-z_$][a-z\d_$]*$/i.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]` }))
}

export function JsonInspector({ value, label = "Структура JSON" }: { value: JsonValue; label?: string }) {
  const [query, setQuery] = useState("")
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(["$"]))
  const needle = query.trim().toLocaleLowerCase("ru-RU")
  const rows: { label: string; value: JsonValue; path: string; depth: number; count: number }[] = []
  const stack = [{ label: "Корень", value, path: "$", depth: 0 }]
  let parsed = 0
  while (stack.length && rows.length < 150 && parsed++ < 10_000) {
    const node = stack.pop()!
    const children = jsonChildren(node.value, node.path)
    if (!needle || node.path.toLocaleLowerCase("ru-RU").includes(needle)) rows.push({ ...node, count: children.length })
    if (needle || expanded.has(node.path)) for (let cursor = children.length - 1; cursor >= 0; cursor--) stack.push({ ...children[cursor], depth: node.depth + 1 })
  }
  return (
    <section aria-label={label} className="grid min-w-0 gap-2">
      <SearchField label="Поиск по пути JSON" value={query} onValueChange={setQuery} placeholder="Например: equipment" />
      <ul className="divide-y divide-border rounded-xl border bg-card" aria-label="Узлы JSON">
        {rows.map((row) => {
          const open = expanded.has(row.path)
          const summary = row.value && typeof row.value === "object" ? `${Array.isArray(row.value) ? "Массив" : "Объект"} · ${row.count}` : JSON.stringify(row.value)
          return (
            <li key={row.path} className="flex min-w-0 flex-wrap items-center gap-1 p-1.5" style={{ paddingInlineStart: 6 + Math.min(row.depth, 6) * 14 }}>
              {row.count > 0 && !needle && <Button variant="ghost" size="icon-xs" aria-label={`${open ? "Свернуть" : "Развернуть"} ${row.path}`} aria-expanded={open} onClick={() => setExpanded((old) => {
                const next = new Set(old)
                if (next.has(row.path)) next.delete(row.path)
                else next.add(row.path)
                return next
              })}>{open ? <ChevronDownIcon /> : <ChevronRightIcon />}</Button>}
              <code className="min-w-0 basis-24 grow break-words text-xs font-medium">{needle ? row.path : row.label}</code>
              <code className="min-w-0 basis-28 grow break-words text-xs text-muted-foreground">{summary}</code>
              <CopyButton text={row.path} label={`Копировать путь ${row.path}`} />
            </li>
          )
        })}
      </ul>
      {!rows.length && <p className="text-sm text-muted-foreground">Меток с таким путём нет.</p>}
      {stack.length > 0 && <p className="text-sm text-muted-foreground">Сузьте запрос, чтобы показать остальные узлы.</p>}
    </section>
  )
}

export type TreeGridRow = { id: string; label: string; cells?: readonly ReactNode[]; children?: readonly TreeGridRow[] }

export function TreeGrid({ columns, rows, expanded, onExpandedChange, label = "Иерархическая таблица" }: {
  columns: readonly string[]
  rows: readonly TreeGridRow[]
  expanded: readonly string[]
  onExpandedChange: (value: string[]) => void
  label?: string
}) {
  const open = new Set(expanded)
  const visible: { row: TreeGridRow; depth: number }[] = []
  const append = (items: readonly TreeGridRow[], depth: number) => {
    for (const row of items) {
      visible.push({ row, depth })
      if (row.children && open.has(row.id)) append(row.children, depth + 1)
    }
  }
  append(rows, 0)
  return (
    <div role="region" tabIndex={0} aria-label={label} className="min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <table className="w-full min-w-72 text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <thead className="border-b bg-muted"><tr><th scope="col" className="p-2.5">Узел</th>{columns.map((column) => <th key={column} scope="col" className="p-2.5">{column}</th>)}</tr></thead>
        <tbody className="divide-y divide-border">
          {visible.map(({ row, depth }) => (
            <tr key={row.id}>
              <th scope="row" className="p-2 font-medium" style={{ paddingInlineStart: 8 + Math.min(depth, 6) * 16 }}>
                {row.children?.length ? <Button size="sm" variant="ghost" aria-expanded={open.has(row.id)} className="h-auto min-h-8 justify-start text-left whitespace-normal" onClick={() => {
                  const next = new Set(expanded)
                  if (next.has(row.id)) next.delete(row.id)
                  else next.add(row.id)
                  onExpandedChange([...next])
                }}>{open.has(row.id) ? <ChevronDownIcon data-icon="inline-start" /> : <ChevronRightIcon data-icon="inline-start" />}{row.label}</Button> : row.label}
              </th>
              {columns.map((column, index) => <td key={column} className="p-2.5">{row.cells?.[index] ?? "Не задано"}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function VirtualResults<T>({ items, rowHeight = 44, height = 260, label, renderRow, getKey }: {
  items: readonly T[]
  rowHeight?: number
  height?: number
  label: string
  renderRow: (item: T, index: number) => ReactNode
  getKey: (item: T) => string
}) {
  const [top, setTop] = useState(0)
  const step = Math.max(1, Number.isFinite(rowHeight) ? rowHeight : 44)
  const viewportHeight = Math.max(step, Number.isFinite(height) ? height : 260)
  const offset = Math.min(top, Math.max(0, items.length * step - viewportHeight))
  const first = Math.max(0, Math.floor(offset / step) - 4)
  const end = Math.min(items.length, Math.ceil((offset + viewportHeight) / step) + 4)
  const note = useId()
  return (
    <section aria-label={label} className="grid gap-2">
      <p id={note} className="text-sm text-muted-foreground">Записей: {items.length.toLocaleString("ru-RU")}. Стрелки и Page Down прокручивают список.</p>
      <div aria-describedby={note} tabIndex={0} className="overflow-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring"
        style={{ height: viewportHeight }} onScroll={(event) => setTop(event.currentTarget.scrollTop)}>
        <ul aria-label={label} className="relative" style={{ height: items.length * step }}>
          {items.slice(first, end).map((item, index) => <li key={getKey(item)} aria-posinset={first + index + 1} aria-setsize={items.length}
            className="absolute inset-x-0 flex items-center overflow-hidden border-b px-3 text-sm" style={{ top: (first + index) * step, height: step }}>
            {renderRow(item, first + index)}
          </li>)}
        </ul>
      </div>
    </section>
  )
}
