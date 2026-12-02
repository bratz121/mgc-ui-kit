import { useCallback, useId, useRef, useState, type ReactNode } from "react"
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, PlusIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export type SavedView = { id: string; label: string; protected?: boolean }

export function SavedViews({ views, value, onValueChange, onSave, onRemove }: {
  views: readonly SavedView[]
  value: string
  onValueChange: (id: string) => void
  onSave: (label: string) => void
  onRemove?: (id: string) => void
}) {
  const [draft, setDraft] = useState("")
  const label = draft.trim()
  const duplicate = views.some((view) => view.label.trim().toLocaleLowerCase("ru-RU") === label.toLocaleLowerCase("ru-RU"))
  const message = useId()
  return (
    <section aria-label="Сохранённые виды" className="grid min-w-0 gap-3">
      <ul className="flex flex-wrap gap-2" aria-label="Виды реестра">
        {views.map((view) => (
          <li key={view.id} className="inline-flex min-w-0 items-center gap-1">
            <Button size="sm" variant={value === view.id ? "secondary" : "outline"} className="max-w-56 min-w-0" aria-pressed={value === view.id} onClick={() => onValueChange(view.id)}><span className="truncate">{view.label}</span></Button>
            {onRemove && !view.protected && <Button size="icon-sm" variant="ghost" aria-label={`Удалить вид «${view.label}»`} onClick={() => onRemove(view.id)}><XIcon /></Button>}
          </li>
        ))}
      </ul>
      <form className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={(event) => {
        event.preventDefault()
        if (!label || duplicate) return
        onSave(label)
        setDraft("")
      }}>
        <Input aria-label="Название нового вида" aria-invalid={duplicate || undefined} aria-describedby={duplicate ? message : undefined} value={draft} maxLength={48} onChange={(event) => setDraft(event.currentTarget.value)} placeholder="Название нового вида" />
        <Button type="submit" disabled={!label || duplicate}><PlusIcon data-icon="inline-start" />Сохранить вид</Button>
        {duplicate && <p id={message} className="text-sm text-warning sm:col-span-2">Вид с таким названием уже есть.</p>}
      </form>
    </section>
  )
}

export type ColumnChoice = { id: string; label: string; locked?: boolean }

export function ColumnChooser({ columns, value, onValueChange, minimum = 1 }: {
  columns: readonly ColumnChoice[]
  value: readonly string[]
  onValueChange: (ids: string[]) => void
  minimum?: number
}) {
  const visible = columns.filter((column) => column.locked || value.includes(column.id))
  return (
    <fieldset className="min-w-0 rounded-xl border p-3">
      <legend className="px-1 text-sm font-medium">Колонки реестра</legend>
      <ul className="grid gap-1">
        {columns.map((column) => {
          const checked = Boolean(column.locked || value.includes(column.id))
          return (
            <li key={column.id}><label className="flex flex-wrap items-center gap-2 rounded-md px-1 py-1">
              <Checkbox
                aria-label={column.label}
                checked={checked}
                disabled={column.locked || checked && visible.length <= minimum}
                onCheckedChange={(next) => onValueChange(columns.filter((item) =>
                  item.locked || (item.id === column.id ? next : value.includes(item.id))).map((item) => item.id))}
              />
              <span className="text-sm">{column.label}</span>
              {column.locked && <small className="text-muted-foreground">Обязательная</small>}
            </label></li>
          )
        })}
      </ul>
    </fieldset>
  )
}

export type SortCriterion = { field: string; direction: "asc" | "desc" }

