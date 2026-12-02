import { useId, type ReactNode } from "react"
import { CalendarDaysIcon, ChevronDownIcon, CircleCheckIcon, LayoutGridIcon, ListIcon } from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export type AvailabilityState = "free" | "busy" | "closed"
export type AvailabilityColumn = { id: string; label: string }
export type AvailabilityRow = { id: string; label: string; slots: Readonly<Record<string, AvailabilityState | undefined>> }

const STATE_LABEL: Record<AvailabilityState, string> = { free: "Свободно", busy: "Занято", closed: "Недоступно" }

export function AvailabilityGrid({ columns, rows, value, onValueChange }: {
  columns: readonly AvailabilityColumn[]
  rows: readonly AvailabilityRow[]
  value: { rowId: string; columnId: string } | null
  onValueChange: (slot: { rowId: string; columnId: string }) => void
}) {
  return (
    <div role="region" tabIndex={0} aria-label="Доступность по слотам" className="w-full min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <table className="w-full min-w-80 text-left text-sm">
        <caption className="sr-only">Доступность по слотам</caption>
        <thead className="border-b bg-muted">
          <tr><th scope="col" className="p-2.5">Ресурс</th>{columns.map((column) => <th scope="col" key={column.id} className="p-2.5">{column.label}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => <tr key={row.id}>
            <th scope="row" className="p-2.5 font-medium">{row.label}</th>
            {columns.map((column) => {
              const state = row.slots[column.id] ?? "closed"
              const selected = value?.rowId === row.id && value.columnId === column.id && state === "free"
              return <td key={column.id} className="p-2">
                {state === "free" ? (
                  <Button variant={selected ? "default" : "outline"} size="sm" aria-pressed={selected}
                    aria-label={`${STATE_LABEL.free}: ${row.label}, ${column.label}`}
                    onClick={() => onValueChange({ rowId: row.id, columnId: column.id })}>{STATE_LABEL.free}</Button>
                ) : <Badge variant={state === "busy" ? "warning" : "secondary"}>{STATE_LABEL[state]}</Badge>}
              </td>
            })}
          </tr>)}
        </tbody>
      </table>
      {!rows.length && <p className="p-3 text-sm text-muted-foreground">Нет ресурсов для планирования.</p>}
    </div>
  )
}

export type AgendaEntry = { id: string; start: string; title: string; description?: string; state?: string }
export type AgendaDay = { id: string; label: string; events: readonly AgendaEntry[] }

export function AgendaList({ days, onOpen }: { days: readonly AgendaDay[]; onOpen?: (id: string) => void }) {
  return (
    <section aria-label="Повестка" className="grid w-full min-w-0 gap-3">
      {days.map((day) => (
        <section key={day.id} aria-label={day.label} className="rounded-xl border bg-card">
          <p className="flex items-center gap-2 border-b px-3 py-2 text-sm font-medium">
            <CalendarDaysIcon aria-hidden="true" className="size-4" />{day.label}
          </p>
          {day.events.length ? <ol className="divide-y divide-border">
            {day.events.map((event) => (
              <li key={event.id} className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 p-3">
                <time dateTime={event.start} className="pt-0.5 font-mono text-sm tabular-nums">{event.start}</time>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    {onOpen ? <button type="button" className="max-w-full break-words text-left font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onOpen(event.id)}>{event.title}</button>
                      : <span className="break-words font-medium">{event.title}</span>}
                    {event.state && <Badge variant="secondary">{event.state}</Badge>}
                  </div>
                  {event.description && <p className="break-words text-sm text-muted-foreground">{event.description}</p>}
                </div>
              </li>
            ))}
          </ol> : <p className="p-3 text-sm text-muted-foreground">На этот день ничего не запланировано.</p>}
        </section>
      ))}
      {!days.length && <p className="text-sm text-muted-foreground">Выберите период, чтобы увидеть повестку.</p>}
    </section>
  )
}

export type ReviewItem = { id: string; title: string; description?: string; priority?: "normal" | "attention" }

