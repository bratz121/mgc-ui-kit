const fmt = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 3 })
export const format = (value: number) => fmt.format(value)
export const PLOT = { left: 52, right: 608, top: 26, bottom: 190 }
export type ChartRow = { id: string; cells: readonly (number | string)[] }
export type ParetoCategory = { id: string; label: string; count: number }
export type WaterfallStep = { id: string; label: string; delta: number }
export type ControlReading = { id: string; label: string; value: number }
export type CalendarSample = { date: string; count: number }

export function yScale(lo: number, hi: number) {
  return (n: number) => PLOT.bottom - (n - lo) / (hi - lo || 1) * (PLOT.bottom - PLOT.top)
}

export function histogram(samples: readonly number[], bins: number) {
  const values = samples.filter(Number.isFinite)
  const [lo, hi] = values.reduce(([min, max], v) => [Math.min(min, v), Math.max(max, v)], [Infinity, -Infinity])
  const count = lo === hi ? 1 : Math.min(40, Math.max(1, Math.floor(bins) || 1))
  const width = lo === hi ? 0 : (hi - lo) / count
  const counts = Array<number>(count).fill(0)
  for (const value of values) {
    const i = width ? Math.min(count - 1, Math.floor((value - lo) / width)) : 0
    counts[i]++
  }
  const rows: ChartRow[] = values.length ? counts.map((n, i) => ({
    id: String(i), cells: [width ? format(lo + i * width) + "–" + format(i === count - 1 ? hi : lo + (i + 1) * width) : format(lo), n],
  })) : []
  const max = Math.max(4, Math.ceil(Math.max(...counts) / 4) * 4)
  return { rows, counts, lo, hi, width, measurements: values.length, max, project: yScale(0, max), bar: (PLOT.right - PLOT.left) / count }
}

export function pareto(categories: readonly ParetoCategory[]) {
  const sorted = categories.filter(({ count }) => Number.isFinite(count) && count > 0).sort((a, b) => b.count - a.count)
  const total = sorted.reduce((sum, item) => sum + item.count, 0)
  let sum = 0
  const bars = sorted.map((item) => {
    sum += item.count
    return { ...item, cumulative: sum / total * 100, share: item.count / sorted[0].count * 100 }
  })
  const rows: ChartRow[] = bars.map((item) => ({ id: item.id, cells: [item.label, item.count, format(item.cumulative) + " %"] }))
  return { bars, rows }
}

export function waterfall(steps: readonly WaterfallStep[], start: number) {
  const initial = Number.isFinite(start) ? start : 0
  let current = initial
  const changes = steps.filter(({ delta }) => Number.isFinite(delta)).map((step) => {
    const from = current
    current += step.delta
    return { ...step, from, to: current }
  })
  const sequence = [
    { id: "base", label: "Старт", from: 0, to: initial, delta: initial },
    ...changes,
    { id: "total", label: "Итог", from: 0, to: current, delta: current },
  ]
  const bars = sequence.map((bar, i) => ({ ...bar, index: i, endpoint: i === 0 || i === sequence.length - 1 }))
  const [min, max] = bars.reduce(([lo, hi], { from, to }) => [Math.min(lo, from, to), Math.max(hi, from, to)], [0, 0])
  const hi = max === min ? max + 1 : max
  const slot = (PLOT.right - PLOT.left) / bars.length
  const x = (i: number) => PLOT.left + slot * (i + .5)
  const rows: ChartRow[] = changes.length ? bars.map((bar, i) => ({
    id: i + ":" + bar.id, cells: [bar.endpoint ? bar.label : i + ". " + bar.label, bar.endpoint ? "—" : bar.delta, bar.to],
  })) : []
  return { bars, rows, min, hi, slot, x, project: yScale(min, hi), initial, current }
}

