/*
 * Расчёты и типы таймлайнов (Timeline, Stepper, StateTimeline, Gantt).
 * Общий код для React и Vue (packages/ui-vue): без React, Vue и DOM.
 */

/** Date, миллисекунды или строка ISO. Строка без времени («2026-11-30») — местная полночь, а не UTC. */
export type TimeValue = Date | number | string

export type TimelineTone = "neutral" | "info" | "success" | "warning" | "critical"

/** Цвета тона. critical — только «Критично»: остановка, авария. */
export const TONES: Record<TimelineTone, { "--tone": string; "--tone-soft": string }> = {
  neutral: { "--tone": "var(--primary)", "--tone-soft": "var(--muted)" },
  info: { "--tone": "var(--info)", "--tone-soft": "var(--info-soft)" },
  success: { "--tone": "var(--success)", "--tone-soft": "var(--success-soft)" },
  warning: { "--tone": "var(--warning)", "--tone-soft": "var(--warning-soft)" },
  critical: { "--tone": "var(--destructive)", "--tone-soft": "var(--destructive-soft)" },
}

const MIN = 60_000
const HOUR = 60 * MIN
const DAY = 24 * HOUR
const pad = (n: number) => String(n).padStart(2, "0")

export function toDate(v: TimeValue): Date {
  if (typeof v === "string") {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v)
    if (m) return new Date(+m[1], +m[2] - 1, +m[3])
  }
  return new Date(v)
}
const ms = (v: TimeValue) => toDate(v).getTime()

