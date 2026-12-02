import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { CheckIcon, PlusIcon, Redo2Icon, Undo2Icon, XIcon } from "lucide-react"
import { cn } from "cn"

import { NumberInput } from "@/components/mgc/number-input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export type WizardStep = { id: string; label: string; content: ReactNode }

export function WizardShell({ steps, value, onStepChange, validate, onFinish, busy = false, label = "Пошаговая форма" }: {
  steps: readonly WizardStep[]
  value: string
  onStepChange: (id: string) => void
  validate?: (id: string) => string | null
  onFinish: () => void
  busy?: boolean
  label?: string
}) {
  const index = Math.max(0, steps.findIndex((step) => step.id === value))
  const active = steps[index]
  const heading = useRef<HTMLHeadingElement>(null)
  const previous = useRef(active?.id)
  const [error, setError] = useState<{ step: string; message: string } | null>(null)
  useEffect(() => {
    if (previous.current === active?.id) return
    previous.current = active?.id
    heading.current?.focus()
  }, [active?.id])
  if (!active) return <p className="text-sm text-muted-foreground">Нет шагов для заполнения.</p>
  const finish = index === steps.length - 1
  return (
    <section aria-label={label} aria-busy={busy || undefined} className="grid min-w-0 gap-4 rounded-xl border bg-card p-3 md:p-4">
      <ol aria-label="Этапы формы" className="flex min-w-0 flex-wrap gap-2">
        {steps.map((step, position) => <li key={step.id} aria-current={position === index ? "step" : undefined}
          className={cn("flex min-w-0 items-center gap-1.5 rounded-md border px-2 py-1 text-xs", position === index ? "border-foreground/45 bg-selected font-semibold" : "text-muted-foreground")}>
          {position < index ? <CheckIcon aria-hidden="true" className="size-3.5" /> : <span className="tabular-nums">{position + 1}.</span>}{step.label}
        </li>)}
      </ol>
      <div className="grid min-w-0 gap-2">
        <h3 ref={heading} tabIndex={-1} className="text-base font-semibold outline-none">{active.label}</h3>
        {active.content}
      </div>
      {error?.step === active.id && <p role="alert" className="rounded-lg bg-warning-soft p-2 text-sm text-warning">{error.message}</p>}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t pt-3">
        <Button type="button" variant="outline" disabled={!index || busy} onClick={() => { setError(null); onStepChange(steps[index - 1].id) }}>Назад</Button>
        <Button type="button" disabled={busy} onClick={() => {
          const message = validate?.(active.id)
          if (message) { setError({ step: active.id, message }); return }
          setError(null)
          if (finish) onFinish()
          else onStepChange(steps[index + 1].id)
        }}>{busy ? "Подождите…" : finish ? "Завершить" : "Далее"}</Button>
      </div>
    </section>
  )
}

export type OccurrenceRule = { frequency: "once" | "daily" | "weekly"; interval: number; days: readonly number[] }

const WEEKDAYS = [
  { id: 1, label: "Понедельник", wire: "MO" }, { id: 2, label: "Вторник", wire: "TU" },
  { id: 3, label: "Среда", wire: "WE" }, { id: 4, label: "Четверг", wire: "TH" },
  { id: 5, label: "Пятница", wire: "FR" }, { id: 6, label: "Суббота", wire: "SA" },
  { id: 7, label: "Воскресенье", wire: "SU" },
]

export function occurrenceToRule(value: OccurrenceRule) {
  if (value.frequency === "once" || !Number.isInteger(value.interval) || value.interval < 1 || value.interval > 52) return null
  const days = WEEKDAYS.filter((day) => value.days.includes(day.id))
  if (value.frequency === "weekly" && !days.length) return null
  return `FREQ=${value.frequency === "weekly" ? "WEEKLY" : "DAILY"};INTERVAL=${value.interval}${value.frequency === "weekly" ? `;BYDAY=${days.map((day) => day.wire).join(",")}` : ""}`
}

export function OccurrencePicker({ value, onValueChange, label = "Повторение" }: {
  value: OccurrenceRule
  onValueChange: (value: OccurrenceRule) => void
  label?: string
}) {
  const rule = occurrenceToRule(value)
  return (
    <fieldset className="grid min-w-0 gap-3 rounded-xl border p-3">
      <legend className="px-1 text-sm font-medium">{label}</legend>
      <div className="grid min-w-0 items-start gap-2 sm:grid-cols-2">
        <NativeSelect value={value.frequency} aria-label="Частота повторения" className="w-full" onChange={(event) => onValueChange({ ...value, frequency: event.currentTarget.value as OccurrenceRule["frequency"] })}>
          <NativeSelectOption value="once">Однократно</NativeSelectOption><NativeSelectOption value="daily">По дням</NativeSelectOption><NativeSelectOption value="weekly">По неделям</NativeSelectOption>
        </NativeSelect>
        {value.frequency !== "once" && <NumberInput aria-label="Интервал повторения" value={value.interval || null} min={1} max={52} onChange={(interval) => onValueChange({ ...value, interval: interval ?? 0 })} />}
      </div>
      {value.frequency === "weekly" && <ul aria-label="Дни недели" className="flex min-w-0 flex-wrap gap-2">
        {WEEKDAYS.map((day) => <li key={day.id}><label className="flex min-h-8 items-center gap-2 rounded-lg border px-2 text-sm has-checked:bg-selected">
          <Checkbox checked={value.days.includes(day.id)} aria-label={day.label}
            onCheckedChange={(checked) => onValueChange({ ...value, days: checked ? [...value.days, day.id].sort((a, b) => a - b) : value.days.filter((d) => d !== day.id) })} />
          {day.label}
        </label></li>)}
      </ul>}
      <p role="status" className={cn("text-sm", value.frequency !== "once" && !rule ? "text-warning" : "text-muted-foreground")}>
        {value.frequency === "once" ? "Без повторения." : rule ? <code className="break-words font-mono">{rule}</code> : "Выберите интервал 1–52 и хотя бы один день для недельного повтора."}
      </p>
    </fieldset>
  )
}

