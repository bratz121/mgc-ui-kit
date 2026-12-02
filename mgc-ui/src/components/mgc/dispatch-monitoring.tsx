import { useId, useState } from "react"
import { ArrowRight, BellRing, CircleAlert, CircleCheck, Pause, Play, Radio, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const SELECT = "h-9 max-w-full rounded-md border border-input bg-background px-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
const SCROLL = "max-h-72 overflow-auto"
const dateTime = new Intl.DateTimeFormat("ru-RU", { timeStyle: "short", timeZone: "UTC" })
type Priority = "critical" | "warning" | "info"
const PRIORITY = { critical: "Критично", warning: "Внимание", info: "Информация" } as const
const PRIORITY_TONE = { critical: "bg-destructive-soft text-destructive", warning: "bg-warning-soft text-warning", info: "bg-muted text-foreground" } as const
const STATE = { new: "Новая", acknowledged: "Принята", resolved: "Закрыта" } as const
const HEALTH = { healthy: "В норме", degraded: "Нестабильно", down: "Недоступен", unknown: "Нет данных" } as const
const HEALTH_TONE = { healthy: "text-success", degraded: "text-warning", down: "text-destructive", unknown: "text-muted-foreground" } as const

export type DispatchAlarm = {
  id: string
  title: string
  source: string
  at: number
  priority: Priority
  state: keyof typeof STATE
}

export function AlarmQueue({ alarms, onAcknowledge, onResolve }: {
  alarms: readonly DispatchAlarm[]
  onAcknowledge: (id: string) => void
  onResolve: (id: string) => void
}) {
  const [filter, setFilter] = useState<Priority | "all">("all")
  const [showResolved, setShowResolved] = useState(false)
  const filtered = alarms.filter((alarm) => (filter === "all" || filter === alarm.priority) && (showResolved || alarm.state !== "resolved"))
  return <div className="grid min-w-0 gap-3">
    <div className="flex flex-wrap items-center gap-2">
      <select className={SELECT} aria-label="Приоритет тревог" value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)}>
        <option value="all">Все приоритеты</option>
        {Object.entries(PRIORITY).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
      <Button type="button" variant="outline" size="sm" aria-pressed={showResolved} onClick={() => setShowResolved(!showResolved)}>Показать закрытые</Button>
      <span className="ml-auto text-xs tabular-nums text-muted-foreground" role="status">В очереди: {filtered.length}</span>
    </div>
    {filtered.length ? <ul aria-label="Очередь тревог" className={SCROLL + " divide-y rounded-lg border"}>
      {filtered.map((alarm) => <li key={alarm.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="break-words text-sm font-medium">{alarm.title}</p>
          <p className="break-words text-xs text-muted-foreground">{alarm.source} · {dateTime.format(alarm.at)} UTC · {STATE[alarm.state]}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className={PRIORITY_TONE[alarm.priority]}>{PRIORITY[alarm.priority]}</Badge>
          {alarm.state !== "resolved" && <Button type="button" size="sm" variant="outline"
            aria-label={`${alarm.state === "new" ? "Принять" : "Закрыть"}: ${alarm.title}`}
            onClick={() => alarm.state === "new" ? onAcknowledge(alarm.id) : onResolve(alarm.id)}>
            {alarm.state === "new" ? "Принять" : "Закрыть"}
          </Button>}
        </div>
      </li>)}
    </ul> : <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">Подходящих тревог нет. Попробуйте изменить фильтр.</p>}
  </div>
}

export type DispatchEvent = { id: string; source: string; at: number; message: string; priority: Priority }
export function LiveEventFeed({ events, limit = 20 }: { events: readonly DispatchEvent[]; limit?: number }) {
  const [snapshot, setSnapshot] = useState<readonly DispatchEvent[] | null>(null)
  const ordered = events.toSorted((a, b) => b.at - a.at)
  const shown = (snapshot ?? ordered).slice(0, Math.max(1, Math.floor(limit) || 1))
  const previousIds = snapshot && new Set(snapshot.map((event) => event.id))
  const unread = previousIds ? events.filter((event) => !previousIds.has(event.id)).length : 0
  return <div className="grid min-w-0 gap-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="flex items-center gap-1.5 text-sm text-muted-foreground" role="status">
        <Radio aria-hidden="true" className="size-4" /> {snapshot ? `Пауза · новых: ${unread}` : "Поток открыт"}
      </p>
      <Button type="button" size="sm" variant="outline" onClick={() => setSnapshot(snapshot ? null : ordered)}>
        {snapshot ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        {snapshot ? "Возобновить ленту" : "Остановить ленту"}
      </Button>
    </div>
    {shown.length ? <ol aria-label="Лента событий" className={SCROLL + " divide-y rounded-lg border"}>
      {shown.map((event) => <li key={event.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 px-3 py-2.5 text-sm">
        <span className="tabular-nums text-muted-foreground">{dateTime.format(event.at)}</span>
        <span className="min-w-0 break-words"><strong className="font-medium">{event.source}</strong> · {event.message} <span className="sr-only">({PRIORITY[event.priority]})</span></span>
      </li>)}
    </ol> : <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">В этом диапазоне пока нет событий.</p>}
  </div>
}

export type DispatchLog = DispatchEvent & { detail?: string }
export function LogViewer({ entries }: { entries: readonly DispatchLog[] }) {
  const [query, setQuery] = useState("")
  const [priority, setPriority] = useState<Priority | "all">("all")
  const needle = query.trim().toLocaleLowerCase("ru")
  const entriesShown = entries.filter((entry) => (priority === "all" || entry.priority === priority)
    && [entry.source, entry.message, entry.detail].some((value) => value?.toLocaleLowerCase("ru").includes(needle)))
  return <div className="grid min-w-0 gap-3">
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-40 flex-1">
        <Search aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
        <Input type="search" aria-label="Поиск по журналу" className="pl-9" placeholder="Источник, сообщение или код" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <select className={SELECT} aria-label="Уровень журнала" value={priority} onChange={(event) => setPriority(event.target.value as typeof priority)}>
        <option value="all">Все уровни</option>
        {Object.entries(PRIORITY).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </div>
    <p className="text-xs text-muted-foreground" role="status">Записей: {entriesShown.length}</p>
    {entriesShown.length ? <ul aria-label="Записи журнала" className={SCROLL + " divide-y rounded-lg border bg-muted/30"}>
      {entriesShown.map((entry) => <li key={entry.id} className="px-3 py-2.5 text-sm">
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{dateTime.format(entry.at)} UTC</span>{" "}
        <span className={PRIORITY_TONE[entry.priority] + " rounded px-1 text-xs"}>{PRIORITY[entry.priority]}</span>{" "}
        <span className="break-words"><strong className="font-medium">{entry.source}</strong> · {entry.message}</span>
        {entry.detail && <details className="mt-1 text-xs">
          <summary className="w-fit cursor-pointer text-muted-foreground">Диагностика</summary>
          <pre className="mt-1 break-all whitespace-pre-wrap">{entry.detail}</pre>
        </details>}
      </li>)}
    </ul> : <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">Записей по этому запросу нет.</p>}
  </div>
}

export type DispatchResource = { id: string; name: string; health: keyof typeof HEALTH; latencyMs?: number }
export type DispatchLink = { from: string; to: string }
export function ResourceTopology({ resources, links, value, onValueChange }: {
  resources: readonly DispatchResource[]
  links: readonly DispatchLink[]
  value: string | undefined
  onValueChange: (id: string) => void
}) {
  const byId = new Map(resources.map((resource) => [resource.id, resource]))
  const selected = value && byId.get(value)
  const visible = links.filter((link) => byId.has(link.from) && byId.has(link.to) && (!selected || link.from === value || link.to === value))
  return <div className="grid min-w-0 gap-3">
    <div role="group" aria-label="Узлы схемы" className="grid grid-cols-2 gap-2 sm:grid-cols-3 2xl:grid-cols-4">
      {resources.map((resource) => <Button key={resource.id} type="button" variant={value === resource.id ? "secondary" : "outline"}
        className="h-auto min-h-11 min-w-0 justify-start py-2 text-left whitespace-normal" aria-pressed={value === resource.id} onClick={() => onValueChange(resource.id)}>
        <span aria-hidden="true" className={HEALTH_TONE[resource.health]}>●</span>
        <span className="min-w-0 break-words">{resource.name}<span className="sr-only"> — {HEALTH[resource.health]}</span></span>
      </Button>)}
    </div>
    <div className="rounded-lg border bg-muted/40 p-3 text-sm">
      <p className="mb-2 font-medium">{selected ? `Связи: ${selected.name}` : "Связи между узлами"}</p>
      {visible.length ? <ul className="grid gap-1" aria-label="Направления передачи">
        {visible.map((link) => <li key={JSON.stringify([link.from, link.to])} className="flex flex-wrap items-center gap-2 text-muted-foreground">
          {byId.get(link.from)?.name} <ArrowRight aria-hidden="true" className="size-3.5" /><span className="sr-only">передаёт в</span> {byId.get(link.to)?.name}
        </li>)}
      </ul> : <p className="text-muted-foreground">Нет подключённых узлов.</p>}
    </div>
  </div>
}

export function HealthOverview({ resources, value, onValueChange }: {
  resources: readonly DispatchResource[]
  value?: string
  onValueChange?: (id: string) => void
}) {
  return resources.length ? <ul className="divide-y rounded-lg border" aria-label="Состояние ресурсов">
    {resources.map((resource) => {
      const content = <><span className="min-w-0 break-words font-medium">{resource.name}</span><span className={HEALTH_TONE[resource.health]}>{HEALTH[resource.health]}</span>
        <span className="text-right tabular-nums text-muted-foreground">{resource.latencyMs == null || !Number.isFinite(resource.latencyMs) ? "—" : `${resource.latencyMs} мс`}</span></>
      const columns = "grid w-full grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)_auto] items-center gap-2 px-3 py-2.5 text-left text-sm"
      return <li key={resource.id}>{onValueChange
        ? <button type="button" className={columns + " hover:bg-muted focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:bg-muted"} aria-pressed={value === resource.id} onClick={() => onValueChange(resource.id)}>{content}</button>
        : <div className={columns}>{content}</div>}</li>
    })}
  </ul> : <p className="text-sm text-muted-foreground">Нет данных о ресурсах.</p>
}

export type UptimeBucket = { id: string; label: string; ok: number; total: number }
export function UptimeHistory({ buckets }: { buckets: readonly UptimeBucket[] }) {
  const [selection, setSelection] = useState<string>()
  const rate = (bucket: UptimeBucket) => Number.isFinite(bucket.total) && Number.isFinite(bucket.ok) && bucket.total > 0 && bucket.ok >= 0 && bucket.ok <= bucket.total ? bucket.ok / bucket.total : null
  const valid = buckets.filter((bucket) => rate(bucket) !== null)
  const sum = valid.reduce((acc, bucket) => ({ total: acc.total + bucket.total, ok: acc.ok + bucket.ok }), { total: 0, ok: 0 })
  const last = buckets.find((bucket) => bucket.id === selection) ?? buckets.at(-1)
  const pct = new Intl.NumberFormat("ru-RU", { style: "percent", maximumFractionDigits: 2 })
  const label = (bucket: UptimeBucket) => { const value = rate(bucket); return value === null ? "нет данных" : pct.format(value) }
  return <div className="grid gap-2">
    <p className="text-sm"><strong className="font-semibold">{sum.total ? pct.format(sum.ok / sum.total) : "—"}</strong> <span className="text-muted-foreground">успешных проверок за период</span></p>
    {buckets.length > 0 && <div role="group" aria-label="Интервалы проверок" className="flex flex-wrap gap-1">
      {buckets.map((bucket) => {
        const value = rate(bucket)
        const tone = value === null ? "bg-muted text-muted-foreground" : value === 1 ? "bg-success-soft text-success" : value >= .95 ? "bg-warning-soft text-warning" : "bg-destructive-soft text-destructive"
        return <button key={bucket.id} type="button" aria-pressed={last?.id === bucket.id} aria-label={`${bucket.label}: ${label(bucket)}`} onClick={() => setSelection(bucket.id)}
          className={`grid size-9 place-items-center rounded-md border aria-pressed:border-foreground focus-visible:outline-2 focus-visible:outline-ring ${tone}`} title={`${bucket.label}: ${label(bucket)}`}>
          {value === null ? <span aria-hidden="true">—</span> : value === 1 ? <CircleCheck className="size-4" aria-hidden="true" /> : <CircleAlert className="size-4" aria-hidden="true" />}
        </button>
      })}
    </div>}
    <p role="status" className="text-xs text-muted-foreground">{last ? `${last.label}: ${label(last)}${rate(last) !== null ? ` · ${last.ok} из ${last.total}` : ""}` : "Интервалы ещё не выгружены."}</p>
  </div>
}

export type DispatchRule = { operator: "gt" | "gte" | "lt" | "lte"; threshold: number | null }
const OPERATORS: Record<DispatchRule["operator"], string> = { gt: "Больше", gte: "Не меньше", lt: "Меньше", lte: "Не больше" }
export function AlertRuleEditor({ value, onValueChange, reading, unit = "мс" }: {
  value: DispatchRule
  onValueChange: (rule: DispatchRule) => void
  reading: number | undefined
  unit?: string
}) {
  const hintId = useId()
  const { operator, threshold } = value
  const valid = threshold != null && Number.isFinite(threshold)
  const hasReading = reading != null && Number.isFinite(reading)
  const match = valid && hasReading && (operator === "gt" ? reading > threshold : operator === "gte" ? reading >= threshold
    : operator === "lt" ? reading < threshold : reading <= threshold)
  return <fieldset className="grid min-w-0 gap-3">
    <legend className="sr-only">Условие тревоги</legend>
    <div className="grid min-w-0 gap-2 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm">Сравнение
        <select className={SELECT} value={operator} onChange={(event) => onValueChange({ ...value, operator: event.target.value as DispatchRule["operator"] })}>
          {Object.entries(OPERATORS).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm">Порог ({unit})
        <Input type="number" step="any" value={valid ? threshold : ""} aria-invalid={!valid || undefined} aria-describedby={hintId}
          onChange={(event) => onValueChange({ ...value, threshold: Number.isFinite(event.target.valueAsNumber) ? event.target.valueAsNumber : null })} />
      </label>
    </div>
    <p id={hintId} role="status" className="flex items-center gap-2 rounded-lg border bg-muted/40 p-2.5 text-sm">
      <BellRing aria-hidden="true" className="size-4 shrink-0" />
      {!valid ? "Введите числовой порог." : !hasReading ? "Нет измерения для проверки." : `Замер ${reading} ${unit} · ${match ? "условие выполнено" : "условие не выполнено"}`}
    </p>
  </fieldset>
}

export type MonitorRange = { minutes: number; frozenAt: number | null }
const DEFAULT_PRESETS = [15, 60, 240]
export function MonitorTimeRange({ value, onValueChange, now, presets = DEFAULT_PRESETS }: {
  value: MonitorRange
  onValueChange: (range: MonitorRange) => void
  now: number
  presets?: readonly number[]
}) {
  const end = value.frozenAt ?? now
  const periods = [...new Set([...presets, value.minutes])].filter((minutes) => Number.isFinite(minutes) && minutes > 0).sort((a, b) => a - b)
  return <div className="flex min-w-0 flex-wrap items-center gap-2">
    <select className={SELECT} aria-label="Диапазон мониторинга" value={value.minutes} onChange={(event) => onValueChange({ ...value, minutes: Number(event.target.value) })}>
      {periods.map((minutes) => <option key={minutes} value={minutes}>Последние {minutes} мин</option>)}
    </select>
    <Button type="button" size="sm" variant="outline" onClick={() => onValueChange({ ...value, frozenAt: value.frozenAt === null ? now : null })}>
      {value.frozenAt === null ? "Зафиксировать время" : "Вернуться к текущему"}
    </Button>
    <span role="status" className="text-xs tabular-nums text-muted-foreground">{dateTime.format(end - value.minutes * 60_000)}–{dateTime.format(end)} UTC{value.frozenAt !== null ? " · зафиксировано" : ""}</span>
  </div>
}