export function SortBuilder({ fields, value, onValueChange }: {
  fields: readonly ColumnChoice[]
  value: readonly SortCriterion[]
  onValueChange: (criteria: SortCriterion[]) => void
}) {
  const nextField = fields.find((field) => !value.some((criterion) => criterion.field === field.id))
  const label = (field: string) => fields.find((item) => item.id === field)?.label ?? field
  const move = (index: number, delta: -1 | 1) => {
    const next = [...value]
    const target = index + delta
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    onValueChange(next)
  }
  return (
    <fieldset className="min-w-0 rounded-xl border p-3">
      <legend className="px-1 text-sm font-medium">Приоритеты сортировки</legend>
      <ol className="grid gap-2">
        {value.map((criterion, index) => (
          <li key={criterion.field} className="flex min-w-0 flex-wrap items-center gap-1.5 rounded-md bg-muted/50 p-2">
            <span className="min-w-0 grow break-words text-sm">{index + 1}. {label(criterion.field)}</span>
            <Button variant="outline" size="sm" aria-label={`${criterion.direction === "asc" ? "По возрастанию" : "По убыванию"}: ${label(criterion.field)}`} onClick={() => onValueChange(value.map((item, i) => i === index ? { ...item, direction: item.direction === "asc" ? "desc" : "asc" } : item))}>{criterion.direction === "asc" ? "По возрастанию" : "По убыванию"}</Button>
            <Button variant="ghost" size="icon-sm" aria-label={`Выше: ${label(criterion.field)}`} disabled={!index} onClick={() => move(index, -1)}><ArrowUpIcon /></Button>
            <Button variant="ghost" size="icon-sm" aria-label={`Ниже: ${label(criterion.field)}`} disabled={index === value.length - 1} onClick={() => move(index, 1)}><ArrowDownIcon /></Button>
            <Button variant="ghost" size="icon-sm" aria-label={`Убрать сортировку: ${label(criterion.field)}`} onClick={() => onValueChange(value.filter((_, i) => i !== index))}><XIcon /></Button>
          </li>
        ))}
      </ol>
      {!value.length && <p className="text-sm text-muted-foreground">Используется исходный порядок.</p>}
      <Button className="mt-2" variant="outline" size="sm" disabled={!nextField} onClick={() => {
        if (nextField) onValueChange([...value, { field: nextField.id, direction: "asc" }])
      }}><PlusIcon data-icon="inline-start" />{nextField ? `Добавить: ${nextField.label}` : "Все поля добавлены"}</Button>
    </fieldset>
  )
}

export type QueryCondition = { id: string; field: string; operator: "contains" | "equals" | "not-equals"; value: string }

export function QueryBuilder({ fields, conditions, mode, onModeChange, onChange, onAdd }: {
  fields: readonly ColumnChoice[]
  conditions: readonly QueryCondition[]
  mode: "all" | "any"
  onModeChange: (mode: "all" | "any") => void
  onChange: (conditions: QueryCondition[]) => void
  onAdd: () => void
}) {
  return (
    <fieldset className="min-w-0 rounded-xl border p-3">
      <legend className="px-1 text-sm font-medium">Конструктор условий</legend>
      <NativeSelect aria-label="Связь условий" value={mode} onChange={(event) => onModeChange(event.currentTarget.value === "any" ? "any" : "all")}>
        <NativeSelectOption value="all">Выполнены все условия</NativeSelectOption><NativeSelectOption value="any">Выполнено любое условие</NativeSelectOption>
      </NativeSelect>
      {conditions.length > 0 && (
        <ol className="mt-3 grid gap-2">
          {conditions.map((item, index) => {
            const update = (next: Partial<QueryCondition>) => onChange(conditions.map((value) => value.id === item.id ? { ...value, ...next } : value))
            return (
              <li key={item.id} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg bg-muted/50 p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
                <NativeSelect className="col-span-2 w-full sm:col-span-1" aria-label={`Поле условия ${index + 1}`} value={item.field} onChange={(event) => update({ field: event.currentTarget.value })}>
                  {fields.map((field) => <NativeSelectOption key={field.id} value={field.id}>{field.label}</NativeSelectOption>)}
                </NativeSelect>
                <NativeSelect className="col-span-2 w-full sm:col-span-1" aria-label={`Оператор условия ${index + 1}`} value={item.operator} onChange={(event) => update({ operator: event.currentTarget.value as QueryCondition["operator"] })}>
                  <NativeSelectOption value="contains">Содержит</NativeSelectOption><NativeSelectOption value="equals">Равно</NativeSelectOption><NativeSelectOption value="not-equals">Не равно</NativeSelectOption>
                </NativeSelect>
                <Input aria-label={`Значение условия ${index + 1}`} placeholder="Введите значение" value={item.value} onChange={(event) => update({ value: event.currentTarget.value })} />
                <Button variant="ghost" size="icon-sm" aria-label={`Убрать условие ${index + 1}`} onClick={() => onChange(conditions.filter((condition) => condition.id !== item.id))}><XIcon /></Button>
              </li>
            )
          })}
        </ol>
      )}
      <Button className="mt-2" size="sm" variant="outline" disabled={!fields.length} onClick={onAdd}><PlusIcon data-icon="inline-start" />Добавить условие</Button>
    </fieldset>
  )
}

export type EditableColumn = { id: string; label: string; editable?: boolean }
export type EditableRow = { id: string; label: string; cells: Readonly<Record<string, string>> }