/** 14:05 */
export const formatClock = (v: TimeValue) => {
  const d = toDate(v)
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}
/** 30.11 */
export const formatDay = (v: TimeValue) => {
  const d = toDate(v)
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`
}
/** 1 ч 14 мин; меньше минуты — «< 1 мин». */
export function formatSpan(duration: number): string {
  const total = Math.round(duration / MIN)
  if (total < 1) return "< 1 мин"
  const h = Math.floor(total / 60)
  const m = total % 60
  return [h && `${h.toLocaleString("ru-RU")} ч`, m && `${m} мин`].filter(Boolean).join(" ")
}

/* ── Stepper ── */

/** empty — раздел этапа ещё не заполнен (пунктирный круг); задаётся явно, как skipped и problem. */
export type StepStatus = "done" | "current" | "upcoming" | "skipped" | "problem" | "empty"
export type StepperStep = {
  id: string
  title: string
  /** Исполнитель, дата или срок. */
  description?: string
  /** По умолчанию — по положению относительно текущего этапа. skipped, problem и empty задаются явно. */
  status?: StepStatus
}

export const STEP_STATUS_LABEL: Record<StepStatus, string> = {
  done: "выполнен",
  current: "текущий",
  upcoming: "впереди",
  skipped: "пропущен",
  problem: "есть замечания",
  empty: "не заполнен",
}

/** Статус каждого этапа. value не найден — все впереди; completed — процесс завершён. */
export function resolveSteps(steps: StepperStep[], value: string | undefined, completed = false) {
  const at = steps.findIndex((s) => s.id === value)
  return steps.map((s, i) => ({
    ...s,
    number: i + 1,
    isCurrent: !completed && i === at,
    status: s.status ?? (completed || i < at ? "done" : i === at ? "current" : ("upcoming" as StepStatus)),
  }))
}

/* ── StateTimeline ── */

export type TimelineState = {
  label: string
  /** Цвет по смыслу. Для причин без оценки («Наладка», «Нет людей») задайте color из палитры серий. */
  tone?: TimelineTone
  /** var(--chart-1) … var(--chart-5) */
  color?: string
}
export type StateSegment = {
  id: string
  /** Ключ из states. */
  state: string
  start: TimeValue
  /** Нет — отрезок ещё идёт: до now, а без now — до конца шкалы. */
  end?: TimeValue | null
  /** Вместо названия состояния: модель, номер простоя. */
  label?: string
  description?: string
}
export type StateRow = {
  id: string
  label: string
  segments: StateSegment[]
  /** Подписи прямо на отрезках — для нейтральных строк: модели, смены. */
  showLabels?: boolean
}

export const stateColor = (s: TimelineState | undefined) => s?.color ?? (s?.tone === "neutral" ? "var(--muted-foreground)" : TONES[s?.tone ?? "neutral"]["--tone"])

export type PlacedSegment = {
  id: string
  segment: StateSegment
  left: number
  width: number
  label: string
  range: string
  duration: string
  /** Доступное имя: состояние, время, длительность, пояснение. */
  name: string
}

/** Отрезки в процентах шкалы, обрезанные по её краям и по порядку времени. */
export function placeSegments(row: StateRow, states: Record<string, TimelineState>, start: TimeValue, end: TimeValue, now?: TimeValue): PlacedSegment[] {
  const from = ms(start)
  const to = ms(end)
  if (!(to > from)) return []
  const out: (PlacedSegment & { at: number })[] = []
  for (const segment of row.segments) {
    const open = segment.end === undefined || segment.end === null
    const s = ms(segment.start)
    const e = open ? (now === undefined ? to : ms(now)) : ms(segment.end as TimeValue)
    if (!(e > s) || e <= from || s >= to) continue
    const a = Math.max(s, from)
    const b = Math.min(e, to)
    const label = segment.label ?? states[segment.state]?.label ?? segment.state
    const range = open ? `с ${formatClock(s)}, ещё идёт` : `${formatClock(s)}–${formatClock(e)}`
    const duration = formatSpan(e - s)
    out.push({
      id: segment.id,
      segment,
      at: s,
      left: ((a - from) / (to - from)) * 100,
      width: ((b - a) / (to - from)) * 100,
      label,
      range,
      duration,
      name: [label, range, duration, segment.description].filter(Boolean).join(", "),
    })
  }
  return out.sort((x, y) => x.at - y.at)
}

/** Подписи часов. stepHours подбирается так, чтобы подписи не слипались. */
export function hourTicks(start: TimeValue, end: TimeValue, hourWidth: number) {
  const from = ms(start)
  const to = ms(end)
  if (!(to > from)) return []
  const step = [1, 2, 3, 4, 6, 12, 24].find((h) => h * hourWidth >= 56) ?? 24
  const first = new Date(from)
  first.setMinutes(0, 0, 0)
  while (first.getTime() < from || first.getHours() % step !== 0) first.setHours(first.getHours() + 1)
  const out: { at: number; left: number; label: string }[] = []
  for (const d = first; d.getTime() <= to; d.setHours(d.getHours() + step)) {
    out.push({ at: d.getTime(), left: ((d.getTime() - from) / (to - from)) * 100, label: formatClock(d) })
  }
  return out
}

/** Положение момента в процентах или null, если он вне шкалы. */
export function placeMoment(at: TimeValue | undefined, start: TimeValue, end: TimeValue): number | null {
  if (at === undefined) return null
  const p = ((ms(at) - ms(start)) / (ms(end) - ms(start))) * 100
  return p >= 0 && p <= 100 ? p : null
}

export const scaleHours = (start: TimeValue, end: TimeValue) => Math.max(0, ms(end) - ms(start)) / HOUR

/* ── Gantt ── */

export type GanttScale = "day" | "week" | "month"
export type GanttTask = {
  id: string
  title: string
  /** Ответственный или участок. */
  description?: string
  start: TimeValue
  /** Последний день включительно. Нет — веха: один день, знак ромба. */
  end?: TimeValue
  /** 0–100 */
  progress?: number
  /** Без tone цвет выбирается сам: выполнено — success, просрочено — warning, остальное — графит. */
  tone?: TimelineTone
  /** Задачи одной группы идут под общим заголовком. */
  group?: string
}

const COLUMN: Record<GanttScale, number> = { day: 48, week: 72, month: 96 }
const MONTHS = ["янв.", "февр.", "март", "апр.", "май", "июнь", "июль", "авг.", "сент.", "окт.", "нояб.", "дек."]

const dayStart = (v: TimeValue) => {
  const d = toDate(v)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
/** Целых дней между полуночами; округление убирает сдвиг при переводе часов. */
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY)

export function buildGantt(tasks: GanttTask[], scale: GanttScale, today?: TimeValue, from?: TimeValue, to?: TimeValue) {
  const now = today === undefined ? undefined : dayStart(today)
  const starts = tasks.map((t) => dayStart(t.start).getTime())
  const ends = tasks.map((t) => dayStart(t.end ?? t.start).getTime())
  const fallback = (now ?? dayStart(Date.now())).getTime()
  const min = from !== undefined ? dayStart(from) : new Date(starts.length ? Math.min(...starts) : fallback)
  const max = to !== undefined ? dayStart(to) : new Date(ends.length ? Math.max(...ends) : fallback)

  // края шкалы — целые недели или месяцы
  const first = scale === "day" ? min : scale === "week" ? addDays(min, -((min.getDay() + 6) % 7)) : new Date(min.getFullYear(), min.getMonth(), 1)
  const next = (d: Date) => (scale === "day" ? addDays(d, 1) : scale === "week" ? addDays(d, 7) : new Date(d.getFullYear(), d.getMonth() + 1, 1))
  const edges: Date[] = [first]
  do edges.push(next(edges[edges.length - 1]))
  while (edges[edges.length - 1] <= max)
  const last = edges[edges.length - 1]
  const total = daysBetween(first, last)
  const pos = (d: Date) => (daysBetween(first, d) / total) * 100

  const columns = edges.slice(0, -1).map((d, i) => ({
    key: d.getTime(),
    left: pos(d),
    width: pos(edges[i + 1]) - pos(d),
    label: scale === "month" ? `${MONTHS[d.getMonth()]} ${pad(d.getFullYear() % 100)}` : formatDay(d),
    weekend: scale === "day" && (d.getDay() === 0 || d.getDay() === 6),
  }))

  const rows = tasks.map((task) => {
    const milestone = task.end === undefined
    const s = dayStart(task.start)
    const e = dayStart(task.end ?? task.start)
    const progress = task.progress === undefined ? undefined : Math.min(100, Math.max(0, task.progress))
    const done = progress === 100
    const late = now && !done && now > e ? daysBetween(e, now) : 0
    const a = Math.max(0, pos(s))
    const b = Math.min(100, pos(addDays(e, 1)))
    return {
      task,
      milestone,
      progress,
      late,
      visible: b > a,
      left: a,
      width: Math.max(0, b - a),
      tone: task.tone ?? ((done ? "success" : late ? "warning" : "neutral") as TimelineTone),
      dates: milestone ? formatDay(s) : `${formatDay(s)}–${formatDay(e)}`,
      note: late ? `просрочено на ${late} дн.` : progress === undefined ? "" : `${Math.round(progress)}%`,
    }
  })

  const groups: { title: string; rows: typeof rows }[] = []
  for (const row of rows) {
    const title = row.task.group ?? ""
    const found = groups.find((g) => g.title === title)
    if (found) found.rows.push(row)
    else groups.push({ title, rows: [row] })
  }
  const todayLeft = now && now >= first && now < last ? pos(now) + 50 / total : null
  return { columns, groups, todayLeft, width: columns.length * COLUMN[scale] }
}