export function control(samples: readonly ControlReading[], lower: number, upper: number, target: number) {
  const valid = [lower, upper, target].every(Number.isFinite) && lower < upper && lower <= target && target <= upper
  const values = samples.filter((sample) => Number.isFinite(sample.value))
  const outside = values.filter(({ value }) => value < lower || value > upper).length
  const [lo, hi] = values.reduce(([a, b], { value }) => [Math.min(a, value), Math.max(b, value)], [lower, upper])
  const project = yScale(lo - (hi - lo) * .1, hi + (hi - lo) * .1)
  const points = values.map((sample, i) => ({
    ...sample, x: PLOT.left + (PLOT.right - PLOT.left) * (values.length === 1 ? .5 : i / Math.max(1, values.length - 1)),
    y: project(sample.value), exceeds: sample.value < lower || sample.value > upper,
  }))
  const rows: ChartRow[] = valid ? points.map((sample) => ({
    id: sample.id, cells: [sample.label, sample.value, sample.exceeds ? "Вне границ" : "В пределах"],
  })) : []
  return {
    rows, points, valid, outside, project, line: points.map(({ x, y }) => x + "," + y).join(" "),
    limits: [{ at: upper, tag: "UCL" }, { at: target, tag: "CL" }, { at: lower, tag: "LCL" }],
  }
}

function quantile(values: readonly number[], fraction: number) {
  const position = (values.length - 1) * fraction
  const lower = Math.floor(position)
  const upper = Math.ceil(position)
  return values[lower] + (values[upper] - values[lower]) * (position - lower)
}

export function box(samples: readonly number[]) {
  const values = samples.filter(Number.isFinite).sort((a, b) => a - b)
  const q1 = quantile(values, .25)
  const median = quantile(values, .5)
  const q3 = quantile(values, .75)
  const iqr = q3 - q1
  const min = values.find((value) => value >= q1 - 1.5 * iqr) ?? q1
  const max = values.findLast((value) => value <= q3 + 1.5 * iqr) ?? q3
  const outliers = values.filter((value) => value < min || value > max)
  const lo = values[0]
  const hi = values.at(-1) ?? lo
  const x = (value: number) => PLOT.left + (hi === lo ? .5 : (value - lo) / (hi - lo)) * (PLOT.right - PLOT.left)
  const rows: ChartRow[] = values.length ? [
    { id: "lo", cells: ["Нижний ус", min] }, { id: "q1", cells: ["Первый квартиль", q1] },
    { id: "md", cells: ["Медиана", median] }, { id: "q3", cells: ["Третий квартиль", q3] },
    { id: "hi", cells: ["Верхний ус", max] }, { id: "out", cells: ["Выбросы", outliers.length ? outliers.map(format).join("; ") : "—"] },
  ] : []
  return { rows, x, min, max, q1, median, q3, outliers, measurements: values.length }
}

const DAY = 86_400_000
const readableDate = new Intl.DateTimeFormat("ru-RU", { dateStyle: "medium", timeZone: "UTC" })
function dayStamp(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null
  const time = Date.parse(day + "T00:00:00Z")
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === day ? time : null
}
export function calendar(days: readonly CalendarSample[], from: string, to: string) {
  const start = dayStamp(from)
  const end = dayStamp(to)
  const length = start !== null && end !== null ? (end - start) / DAY + 1 : 0
  const valid = start !== null && length >= 1 && length <= 366
  const offset = valid ? (new Date(start).getUTCDay() + 6) % 7 : 0
  const counts = new Map<string, number>()
  if (valid) for (const { date, count } of days) {
    if (dayStamp(date) !== null && Number.isFinite(count) && count >= 0) counts.set(date, (counts.get(date) ?? 0) + count)
  }
  const data = valid ? Array.from({ length }, (_, i) => {
    const time = start + i * DAY
    const id = new Date(time).toISOString().slice(0, 10)
    return { id, label: readableDate.format(time), count: counts.get(id) }
  }) : []
  const highest = Math.max(1, ...data.map((day) => day.count ?? 0))
  const coverage = data.filter((day) => day.count !== undefined).length
  const rows: ChartRow[] = data.map((day) => ({ id: day.id, cells: [day.label, day.count ?? "Нет данных"] }))
  return { data, rows, highest, coverage, offset, length, valid }
}
