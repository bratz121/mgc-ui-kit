import { useEffect, useState, type ReactNode } from "react"
import { CheckIcon, ClockIcon, GitBranchIcon, LockIcon } from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

import { inspectionOperations } from "@/recipes/inspection-operations"
import { layout } from "@/recipes/layout"

export function ComparisonSlider({ before, after, value, onValueChange, beforeLabel = "До", afterLabel = "После", label = "Положение разделителя" }: {
  before: ReactNode
  after: ReactNode
  value: number
  onValueChange: (value: number) => void
  beforeLabel?: string
  afterLabel?: string
  label?: string
}) {
  const ratio = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 50))
  return (
    <div className="grid min-w-0 gap-2">
      <div className={inspectionOperations.comparisonSlider}>
        <div inert aria-hidden="true" className="absolute inset-0">{before}</div>
        <div inert aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${ratio}%)` }}>{after}</div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-foreground" style={{ left: `${ratio}%` }} />
      </div>
      <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <span className="text-sm text-muted-foreground">{beforeLabel}</span>
        <input type="range" min={0} max={100} value={ratio} aria-label={label} aria-valuetext={`${beforeLabel} ${ratio}%, ${afterLabel} ${100 - ratio}%`}
          className="h-8 w-full accent-primary" onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)} />
        <span className="text-sm text-muted-foreground">{afterLabel}</span>
      </div>
    </div>
  )
}

export type DependencyStep = { id: string; label: string; requires?: readonly string[]; description?: string }

export function DependencyBoard({ steps, completed, onComplete, label = "Зависимости этапов" }: {
  steps: readonly DependencyStep[]
  completed: readonly string[]
  onComplete: (id: string) => void
  label?: string
}) {
  const known = new Map(steps.map((step) => [step.id, step]))
  const done = new Set(completed)
  return (
    <section aria-label={label} className="min-w-0 rounded-xl border bg-card">
      <p role="status" className="flex items-center gap-2 border-b p-3 text-sm font-medium"><GitBranchIcon aria-hidden="true" className="size-4" />Завершено: {steps.filter((step) => done.has(step.id)).length} из {steps.length}</p>
      <ol className="divide-y divide-border">
        {steps.map((step) => {
          const missing = (step.requires ?? []).filter((id) => !known.has(id) || !done.has(id))
          const complete = done.has(step.id)
          return (
            <li key={step.id} className="flex min-w-0 flex-wrap items-center justify-between gap-2 p-3">
              <div className="min-w-0 basis-44 grow">
                <p className="break-words text-sm font-medium">{step.label}</p>
                {step.description && <p className="break-words text-sm text-muted-foreground">{step.description}</p>}
                {!complete && missing.length > 0 && <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><LockIcon aria-hidden="true" className="size-3.5 shrink-0" />Сначала: {missing.map((id) => known.get(id)?.label ?? `неизвестный этап ${id}`).join(", ")}</p>}
              </div>
              {complete ? <Badge variant="success"><CheckIcon data-icon="inline-start" />Готово</Badge>
                : <Button variant="outline" size="sm" aria-label={`Завершить: ${step.label}`} disabled={missing.length > 0} onClick={() => onComplete(step.id)}>Завершить</Button>}
            </li>
          )
        })}
      </ol>
      {!steps.length && <p className="p-3 text-sm text-muted-foreground">У процесса нет этапов.</p>}
    </section>
  )
}

export function SlaTimer({ deadlineMs, nowMs, label = "Срок реакции" }: { deadlineMs: number; nowMs?: number; label?: string }) {
  const [clock, setClock] = useState(() => Date.now())
  useEffect(() => {
    if (nowMs !== undefined) return
    const handle = window.setInterval(() => setClock(Date.now()), 1_000)
    return () => window.clearInterval(handle)
  }, [nowMs])
  const remaining = deadlineMs - (nowMs ?? clock)
  if (!Number.isFinite(remaining)) return <span className="text-sm text-muted-foreground">Срок не задан</span>
  const expired = remaining <= 0
  const seconds = Math.ceil(Math.abs(remaining) / 1_000)
  const hours = Math.floor(seconds / 3600)
  const duration = [hours, Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, "0")).join(":")
  return (
    <div role="timer" aria-label={label} className={cn("inline-flex min-w-0 flex-wrap items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm", expired ? "border-warning/35 bg-warning-soft text-warning" : "bg-muted")}>
      <ClockIcon aria-hidden="true" className="size-4" /><span>{expired ? "Просрочено на" : "Осталось"}</span><span className="font-mono tabular-nums">{duration}</span>
    </div>
  )
}

export type HandoffTask = { id: string; label: string; required?: boolean }

export function ShiftHandoff({ outgoing, incoming, note, tasks, checked, onCheckedChange, accepted, onAccept }: {
  outgoing: string
  incoming: string
  note: string
  tasks: readonly HandoffTask[]
  checked: readonly string[]
  onCheckedChange: (value: string[]) => void
  accepted: boolean
  onAccept: () => void
}) {
  const ready = tasks.every((task) => !task.required || checked.includes(task.id))
  return (
    <section aria-label="Передача смены" className="grid min-w-0 gap-3 rounded-xl border bg-card p-3">
      <dl className={layout.twoColumns}>
        <div><dt className="text-xs text-muted-foreground">Сдаёт</dt><dd className="break-words text-sm font-medium">{outgoing}</dd></div>
        <div><dt className="text-xs text-muted-foreground">Принимает</dt><dd className="break-words text-sm font-medium">{incoming}</dd></div>
      </dl>
      <p className="break-words rounded-lg bg-muted/45 p-2.5 text-sm whitespace-pre-wrap">{note || "Замечаний нет."}</p>
      <ul aria-label="Проверки перед приёмкой" className="grid gap-2">
        {tasks.map((task) => <li key={task.id}><label className="flex min-h-8 items-center gap-2 text-sm">
          <Checkbox checked={checked.includes(task.id)} disabled={accepted} aria-label={task.label} onCheckedChange={(next) => onCheckedChange(next ? [...checked, task.id] : checked.filter((id) => id !== task.id))} />
          <span>{task.label}{task.required && <small className="ml-1 text-muted-foreground">обязательно</small>}</span>
        </label></li>)}
      </ul>
      {accepted ? <p role="status" className="text-sm font-medium text-success">Смена принята.</p>
        : <Button className="justify-self-start" size="sm" disabled={!ready} onClick={onAccept}>Принять смену</Button>}
    </section>
  )
}

export function MeasurementGauge({ value, min, max, targetMin, targetMax, label, unit = "" }: {
  value: number
  min: number
  max: number
  targetMin: number
  targetMax: number
  label: string
  unit?: string
}) {
  const valid = [value, min, max, targetMin, targetMax].every(Number.isFinite) && max > min && targetMax >= targetMin
  if (!valid) return <p className="text-sm text-muted-foreground">Шкала не настроена.</p>
  const position = (n: number) => Math.max(0, Math.min(100, (n - min) / (max - min) * 100))
  const ok = value >= targetMin && value <= targetMax
  const format = (n: number) => n.toLocaleString("ru-RU", { maximumFractionDigits: 2 })
  return (
    <section aria-label={label} className="grid min-w-0 gap-2 rounded-xl border bg-card p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <span className="text-sm font-medium">{label}</span><span className="text-xl font-semibold tabular-nums">{format(value)} {unit}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={Math.max(min, Math.min(max, value))} aria-valuetext={`${format(value)} ${unit}, ${ok ? "в целевом диапазоне" : "вне целевого диапазона"}`}
        className="relative my-1 h-3 rounded-full bg-muted">
        <span className="absolute inset-y-0 rounded-full bg-success/35" style={{ left: `${position(targetMin)}%`, width: `${position(targetMax) - position(targetMin)}%` }} />
        <span className={cn("absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card ring-1 ring-border", ok ? "bg-success" : "bg-warning")} style={{ left: `${position(value)}%` }} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 text-xs tabular-nums text-muted-foreground"><span>Шкала: {format(min)}–{format(max)} {unit}</span>
        <span className={cn(!ok && "text-warning")}>Цель: {format(targetMin)}–{format(targetMax)} {unit} · {ok ? "Норма" : "Отклонение"}</span></div>
    </section>
  )
}