export type TimeBand = { id: string; label: string; start: string; end: string }
const minutesAt = (time: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) ? Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) : null

export function timeBandErrors(items: readonly TimeBand[]) {
  const errors = new Map<string, string>()
  const spans: { id: string; start: number; end: number }[] = []
  for (const item of items) {
    const start = minutesAt(item.start)
    const end = minutesAt(item.end)
    if (start === null || end === null) errors.set(item.id, "Укажите время начала и окончания.")
    else if (start >= end) errors.set(item.id, "Окончание должно быть позже начала.")
    else spans.push({ id: item.id, start, end })
  }
  for (let a = 0; a < spans.length; a++) {
    for (let b = a + 1; b < spans.length; b++) {
      if (Math.max(spans[a].start, spans[b].start) >= Math.min(spans[a].end, spans[b].end)) continue
      errors.set(spans[a].id, "Интервал пересекается с другим.")
      errors.set(spans[b].id, "Интервал пересекается с другим.")
    }
  }
  return errors
}

export function TimeBandEditor({ items, onChange, onAdd, label = "Окна работ", maximum = 12 }: {
  items: readonly TimeBand[]
  onChange: (items: TimeBand[]) => void
  onAdd: () => void
  label?: string
  maximum?: number
}) {
  const base = useId()
  const errors = timeBandErrors(items)
  const total = errors.size ? null : items.reduce((sum, item) => sum + (minutesAt(item.end) ?? 0) - (minutesAt(item.start) ?? 0), 0)
  return (
    <fieldset className="grid min-w-0 gap-2 rounded-xl border p-3">
      <legend className="px-1 text-sm font-medium">{label}</legend>
      <ol className="grid min-w-0 gap-2">
        {items.map((item, index) => {
          const update = (patch: Partial<TimeBand>) => onChange(items.map((entry) => entry.id === item.id ? { ...entry, ...patch } : entry))
          const message = errors.get(item.id)
          const id = `${base}-${index}`
          return (
            <li key={item.id} className="grid min-w-0 items-end gap-2 rounded-lg bg-muted/45 p-2 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
              <Input className="w-full" aria-label={`Название окна ${index + 1}`} placeholder="Название работы" value={item.label} onChange={(event) => update({ label: event.currentTarget.value })} />
              <div className="grid min-w-0 gap-1">
                <label htmlFor={`${id}-start`} className="text-xs text-muted-foreground">Начало</label>
                <Input id={`${id}-start`} type="time" value={item.start} aria-label={`Начало окна ${index + 1}`} aria-invalid={!!message || undefined} aria-describedby={message ? id : undefined} onChange={(event) => update({ start: event.currentTarget.value })} />
              </div>
              <div className="grid min-w-0 gap-1">
                <label htmlFor={`${id}-end`} className="text-xs text-muted-foreground">Конец</label>
                <Input id={`${id}-end`} type="time" value={item.end} aria-label={`Конец окна ${index + 1}`} aria-invalid={!!message || undefined} aria-describedby={message ? id : undefined} onChange={(event) => update({ end: event.currentTarget.value })} />
              </div>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Убрать окно ${index + 1}`} onClick={() => onChange(items.filter((entry) => entry.id !== item.id))}><XIcon /></Button>
              {message && <p id={id} className="text-sm text-warning sm:col-span-4">{message}</p>}
            </li>
          )
        })}
      </ol>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" disabled={items.length >= maximum} onClick={onAdd}><PlusIcon data-icon="inline-start" />Добавить окно</Button>
        <span role="status" className="text-xs tabular-nums text-muted-foreground">{total === null ? "Исправьте ошибки перед расчётом длительности." : `Итого: ${total} мин`}</span>
      </div>
    </fieldset>
  )
}

export function useUndoHistory<T>(initial: T, max = 50) {
  const [history, setHistory] = useState<{ past: T[]; value: T; future: T[] }>({ past: [], value: initial, future: [] })
  return {
    value: history.value,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    push: (update: (value: T) => T) => setHistory((old) => {
      const value = update(old.value)
      const cap = Math.max(1, Math.floor(Number.isFinite(max) ? max : 50))
      return Object.is(value, old.value) ? old : { past: [...old.past, old.value].slice(-cap), value, future: [] }
    }),
    undo: () => setHistory((old) => !old.past.length ? old : { past: old.past.slice(0, -1), value: old.past[old.past.length - 1], future: [old.value, ...old.future] }),
    redo: () => setHistory((old) => !old.future.length ? old : { past: [...old.past, old.value], value: old.future[0], future: old.future.slice(1) }),
  }
}

export function UndoToolbar({ canUndo, canRedo, onUndo, onRedo, status }: { canUndo: boolean; canRedo: boolean; onUndo: () => void; onRedo: () => void; status?: string }) {
  return (
    <div role="group" aria-label="История правок" className="flex min-w-0 flex-wrap items-center gap-2">
      <Button type="button" variant="outline" size="sm" disabled={!canUndo} onClick={onUndo}><Undo2Icon data-icon="inline-start" />Отменить правку</Button>
      <Button type="button" variant="outline" size="sm" disabled={!canRedo} onClick={onRedo}><Redo2Icon data-icon="inline-start" />Вернуть правку</Button>
      {status && <span role="status" className="text-sm text-muted-foreground">{status}</span>}
    </div>
  )
}
