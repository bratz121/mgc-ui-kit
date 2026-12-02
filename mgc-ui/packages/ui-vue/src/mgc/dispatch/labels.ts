import type { DispatchAlarm, DispatchPriority, DispatchResource, DispatchRule, UptimeBucket } from "./types"

const time = new Intl.DateTimeFormat("ru-RU", { timeStyle: "short", timeZone: "UTC" })
export const clock = (at: number) => Number.isFinite(at) && Math.abs(at) <= 8.64e15 ? time.format(at) : "—"
export const PRIORITY: Record<DispatchPriority, string> = { critical: "Критично", warning: "Внимание", info: "Информация" }
export const PRIORITY_TONE = { critical: "bg-destructive-soft text-destructive", warning: "bg-warning-soft text-warning", info: "bg-muted text-foreground" }
export const STATE: Record<DispatchAlarm["state"], string> = { new: "Новая", acknowledged: "Принята", resolved: "Закрыта" }
export const HEALTH: Record<DispatchResource["health"], string> = { healthy: "В норме", degraded: "Нестабильно", down: "Недоступен", unknown: "Нет данных" }
export const HEALTH_TONE = { healthy: "text-success", degraded: "text-warning", down: "text-destructive", unknown: "text-muted-foreground" }
export const OPERATORS: Record<DispatchRule["operator"], string> = { gt: "Больше", gte: "Не меньше", lt: "Меньше", lte: "Не больше" }
export const rate = ({ total, ok }: UptimeBucket) => Number.isFinite(total) && Number.isFinite(ok) && total > 0 && ok >= 0 && ok <= total ? ok / total : null
