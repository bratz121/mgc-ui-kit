export type WizardStep = { id: string; label: string }
export type OccurrenceRule = { frequency: "once" | "daily" | "weekly"; interval: number; days: readonly number[] }
export type TimeBand = { id: string; label: string; start: string; end: string }

export const WEEKDAYS = [
  { id: 1, label: "Понедельник", wire: "MO" }, { id: 2, label: "Вторник", wire: "TU" },
  { id: 3, label: "Среда", wire: "WE" }, { id: 4, label: "Четверг", wire: "TH" },
  { id: 5, label: "Пятница", wire: "FR" }, { id: 6, label: "Суббота", wire: "SA" },
  { id: 7, label: "Воскресенье", wire: "SU" },
]

export function occurrenceToRule(value: OccurrenceRule) {
  if (value.frequency === "once" || !Number.isInteger(value.interval) || value.interval < 1 || value.interval > 52) return null
  const days = WEEKDAYS.filter((day) => value.days.includes(day.id))
  if (value.frequency === "weekly" && !days.length) return null
  return "FREQ=" + (value.frequency === "weekly" ? "WEEKLY" : "DAILY") + ";INTERVAL=" + value.interval
    + (value.frequency === "weekly" ? ";BYDAY=" + days.map((day) => day.wire).join(",") : "")
}

export const minutesAt = (time: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) ? Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) : null

export function timeBandErrors(items: readonly TimeBand[]) {
  const errors = new Map<string, string>()
  const spans: { id: string; start: number; end: number }[] = []
  for (const item of items) {
    const start = minutesAt(item.start)
    const end = minutesAt(item.end)
    if (start === null || end === null) errors.set(item.id, "Укажите время начала и окончания.")
    else if (start >= end) errors.set(item.id, "Окончание должно быть позже начала.")
    else spans.push({ id: item.id, start, end })
  }
  for (let a = 0; a < spans.length; a++) {
    for (let b = a + 1; b < spans.length; b++) {
      if (Math.max(spans[a].start, spans[b].start) >= Math.min(spans[a].end, spans[b].end)) continue
      errors.set(spans[a].id, "Интервал пересекается с другим.")
      errors.set(spans[b].id, "Интервал пересекается с другим.")
    }
  }
  return errors
}
