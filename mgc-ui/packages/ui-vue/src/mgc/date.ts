/* Даты кита: формат ДД.ММ.ГГГГ, разбор ввода, периоды. Как в React-ките (components/mgc/date-picker.tsx). */

const pad = (n: number) => String(n).padStart(2, "0")
export const formatDate = (d?: Date | null) => (d ? `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}` : "")

/** Разбор «ДД.ММ.ГГГГ», «Д.М.ГГ», «ДДММГГГГ». */
export function parseDate(s: string): Date | undefined {
  const t = s.trim()
  let m: string[] | null = t.match(/^(\d{1,2})[./\-\s](\d{1,2})[./\-\s](\d{2}|\d{4})$/)
  if (!m) {
    const d = t.replace(/\D/g, "")
    if (d.length === 8 || d.length === 6) m = ["", d.slice(0, 2), d.slice(2, 4), d.slice(4)]
  }
  if (!m) return undefined
  const day = Number(m[1])
  const month = Number(m[2]) - 1
  const year = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3])
  const date = new Date(year, month, day)
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day ? date : undefined
}

/** Ввод маски ДД.ММ.ГГГГ: точки подставляются сами. */
export function maskDate(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 8)
  if (d.length <= 2) return d
  if (d.length <= 4) return `${d.slice(0, 2)}.${d.slice(2)}`
  return `${d.slice(0, 2)}.${d.slice(2, 4)}.${d.slice(4)}`
}

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export const startOfWeek = (d: Date) => addDays(d, -((d.getDay() + 6) % 7))
export const sameDay = (a?: Date | null, b?: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export type DateRange = { from?: Date; to?: Date }

export function rangePresets(today = new Date()): { label: string; range: DateRange }[] {
  const t = startOfDay(today)
  const w = startOfWeek(t)
  return [
    { label: "Сегодня", range: { from: t, to: t } },
    { label: "Вчера", range: { from: addDays(t, -1), to: addDays(t, -1) } },
    { label: "Эта неделя", range: { from: w, to: t } },
    { label: "Прошлая неделя", range: { from: addDays(w, -7), to: addDays(w, -1) } },
    { label: "Этот месяц", range: { from: new Date(t.getFullYear(), t.getMonth(), 1), to: t } },
    { label: "Прошлый месяц", range: { from: new Date(t.getFullYear(), t.getMonth() - 1, 1), to: new Date(t.getFullYear(), t.getMonth(), 0) } },
    { label: "30 дней", range: { from: addDays(t, -29), to: t } },
  ]
}

export function formatRange(r?: DateRange) {
  if (!r?.from) return ""
  if (!r.to || r.from.getTime() === r.to.getTime()) return formatDate(r.from)
  const sameYear = r.from.getFullYear() === r.to.getFullYear()
  const from = sameYear ? `${pad(r.from.getDate())}.${pad(r.from.getMonth() + 1)}` : formatDate(r.from)
  return `${from} — ${formatDate(r.to)}`
}
