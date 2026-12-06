import { describe, expect, it } from "vitest"

import { buildSchedule, clockLabel, downtimeLoad, lossUntil, modeAt, oeeAt, oeeMean, oeeParts, SHIFT } from "@/showcase/plant3d/timeline"

describe("смена цеха во времени", () => {
  const schedule = buildSchedule(40)

  it("расписание детерминировано, события внутри смены и не пересекаются", () => {
    expect(buildSchedule(40)).toEqual(schedule)
    for (const events of schedule) {
      expect(events.length).toBeGreaterThanOrEqual(3)
      for (let k = 0; k < events.length; k++) {
        const e = events[k]
        expect(e.from).toBeGreaterThanOrEqual(0)
        expect(e.to).toBeLessThanOrEqual(SHIFT.length)
        expect(e.to).toBeGreaterThan(e.from)
        if (k) expect(e.from).toBeGreaterThanOrEqual(events[k - 1].to)
      }
    }
  })

  it("режим и длительность в момент времени", () => {
    const e = schedule[0][0]
    expect(modeAt(schedule, 0, e.from + 60)).toEqual({ mode: e.mode, since: 60 })
    expect(modeAt(schedule, 0, e.to - 1).mode).toBe(e.mode)
    if (e.from > 0) expect(modeAt(schedule, 0, e.from - 1).mode).toBe(0)
    expect(modeAt(schedule, 99, 1000)).toEqual({ mode: 0, since: 0 })
  })

  it("потери копятся, OEE в разумных пределах", () => {
    expect(lossUntil(schedule, 3, 0)).toBe(0)
    expect(lossUntil(schedule, 3, SHIFT.length)).toBeGreaterThan(lossUntil(schedule, 3, SHIFT.length / 2) - 1e-9)
    for (let i = 0; i < 40; i++) {
      const oee = oeeAt(schedule, i, SHIFT.length)
      expect(oee).toBeGreaterThan(0.3)
      expect(oee).toBeLessThan(1)
    }
  })

  it("OEE — произведение множителей, среднее цеха — между крайними станками", () => {
    const p = oeeParts(schedule, 5, 6 * 3600)
    expect(p.oee).toBeCloseTo(p.availability * p.performance * p.quality)
    const all = Array.from({ length: 40 }, (_, i) => i)
    const each = all.map((i) => oeeAt(schedule, i, 6 * 3600))
    const mean = oeeMean(schedule, all, 6 * 3600).oee
    expect(mean).toBeGreaterThanOrEqual(Math.min(...each))
    expect(mean).toBeLessThanOrEqual(Math.max(...each))
  })

  it("плотность простоев по отрезкам смены — от 0 до 1, самый тяжёлый отрезок — 1", () => {
    const load = downtimeLoad(schedule, 144)
    expect(load).toHaveLength(144)
    expect(Math.max(...load)).toBe(1)
    expect(Math.min(...load)).toBeGreaterThanOrEqual(0)
  })

  it("время суток", () => {
    expect(clockLabel(0)).toBe("08:00")
    expect(clockLabel(2.5 * 3600 + 59)).toBe("10:30")
    expect(clockLabel(SHIFT.length)).toBe("20:00")
  })
})
