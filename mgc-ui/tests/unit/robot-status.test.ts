import { expect, it } from "vitest"

import { SCENARIO_ROBOTS } from "@/showcase/body3d/incidents"
import { CELLS, LINES } from "@/showcase/body3d/layout"
import { DOWN_ROBOTS, type Robot, robotDown } from "@/showcase/body3d/shop"

const total = LINES.reduce((n, l) => n + l.robots.length, 0) + CELLS.z.length

it("роботы в простое по графику есть в цехе и не заняты сценариями", () => {
  expect(DOWN_ROBOTS.length).toBeGreaterThan(0)
  for (const i of DOWN_ROBOTS) {
    expect(i).toBeGreaterThanOrEqual(0)
    expect(i).toBeLessThan(total)
    expect(SCENARIO_ROBOTS).not.toContain(i)
  }
})

it("кольцо красное, когда робот стоит по графику или его остановил сценарий", () => {
  const rb = (down: boolean, hold: Robot["hold"]) => ({ down, hold }) as Robot
  expect(robotDown(rb(false, null))).toBe(false)
  expect(robotDown(rb(true, null))).toBe(true)
  expect(robotDown(rb(false, "freeze"))).toBe(true)
  expect(robotDown(rb(false, "jitter"))).toBe(true)
  expect(robotDown(rb(false, "test"))).toBe(true)
})

it("на линии 3 роботы стоят без каретки", () => {
  expect(LINES.every((l) => !("rail" in l))).toBe(true)
})
