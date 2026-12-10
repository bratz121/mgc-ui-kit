import { PerspectiveCamera, Scene, Vector3, Object3D } from "three"
import { afterEach, expect, it, vi } from "vitest"
import { createIncidents, type FeedEntry, type IncidentState, stackOrder } from "@/showcase/body3d/incidents"
import { INCIDENT_LIST } from "@/showcase/body3d/signs"

afterEach(() => vi.unstubAllGlobals())

function fixture() {
  // Движок строит настоящие меши, но для проверки времени и переходов не нужен WebGL.
  const element = () => ({ style: {}, append: vi.fn(), remove: vi.fn() })
  vi.stubGlobal("document", { createElement: element })
  const actor = () => ({
    visible: false, pos: new Vector3(), walk: vi.fn(), work: vi.fn(),
    at(x: number, z: number) { this.pos.set(x, 0, z) },
    show(on: boolean) { this.visible = on },
  })
  const crew = [actor(), actor()]
  const carts = Array.from({ length: 4 }, actor)
  const feed: FeedEntry[] = []
  const cargo = { partAt: vi.fn(), openClamps: vi.fn(), supply: vi.fn(), reset: vi.fn() }
  const states: (IncidentState | null)[] = []
  const scene = new Scene()
  const toolRoute = vi.fn(() => [new Vector3(1, 2, 3), new Vector3(2, 3, 4)])
  const follow = vi.fn()
  const engine = createIncidents({
    scene, camera: new PerspectiveCamera(), layer: element() as unknown as HTMLElement,
    shop: { robots: [], toolRoute, actors: { crew, carts, laneAgv: vi.fn() }, cargo, animate: vi.fn(), wow: { head: new Object3D(), shouting: () => false } },
    focus: vi.fn(), follow, home: vi.fn(), dim: vi.fn(), onFeed: e => feed.push(e), onState: s => states.push(s),
  })
  engine.loop(false)
  return { engine, crew, carts, cargo, feed, states, scene, toolRoute, follow }
}

it("НОК: один узел с кондуктора едет на AGV и остаётся в изоляторе", () => {
  const { engine, carts, cargo, follow, states } = fixture()
  engine.play("nok")
  engine.update(1, 1, false)
  expect(cargo.partAt).toHaveBeenLastCalledWith(20.9, 0.98, -10.1)
  expect(cargo.openClamps).toHaveBeenLastCalledWith(0)
  engine.update(7.3, 8.3, false)
  expect(states.at(-1)?.status).toBe("Погрузка")
  expect(cargo.partAt.mock.lastCall![1]).toBe(0.98)
  expect(cargo.openClamps.mock.lastCall![0]).toBeGreaterThan(0)
  expect(cargo.openClamps.mock.lastCall![0]).toBeLessThan(1)
  engine.update(0.4, 8.7, false)
  expect(cargo.openClamps).toHaveBeenLastCalledWith(1)
  expect(cargo.partAt.mock.lastCall![1]).toBeGreaterThan(0.98)
  engine.update(3.8, 12.5, false)
  const [x, y, z] = cargo.partAt.mock.lastCall!
  expect([x, z]).toEqual([carts[0].pos.x, carts[0].pos.z])
  expect(y).toBeCloseTo(1.25)
  expect(follow).toHaveBeenLastCalledWith(x, z)
  follow.mockClear()
  engine.update(1, 13.5, true)
  expect(follow).not.toHaveBeenCalled()
  engine.update(8, 21.5, false)
  expect(cargo.partAt).toHaveBeenLastCalledWith(18.6, 0.81, 17.6)
  engine.play("jam")
  expect(cargo.reset).toHaveBeenCalled()
  engine.dispose()
})

it("нехватка: остаток уменьшается, груз приезжает и пополняет тару", () => {
  const { engine, cargo } = fixture()
  engine.play("shortage")
  engine.update(2, 2, false)
  expect(cargo.supply).toHaveBeenLastCalledWith(0.5, false)
  engine.update(3, 5, false)
  expect(cargo.supply).toHaveBeenLastCalledWith(0, false)
  engine.update(5, 10, false)
  expect(cargo.supply).toHaveBeenLastCalledWith(0, true)
  engine.update(8, 18, false)
  expect(cargo.supply).toHaveBeenLastCalledWith(1, true)
  engine.update(1, 19, false)
  expect(cargo.reset).toHaveBeenCalled()
  engine.dispose()
})

it("переход между этапами пересобирает сцену и открывает выбранный шаг с начала", () => {
  const { engine, carts, cargo, states, feed } = fixture()
  engine.play("nok")
  engine.update(12.5, 12.5, false)
  expect(carts[0].visible).toBe(true)
  expect(engine.seek("shortage", 1)).toBe(false)
  expect(engine.seek("nok", 5)).toBe(true)
  engine.update(0, 12.5, false)
  expect(states.at(-1)).toMatchObject({ step: 5, status: "Изолировано" })
  expect(cargo.partAt).toHaveBeenLastCalledWith(18.6, 0.81, 17.6)

  expect(engine.seek("nok", 1)).toBe(true)
  expect(carts[0].visible).toBe(false)
  engine.update(0, 12.5, true)
  expect(states.at(-1)).toMatchObject({ step: 1, status: "НОК" })
  expect(cargo.partAt).toHaveBeenLastCalledWith(20.9, 0.98, -10.1)
  expect(feed).toEqual([])
  engine.dispose()
})

