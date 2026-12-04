import { useId } from "react"
import type { ReactNode } from "react"

import { layout } from "@/recipes/layout"
import { statisticsCharts } from "@/recipes/statistics-charts"

const fmt = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 3 })
const format = (value: number) => fmt.format(value)
const DAY = 86_400_000
const EMPTY = "Недостаточно данных для графика."
const PLOT = { left: 52, right: 608, top: 26, bottom: 190 }
const W = 660
const H = 230
type ChartRow = { id: string; cells: readonly (number | string)[] }

function StatsFigure({ label, note, columns, rows, children }: {
  label: string
  note: string
  columns: readonly string[]
  rows: readonly ChartRow[]
  children: ReactNode
}) {
  const id = useId()
  return <figure className="grid min-w-0 gap-3" aria-labelledby={id}>
    <figcaption id={id} className="grid gap-1">
      <span className="font-medium">{label}</span>
      <span className="text-sm text-muted-foreground">{note}</span>
    </figcaption>
    {rows.length ? <>
      <div aria-hidden="true">{children}</div>
      <details className="min-w-0 rounded-md border">
        <summary className={statisticsCharts.dataSummary}>Данные графика</summary>
        <div className="max-h-64 overflow-auto border-t">
          <table className={statisticsCharts.dataTable}>
            <caption className="sr-only">{label}</caption>
            <thead className="sticky top-0 bg-muted"><tr>{columns.map((column) => <th key={column} scope="col" className="px-3 py-2">{column}</th>)}</tr></thead>
            <tbody className="divide-y">{rows.map(({ id: key, cells }) => <tr key={key}>
              {cells.map((cell, index) => index === 0
                ? <th key={columns[index]} scope="row" className="px-3 py-1.5 font-medium">{cell}</th>
                : <td key={columns[index]} className="px-3 py-1.5">{typeof cell === "number" ? format(cell) : cell}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
      </details>
    </> : <p className={layout.empty}>{EMPTY}</p>}
  </figure>
}

function Plot({ children }: { children: ReactNode }) {
  return <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-visible text-muted-foreground"
    fontSize={15} fontFamily="inherit" fill="currentColor" focusable="false">{children}</svg>
}

function yScale(lo: number, hi: number) {
  return (n: number) => PLOT.bottom - (n - lo) / (hi - lo || 1) * (PLOT.bottom - PLOT.top)
}

function YGrid({ lo, hi, project }: { lo: number; hi: number; project: (value: number) => number }) {
  return <g>{Array.from({ length: 5 }, (_, i) => {
    const value = lo + (hi - lo) * i / 4
    return <g key={i} transform={`translate(0 ${project(value)})`}>
      <line x1={PLOT.left} x2={PLOT.right} stroke="var(--border)" />
      <text x={PLOT.left - 9} y={0} textAnchor="end" dominantBaseline="central">{format(Number(value.toPrecision(3)))}</text>
    </g>
  })}</g>
}

export function HistogramChart({ samples, bins = 8, label = "Гистограмма" }: {
  samples: readonly number[]
  bins?: number
  label?: string
}) {
  const values = samples.filter(Number.isFinite)
  const [lo, hi] = values.reduce(([min, max], v) => [Math.min(min, v), Math.max(max, v)], [Infinity, -Infinity])
  const binCount = lo === hi ? 1 : Math.min(40, Math.max(1, Math.floor(bins) || 1))
  const width = lo === hi ? 0 : (hi - lo) / binCount
  const counts = Array<number>(binCount).fill(0)
  for (const value of values) {
    const i = width ? Math.min(binCount - 1, Math.floor((value - lo) / width)) : 0
    counts[i] += 1
  }
  const rows = values.length ? counts.map((count, i) => ({
    id: String(i), cells: [width ? `${format(lo + i * width)}–${format(i === binCount - 1 ? hi : lo + (i + 1) * width)}` : format(lo), count],
  })) : []
  const bar = (PLOT.right - PLOT.left) / binCount
  const max = Math.max(4, Math.ceil(Math.max(...counts) / 4) * 4)
  const project = yScale(0, max)
  return <StatsFigure label={label} note={`${values.length} измерений. Правая граница входит только в последний интервал.`} columns={["Интервал", "Частота"]} rows={rows}>
    <Plot>
      <YGrid lo={0} hi={max} project={project} />
      {counts.map((count, i) => <rect key={i} x={PLOT.left + i * bar + 1} y={project(count)} width={bar - 2} height={PLOT.bottom - project(count)} fill="var(--chart-1)" />)}
      {values.length > 0 && <text x={PLOT.left} y={216}>{format(lo)}</text>}
      {width > 0 && <text x={PLOT.right} y={216} textAnchor="end">{format(hi)}</text>}
    </Plot>
  </StatsFigure>
}

export type ParetoCategory = { id: string; label: string; count: number }
export function ParetoChart({ categories, label = "Диаграмма Парето" }: {
  categories: readonly ParetoCategory[]
  label?: string
}) {
  const sorted = categories.filter(({ count }) => Number.isFinite(count) && count > 0).toSorted((a, b) => b.count - a.count)
  const total = sorted.reduce((sum, item) => sum + item.count, 0)
  let sum = 0
  const rows: (ParetoCategory & { cumulative: number })[] = []
  for (const item of sorted) {
    sum += item.count
    rows.push({ ...item, cumulative: sum / total * 100 })
  }
  const top = sorted[0]?.count ?? 1
  return <StatsFigure label={label} note="Полоса — число случаев, процент справа — накопленная доля." columns={["Причина", "Случаи", "Накоплено"]}
    rows={rows.map((item) => ({ id: item.id, cells: [item.label, item.count, `${format(item.cumulative)} %`] }))}>
    <ol className="grid gap-2 rounded-lg border p-3">
      {rows.map((item) => <li key={item.id} className="grid gap-1">
        <span className="flex flex-wrap justify-between gap-x-4 text-xs"><span>{item.label}</span> <span className="tabular-nums">{format(item.count)} · {format(item.cumulative)} %</span></span>
        <span className="block h-2 overflow-hidden rounded-sm bg-muted"><span className="block h-full rounded-sm bg-chart-1" style={{ width: `${item.count / top * 100}%` }} /></span>
      </li>)}
    </ol>
  </StatsFigure>
}

export type WaterfallStep = { id: string; label: string; delta: number }
export function WaterfallChart({ steps, start = 0, label = "Диаграмма изменений" }: {
  steps: readonly WaterfallStep[]
  start?: number
  label?: string
}) {
  let current = Number.isFinite(start) ? start : 0
  const initial = current
  const changes: (WaterfallStep & { from: number; to: number })[] = []
  for (const step of steps) {
    if (!Number.isFinite(step.delta)) continue
    const from = current
    current += step.delta
    changes.push({ ...step, from, to: current })
  }
  const bars = [{ id: "base", label: "Старт", from: 0, to: initial, delta: initial }, ...changes,
    { id: "total", label: "Итог", from: 0, to: current, delta: current }]
  const [min, max] = bars.reduce(([lo, hi], { from, to }) => [Math.min(lo, from, to), Math.max(hi, from, to)], [0, 0])
  const hi = max === min ? max + 1 : max
  const project = yScale(min, hi)
  const slot = (PLOT.right - PLOT.left) / bars.length
  const x = (i: number) => PLOT.left + slot * (i + .5)
  return <StatsFigure label={label} note={`Старт: ${format(initial)} · итог: ${format(current)}. Нумерация шагов раскрывается в таблице.`} columns={["Шаг", "Изменение", "Накоплено"]}
    rows={changes.length ? bars.map((bar, i) => ({ id: `${i}:${bar.id}`, cells: [i === 0 || i === bars.length - 1 ? bar.label : `${i}. ${bar.label}`, i === 0 || i === bars.length - 1 ? "—" : bar.delta, bar.to] })) : []}>
    <Plot>
      <YGrid lo={min} hi={hi} project={project} />
      {bars.map((bar, i) => <g key={`${i}:${bar.id}`}>
        {i < bars.length - 1 && <line x1={x(i)} x2={x(i + 1)} y1={project(bar.to)} y2={project(bar.to)} stroke="currentColor" strokeDasharray="4 3" />}
        <rect x={x(i) - slot * .28} y={project(Math.max(bar.from, bar.to))} width={slot * .56} height={Math.max(2, Math.abs(project(bar.from) - project(bar.to)))}
          fill={i === 0 || i === bars.length - 1 ? "var(--chart-1)" : bar.delta < 0 ? "var(--destructive)" : "var(--success)"} />
        {(bars.length < 13 || i === 0 || i === bars.length - 1) && <text x={x(i)} y={218} textAnchor="middle">{i === 0 || i === bars.length - 1 ? bar.label : i}</text>}
      </g>)}
    </Plot>
  </StatsFigure>
}

export type ControlReading = { id: string; label: string; value: number }
export function ControlChart({ samples, lower, upper, target, label = "Контрольная карта" }: {
  samples: readonly ControlReading[]
  lower: number
  upper: number
  target: number
  label?: string
}) {
  const valid = [lower, upper, target].every(Number.isFinite) && lower < upper && lower <= target && target <= upper
  const values = samples.filter((sample) => Number.isFinite(sample.value))
  const exceeds = (value: number) => value < lower || value > upper
  const outside = values.filter((sample) => exceeds(sample.value)).length
  const [lo, hi] = values.reduce(([a, b], { value }) => [Math.min(a, value), Math.max(b, value)], [lower, upper])
  const project = yScale(lo - (hi - lo) * .1, hi + (hi - lo) * .1)
  const x = (i: number) => PLOT.left + (PLOT.right - PLOT.left) * (values.length === 1 ? .5 : i / Math.max(1, values.length - 1))
  return <StatsFigure label={label}
    note={valid ? `Границы: ${format(lower)} и ${format(upper)} · центр: ${format(target)} · вне границ: ${outside} из ${values.length}.` : "Проверьте, что центральная линия лежит между конечными упорядоченными границами."}
    columns={["Замер", "Значение", "Статус"]}
    rows={valid ? values.map((sample) => ({ id: sample.id, cells: [sample.label, sample.value, exceeds(sample.value) ? "Вне границ" : "В пределах"] })) : []}>
    <Plot>
      {[{ at: upper, tag: "UCL" }, { at: target, tag: "CL" }, { at: lower, tag: "LCL" }].map(({ at, tag }) => <g key={tag} transform={`translate(0 ${project(at)})`}>
        <line x1={PLOT.left} x2={PLOT.right} stroke={tag === "CL" ? "var(--chart-4)" : "var(--muted-foreground)"} strokeDasharray="6 4" />
        <text x={PLOT.right + 9} dominantBaseline="central">{tag}</text>
      </g>)}
      <polyline points={values.map(({ value }, i) => `${x(i)},${project(value)}`).join(" ")} stroke="var(--chart-1)" strokeWidth="2" fill="none" />
      {values.map((sample, i) => exceeds(sample.value)
        ? <rect key={sample.id} x={x(i) - 5} y={project(sample.value) - 5} width="10" height="10" transform={`rotate(45 ${x(i)} ${project(sample.value)})`} fill="var(--destructive)" />
        : <circle key={sample.id} cx={x(i)} cy={project(sample.value)} r="4" fill="var(--chart-1)" />)}
      {values.length > 0 && <text x={PLOT.left} y={218}>Первый замер</text>}
      {values.length > 1 && <text x={PLOT.right} y={218} textAnchor="end">Последний замер</text>}
    </Plot>
  </StatsFigure>
}

function quantile(values: readonly number[], fraction: number) {
  const position = (values.length - 1) * fraction
  const lo = Math.floor(position)
  const hi = Math.ceil(position)
  return values[lo] + (values[hi] - values[lo]) * (position - lo)
}

export function BoxPlot({ samples, label = "Ящик с усами" }: { samples: readonly number[]; label?: string }) {
  const values = samples.filter(Number.isFinite).toSorted((a, b) => a - b)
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
  const rows = [
    { id: "lo", cells: ["Нижний ус", min] },
    { id: "q1", cells: ["Первый квартиль", q1] },
    { id: "md", cells: ["Медиана", median] },
    { id: "q3", cells: ["Третий квартиль", q3] },
    { id: "hi", cells: ["Верхний ус", max] },
    { id: "out", cells: ["Выбросы", outliers.length ? outliers.map(format).join("; ") : "—"] },
  ]
  return <StatsFigure label={label} note={`Измерений: ${values.length} · выбросов: ${outliers.length}. Усы — крайние наблюдения внутри 1,5 IQR.`} columns={["Показатель", "Значение"]} rows={values.length ? rows : []}>
    <svg viewBox={`0 0 ${W} 104`} className="block w-full text-muted-foreground" fontSize="16" fill="currentColor" focusable="false">
      <line x1={x(min)} x2={x(max)} y1="40" y2="40" stroke="currentColor" strokeWidth="2" />
      <rect x={x(q1)} y="24" width={Math.max(1, x(q3) - x(q1))} height="32" fill="var(--chart-1)" />
      {[min, median, max].map((value, i) => <line key={i} x1={x(value)} x2={x(value)} y1={i === 1 ? 24 : 32} y2={i === 1 ? 56 : 48}
        stroke={i === 1 ? "var(--foreground)" : "currentColor"} strokeWidth={i === 1 ? 3 : 2} />)}
      {outliers.map((value, i) => <circle key={i} cx={x(value)} cy="40" r="4" fill="var(--destructive)" />)}
      <text x={x(median)} y="84" textAnchor={x(median) > W - 115 ? "end" : x(median) < 115 ? "start" : "middle"}>Медиана: {format(median)}</text>
    </svg>
  </StatsFigure>
}

export type CalendarSample = { date: string; count: number }
const weekday = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
const readableDate = new Intl.DateTimeFormat("ru-RU", { dateStyle: "medium", timeZone: "UTC" })
function dayStamp(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null
  const time = Date.parse(`${day}T00:00:00Z`)
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === day ? time : null
}

export function CalendarHeatmap({ days, from, to, label = "Календарная тепловая карта" }: {
  days: readonly CalendarSample[]
  from: string
  to: string
  label?: string
}) {
  const start = dayStamp(from)
  const end = dayStamp(to)
  const length = start !== null && end !== null ? (end - start) / DAY + 1 : 0
  const valid = start !== null && length >= 1 && length <= 366
  const offset = valid ? (new Date(start).getUTCDay() + 6) % 7 : 0
  const counts = new Map<string, number>()
  for (const day of days) {
    if (dayStamp(day.date) !== null && Number.isFinite(day.count) && day.count >= 0) {
      counts.set(day.date, (counts.get(day.date) ?? 0) + day.count)
    }
  }
  const data = valid ? Array.from({ length }, (_, i) => {
    const time = start + i * DAY
    const id = new Date(time).toISOString().slice(0, 10)
    return { id, label: readableDate.format(time), count: counts.get(id) }
  }) : []
  const highest = Math.max(1, ...data.map((day) => day.count ?? 0))
  const coverage = data.filter((day) => day.count !== undefined).length
  return <StatsFigure label={label}
    note={valid ? `Дни с данными: ${coverage} из ${length}. Пробел означает отсутствие данных, а не ноль.` : "Задайте даты ГГГГ-ММ-ДД: от одного до 366 дней."}
    columns={["Дата", "Количество"]} rows={data.map((day) => ({ id: day.id, cells: [day.label, day.count ?? "Нет данных"] }))}>
    <div className="grid max-w-72 grid-cols-7 gap-1.5 rounded-lg border p-3">
      {weekday.map((name) => <span key={name} className="text-center text-xs text-muted-foreground">{name}</span>)}
      {Array.from({ length: offset }, (_, i) => <span key={i} />)}
      {data.map((day) => <span key={day.id} title={`${day.label}: ${day.count ?? "нет данных"}`} className="aspect-square rounded-sm border bg-muted"
        style={day.count === undefined ? { borderStyle: "dashed", background: "transparent" } : day.count === 0 ? undefined : {
          background: `color-mix(in oklch, var(--chart-1) ${25 + 75 * day.count / highest}%, var(--muted))`,
        }} />)}
    </div>
  </StatsFigure>
}

