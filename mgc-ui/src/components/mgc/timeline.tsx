import * as React from "react"
import { cn } from "cn"

import { TONES, type TimelineTone } from "./time-scale"

export type { TimelineTone, TimeValue } from "./time-scale"

/*
 * История событий: кто, что и когда сделал. Новые события сверху.
 *
 * Timeline      — список событий или групп;
 * TimelineGroup — события одного дня или этапа под общей подписью;
 * TimelineItem  — событие: заголовок, время, автор, статус; внутри — комментарий, файлы, карточка этапа.
 * Спецификация: docs/03-components.md → Таймлайны.
 */

export function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("flex w-full min-w-0 flex-col", className)} {...props} />
}

export function TimelineGroup({ title, className, children, ...props }: Omit<React.ComponentProps<"li">, "title"> & { title: string }) {
  const id = React.useId()
  return (
    <li data-slot="timeline-group" className={cn("min-w-0 pb-6 last:pb-0", className)} {...props}>
      <p id={id} className="mb-3 text-xs font-semibold text-muted-foreground">{title}</p>
      <ol aria-labelledby={id} className="flex flex-col">{children}</ol>
    </li>
  )
}

export function TimelineItem({
  title,
  time,
  dateTime,
  author,
  icon,
  tone = "neutral",
  status,
  current = false,
  className,
  children,
}: {
  title: React.ReactNode
  /** Готовая строка: «14:32», «30.11.2026, 14:32». */
  time?: string
  /** То же время для машин: ISO. */
  dateTime?: string
  author?: React.ReactNode
  /** Иконка в кружке; без неё — точка. */
  icon?: React.ReactNode
  tone?: TimelineTone
  /** <StatusBadge /> рядом с заголовком. */
  status?: React.ReactNode
  /** Событие идёт сейчас: кружок залит, скринридер читает «текущее». */
  current?: boolean
  className?: string
  children?: React.ReactNode
}) {
  return (
    <li
      data-slot="timeline-item"
      data-current={current || undefined}
      aria-current={current ? "step" : undefined}
      className={cn("group/item relative flex min-w-0 gap-3 pb-6 last:pb-0", className)}
    >
      <span aria-hidden className="absolute top-9 bottom-1 left-4 w-px -translate-x-1/2 bg-border group-last/item:hidden" />
      <span aria-hidden style={TONES[tone] as React.CSSProperties} className="flex size-8 shrink-0 items-center justify-center">
        {icon ? (
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full [&_svg]:size-4",
              current ? "bg-(--tone) text-background" : "bg-(--tone-soft) text-(--tone)"
            )}
          >
            {icon}
          </span>
        ) : (
          <span className={cn("size-2.5 rounded-full bg-(--tone)", current && "ring-4 ring-(--tone-soft)")} />
        )}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pt-1.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="min-w-0 text-sm leading-5 font-medium break-words">{title}</p>
          {status}
        </div>
        {(time || author) && (
          <p className="flex flex-wrap gap-x-2 text-xs text-muted-foreground">
            {time && <time dateTime={dateTime} className="tabular-nums">{time}</time>}
            {author && <span className="min-w-0 break-words">{author}</span>}
          </p>
        )}
        {children && <div className="mt-1 min-w-0 text-sm text-pretty break-words">{children}</div>}
      </div>
    </li>
  )
}
