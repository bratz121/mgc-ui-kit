import { describe, expect, it } from "vitest"

import { niceTicks } from "@/components/mgc/nice-ticks"
import { buildGantt, formatSpan, hourTicks, placeMoment, placeSegments, resolveSteps, toDate } from "@/components/mgc/time-scale"

describe("niceTicks", () => {
  it("круглые деления от 0 до ближайшего круглого ≥ max", () => {
    expect(niceTicks(87)).toEqual([0, 20, 40, 60, 80, 100])
    expect(niceTicks(10)).toEqual([0, 2, 4, 6, 8, 10])
    expect(niceTicks(1, 4)).toEqual([0, 0.25, 0.5, 0.75, 1])
  })

  it("с отрицательным минимумом и без дробного мусора", () => {
    expect(niceTicks(30, 5, -10)).toEqual([-10, 0, 10, 20, 30])
    expect(niceTicks(0.3, 3).every((v) => String(v).length < 6)).toBe(true)
  })
})

describe("время таймлайнов", () => {
  it("toDate: дата без времени — местная полночь", () => {
    const d = toDate("2026-11-30")
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2026, 10, 30, 0])
  })

  it("formatSpan", () => {
    expect(formatSpan(20_000)).toBe("< 1 мин")
    expect(formatSpan(74 * 60_000)).toBe("1 ч 14 мин")
    expect(formatSpan(120 * 60_000)).toBe("2 ч")
    expect(formatSpan(5 * 60_000)).toBe("5 мин")
  })

  it("resolveSteps: статусы по текущему этапу", () => {
    const steps = [{ id: "a", title: "A" }, { id: "b", title: "B" }, { id: "c", title: "C", status: "problem" as const }]
    expect(resolveSteps(steps, "b").map((s) => s.status)).toEqual(["done", "current", "problem"])
    expect(resolveSteps(steps, "нет").map((s) => s.status)).toEqual(["upcoming", "upcoming", "problem"])
    expect(resolveSteps(steps, "b", true).map((s) => [s.status, s.isCurrent])).toEqual([
      ["done", false],
      ["done", false],
      ["problem", false],
    ])
  })
})

describe("StateTimeline", () => {
  const start = "2026-11-30T08:00:00"
  const end = "2026-11-30T16:00:00"
  const states = { run: { label: "Работа", tone: "success" as const }, stop: { label: "Простой", tone: "critical" as const } }

  it("обрезает отрезки по краям шкалы и сортирует по времени", () => {
    const row = {
      id: "line",
      label: "Линия",
      segments: [
        { id: "2", state: "stop", start: "2026-11-30T12:00:00", end: "2026-11-30T13:00:00" },
        { id: "1", state: "run", start: "2026-11-30T06:00:00", end: "2026-11-30T12:00:00" },
        { id: "out", state: "run", start: "2026-11-30T17:00:00", end: "2026-11-30T18:00:00" },
      ],
    }
    const placed = placeSegments(row, states, start, end)
    expect(placed.map((p) => [p.id, p.left, p.width])).toEqual([
      ["1", 0, 50],
      ["2", 50, 12.5],
    ])
    expect(placed[0].duration).toBe("6 ч")
    expect(placed[1].name).toBe("Простой, 12:00–13:00, 1 ч")
  })

  it("незакрытый отрезок идёт до now", () => {
    const row = { id: "l", label: "Л", segments: [{ id: "x", state: "stop", start: "2026-11-30T14:00:00" }] }
    const [p] = placeSegments(row, states, start, end, "2026-11-30T15:00:00")
    expect(p.width).toBe(12.5)
    expect(p.range).toBe("с 14:00, ещё идёт")
  })

  it("пустая или перевёрнутая шкала — пусто", () => {
    expect(placeSegments({ id: "l", label: "Л", segments: [] }, states, end, start)).toEqual([])
    expect(hourTicks(end, start, 40)).toEqual([])
  })

  it("hourTicks прореживает подписи по ширине часа", () => {
    expect(hourTicks(start, end, 60).map((t) => t.label)).toEqual(["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"])
    expect(hourTicks(start, end, 20).map((t) => t.label)).toEqual(["09:00", "12:00", "15:00"])
  })

  it("placeMoment вне шкалы — null", () => {
    expect(placeMoment("2026-11-30T12:00:00", start, end)).toBe(50)
    expect(placeMoment("2026-11-30T20:00:00", start, end)).toBeNull()
    expect(placeMoment(undefined, start, end)).toBeNull()
  })
})

describe("Gantt", () => {
  const tasks = [
    { id: "a", title: "Монтаж", start: "2026-11-02", end: "2026-11-04", progress: 100 },
    { id: "b", title: "Пусконаладка", start: "2026-11-05", end: "2026-11-06", progress: 40, group: "Линия 2" },
    { id: "m", title: "Приёмка", start: "2026-11-09" },
  ]

  it("шкала по дням: колонки, выходные, сегодня", () => {
    const g = buildGantt(tasks, "day", "2026-11-08")
    expect(g.columns).toHaveLength(8)
    expect(g.columns.filter((c) => c.weekend).map((c) => c.label)).toEqual(["07.11", "08.11"])
    expect(g.width).toBe(8 * 48)
    expect(g.todayLeft).not.toBeNull()
  })

  it("тон и просрочка считаются сами", () => {
    const rows = buildGantt(tasks, "day", "2026-11-08").groups.flatMap((g) => g.rows)
    const byId = Object.fromEntries(rows.map((r) => [r.task.id, r]))
    expect(byId.a.tone).toBe("success")
    expect(byId.b.tone).toBe("warning")
    expect(byId.b.note).toBe("просрочено на 2 дн.")
    expect(byId.m.milestone).toBe(true)
    expect(byId.m.dates).toBe("09.11")
  })

  it("задачи одной группы собираются вместе, группы — по порядку появления", () => {
    expect(buildGantt(tasks, "week").groups.map((g) => [g.title, g.rows.map((r) => r.task.id)])).toEqual([
      ["", ["a", "m"]],
      ["Линия 2", ["b"]],
    ])
  })

  it("неделя начинается с понедельника, месяц — с 1-го", () => {
    expect(buildGantt(tasks, "week").columns[0].label).toBe("02.11")
    expect(buildGantt([{ id: "x", title: "X", start: "2026-11-20", end: "2026-12-03" }], "month").columns.map((c) => c.label)).toEqual(["нояб. 26", "дек. 26"])
  })
})