export function EditableGrid({ columns, rows, onCellChange, label = "Редактируемый реестр" }: {
  columns: readonly EditableColumn[]
  rows: readonly EditableRow[]
  onCellChange: (rowId: string, columnId: string, value: string) => void
  label?: string
}) {
  const [edit, setEdit] = useState<{ row: string; column: string; draft: string } | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const focusEditor = useCallback((node: HTMLInputElement | null) => { node?.focus() }, [])
  const finish = (element: HTMLElement) => {
    const cell = element.closest("td")
    setEdit(null)
    requestAnimationFrame(() => {
      const trigger = cell?.isConnected ? cell.querySelector<HTMLButtonElement>("button") : null
      ;(trigger ?? viewport.current)?.focus()
    })
  }
  return (
    <div ref={viewport} role="region" aria-label={label} tabIndex={0} className="w-full min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <table className="w-full min-w-96 text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <thead className="border-b bg-muted"><tr>
          <th scope="col" className="p-2.5">Запись</th>
          {columns.map((column) => <th key={column.id} scope="col" className="p-2.5">{column.label}</th>)}
        </tr></thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => <tr key={row.id}>
            <th scope="row" className="p-2.5 font-medium">{row.label}</th>
            {columns.map((column) => {
              const cell = row.cells[column.id] ?? ""
              const name = `${row.label}: ${column.label}`
              const active = edit?.row === row.id && edit.column === column.id
              return (
                <td key={column.id} className="min-w-28 p-2">
                  {active ? (
                    <form className="grid min-w-32 gap-1" onSubmit={(event) => {
                      event.preventDefault()
                      onCellChange(row.id, column.id, edit.draft)
                      finish(event.currentTarget)
                    }}>
                      <Input ref={focusEditor} aria-label={`Правка: ${name}`} value={edit.draft} onChange={(event) => setEdit({ ...edit, draft: event.currentTarget.value })} onKeyDown={(event) => { if (event.key === "Escape") { event.stopPropagation(); finish(event.currentTarget) } }} />
                      <div className="flex flex-wrap gap-1"><Button size="xs" type="submit">Сохранить</Button><Button size="xs" type="button" variant="ghost" onClick={(event) => finish(event.currentTarget)}>Отмена</Button></div>
                    </form>
                  ) : column.editable ? (
                    <Button size="sm" variant="ghost" className="max-w-64 whitespace-normal text-left" aria-label={`${cell || "Заполнить"}: редактировать ${name}`} onClick={() => setEdit({ row: row.id, column: column.id, draft: cell })}>{cell || "Заполнить"}</Button>
                  ) : <span className="break-words">{cell || "Не задано"}</span>}
                </td>
              )
            })}
          </tr>)}
        </tbody>
      </table>
      {!rows.length && <p className="p-3 text-sm text-muted-foreground">Нет записей. Измените условия отбора.</p>}
    </div>
  )
}

export type ComparisonRecord = { id: string; title: string; values: Readonly<Record<string, string | null | undefined>> }

export function CompareRecords({ fields, records, differencesOnly = false, empty = "Все значения совпадают" }: {
  fields: readonly ColumnChoice[]
  records: readonly ComparisonRecord[]
  differencesOnly?: boolean
  empty?: ReactNode
}) {
  const currentFields = differencesOnly ? fields.filter((field) =>
    new Set(records.map((record) => record.values[field.id] || null)).size > 1) : fields
  return (
    <div role="region" aria-label="Сравнение записей" tabIndex={0} className="w-full min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <table className="w-full min-w-80 text-left text-sm">
        <caption className="sr-only">Сравнение записей по полям</caption>
        <thead className="border-b bg-muted"><tr>
          <th scope="col" className="p-2.5">Поле</th>
          {records.map((record) => <th key={record.id} scope="col" className="p-2.5">{record.title}</th>)}
        </tr></thead>
        <tbody className="divide-y divide-border">
          {currentFields.map((field) => {
            const differs = new Set(records.map((record) => record.values[field.id] || null)).size > 1
            return (
              <tr key={field.id} className={cn(differs && "bg-selected/50")}>
                <th scope="row" className="p-2.5 font-medium">{field.label}{differs && <ArrowRightIcon aria-label="Есть отличия" className="ml-2 inline size-4" />}</th>
                {records.map((record) => <td key={record.id} className="break-words p-2.5">{record.values[field.id] || "Не задано"}</td>)}
              </tr>
            )
          })}
        </tbody>
      </table>
      {!records.length ? <p className="p-3 text-sm text-muted-foreground">Записей для сравнения нет.</p> : !currentFields.length && <p className="p-3 text-sm text-muted-foreground">{empty}</p>}
    </div>
  )
}
