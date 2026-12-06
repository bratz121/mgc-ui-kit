/*
 * Смена цеха во времени — для «машины времени»: что было со станками в любой момент смены и сколько они простояли.
 * Чистые функции без three.js: их читает и сцена (колонны, режим «Состояние», столбики OEE), и страница (шкала).
 * Расписание демонстрационное, но детерминированное: от номера станка, при каждом открытии одно и то же.
 */
import { hash } from "./util"

/** Смена 08:00–20:00; время сцены — секунды от начала смены. */
export const SHIFT = { from: 8 * 3600, length: 12 * 3600 }
/** С какого момента открывается цех: позади уже есть история для OEE. */
export const SHIFT_START_AT = 2.5 * 3600

/** Режим колонны: 0 — работает, 1 — вызов мастера, 2 — простой. */
export type Mode = 0 | 1 | 2
export type ShiftEvent = { from: number; to: number; mode: 1 | 2 }
export type Schedule = ShiftEvent[][]

/**
 * События каждого станка за смену: 3–6 остановок по 5–45 минут. Простою предшествует вызов мастера
 * (мастер пришёл, не справился — станок встал), а бывает и просто вызов. Не пересекаются.
 */
export function buildSchedule(machines: number): Schedule {
  const out: Schedule = []
  for (let i = 0; i < machines; i++) {
    const events: ShiftEvent[] = []
    const n = 3 + Math.floor(hash(i * 13 + 1) * 4)
    const slot = SHIFT.length / n
    for (let k = 0; k < n; k++) {
      const r = (j: number) => hash(i * 131 + k * 17 + j)
      const call = (4 + r(1) * 8) * 60
      const from = Math.round(k * slot + r(2) * (slot - 56 * 60))
      if (r(3) < 0.45) {
        events.push({ from, to: from + call, mode: 1 })
        continue
      }
      const stop = (6 + r(4) * 36) * 60
      events.push({ from, to: from + call, mode: 1 }, { from: from + call, to: from + call + stop, mode: 2 })
    }
    out.push(events)
  }
  return out
}

/** Что со станком в момент clock и сколько секунд это уже длится. */
export function modeAt(schedule: Schedule, i: number, clock: number): { mode: Mode; since: number } {
  for (const e of schedule[i] ?? []) if (clock >= e.from && clock < e.to) return { mode: e.mode, since: clock - e.from }
  return { mode: 0, since: 0 }
}

/** Секунды потерь до момента clock: простой целиком, вызов мастера — наполовину (станок работает, но медленно). */
export function lossUntil(schedule: Schedule, i: number, clock: number) {
  let s = 0
  for (const e of schedule[i] ?? []) {
    const d = Math.max(0, Math.min(clock, e.to) - e.from)
    s += e.mode === 2 ? d : d * 0.5
  }
  return s
}

/** Цель OEE: мировой уровень для дискретного производства. */
export const OEE_TARGET = 0.85

export type OeeParts = { availability: number; performance: number; quality: number; oee: number }

/**
 * OEE станка с начала смены до clock = доступность × производительность × качество.
 * Доступность — из расписания (растёт и падает вместе со «временем»), остальное — постоянное у станка.
 */
export function oeeParts(schedule: Schedule, i: number, clock: number): OeeParts {
  const elapsed = Math.max(clock, 15 * 60)
  const availability = Math.max(0, 1 - lossUntil(schedule, i, clock) / elapsed)
  const performance = 0.74 + 0.25 * hash(i * 7 + 3)
  const quality = 0.95 + 0.045 * hash(i * 11 + 5)
  return { availability, performance, quality, oee: availability * performance * quality }
}

export const oeeAt = (schedule: Schedule, i: number, clock: number) => oeeParts(schedule, i, clock).oee

/** Среднее по станкам (участок или весь цех). */
export function oeeMean(schedule: Schedule, members: number[], clock: number): OeeParts {
  const sum = { availability: 0, performance: 0, quality: 0, oee: 0 }
  for (const i of members) {
    const p = oeeParts(schedule, i, clock)
    sum.availability += p.availability
    sum.performance += p.performance
    sum.quality += p.quality
    sum.oee += p.oee
  }
  const n = Math.max(1, members.length)
  return { availability: sum.availability / n, performance: sum.performance / n, quality: sum.quality / n, oee: sum.oee / n }
}

/**
 * Сколько станков стоит в каждом отрезке смены — для полоски под шкалой: buckets отрезков, доля от самого
 * тяжёлого (0…1). Простои у сорока станков вместе покрывают всю смену, поэтому важна не дата, а плотность.
 */
export function downtimeLoad(schedule: Schedule, buckets = 144) {
  const step = SHIFT.length / buckets
  const load = new Array<number>(buckets).fill(0)
  for (const e of schedule.flat())
    if (e.mode === 2)
      for (let b = Math.floor(e.from / step); b < Math.min(buckets, Math.ceil(e.to / step)); b++)
        load[b] += Math.min(e.to, (b + 1) * step) - Math.max(e.from, b * step)
  const max = Math.max(...load) || 1
  return load.map((v) => v / max)
}

/** «10:35» — время суток по времени смены. */
export function clockLabel(clock: number) {
  const m = Math.floor((SHIFT.from + clock) / 60)
  return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`
}
