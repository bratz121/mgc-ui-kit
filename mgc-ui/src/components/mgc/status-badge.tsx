import type * as React from "react"
import {
  CircleCheckIcon,
  CirclePlayIcon,
  CirclePlusIcon,
  CircleStopIcon,
  CircleSlashIcon,
  HourglassIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"

import { statusBadge } from "@/recipes/status-badge"

/*
 * Единый словарь статусов для внутренних систем.
 * У каждого статуса своя ФОРМА значка + цвет + текст: статусы различимы без цвета
 * (дальтонизм, засвеченный монитор в цеху, чёрно-белая печать).
 * «Отменена» — приглушённая: без заливки, пунктир, текст зачёркнут — уже не требует внимания.
 * Спецификация: docs/03-components.md → StatusBadge.
 */
export type Status =
  | "new"
  | "in_progress"
  | "waiting"
  | "done"
  | "stopped"
  | "cancelled"

type StatusDef = {
  label: string
  variant: "info" | "warning" | "success" | "destructive" | "secondary" | "outline"
  icon: React.ComponentType<{ className?: string }>
  className?: string
}

const STATUS: Record<Status, StatusDef> = {
  new: { label: "Новая", variant: "info", icon: CirclePlusIcon },
  in_progress: { label: "В работе", variant: "warning", icon: CirclePlayIcon },
  waiting: { label: "Ожидание", variant: "secondary", icon: HourglassIcon },
  done: { label: "Выполнена", variant: "success", icon: CircleCheckIcon },
  stopped: { label: "Остановка", variant: "destructive", icon: CircleStopIcon },
  cancelled: {
    label: "Отменена",
    variant: "outline",
    icon: CircleSlashIcon,
    className: statusBadge.cancelled,
  },
}

export function StatusBadge({ status, label, className }: { status: Status; label?: string; className?: string }) {
  const s = STATUS[status]
  const Icon = s.icon
  return (
    <Badge variant={s.variant} className={cn(s.className, className)}>
      <Icon aria-hidden data-icon="inline-start" />
      {label ?? s.label}
    </Badge>
  )
}

export const STATUS_LIST = Object.entries(STATUS).map(([key, v]) => ({
  key: key as Status,
  label: v.label,
  variant: v.variant,
}))
