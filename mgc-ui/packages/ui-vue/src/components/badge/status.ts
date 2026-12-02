import { CircleCheckIcon, CirclePlayIcon, CirclePlusIcon, CircleSlashIcon, CircleStopIcon, HourglassIcon } from "@lucide/vue"
import type { Component } from "vue"

/*
 * Единый словарь статусов для внутренних систем — как в React-ките (components/mgc/status-badge.tsx).
 * У каждого статуса своя ФОРМА значка + цвет + текст: статусы различимы без цвета.
 * «Отменена» — приглушённая: без заливки, пунктир, текст зачёркнут.
 */
export type Status = "new" | "in_progress" | "waiting" | "done" | "stopped" | "cancelled"

type StatusDef = {
  label: string
  variant: "info" | "warning" | "success" | "destructive" | "secondary" | "outline"
  icon: Component
  class?: string
}

export const STATUS: Record<Status, StatusDef> = {
  new: { label: "Новая", variant: "info", icon: CirclePlusIcon },
  in_progress: { label: "В работе", variant: "warning", icon: CirclePlayIcon },
  waiting: { label: "Ожидание", variant: "secondary", icon: HourglassIcon },
  done: { label: "Выполнена", variant: "success", icon: CircleCheckIcon },
  stopped: { label: "Остановка", variant: "destructive", icon: CircleStopIcon },
  cancelled: {
    label: "Отменена",
    variant: "outline",
    icon: CircleSlashIcon,
    class: "border-dashed border-border bg-transparent text-muted-foreground line-through decoration-muted-foreground/60",
  },
}

export const STATUS_LIST = (Object.keys(STATUS) as Status[]).map((key) => ({ key, label: STATUS[key].label, variant: STATUS[key].variant }))