it("шкала сохраняет номера этапов при скрытом предвестнике, повтор не дублирует запись смены", () => {
  const { engine, feed, states } = fixture()
  engine.play("breakdown")
  engine.update(4.5, 4.5, false)
  expect(states.at(-1)?.steps[0]).toMatchObject({ index: 1, title: "Инцидент" })
  expect(engine.seek("breakdown", 1)).toBe(true)
  engine.update(40, 44.5, false)
  expect(feed).toHaveLength(1)

  engine.loop(true)
  engine.replay("breakdown")
  engine.update(5, 49.5, false)
  expect(states.at(-1)).toMatchObject({ replay: true })
  engine.update(40, 89.5, false)
  expect(feed).toHaveLength(1)
  expect(engine.active).toBe(false)
  engine.dispose()
})

it("ручное переключение не оставляет людей и тележки предыдущего события", () => {
  const { engine, crew, carts, feed } = fixture()
  engine.play("jam")
  engine.update(10, 10, false)
  expect(carts.every(c => c.visible)).toBe(true)
  expect(crew[1].visible).toBe(true)
  engine.play("nok")
  engine.update(0.1, 10.1, false)
  expect([...crew, ...carts].some(a => a.visible)).toBe(false)
  expect(feed).toEqual([])
  engine.dispose()
})

it.each(INCIDENT_LIST)("«$title»: восстановление, один итог и переход к следующему по порядку", ({ id }) => {
  const { engine, feed, states } = fixture()
  engine.play(id)
  for (let t = 0.5; t <= 60; t += 0.5) engine.update(0.5, t, false)
  expect(engine.active).toBe(false)
  expect(states.some(s => s?.level === "ok")).toBe(true)
  expect(states.at(-1)).toBeNull()
  expect(feed.map(e => e.id)).toEqual([id])
  const next = (INCIDENT_LIST.findIndex(s => s.id === id) + 1) % INCIDENT_LIST.length
  engine.next()
  expect(engine.id).toBe(INCIDENT_LIST[next].id)
  engine.dispose()
})

it("пунктир R2 виден только на пробном цикле и исчезает при переключении", () => {
  const { engine, scene, toolRoute } = fixture()
  engine.play("breakdown")
  engine.update(23, 23, false)
  const trail = scene.getObjectByName("R2-tool-route")
  expect(trail?.visible).toBe(true)
  expect(toolRoute).toHaveBeenCalledWith(4)
  engine.update(0.5, 23.5, false)
  expect(toolRoute).toHaveBeenCalledTimes(1)
  engine.play("safety")
  expect(trail?.visible).toBe(false)
  engine.dispose()
})

it("каскад: одновременные события получают номера 2 и 3, снимаются по ходу и дают один итог", () => {
  const { engine, states, feed, carts } = fixture()
  engine.play("cascade")
  engine.update(4, 4, false)
  expect(states.at(-1)).toMatchObject({ id: "cascade", level: "crit", events: [] })
  engine.update(6, 10, false)
  expect(states.at(-1)?.events).toEqual([expect.objectContaining({ key: "jam", n: 2, level: "crit", status: "Затор" })])
  expect(carts.filter(c => c.visible)).toHaveLength(3)
  engine.update(5, 15, false)
  expect(states.at(-1)?.events.map(e => [e.key, e.n, e.level])).toEqual([["jam", 2, "crit"], ["shortage", 3, "warn"]])
  engine.update(8, 23, false)
  // ремонт: основное — уже «Ремонт», затор ещё авария: он тяжелее и встаёт в стопке выше
  const st = states.at(-1)!
  expect(st.level).toBe("warn")
  expect(stackOrder([{ key: null, level: st.level! }, ...st.events]).map(x => x.key)).toEqual(["jam", null, "shortage"])
  engine.select("shortage")
  engine.update(7, 30, false)
  expect(states.at(-1)?.events.find(e => e.key === "jam")).toMatchObject({ level: "ok", status: "Снято" })
  engine.update(3, 33, false)
  expect(states.at(-1)?.events.map(e => e.key)).toEqual(["shortage"])
  expect(states.at(-1)?.events[0]).toMatchObject({ n: 3, level: "ok", status: "Пополнено" })
  engine.update(4.5, 37.5, false)
  expect(feed).toHaveLength(1)
  expect(feed[0].summary).toMatch(/^Простой 5:30, затор и нехватка сняты$/)
  engine.dispose()
})

it("стопка: сверху тяжелее, при равной тяжести основное первым", () => {
  const items = [{ key: "main", level: "warn" as const }, { key: "a", level: "ok" as const }, { key: "b", level: "crit" as const }, { key: "c", level: "warn" as const }]
  expect(stackOrder(items).map(x => x.key)).toEqual(["b", "main", "c", "a"])
})
