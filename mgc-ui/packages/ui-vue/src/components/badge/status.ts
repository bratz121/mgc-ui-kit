/*
 * Единый словарь статусов для внутренних систем — как в React-ките (components/mgc/status-badge.tsx).
 * Статус всегда = точка + текст, цвет никогда не единственный носитель смысла.
 */
export type Status = "new" | "in_progress" | "waiting" | "done" | "stopped" | "cancelled"

export const STATUS: Record<Status, { label: string; variant: "info" | "warning" | "success" | "destructive" | "secondary" }> = {
  new: { label: "Новая", variant: "info" },
  in_progress: { label: "В работе", variant: "warning" },
  waiting: { label: "Ожидание", variant: "secondary" },
  done: { label: "Выполнена", variant: "success" },
  stopped: { label: "Остановка", variant: "destructive" },
  cancelled: { label: "Отменена", variant: "secondary" },
}

export const STATUS_LIST = (Object.keys(STATUS) as Status[]).map((key) => ({ key, ...STATUS[key] }))
