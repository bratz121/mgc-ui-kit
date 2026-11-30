/*
 * Помощники графиков кита (Recharts + ChartContainer). Спецификация: docs/03-components.md → Графики.
 *
 * niceTicks       — круглые шаги оси: 0 · 250 · 500 …, а не 0 · 350 · 700 · 1 050.
 * PlanTick        — план засечкой поверх столбика факта (Scatter shape), а не вторым столбиком рядом.
 * ThresholdSplit  — градиент «выше / ниже нормы»: отрезки линии и заливка ниже нормы — красным.
 *
 * Линии — только type="linear": сглаживание (monotone) рисует значения, которых не было.
 */
import type * as React from "react"

const NICE = [1, 2, 2.5, 5, 10]

/** Круглые деления оси от min до ближайшего круглого значения ≥ max. count — желаемое число шагов. */
export function niceTicks(max: number, count = 5, min = 0): number[] {
  const span = Math.max(1e-9, max - min)
  const raw = span / count
  const pow = 10 ** Math.floor(Math.log10(raw))
  const step = (NICE.find((n) => n * pow >= raw) ?? 10) * pow
  const start = Math.floor(min / step) * step
  const end = Math.ceil(max / step) * step
  const out: number[] = []
  for (let v = start; v <= end + step / 2; v += step) out.push(Math.round(v * 1e6) / 1e6)
  return out
}

/** Засечка плана поверх столбика: горизонтальная (обычные столбцы) или вертикальная (layout="vertical"). */
export function PlanTick({
  cx,
  cy,
  vertical = false,
  size = 28,
  color = "var(--foreground)",
}: {
  cx?: number
  cy?: number
  vertical?: boolean
  size?: number
  color?: string
}) {
  if (cx === undefined || cy === undefined || Number.isNaN(cx) || Number.isNaN(cy)) return <g />
  const h = size / 2
  const [x1, y1, x2, y2] = vertical ? [cx, cy - h, cx, cy + h] : [cx - h, cy, cx + h, cy]
  return (
    <g aria-hidden>
      {/* кольцо цветом фона — засечка читается и на столбике, и рядом с ним */}
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--card)" strokeWidth={6} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} strokeLinecap="round" />
    </g>
  )
}

/**
 * Градиенты «выше / ниже порога» для линии и заливки одной серии.
 * Положение границы считается по min/max самой серии (градиент — в рамке её линии).
 * Использование: <ThresholdSplit id="out" values={data.map(d => d.out)} threshold={150} />,
 * затем stroke="url(#out-line)" fill="url(#out-fill)".
 */
export function ThresholdSplit({
  id,
  values,
  threshold,
  above = "var(--chart-1)",
  below = "var(--destructive)",
  fillOpacity = 0.12,
}: {
  id: string
  values: number[]
  threshold: number
  above?: string
  below?: string
  fillOpacity?: number
}): React.ReactElement {
  const max = Math.max(...values)
  const min = Math.min(...values)
  // доля высоты рамки (сверху), где проходит порог; рамка заливки уходит до оси — у неё min = 0
  const lineOffset = max === min ? (max >= threshold ? 1 : 0) : Math.min(1, Math.max(0, (max - threshold) / (max - min)))
  const fillOffset = max <= 0 ? 0 : Math.min(1, Math.max(0, (max - threshold) / max))
  return (
    <defs>
      <linearGradient id={`${id}-line`} x1="0" y1="0" x2="0" y2="1">
        <stop offset={lineOffset} stopColor={above} />
        <stop offset={lineOffset} stopColor={below} />
      </linearGradient>
      <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
        <stop offset={fillOffset} stopColor={above} stopOpacity={fillOpacity} />
        <stop offset={fillOffset} stopColor={below} stopOpacity={fillOpacity * 1.6} />
      </linearGradient>
    </defs>
  )
}
