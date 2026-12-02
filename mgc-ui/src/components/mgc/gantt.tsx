import * as React from "react"
import { cn } from "cn"

import { buildGantt, TONES, type GanttScale, type GanttTask, type TimeValue } from "./time-scale"

export type { GanttScale, GanttTask } from "./time-scale"

/*
 * График работ: сроки, выполнение, просрочка и вехи. Название, даты и выполнение — текстом слева,
 * поэтому всё понятно без наведения и без цвета. Колонка названий закреплена, шкала прокручивается.
 * Спецификация: docs/03-components.md → Таймлайны.
 */
export function Gantt({
  tasks,
  scale = "week",
  today,
  from,
  to,
  label = "График работ",
  emptyText = "Задач нет",
  onTaskClick,
  className,
}: {
  tasks: GanttTask[]
  scale?: GanttScale
  /** Линия «сегодня» и расчёт просрочки. */
  today?: TimeValue
  /** Края шкалы; по умолчанию — по задачам. */
  from?: TimeValue
  to?: TimeValue
  label?: string
  emptyText?: string
  onTaskClick?: (task: GanttTask) => void
  className?: string
}) {
  const id = React.useId()
  const { columns, groups, todayLeft, width } = buildGantt(tasks, scale, today, from, to)
  if (!tasks.length) {
    return <p data-slot="gantt" className={cn("w-full rounded-lg border px-4 py-8 text-center text-sm text-muted-foreground", className)}>{emptyText}</p>
  }
  return (
    <div
      data-slot="gantt"
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn("w-full min-w-0 overflow-x-auto rounded-lg border bg-card text-card-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [--gantt-title:9rem] sm:[--gantt-title:15rem]", className)}
    >
      <div className="relative min-w-full" style={{ width: `calc(var(--gantt-title) + ${width}px)` }}>
        {/* сетка и линия «сегодня» — одним слоем под строками */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 left-(--gantt-title)">
          {columns.map((c) => (
            <span key={c.key} className={cn("absolute inset-y-0 border-l", c.weekend && "bg-muted/60")} style={{ left: `${c.left}%`, width: `${c.width}%` }} />
          ))}
          {todayLeft !== null && <span className="absolute top-9 bottom-0 w-0.5 -translate-x-1/2 bg-foreground" style={{ left: `${todayLeft}%` }} />}
        </div>

        <div aria-hidden className="relative flex h-9 border-b text-xs text-muted-foreground">
          <span className="sticky left-0 z-20 flex w-(--gantt-title) shrink-0 items-center border-r bg-card px-3">Задача</span>
          <span className="relative flex-1">
            {columns.map((c) => (
              <span key={c.key} className="absolute inset-y-0 flex items-center truncate px-2 tabular-nums" style={{ left: `${c.left}%`, width: `${c.width}%` }}>{c.label}</span>
            ))}
          </span>
        </div>

        {groups.map((group, g) => (
          <div key={group.title}>
            {group.title && (
              <div className="relative border-b bg-muted">
                <p id={`${id}-${g}`} className="sticky left-0 w-fit px-3 py-1.5 text-xs font-semibold">{group.title}</p>
              </div>
            )}
            <ul aria-labelledby={group.title ? `${id}-${g}` : undefined} aria-label={group.title ? undefined : label}>
              {group.rows.map((row) => (
                <li key={row.task.id} className="relative flex min-h-14 border-b">
                  <div className="sticky left-0 z-20 flex w-(--gantt-title) shrink-0 flex-col justify-center gap-0.5 border-r bg-card px-3 py-2">
                    {onTaskClick ? (
                      <button type="button" onClick={() => onTaskClick(row.task)} className="rounded-sm text-left text-sm leading-5 font-medium break-words outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                        {row.task.title}
                      </button>
                    ) : (
                      <span className="text-sm leading-5 font-medium break-words">{row.task.title}</span>
                    )}
                    {row.task.description && <span className="text-xs break-words text-muted-foreground">{row.task.description}</span>}
                    <span className="flex flex-wrap gap-x-2 text-xs text-muted-foreground tabular-nums">
                      <span>{row.milestone && <span className="sr-only">веха, </span>}{row.dates}</span>
                      {row.note && <span className={cn(row.late > 0 && "font-medium text-warning")}>{row.note}</span>}
                    </span>
                  </div>
                  <div aria-hidden className="relative min-w-0 flex-1" style={TONES[row.tone] as React.CSSProperties}>
                    {row.visible &&
                      (row.milestone ? (
                        <span data-slot="gantt-milestone" className="absolute top-1/2 z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] bg-(--tone) ring-2 ring-card" style={{ left: `${row.left + row.width / 2}%` }} />
                      ) : (
                        <span data-slot="gantt-bar" className="absolute top-1/2 z-10 h-6 min-w-1 -translate-y-1/2 overflow-hidden rounded-md border border-(--tone) bg-card" style={{ left: `${row.left}%`, width: `${row.width}%` }}>
                          <span className="absolute inset-0 bg-(--tone) opacity-20" />
                          <span className="absolute inset-y-0 left-0 bg-(--tone)" style={{ width: `${row.progress ?? 0}%` }} />
                        </span>
                      ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