export function ReviewQueue({ items, value, onValueChange, onDecision }: {
  items: readonly ReviewItem[]
  value: string | null
  onValueChange: (id: string) => void
  onDecision: (id: string, decision: "approve" | "return") => void
}) {
  const selected = items.find((item) => item.id === value)
  return (
    <section aria-label="Очередь проверки" className="grid w-full min-w-0 gap-3 rounded-xl border bg-card p-3 sm:grid-cols-2">
      <div>
        <p role="status" className="mb-2 text-sm font-medium">На проверке: {items.length}</p>
        <ul className="grid gap-1" aria-label="Записи на проверку">
          {items.map((item) => <li key={item.id}>
            <Button size="sm" variant="ghost" className={cn("h-auto min-h-8 w-full min-w-0 justify-start text-left whitespace-normal", item.id === value && "bg-selected")} aria-pressed={item.id === value} onClick={() => onValueChange(item.id)}>{item.title}</Button>
          </li>)}
        </ul>
        {!items.length && <p className="text-sm text-muted-foreground">Очередь пуста.</p>}
      </div>
      {selected ? (
        <div className="min-w-0 rounded-lg bg-muted/50 p-3">
          <p className="break-words text-sm font-medium">{selected.title}</p>
          {selected.priority === "attention" && <Badge className="mt-1" variant="warning">Требует внимания</Badge>}
          {selected.description && <p className="mt-1 break-words text-sm text-muted-foreground">{selected.description}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => onDecision(selected.id, "approve")}>Принять</Button>
            <Button size="sm" variant="outline" onClick={() => onDecision(selected.id, "return")}>На доработку</Button>
          </div>
        </div>
      ) : <p className="self-center text-sm text-muted-foreground">{items.length ? "Выберите запись слева, чтобы принять решение." : "Все записи обработаны."}</p>}
    </section>
  )
}

export type QualityCheck = { id: string; label: string; detail?: string; passed: boolean }

export function DataQualityPanel({ checks, onReview }: { checks: readonly QualityCheck[]; onReview?: (id: string) => void }) {
  const done = checks.filter((check) => check.passed).length
  return (
    <section aria-label="Качество данных" className="w-full min-w-0 rounded-xl border bg-card">
      <p role="status" className="border-b px-3 py-2 text-sm font-medium tabular-nums">Проверок пройдено: {done} из {checks.length}</p>
      <ul className="divide-y divide-border">
        {checks.map((check) => (
          <li key={check.id} className="flex flex-wrap items-center justify-between gap-2 p-3">
            <div className="min-w-0 basis-40 grow"><p className="break-words text-sm font-medium">{check.label}</p>{check.detail && <p className="break-words text-sm text-muted-foreground">{check.detail}</p>}</div>
            <Badge variant={check.passed ? "success" : "warning"}>{check.passed ? "Пройдено" : "Нужно проверить"}</Badge>
            {!check.passed && onReview && <Button variant="outline" size="sm" aria-label={`Проверить: ${check.label}`} onClick={() => onReview(check.id)}>Проверить</Button>}
          </li>
        ))}
      </ul>
      {!checks.length && <p className="p-3 text-sm text-muted-foreground">Для записи ещё нет правил проверки.</p>}
    </section>
  )
}

export function LoadMoreList({ count, total, hasMore, loading = false, error, onLoad, children }: {
  count: number
  total?: number
  hasMore: boolean
  loading?: boolean
  error?: string
  onLoad: () => void
  children: ReactNode
}) {
  return (
    <div className="grid w-full min-w-0 gap-3" aria-busy={loading || undefined}>
      {children}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2">
        <span role="status" className="text-sm text-muted-foreground">
          {error ? error : loading ? "Загружаем записи…" : `Показано: ${count}${total === undefined ? "" : ` из ${total}`}`}
        </span>
        {hasMore ? <Button size="sm" variant="outline" onClick={onLoad} disabled={loading}><ChevronDownIcon data-icon="inline-start" />{error ? "Повторить" : "Показать ещё"}</Button>
          : <CircleCheckIcon aria-hidden="true" className="size-4 text-muted-foreground" />}
      </div>
    </div>
  )
}

const MODES = [
  { id: "list", label: "Список", Icon: ListIcon },
  { id: "cards", label: "Карточки", Icon: LayoutGridIcon },
  { id: "agenda", label: "Повестка", Icon: CalendarDaysIcon },
] as const
export type ViewMode = (typeof MODES)[number]["id"]

export function ViewModeSwitcher({ value, onValueChange, label = "Вид данных" }: { value: ViewMode; onValueChange: (mode: ViewMode) => void; label?: string }) {
  const name = useId()
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex w-fit max-w-full flex-wrap gap-1 rounded-lg border bg-muted p-1">
      {MODES.map(({ id, label, Icon }) => (
        <label key={id} className={cn("relative flex min-h-8 items-center gap-1.5 rounded-md px-2 text-sm font-medium pointer-coarse:min-h-11 hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring", value === id ? "bg-background shadow-2xs" : "text-muted-foreground")}>
          <input type="radio" name={name} className="sr-only" checked={value === id} onChange={() => onValueChange(id)} aria-label={label} />
          <Icon aria-hidden="true" className="size-4" />{label}
        </label>
      ))}
    </div>
  )
}
