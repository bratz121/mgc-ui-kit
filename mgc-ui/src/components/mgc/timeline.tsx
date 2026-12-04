import * as React from "react"
import { cn } from "cn"

import { TONES, type TimelineTone } from "./time-scale"

import { layout } from "@/recipes/layout"
import { timeline as timelineClasses } from "@/recipes/timeline"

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
  return <ol data-slot="timeline" className={cn(timelineClasses.root, className)} {...props} />
}

export function TimelineGroup({ title, className, children, ...props }: Omit<React.ComponentProps<"li">, "title"> & { title: string }) {
  const id = React.useId()
  return (
    <li data-slot="timeline-group" className={cn("min-w-0 pb-6 last:pb-0", className)} {...props}>
      <p id={id} className={timelineClasses.group}>{title}</p>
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
      className={cn(timelineClasses.item, className)}
    >
      <span aria-hidden className={timelineClasses.connector} />
      <span aria-hidden style={TONES[tone] as React.CSSProperties} className={layout.iconBox}>
        {icon ? (
          <span
            className={cn(
              timelineClasses.dot,
              current ? "bg-(--tone) text-background" : "bg-(--tone-soft) text-(--tone)"
            )}
          >
            {icon}
          </span>
        ) : (
          <span className={cn("size-2.5 rounded-full bg-(--tone)", current && "ring-4 ring-(--tone-soft)")} />
        )}
      </span>
      <div className={timelineClasses.body}>
        <div className={timelineClasses.heading}>
          <p className={timelineClasses.title}>{title}</p>
          {status}
        </div>
        {(time || author) && (
          <p className={timelineClasses.meta}>
            {time && <time dateTime={dateTime} className="tabular-nums">{time}</time>}
            {author && <span className="min-w-0 break-words">{author}</span>}
          </p>
        )}
        {children && <div className={timelineClasses.content}>{children}</div>}
      </div>
    </li>
  )
}
