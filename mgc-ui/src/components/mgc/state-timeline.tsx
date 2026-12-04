import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { formatClock, hourTicks, placeMoment, placeSegments, scaleHours, stateColor, type PlacedSegment, type StateRow, type StateSegment, type TimelineState, type TimeValue } from "./time-scale"
import { layout } from "@/recipes/layout"

export type { StateRow, StateSegment, TimelineState } from "./time-scale"

/*
 * Лента состояний за смену или сутки: работа, простои, модели — по строке на каждую линию или вид данных.
 * Подробности отрезка — строкой под лентой: по наведению, фокусу и касанию. Так они видны и на терминале,
 * где наведения нет. Строка — одна остановка Tab, дальше стрелки, Home и End.
 * Спецификация: docs/03-components.md → Таймлайны.
 */
export function StateTimeline({
  rows,
  states,
  start,
  end,
  now,
  hourWidth = 72,
  label = "Лента состояний",
  hint = "Выберите отрезок, чтобы увидеть время и причину",
  onSegmentClick,
  className,
}: {
  rows: StateRow[]
  /** Состояния и их цвета — из них же собирается легенда. */
  states: Record<string, TimelineState>
  start: TimeValue
  end: TimeValue
  /** Текущее время: линия «сейчас» и конец незакрытых отрезков. Обновляет приложение. */
  now?: TimeValue
  /** Минимальная ширина часа, px. Не помещается — лента прокручивается. */
  hourWidth?: number
  label?: string
  hint?: string
  onSegmentClick?: (segment: StateSegment, row: StateRow) => void
  className?: string
}) {
  const scroller = React.useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = React.useState(false)
  const [shown, setShown] = React.useState<string | null>(null)
  const [stops, setStops] = React.useState<Record<string, string>>({})

  const placed = rows.map((row) => ({ row, items: placeSegments(row, states, start, end, now) }))
  const ticks = hourTicks(start, end, hourWidth)
  const nowLeft = placeMoment(now, start, end)
  const hours = scaleHours(start, end)
  const used = new Set(rows.filter((r) => !r.showLabels).flatMap((r) => r.segments.map((s) => s.state)))
  let active: PlacedSegment | undefined
  for (const { row, items } of placed) active ??= items.find((s) => `${row.id}/${s.id}` === shown)

  const toNow = React.useCallback(() => {
    const el = scroller.current
    if (el && nowLeft !== null) el.scrollLeft = (el.scrollWidth * nowLeft) / 100 - el.clientWidth / 2
  }, [nowLeft])
  const shift = (n: number) => {
    const el = scroller.current
    if (el && hours) el.scrollLeft += (el.scrollWidth / hours) * n
  }

  React.useEffect(() => {
    const el = scroller.current
    if (!el) return
    const ro = new ResizeObserver(() => setOverflow(el.scrollWidth > el.clientWidth + 1))
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [])
  // к текущему времени — один раз: дальше прокруткой управляет человек
  const centered = React.useRef(false)
  React.useEffect(() => {
    if (centered.current || !overflow) return
    centered.current = true
    toNow()
  }, [overflow, toNow])

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const all = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("button")]
    const at = all.indexOf(e.target as HTMLButtonElement)
    const to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: all.length - 1 }[e.key]
    if (at < 0 || to === undefined) return
    e.preventDefault()
    all[Math.min(all.length - 1, Math.max(0, to))].focus()
  }

  return (
    <div data-slot="state-timeline" role="group" aria-label={label} className={cn(layout.stack, className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <ul aria-label="Обозначения" className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {Object.entries(states).filter(([key]) => used.has(key)).map(([key, s]) => (
            <li key={key} className="flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-sm" style={{ background: stateColor(s) }} />
              {s.label}
            </li>
          ))}
        </ul>
        {overflow && (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-sm" aria-label="На час назад" onClick={() => shift(-1)}><ChevronLeftIcon /></Button>
            {nowLeft !== null && <Button variant="outline" size="sm" onClick={toNow}>Сейчас</Button>}
            <Button variant="ghost" size="icon-sm" aria-label="На час вперёд" onClick={() => shift(1)}><ChevronRightIcon /></Button>
          </div>
        )}
      </div>

      <div ref={scroller} role="region" aria-label={`${label}: шкала времени`} tabIndex={0} className="overflow-x-auto rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <div className="relative flex min-w-full flex-col gap-2 pb-2" style={{ width: hours * hourWidth }}>
          <div aria-hidden className="relative h-5 text-xs text-muted-foreground tabular-nums">
            {ticks.map((t) => (
              <span key={t.at} className={cn("absolute top-0", t.left < 2 ? "" : t.left > 98 ? "-translate-x-full" : "-translate-x-1/2")} style={{ left: `${t.left}%` }}>
                {t.label}
              </span>
            ))}
          </div>
          {placed.map(({ row, items }) => (
            <div key={row.id} className="flex flex-col gap-1">
              <span aria-hidden className="sticky left-0 w-fit text-xs font-medium">{row.label}</span>
              <div role="group" aria-label={row.label} onKeyDown={onKeyDown} className="relative h-11 rounded-md bg-muted">
                {ticks.map((t) => <span key={t.at} aria-hidden className="absolute inset-y-0 w-px bg-border" style={{ left: `${t.left}%` }} />)}
                {items.map((s, i) => {
                  const key = `${row.id}/${s.id}`
                  const stop = items.some((x) => x.id === stops[row.id]) ? stops[row.id] : items[0].id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={s.name}
                      tabIndex={s.id === stop ? 0 : -1}
                      data-active={key === shown || undefined}
                      data-index={i}
                      onMouseEnter={() => setShown(key)}
                      onFocus={() => { setShown(key); setStops((v) => ({ ...v, [row.id]: s.id })) }}
                      onClick={() => { setShown(key); onSegmentClick?.(s.segment, row) }}
                      style={{ left: `${s.left}%`, width: `${s.width}%`, background: row.showLabels ? undefined : stateColor(states[s.segment.state]) }}
                      className={cn(
                        "absolute inset-y-0 min-w-[3px] overflow-hidden border-r border-background outline-none first-of-type:rounded-l-md last-of-type:rounded-r-md focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset data-active:z-10 data-active:ring-2 data-active:ring-foreground data-active:ring-inset",
                        row.showLabels && "bg-card px-2 text-left text-xs font-medium text-ellipsis whitespace-nowrap text-card-foreground ring-1 ring-border ring-inset"
                      )}
                    >
                      {row.showLabels ? s.label : null}
                    </button>
                  )
                })}
                {!items.length && <span className="sticky left-0 flex h-full w-fit items-center px-3 text-xs text-muted-foreground">Нет данных</span>}
              </div>
            </div>
          ))}
          {nowLeft !== null && <span aria-hidden className="pointer-events-none absolute top-5 bottom-2 z-20 w-0.5 -translate-x-1/2 bg-foreground ring-1 ring-background" style={{ left: `${nowLeft}%` }} />}
        </div>
      </div>

      <p data-slot="state-timeline-details" className="flex min-h-10 flex-wrap items-center gap-x-3 gap-y-1 rounded-md border px-3 py-2 text-sm">
        {active ? (
          <>
            <span className="font-medium">{active.label}</span>
            <span className="text-muted-foreground tabular-nums">{active.range}</span>
            <span className="tabular-nums">{active.duration}</span>
            {active.segment.description && <span className="min-w-0 break-words text-muted-foreground">{active.segment.description}</span>}
          </>
        ) : (
          <span className="text-muted-foreground">{hint}</span>
        )}
        {now !== undefined && <span className="ml-auto text-xs text-muted-foreground tabular-nums">Сейчас {formatClock(now)}</span>}
      </p>
    </div>
  )
}
