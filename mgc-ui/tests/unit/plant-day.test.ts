import { describe, expect, it } from "vitest"

import { dayHour, dayLight, hourLabel } from "@/showcase/plant3d/day"

describe("сутки за 20 секунд", () => {
  it("полдень — день, полночь — ночь, на рассвете и закате свет тёплый", () => {
    expect(dayLight(12).night).toBeLessThan(0.01)
    expect(dayLight(0).night).toBeGreaterThan(0.99)
    const dawn = dayLight(6.6)
    const noon = dayLight(12)
    // тёплый — меньше синего относительно красного
    expect(dawn.sunColor[2] / dawn.sunColor[0]).toBeLessThan(noon.sunColor[2] / noon.sunColor[0])
  })

  it("солнце встаёт на востоке и садится на западе, в полдень выше всего", () => {
    expect(dayLight(7).sun[0]).toBeGreaterThan(0.3)
    expect(dayLight(17).sun[0]).toBeLessThan(-0.3)
    expect(dayLight(12).sun[1]).toBeGreaterThan(dayLight(8).sun[1])
    for (const h of [0, 6, 12, 18, 23.9]) expect(Math.hypot(...dayLight(h).sun)).toBeCloseTo(1, 5)
  })

  it("час по прогрессу и подпись", () => {
    expect(dayHour(0)).toBe(4)
    expect(dayHour(0.5)).toBe(16)
    expect(hourLabel(6.5)).toBe("06:30")
    expect(hourLabel(23.99)).toBe("23:59")
  })
})
