/*
 * Инциденты цеха кузова: сценарии, которые проигрываются прямо в 3D (эскизы «Цех кузова — инциденты»).
 *
 * Цех остаётся цветным; событие выделяется светом — маяком, контуром и знаком уровня. Каждое событие — короткая история по шагам:
 * предвестник → инцидент → реакция людей → восстановление. Сценарий описан данными (шаги со временем) и функцией шага,
 * которая каждый кадр заново объявляет, что сейчас видно: маяк, луч, волну, контур клетки, купол, пунктир пути, подписи.
 * Всё, что в этом кадре не объявлено, прячется — состояние не копится, перемотка и остановка ничего не ломают.
 *
 * Нагрузка: около десяти простых сеток с собственным свечением (без света и теней) и несколько HTML-подписей.
 * Контур сквозь стены и приглушение цеха — только с постобработкой («высокое качество»), маяки и подписи — всегда.
 */
import * as THREE from "three"

import { clamp } from "@/showcase/plant3d/util"

import { CELLS, LINE1, LINE2, LINE3, SUPPLY_SLOT, WELD_INSPECTION } from "./layout"
import { clock, LEVEL_CHIP, LEVEL_GLOW, LEVEL_NAME, LEVEL_TEXT, LEVELS, type Level, signSvg } from "./signs"
import type { Shop } from "./shop"

type P2 = [number, number]
type Rect = { x0: number; z0: number; x1: number; z1: number }

const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
export type IncidentView = { position: [number, number, number]; target: [number, number, number]; fov?: number }

export type IncidentStep = { title: string; at: number }
/** Что показывает карточка события: меняется на каждом шаге (время простоя карточка берёт из [data-timer]). */
export type IncidentState = {
  id: string
  title: string
  place: string
  /** Уровень сейчас: меняется по ходу (авария → ремонт → норма); null — ещё предвестник, карточки нет. */
  level: Level | null
  status: string
  note: string
  steps: (IncidentStep & { index: number })[]
  step: number
  timerLabel: string
  replay: boolean
  /**
   * Другие события, идущие одновременно с этим (каскад): номер как на метке в цехе, уровень, статус, строка.
   * Пусто — событие одно. Само событие сценария всегда № 1.
   */
  events: SideEvent[]
}
/** Событие, идущее одновременно с основным: в сцене — метка с номером, в карточке — свёрнутая строка. */
export type SideEvent = { key: string; n: number; title: string; place: string; level: Level; status: string; note: string; timerLabel: string }
/** Тяжесть уровня для порядка стопки: авария выше безопасности, безопасность выше внимания и т. д. */
export const levelRank = (l: Level) => LEVELS.indexOf(l)
/** Стопка карточки: сверху самое тяжёлое; при равной тяжести — в порядке появления (основное первым). */
export const stackOrder = <T extends { level: Level }>(items: T[]) =>
  items.map((x, i) => ({ x, i })).sort((a, b) => levelRank(a.x.level) - levelRank(b.x.level) || a.i - b.i).map(({ x }) => x)
export type FeedEntry = { key: number; id: string; title: string; place: string; level: Level; summary: string; time: string }

/* ───────────── сценарии ───────────── */

type Ctx = {
  /** Секунды с начала шага, доля шага 0…1, время сцены (для движения рук). */
  s: number
  k: number
  t: number
  /** Часы сценария: как в реальном цехе (шаги сжаты для показа). */
  clock: number
  reduced: boolean
  beacon: (at: P2, level: Level, beam?: boolean) => void
  wave: (at: P2, level: Level) => void
  ring: (at: P2, r: number) => void
  fence: (r: Rect, level: Level, o?: { h?: number; dashed?: boolean; fade?: number }) => void
  dome: (at: P2, r: number, grow: number, fade: number) => void
  curtain: (x: number, z0: number, z1: number, flash: number) => void
  path: (pts: P2[], color: Level | null, fade?: number) => void
  follow: (x: number, z: number) => void
  band: (r: Rect, fade: number) => void
  scan: (r: Rect, k: number) => void
  trialRoute: () => void
  dot: (x: number, y: number, z: number, level: Level) => void
  chip: (key: string, at: [number, number, number], text: string, level: Level | null) => void
  dim: (k: number) => void
  /** Сноп искр от горелки робота: n искр, power — сила разлёта. */
  burst: (robot: number, n: number, power?: number) => void
  /** Красная вспышка по краям экрана (один раз на шаг). */
  alarm: () => void
  /** Первый кадр шага. */
  entered: boolean
  hold: (robot: number, mode: "freeze" | "jitter" | "test") => void
  /**
   * Ещё одно событие в этот же момент (каскад): метка с номером над site, строка в карточке.
   * since — с какой отметки часов сценария идёт его таймер. Вызывать каждый кадр, пока событие открыто.
   */
  event: (key: string, e: { title: string; place: string; level: Level; status: string; note: string; timerLabel: string; since: number; site: P2 }) => void
  shop: Shop
  laneAgv: (on: boolean) => void
}

type Step = IncidentStep & {
  /** Сколько секунд шаг идёт на экране. */
  real: number
  level: Level | null
  status?: string
  note?: string | ((c: Ctx) => string)
  /** Камера подлетает к событию на этом шаге (в режиме «Тур»). */
  focus?: boolean
  view?: IncidentView
  follow?: boolean
}

type Scenario = {
  id: string
  title: string
  place: string
  level: Level
  site: P2
  view: IncidentView
  timerLabel: string
  /** С какого момента часов сценария идёт таймер карточки. */
  timerFrom: number
  summary: (total: string) => string
  steps: Step[]
  run: (c: Ctx, i: number) => void
}

const ease = (x: number) => {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
const lenOf = (path: P2[]) => path.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0)
const fadeIn = (s: number, d = 0.6) => clamp(s / d)
const viewAt = (x: number, z: number, dx = 5, dist = 1): IncidentView => ({ position: [x + dx * dist, 16 * dist, z + 19 * dist], target: [x, 0.8, z], fov: 36 })

/** Где стоит робот i (по порядку shop.robots: линия 1, 2, 3, ячейки). */
const R_L1_0 = 0
const R_L1_1 = 1
const R_L2_0 = 3
const R_L2_1 = 4
const R_CELL_0 = 12

/* 1 · поломка робота R2 на линии 2 */
const L2R = [LINE2.robotX, LINE2.robots[1]] as P2
const L2_CAGE: Rect = { x0: LINE2.cageX[0], z0: LINE2.fixtures[2] - 1.35, x1: LINE2.spine.x[1], z1: LINE2.fixtures[3] + 1.35 }
const REPAIR_PATH: P2[] = [[3.0, 21], [3.0, -14.35], [-2.5, -14.35]]

/* 2 · безопасность: ячейка 1 */
const CELL: P2 = [CELLS.x, CELLS.z[0]]
const CELL_RECT: Rect = { x0: CELLS.x - CELLS.size[0] / 2, z0: CELLS.z[0] - CELLS.size[1] / 2, x1: CELLS.x + CELLS.size[0] / 2, z1: CELLS.z[0] + CELLS.size[1] / 2 }
const DOOR_X = CELLS.x + CELLS.size[0] / 2 + 0.9
const SAFETY_IN: P2[] = [[54.2, -27], [51.4, -21.45], [DOOR_X + 0.7, -21.45]]
const SAFETY_STEP: P2[] = [[DOOR_X + 0.7, -21.45], [47.9, -21.45]]
const SAFETY_OUT: P2[] = [[47.9, -21.45], [DOOR_X + 0.9, -21.45], [53.4, -24]]

/* 3 · брак (НОК) на линии 3: кондуктор 5, изолятор — красный контейнер у фронта линии */
const NOK: P2 = [LINE3.fixtureX, LINE3.fixtures[WELD_INSPECTION.fixture]]
const NOK_WELD: P2 = [NOK[0] + LINE3.fixtureSize[0] * 0.74 * 0.42, NOK[1] - LINE3.fixtureSize[1] * 0.7 * 0.13]
const NOK_ROBOT = LINE1.robots.length + LINE2.robots.length + WELD_INSPECTION.robot
/** Роботы, которых останавливают сценарии: простой по графику цеха (shop.ts → DOWN_ROBOTS) их не трогает. */
export const SCENARIO_ROBOTS = [R_L1_0, R_L1_1, R_L2_0, R_L2_1, R_CELL_0, NOK_ROBOT]
const NOK_RECT: Rect = { x0: NOK[0] - 1.15, z0: NOK[1] - 1.1, x1: NOK[0] + 1.15, z1: NOK[1] + 1.1 }
const ISO: P2 = [18.6, 17.6]
const ISO_RECT: Rect = { x0: ISO[0] - 0.95, z0: ISO[1] - 0.85, x1: ISO[0] + 0.95, z1: ISO[1] + 0.85 }
const NOK_ROUTE: P2[] = [
  [16.4, NOK[1]], [16.4, 20.05], [16.49, 20.48], [16.76, 20.85], [17.25, 21],
  [17.75, 21], [18.18, 20.85], [18.49, 20.56], [ISO[0], 20.15], [ISO[0], 19.3],
]
const NOK_DISTANCE = lenOf(NOK_ROUTE)
const NOK_LOADING_VIEW: IncidentView = { position: [14.5, 6.1, NOK[1] + 5.2], target: [18.75, 1.2, NOK[1]], fov: 36 }
const NOK_DOCK_VIEW: IncidentView = { position: [ISO[0] - 4.1, 4.8, ISO[1] + 5], target: [ISO[0], 1.05, ISO[1] + 0.6], fov: 36 }
const NOK_RELEASE = 0.25

/* 4 · нехватка комплектующих: место тары у линии 1 */
const BIN = SUPPLY_SLOT
const BIN_AT: P2 = [BIN.x, BIN.z]
const BIN_RECT: Rect = { x0: BIN.x - BIN.w / 2 - 0.1, z0: BIN.z - BIN.d / 2 - 0.1, x1: BIN.x + BIN.w / 2 + 0.1, z1: BIN.z + BIN.d / 2 + 0.1 }
const SUPPLY: P2[] = [[-54, 23.5], [-29.2, 23.5], [-29.2, BIN.z]]

/* 5 · затор AGV в проезде у фронта */
const JAM_X = 6.2
const JAM_Z = 23.5
const QUEUE = [JAM_X, JAM_X - 2.3, JAM_X - 4.6, JAM_X - 6.9]
const JAM_BAND: Rect = { x0: JAM_X - 9, z0: JAM_Z - 1.15, x1: JAM_X + 1.2, z1: JAM_Z + 1.15 }
const JAM_WALK: P2[] = [[-14, 28.6], [JAM_X + 1.6, 28.6], [JAM_X + 1.6, 25]]

/* 6 · плановое ТО робота R1 линии 1 */
const L1R = [LINE1.robotX, LINE1.robots[0]] as P2
const L1_CAGE: Rect = { x0: LINE1.cageX[0], z0: LINE1.fixtures[0] - 1.4, x1: LINE1.spine.x[1], z1: LINE1.fixtures[1] + 1.4 }

const at3 = (p: P2, y: number): [number, number, number] => [p[0], y, p[1]]

export const SCENARIOS: Scenario[] = [
  {
    id: "breakdown",
    title: "Поломка робота",
    place: "Линия 2 · робот R2 · сварка",
    level: "crit",
    site: L2R,
    view: viewAt(L2R[0], L2R[1]),
    timerLabel: "простой",
    timerFrom: 0,
    summary: (t) => `Простой ${t}`,
    steps: [
      { title: "Предвестник", at: -6, real: 4, level: null },
      { title: "Инцидент", at: 0, real: 5, level: "crit", status: "Авария", note: "Робот встал, сварка прервана", focus: true },
      { title: "Реакция людей", at: 20, real: 8, level: "crit", status: "Авария", note: (c) => `Ремонтник в пути · ${clock(90 - c.clock)}` },
      { title: "Ремонт", at: 90, real: 5, level: "warn", status: "Ремонт", note: "Ремонтник у станции" },
      { title: "Пробный цикл", at: 230, real: 4.5, level: "warn", status: "Ремонт", note: "Пробный цикл R2 без сварки" },
      { title: "Восстановление", at: 252, real: 3.5, level: "ok", status: "Восстановлено", note: "Робот R2 в работе" },
    ],
    run(c, i) {
      const L = lenOf(REPAIR_PATH)
      const crew = c.shop.actors.crew[0]
      // поломка: в момент инцидента — сноп искр от горелки, пока робот стоит — редкие короткие вспышки
      if (i === 1 && c.entered) c.burst(R_L2_1, 170, 1.15)
      else if (i === 1 && Math.random() < 0.06) c.burst(R_L2_1, 10, 0.6)
      if (i === 0 && Math.random() < 0.03) c.burst(R_L2_1, 5, 0.4)
      if (i === 0) {
        c.hold(R_L2_1, "jitter")
        c.ring(L2R, 2.3)
        c.chip("pre", at3(L2R, 4.2), "R2 · рывок оси", null)
        return
      }
      if (i < 5) {
        c.hold(R_L2_1, i === 4 ? "test" : "freeze")
        if (i >= 2) c.hold(R_L2_0, "freeze")
      }
      if (i <= 2) {
        c.beacon(L2R, "crit", true)
        c.fence(L2_CAGE, "crit")
        c.dim(i === 1 ? fadeIn(c.s, 0.8) : 1)
        if (i === 1) c.wave(L2R, "crit")
      }
      if (i === 2) {
        c.chip("stop", [LINE2.fixtureX, 3.2, LINE2.robots[0]], "Встали 2 кузова", "crit")
        c.path(REPAIR_PATH, null)
        crew.show(true)
        crew.walk(REPAIR_PATH, c.k * L)
        c.chip("crew", [crew.pos.x, 2.6, crew.pos.z], `Ремонтник · ${clock(90 - c.clock)}`, null)
      }
      if (i === 3 || i === 4) {
        c.beacon(L2R, "warn")
        c.fence(L2_CAGE, "warn")
        c.dim(1)
        crew.show(true)
        if (i === 3) crew.work(REPAIR_PATH[2][0], REPAIR_PATH[2][1], -Math.PI / 2, c.t)
        else crew.walk(REPAIR_PATH, L)
        if (i === 4) {
          c.trialRoute()
          c.chip("test", at3(L2R, 4.2), "Пробный цикл R2", "warn")
        }
      }
      if (i === 5) {
        c.beacon(L2R, "ok")
        c.fence(L2_CAGE, "ok", { fade: 1 - c.k })
        c.dim(1 - fadeIn(c.s, 1.2))
        crew.show(c.k < 0.75)
        crew.walk(REPAIR_PATH, L)
      }
    },
  },
  {
    id: "safety",
    title: "Нарушение безопасности",
    place: "Ячейка 1 · робот R1",
    level: "safety",
    site: CELL,
    view: viewAt(CELL[0], CELL[1], -4),
    timerLabel: "стоп",
    timerFrom: 0,
    summary: (t) => `Стоп ${t}`,
    steps: [
      { title: "Человек у клетки", at: -2, real: 4, level: null },
      { title: "Завеса пересечена", at: 0, real: 3, level: "safety", status: "Стоп", note: "Световая завеса пересечена", focus: true },
      { title: "Аварийный стоп", at: 3, real: 5, level: "safety", status: "Стоп", note: "Человек в зоне робота · аварийный стоп" },
      { title: "Человек вышел", at: 40, real: 4, level: "safety", status: "Стоп", note: "Зона освобождается" },
      { title: "Зона свободна", at: 65, real: 3.5, level: "ok", status: "Сброшено", note: "Мастер сбросил стоп" },
    ],
    run(c, i) {
      const man = c.shop.actors.crew[1]
      man.show(i < 4 || c.k < 0.6)
      if (i < 4) c.hold(R_CELL_0, i === 0 ? "test" : "freeze")
      if (i === 0) {
        man.walk(SAFETY_IN, c.k * lenOf(SAFETY_IN))
        c.chip("man", [man.pos.x, 2.6, man.pos.z], "Наладчик", null)
        c.curtain(DOOR_X, CELLS.z[0] - 1.35, CELLS.z[0] + 1.35, 0)
        return
      }
      if (i === 1) {
        man.walk(SAFETY_STEP, ease(c.k * 1.4) * lenOf(SAFETY_STEP))
        c.curtain(DOOR_X, CELLS.z[0] - 1.35, CELLS.z[0] + 1.35, 0.5 + 0.5 * Math.cos(c.s * 18))
        c.wave(CELL, "safety")
        c.dim(fadeIn(c.s, 0.8))
      }
      if (i === 2) {
        man.walk(SAFETY_STEP, lenOf(SAFETY_STEP))
        c.curtain(DOOR_X, CELLS.z[0] - 1.35, CELLS.z[0] + 1.35, 0.35)
        c.dome(CELL, 4.6, ease(c.s / 0.9), 1)
      }
      if (i === 3) {
        man.walk(SAFETY_OUT, c.k * lenOf(SAFETY_OUT))
        c.dome(CELL, 4.6, 1, 0.75 - 0.3 * c.k)
      }
      if (i >= 1 && i <= 3) {
        c.beacon(CELL, "safety", true)
        c.fence(CELL_RECT, "safety")
        if (i > 1) c.dim(1)
      }
      if (i === 4) {
        man.walk(SAFETY_OUT, lenOf(SAFETY_OUT))
        c.beacon(CELL, "ok")
        c.fence(CELL_RECT, "ok", { fade: 1 - c.k })
        c.dome(CELL, 4.6, 1, 0.4 * (1 - fadeIn(c.s, 1)))
        c.dim(1 - fadeIn(c.s, 1.2))
      }
    },
  },
  {
    id: "nok",
    title: "Брак (НОК)",
    place: "Линия 3 · кондуктор 5 · шов 7",
    level: "warn",
    site: NOK,
    view: WELD_INSPECTION.view,
    timerLabel: "с отметки",
    timerFrom: 0,
    summary: (t) => `Изолировано за ${t}`,
    steps: [
      { title: "Отметка НОК", at: 0, real: 3.5, level: "warn", status: "НОК", note: "Контроль шва отметил узел", focus: true },
      {
        title: "Проверка шва",
        at: 4, real: 4.5, level: "warn", status: "НОК", note: "Сканер проходит по узлу",
        view: { position: [NOK[0] - 0.9, 3.9, NOK[1] + 1.55], target: [NOK[0] + 0.15, 1.03, NOK[1] - 0.08], fov: 38 },
      },
      { title: "Погрузка", at: 12, real: 2.6, level: "warn", status: "Погрузка", note: "Узел снят с кондуктора и передаётся на AGV-03", view: NOK_LOADING_VIEW },
      { title: "Маршрут AGV", at: 20, real: 7.3, level: "warn", status: "В пути", note: (c) => `AGV-03 · до выгрузки ${clock(50 - c.clock)}`, view: viewAt(16.4, 6, -8, 1.75), follow: true },
      { title: "Выгрузка", at: 50, real: 2.6, level: "warn", status: "Выгрузка", note: "Узел передаётся в красную тару изолятора", view: NOK_DOCK_VIEW },
      { title: "Изолировано", at: 55, real: 3.5, level: "ok", status: "Изолировано", note: "Деталь в изоляторе · 55 с с отметки", view: NOK_DOCK_VIEW },
    ],
    run(c, i) {
      const cart = c.shop.actors.carts[0]
      if (i < 5) c.hold(NOK_ROBOT, "freeze")
      c.shop.cargo.openClamps(i < 2 ? 0 : i === 2 ? ease(c.k / NOK_RELEASE) : 1)
      if (i <= 1) c.shop.cargo.partAt(NOK[0], 0.98, NOK[1])
      if (i === 0) {
        c.beacon(NOK, "warn")
        c.fence(NOK_RECT, "warn", { h: 1.5 })
        c.chip("nok", at3(NOK, 2.4), "НОК · шов 7", "warn")
      }
      if (i === 1) {
        c.scan(NOK_RECT, ease(c.k / 0.75))
        if (c.k > 0.6) {
          c.dot(NOK_WELD[0], 1.065, NOK_WELD[1], "warn")
          c.chip("seam", at3(NOK_WELD, 1.32), "Шов 7 · непровар", "warn")
        }
      }
      if (i >= 2 && i <= 4) {
        const progress = i === 2 ? 0 : i === 3 ? ease(c.k) : 1
        const yaw = moveCart(cart, NOK_ROUTE, progress * NOK_DISTANCE)
        cart.show(true)
        const load = i === 2 ? ease((c.k - NOK_RELEASE) / (1 - NOK_RELEASE)) : 1
        const unload = i === 4 ? ease(c.k) : 0
        const x = NOK[0] * (1 - load) + cart.pos.x * (load - unload) + ISO[0] * unload
        const z = NOK[1] * (1 - load) + cart.pos.z * (load - unload) + ISO[1] * unload
        const height = 0.98 + 0.27 * load - 0.44 * unload + 1.8 * Math.sin(Math.PI * load) + 0.65 * Math.sin(Math.PI * unload)
        c.shop.cargo.partAt(x, height, z, yaw * (load - unload))
        c.chip("nok-part", [x, height + 0.33, z], "Узел НОК · шов 7", "warn")
        if (i === 3) {
          c.path(NOK_ROUTE, "warn", 0.74)
          c.follow(x, z)
        }
        if (i === 4) c.fence(ISO_RECT, "warn", { h: 0.72, fade: 0.65 })
      }
      if (i === 5) {
        c.shop.cargo.partAt(ISO[0], 0.81, ISO[1])
        c.beacon(ISO, "ok")
        c.fence(ISO_RECT, "crit", { h: 1.3, fade: 1 - c.k * 0.7 })
        c.chip("iso", at3(ISO, 2.2), "Изолятор", "crit")
        cart.show(c.k < 0.7)
        moveCart(cart, NOK_ROUTE, NOK_DISTANCE)
      }
    },
  },
  {
    id: "shortage",
    title: "Нехватка комплектующих",
    place: "Линия 1 · тара у робота R2",
    level: "warn",
    site: BIN_AT,
    view: viewAt(BIN.x, BIN.z, 7, 0.72),
    timerLabel: "ожидание",
    timerFrom: 40,
    summary: (t) => `Ожидание ${t}`,
    steps: [
      { title: "Контейнер пустеет", at: 0, real: 4, level: null, focus: true },
      { title: "Станция ждёт", at: 40, real: 4, level: "warn", status: "Ждёт деталей", note: "Контейнер пуст, робот R2 ждёт", focus: true },
      { title: "AGV в пути", at: 60, real: 7, level: "warn", status: "Ждёт деталей", note: (c) => `AGV-07 прибудет через ${clock(140 - c.clock)}` },
      { title: "Пополнено", at: 140, real: 3.5, level: "ok", status: "Пополнено", note: "Робот R2 в работе" },
    ],
    run(c, i) {
      const cart = c.shop.actors.carts[1]
      if (i === 0 || i === 1) c.shop.cargo.supply(i === 0 ? 1 - c.k : 0, false)
      if (i === 0) {
        c.ring(BIN_AT, 2.1)
        c.chip("low", at3(BIN_AT, 2.4), "Осталось на 2 цикла", null)
        return
      }
      if (i < 3) {
        c.hold(R_L1_1, "freeze")
        c.beacon(BIN_AT, "warn")
        c.fence(BIN_RECT, "warn", { h: 1.4 })
      }
      if (i === 2) {
        const L = lenOf(SUPPLY)
        c.path(SUPPLY, "warn")
        cart.show(true)
        moveCart(cart, SUPPLY, ease(c.k) * (L - 0.5))
        c.shop.cargo.supply(0, true)
        c.chip("eta", [cart.pos.x, 2.2, cart.pos.z], `AGV-07 · через ${clock(140 - c.clock)}`, "warn")
      }
      if (i === 3) {
        c.beacon(BIN_AT, "ok")
        c.fence(BIN_RECT, "ok", { h: 1.4, fade: 1 - c.k })
        cart.show(c.k < 0.7)
        moveCart(cart, SUPPLY, lenOf(SUPPLY) - 0.5)
        c.shop.cargo.supply(ease(c.k / 0.65), true)
      }
    },
  },
  {
    id: "jam",
    title: "Затор AGV",
    place: "Проезд у фронта цеха",
    level: "crit",
    site: [JAM_X - 3.4, JAM_Z],
    view: viewAt(JAM_X - 3, JAM_Z - 2, 2, 0.95),
    timerLabel: "затор",
    timerFrom: 0,
    summary: (t) => `Затор ${t}`,
    steps: [
      { title: "Тележка встала", at: 0, real: 3.5, level: null },
      { title: "Очередь", at: 40, real: 5, level: "crit", status: "Затор", note: "В очереди 4 тележки", focus: true },
      { title: "Разбор", at: 90, real: 6, level: "crit", status: "Затор", note: "Оператор в пути" },
      { title: "Поток пошёл", at: 220, real: 4, level: "ok", status: "Снято", note: "Тележки разъезжаются" },
    ],
    run(c, i) {
      const { carts, crew } = c.shop.actors
      c.laneAgv(false)
      const site: P2 = [JAM_X - 3.4, JAM_Z]
      carts.forEach((cart, n) => {
        // первая стоит с начала, остальные подъезжают в очередь
        const arrive = n === 0 || i >= 2 ? 1 : i === 1 ? ease(c.k * 1.3 - (n - 1) * 0.18) : 0
        const leave = i === 3 ? ease(c.k * 1.2 - n * 0.08) * 26 : 0
        cart.show(arrive > 0 && (i < 3 || c.k < 0.85))
        cart.at(QUEUE[n] - (1 - arrive) * 16 + leave, JAM_Z, Math.PI / 2)
      })
      if (i === 0) c.chip("stuck", [JAM_X, 2.2, JAM_Z], "AGV-04 стоит", null)
      if (i === 1 || i === 2) {
        c.band(JAM_BAND, fadeIn(c.s, 0.5))
        c.beacon(site, "crit", true)
        c.dim(i === 1 ? fadeIn(c.s, 0.8) : 1)
        if (i === 1) c.wave(site, "crit")
      }
      if (i === 2) {
        c.path(JAM_WALK, null)
        crew[1].show(true)
        crew[1].walk(JAM_WALK, c.k * lenOf(JAM_WALK))
        c.chip("op", [crew[1].pos.x, 2.6, crew[1].pos.z], "Оператор", null)
      }
      if (i === 3) {
        c.band(JAM_BAND, 1 - c.k)
        c.beacon(site, "ok")
        c.dim(1 - fadeIn(c.s, 1.2))
        crew[1].show(c.k < 0.7)
        crew[1].walk(JAM_WALK, lenOf(JAM_WALK))
      }
    },
  },
  {
    id: "maintenance",
    title: "Плановое ТО",
    place: "Линия 1 · робот R1",
    level: "pm",
    site: L1R,
    view: viewAt(L1R[0] + 2, L1R[1] + 2, 6),
    timerLabel: "идёт",
    timerFrom: 0,
    summary: (t) => `ТО ${t} — в графике`,
    steps: [
      { title: "Анонс", at: -600, real: 4, level: null },
      { title: "Остановка", at: 0, real: 4, level: "pm", status: "Плановое ТО", note: "По графику · до 11:30", focus: true },
      { title: "Работы", at: 720, real: 6, level: "pm", status: "Плановое ТО", note: (c) => `Работы ${Math.min(5, 1 + Math.floor(c.k * 5))} из 5` },
      { title: "Готово", at: 1680, real: 3.5, level: "ok", status: "ТО завершено", note: "В графике" },
    ],
    run(c, i) {
      const fitter = c.shop.actors.crew[1]
      if (i === 0) {
        c.chip("soon", at3(L1R, 4.2), "ТО через 10 мин", "pm")
        return
      }
      if (i < 3) {
        c.hold(R_L1_0, "freeze")
        c.beacon(L1R, "pm")
        c.fence(L1_CAGE, "pm", { dashed: true })
      }
      fitter.show(i === 2)
      if (i === 2) {
        fitter.work(L1R[0] + 1.7, L1R[1] + 0.4, -Math.PI / 2, c.t)
      }
      if (i === 3) {
        c.beacon(L1R, "ok")
        c.fence(L1_CAGE, "ok", { dashed: true, fade: 1 - c.k })
      }
    },
  },  {
    // Каскад: одна поломка тянет за собой ещё два события — в кадре сразу три, карточка показывает их стопкой.
    id: "cascade",
    title: "Каскад после поломки",
    place: "Линия 2 · робот R2 · сварка",
    level: "crit",
    site: L2R,
    view: viewAt((L2R[0] + JAM_X) / 2 - 4, (L2R[1] + JAM_Z) / 2, 4, 1.6),
    timerLabel: "простой",
    timerFrom: 0,
    summary: (t) => `Простой ${t}, затор и нехватка сняты`,
    steps: [
      { title: "Предвестник", at: -6, real: 3, level: null },
      { title: "Поломка R2", at: 0, real: 5, level: "crit", status: "Авария", note: "Робот R2 встал, сварка прервана", focus: true },
      { title: "Затор", at: 40, real: 6, level: "crit", status: "Авария", note: "Кузова не уходят с линии: встал проезд" },
      { title: "Нехватка", at: 95, real: 6, level: "crit", status: "Авария", note: "AGV-07 с деталями стоит в заторе" },
      { title: "Ремонт", at: 150, real: 7, level: "warn", status: "Ремонт", note: (c) => `Ремонтник у R2 · ${clock(c.clock - 150)}` },
      { title: "Поток пошёл", at: 260, real: 6, level: "warn", status: "Ремонт", note: "Пробный цикл R2, тележки разъезжаются" },
      { title: "Восстановление", at: 330, real: 4, level: "ok", status: "Восстановлено", note: "R2 в работе, линия 1 пополнена" },
    ],
    run(c, i) {
      const { carts, crew } = c.shop.actors
      const repair = crew[0]
      const operator = crew[1]
      const jamSite: P2 = [JAM_X - 3.4, JAM_Z]
      const queue = [0, 2, 3]
      if (i === 0) {
        c.hold(R_L2_1, "jitter")
        c.ring(L2R, 2.3)
        c.chip("pre", at3(L2R, 4.2), "R2 · рывок оси", null)
        return
      }
      // поломка R2 — основное событие, № 1
      if (i < 6) {
        c.hold(R_L2_1, i === 5 ? "test" : "freeze")
        c.hold(R_L2_0, "freeze")
      }
      const primary: Level = i <= 3 ? "crit" : i <= 5 ? "warn" : "ok"
      c.beacon(L2R, primary, i <= 3)
      c.fence(L2_CAGE, primary, i === 6 ? { fade: 1 - c.k } : {})
      c.dim(i === 1 ? fadeIn(c.s, 0.8) : i === 6 ? 1 - fadeIn(c.s, 1.2) : 1)
      if (i === 1) {
        c.wave(L2R, "crit")
        if (c.entered) c.burst(R_L2_1, 170, 1.15)
      }
      if (i === 4 || i === 5) {
        repair.show(true)
        if (i === 4) repair.walk(REPAIR_PATH, ease(Math.min(1, c.k * 1.6)) * lenOf(REPAIR_PATH))
        else repair.work(REPAIR_PATH[2][0], REPAIR_PATH[2][1], -Math.PI / 2, c.t)
      }
      // затор у фронта: тележки с кузовами линии 2 встают в очередь — № 2
      if (i >= 2 && i <= 5) {
        c.laneAgv(false)
        queue.forEach((n, q) => {
          const arrive = i === 2 ? ease(c.k * 1.3 - q * 0.2) : 1
          const leave = i === 5 ? ease(c.k * 1.2 - q * 0.1) * 26 : 0
          carts[n].show(arrive > 0 && (i < 5 || c.k < 0.85))
          carts[n].at(QUEUE[q] - (1 - arrive) * 16 + leave, JAM_Z, Math.PI / 2)
        })
        const cleared = i === 5
        c.band(JAM_BAND, cleared ? 1 - c.k : i === 2 ? fadeIn(c.s, 0.5) : 1)
        if (i === 2) c.wave(jamSite, "crit")
        c.event("jam", {
          title: "Затор AGV",
          place: "Проезд у фронта цеха",
          level: cleared ? "ok" : "crit",
          status: cleared ? "Снято" : "Затор",
          note: cleared ? "Тележки разъезжаются" : i === 4 ? "Оператор разбирает очередь" : "В очереди 3 тележки",
          timerLabel: "затор",
          since: 40,
          site: jamSite,
        })
        if (i === 4) {
          operator.show(true)
          operator.walk(JAM_WALK, ease(Math.min(1, c.k * 1.4)) * lenOf(JAM_WALK))
        }
      }
      // нехватка на линии 1: AGV-07 с деталями застрял в заторе — № 3
      if (i >= 3) {
        const filled = i === 6
        if (!filled) c.hold(R_L1_1, "freeze")
        c.fence(BIN_RECT, filled ? "ok" : "warn", { h: 1.4, ...(filled ? { fade: 1 - c.k } : {}) })
        c.shop.cargo.supply(filled ? ease(c.k / 0.65) : 0, i >= 5)
        if (i === 5) {
          carts[1].show(true)
          moveCart(carts[1], SUPPLY, ease(c.k) * (lenOf(SUPPLY) - 0.5))
          c.path(SUPPLY, "warn")
        }
        if (filled) {
          carts[1].show(c.k < 0.7)
          moveCart(carts[1], SUPPLY, lenOf(SUPPLY) - 0.5)
        }
        c.event("shortage", {
          title: "Нехватка комплектующих",
          place: "Линия 1 · тара у робота R2",
          level: filled ? "ok" : "warn",
          status: filled ? "Пополнено" : "Ждёт деталей",
          note: filled ? "Робот R2 линии 1 в работе" : i === 5 ? "AGV-07 в пути к линии 1" : "AGV-07 стоит в заторе",
          timerLabel: "ожидание",
          since: 95,
          site: BIN_AT,
        })
      }
    },
  },
]

function moveCart(cart: Shop["actors"]["carts"][number], path: P2[], d: number) {
  let r = Math.max(0, d)
  for (let i = 0; i < path.length - 1; i++) {
    const [ax, az] = path[i]
    const [bx, bz] = path[i + 1]
    const l = Math.hypot(bx - ax, bz - az)
    if (r <= l || i === path.length - 2) {
      const f = Math.min(1, r / l)
      const yaw = Math.atan2(bx - ax, bz - az)
      cart.at(ax + (bx - ax) * f, az + (bz - az) * f, yaw)
      return yaw
    }
    r -= l
  }
  return 0
}

/* ───────────── шейдеры ───────────── */

/* Страховка от NaN: блум размазывает одну битую точку на весь кадр — экран мигает чёрным. */
const OUT = /* glsl */ `
  if (!(gl_FragColor.a >= 0.0) || !(dot(gl_FragColor.rgb, vec3(1.0)) >= 0.0)) discard;
  gl_FragColor = clamp(gl_FragColor, 0.0, 8.0);
  #include <colorspace_fragment>`

const VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    vNormalW = mat3(modelMatrix) * normal;
    vView = cameraPosition - w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`

function glowMaterial(fragment: string, uniforms: Record<string, THREE.IUniform>, side: THREE.Side = THREE.FrontSide) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 }, uTime: { value: 0 }, ...uniforms },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying vec3 vView;
      ${fragment.replace("OUT", OUT)}`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side,
    // свечение событий — чистым цветом: тон-маппинг выбеливает насыщенный красный и жёлтый до розового и белого
    toneMapped: false,
  })
}

/** Кольцо на полу: волна, пунктир предвестника. Плоскость 1×1, радиус — в её долях. */
const ringFrag = /* glsl */ `
  uniform float uRadius;
  uniform float uWidth;
  uniform float uDash;
  uniform float uFill;
  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p);
    float ring = 1.0 - smoothstep(0.0, uWidth, abs(d - uRadius));
    if (uDash > 0.5) ring *= step(0.45, fract(atan(p.y, p.x) / 6.2832 * 30.0 + uTime * 0.25));
    float fill = uFill * (1.0 - smoothstep(0.0, max(uRadius, 1e-4), d)) * step(d, uRadius);
    float a = (ring + fill) * uOpacity;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor * 1.35, a);
    OUT
  }`

/** Стенки контура: светятся низ и верх, к середине прозрачнее; пунктир — бегущий по периметру. */
const fenceFrag = /* glsl */ `
  uniform float uDash;
  uniform float uHeight;
  void main() {
    float y = vUv.y;
    float h = uHeight;
    float a = 0.28 * pow(clamp(1.0 - y, 0.0, 1.0), 2.2) + 0.95 * smoothstep(1.0 - 0.13 / h, 1.0, y) + 1.0 * (1.0 - smoothstep(0.0, 0.1 / h, y));
    if (uDash > 0.5) a *= 0.25 + 0.75 * step(0.42, fract(vUv.x / 1.3 - uTime * 0.18));
    a *= uOpacity;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor * 1.35, a);
    OUT
  }`

/** Купол безопасности — голограмма: почти прозрачный, светится кромка, сетка и скан-полоса, бегущая снизу вверх. */
const domeFrag = /* glsl */ `
  void main() {
    vec3 n = normalize(vNormalW);
    float fres = pow(clamp(1.0 - abs(dot(n, normalize(vView))), 0.0, 1.0), 3.0);
    float lat = 1.0 - smoothstep(0.0, 0.06, abs(fract(vUv.y * 9.0) - 0.5) * 2.0 - 0.9);
    float lon = 1.0 - smoothstep(0.0, 0.06, abs(fract(vUv.x * 24.0) - 0.5) * 2.0 - 0.9);
    float scan = (1.0 - smoothstep(0.0, 0.07, abs(vUv.y - fract(uTime * 0.35))));
    float a = (0.012 + fres * 0.45 + max(lat, lon) * 0.15 + scan * 0.32) * uOpacity;
    gl_FragColor = vec4(uColor * 1.35, a);
    OUT
  }`

/** Световая завеса: вертикальные лучи; при пересечении вспыхивают. */
const curtainFrag = /* glsl */ `
  uniform float uFlash;
  void main() {
    float beam = 1.0 - smoothstep(0.0, 0.18, abs(fract(vUv.x * 9.0) - 0.5) * 2.0 - 0.82);
    float a = (beam * (0.35 + 1.4 * uFlash) + uFlash * 0.12) * uOpacity;
    vec3 c = mix(vec3(0.85, 0.9, 1.0), uColor, clamp(uFlash * 1.6, 0.0, 1.0));
    gl_FragColor = vec4(c * 1.8, a);
    OUT
  }`

/** Пунктир пути по полу: белые штрихи бегут в сторону цели. */
const pathFrag = /* glsl */ `
  void main() {
    float edge = 1.0 - smoothstep(0.55, 1.0, abs(vUv.y - 0.5) * 2.0);
    float dash = step(0.5, fract(vUv.x / 1.0 - uTime * 1.1));
    float a = (0.16 + 0.84 * dash) * edge * uOpacity;
    gl_FragColor = vec4(uColor * 1.35, a);
    OUT
  }`

/** Красный участок маршрута: косые полосы, медленно дышат. */
const bandFrag = /* glsl */ `
  void main() {
    float stripe = step(0.5, fract((vWorld.x + vWorld.z) / 1.1));
    float edge = max(1.0 - smoothstep(0.0, 0.04, vUv.y), smoothstep(0.96, 1.0, vUv.y));
    float pulse = 0.75 + 0.25 * sin(uTime * 3.0);
    float a = (0.12 + 0.3 * stripe * pulse + 0.8 * edge) * uOpacity;
    gl_FragColor = vec4(uColor * 1.35, a);
    OUT
  }`

/** Луч маяка: мягкий конус — ярче у вершины и по оси, края растворяются (без плоского «клина»). */
const beamFrag = /* glsl */ `
  void main() {
    float facing = abs(dot(normalize(vNormalW), normalize(vView)));
    float a = pow(clamp(vUv.y, 0.0, 1.0), 2.2) * 0.26 * pow(clamp(facing, 0.0, 1.0), 1.6) * uOpacity;
    gl_FragColor = vec4(uColor * 1.3, a);
    OUT
  }`

/** Блик вращающегося маяка на полу: световой сектор бежит по кругу вместе с лучом. */
const sweepFrag = /* glsl */ `
  uniform float uAngle;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);
    if (d > 1.0 || d < 0.02) discard;
    float da = abs(mod(atan(p.y, p.x) - uAngle + 3.14159, 6.28318) - 3.14159);
    float cone = 1.0 - smoothstep(0.06, 0.38, da);
    float fall = pow(clamp(1.0 - d, 0.0, 1.0), 1.4) * smoothstep(0.02, 0.1, d);
    float a = cone * fall * 0.6 * uOpacity;
    gl_FragColor = vec4(uColor * 1.3, a);
    OUT
  }`

/** Световой столб маяка: объёмное свечение по оси и кольца, бегущие вверх. */
const pillarFrag = /* glsl */ `
  void main() {
    float facing = abs(dot(normalize(vNormalW), normalize(vView)));
    float fade = pow(clamp(1.0 - vUv.y, 0.0, 1.0), 0.7);
    float rings = smoothstep(0.9, 1.0, fract(vUv.y * 2.2 - uTime * 0.55)) * (1.0 - vUv.y);
    float a = (pow(clamp(facing, 0.0, 1.0), 3.0) * 0.34 * fade + rings * 0.55 * facing) * uOpacity;
    gl_FragColor = vec4(uColor * 1.3, a);
    OUT
  }`

/** Луч сканера: тонкий лист, ярче к центру. */
const scanFrag = /* glsl */ `
  void main() {
    float a = (1.0 - abs(vUv.x - 0.5) * 2.0) * (0.35 + 0.65 * vUv.y) * uOpacity;
    gl_FragColor = vec4(uColor * 1.35, a * 0.8);
    OUT
  }`

/** Стенки прямоугольника: u — метры по периметру, v — 0…1 по высоте. */
function wallsGeometry(r: Rect, h: number) {
  const pts: P2[] = [[r.x0, r.z0], [r.x1, r.z0], [r.x1, r.z1], [r.x0, r.z1], [r.x0, r.z0]]
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  let u = 0
  for (let i = 0; i < 4; i++) {
    const [ax, az] = pts[i]
    const [bx, bz] = pts[i + 1]
    const l = Math.hypot(bx - ax, bz - az)
    const b = pos.length / 3
    pos.push(ax, 0, az, bx, 0, bz, bx, h, bz, ax, h, az)
    uv.push(u, 0, u + l, 0, u + l, 1, u, 1)
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3)
    u += l
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return g
}

/** Лента по ломаной на полу: u — метры от начала, v — 0…1 поперёк. */
function stripGeometry(path: P2[], w: number) {
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  let u = 0
  for (let i = 0; i < path.length - 1; i++) {
    const [ax, az] = path[i]
    const [bx, bz] = path[i + 1]
    const l = Math.hypot(bx - ax, bz - az)
    const nx = (-(bz - az) / l) * (w / 2)
    const nz = ((bx - ax) / l) * (w / 2)
    // концы сегментов чуть заходят друг на друга, чтобы на поворотах не было щели
    const ex = ((bx - ax) / l) * (w / 2)
    const ez = ((bz - az) / l) * (w / 2)
    const b = pos.length / 3
    const sx = i ? ax - ex : ax
    const sz = i ? az - ez : az
    pos.push(sx + nx, 0, sz + nz, sx - nx, 0, sz - nz, bx - nx + ex, 0, bz - nz + ez, bx + nx + ex, 0, bz + nz + ez)
    uv.push(u - (i ? w / 2 : 0), 1, u - (i ? w / 2 : 0), 0, u + l + w / 2, 0, u + l + w / 2, 1)
    idx.push(b, b + 2, b + 1, b, b + 3, b + 2)
    u += l
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return g
}

/* ───────────── режиссёр ───────────── */

const SIGN_CLASS = "pointer-events-none absolute top-0 left-0 drop-shadow-[0_2px_6px_rgb(0_0_0/0.6)] will-change-transform"
/** Метка одновременного события: знак уровня и номер, как в строке карточки. */
const PIN_CLASS =
  "pointer-events-none absolute top-0 left-0 inline-flex items-center gap-1 rounded-full border py-0.5 pr-2 pl-1 text-xs font-semibold shadow-[0_4px_14px_rgb(0_0_0/0.5)] will-change-transform"
/** Номер на знаке основного маяка, когда событий несколько. */
const pinNumber = (n: number, level: Level) =>
  `<span class="absolute -top-1 -right-2.5 grid size-4 place-items-center rounded-full border text-[10px] leading-none font-semibold tabular-nums ${LEVEL_CHIP[level]}">${n}</span>`

export type Incidents = ReturnType<typeof createIncidents>

export function createIncidents(o: {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  shop: Shop
  layer: HTMLElement
  focus: (v: IncidentView) => void
  follow?: (x: number, z: number) => void
  home: () => void
  dim: (k: number) => void
  onState: (s: IncidentState | null) => void
  onFeed: (e: FeedEntry) => void
}) {
  const { shop, camera } = o
  const root = new THREE.Group()
  root.name = "incidents"
  o.scene.add(root)
  const materials: THREE.ShaderMaterial[] = []
  const geometries: THREE.BufferGeometry[] = []
  const track = <T extends THREE.BufferGeometry>(g: T) => (geometries.push(g), g)
  const mat = (frag: string, u: Record<string, THREE.IUniform> = {}, side: THREE.Side = THREE.FrontSide) => {
    const m = glowMaterial(frag, u, side)
    materials.push(m)
    return m
  }
  /** Объект «объявлен» в этом кадре — иначе прячется. */
  const used = new Set<THREE.Object3D>()
  const show = (m: THREE.Object3D) => {
    m.visible = true
    used.add(m)
  }
  const add = <T extends THREE.Object3D>(m: T, order = 10) => {
    m.visible = false
    m.renderOrder = order
    m.frustumCulled = false
    root.add(m)
    return m
  }
  const glow = (l: Level | null) => (l ? LEVEL_GLOW[l] : "#e9eef4")

  /* маяк: столб, шар на вершине, свечение у основания */
  const beaconGroup = add(new THREE.Group())
  const poleMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  const pole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.08, 0.08, 1, 8, 1, true).translate(0, 0.5, 0)), poleMat)
  const pillar = new THREE.Mesh(track(new THREE.CylinderGeometry(0.6, 0.6, 1, 24, 1, true).translate(0, 0.5, 0)), mat(pillarFrag, {}, THREE.DoubleSide))
  const orbMat = new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  const orb = new THREE.Mesh(track(new THREE.SphereGeometry(0.32, 16, 10)), orbMat)
  beaconGroup.add(pillar, pole, orb)
  const baseRing = add(new THREE.Mesh(track(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), mat(ringFrag, { uRadius: { value: 0.32 }, uWidth: { value: 0.07 }, uDash: { value: 0 }, uFill: { value: 0.45 } })))
  baseRing.scale.setScalar(4)
  /* луч: конус с вершиной у шара, вращается */
  const beamPivot = add(new THREE.Group(), 11)
  const beam = new THREE.Mesh(track(new THREE.ConeGeometry(1.5, 12, 32, 1, true).translate(0, -6, 0).rotateZ(Math.PI / 2)), mat(beamFrag, {}, THREE.DoubleSide))
  beam.rotation.z = -0.32
  beam.frustumCulled = false
  beamPivot.add(beam)
  const sweep = add(new THREE.Mesh(track(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), mat(sweepFrag, { uAngle: { value: 0 } })), 7)
  sweep.scale.setScalar(26)

  /* искры при поломке: короткий сноп от горелки и редкие вспышки, пока робот стоит */
  const SPARK_N = 220
  const sparkPos = new Float32Array(SPARK_N * 3)
  const sparkCol = new Float32Array(SPARK_N * 3)
  const sparkVel = new Float32Array(SPARK_N * 3)
  const sparkLife = new Float32Array(SPARK_N)
  let sparkNext = 0
  let sparksAlive = 0
  const sparkGeo = track(new THREE.BufferGeometry())
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3).setUsage(THREE.DynamicDrawUsage))
  sparkGeo.setAttribute("color", new THREE.BufferAttribute(sparkCol, 3).setUsage(THREE.DynamicDrawUsage))
  const sparkMat = new THREE.PointsMaterial({ size: 0.11, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  const sparks = new THREE.Points(sparkGeo, sparkMat)
  sparks.frustumCulled = false
  sparks.visible = false
  root.add(sparks)
  const tipW = new THREE.Vector3()
  function emitSparks(at: THREE.Vector3, n: number, power: number) {
    for (let k = 0; k < n; k++) {
      const i = sparkNext
      sparkNext = (sparkNext + 1) % SPARK_N
      const j = i * 3
      sparkLife[i] = 0.5 + Math.random() * 0.9
      sparkPos[j] = at.x
      sparkPos[j + 1] = at.y
      sparkPos[j + 2] = at.z
      const a = Math.random() * Math.PI * 2
      const sp = (1.5 + Math.random() * 4.5) * power
      sparkVel[j] = Math.cos(a) * sp
      sparkVel[j + 1] = (1.5 + Math.random() * 4) * power
      sparkVel[j + 2] = Math.sin(a) * sp
    }
    sparksAlive = 2
  }
  function stepSparks(dt: number) {
    if (sparksAlive <= 0) return void (sparks.visible = false)
    sparksAlive -= dt
    sparks.visible = true
    for (let i = 0; i < SPARK_N; i++) {
      const j = i * 3
      if (sparkLife[i] <= 0) {
        sparkCol[j] = sparkCol[j + 1] = sparkCol[j + 2] = 0
        continue
      }
      sparksAlive = Math.max(sparksAlive, 0.1)
      sparkLife[i] -= dt
      sparkVel[j + 1] -= 9.8 * dt
      sparkPos[j] += sparkVel[j] * dt
      sparkPos[j + 1] += sparkVel[j + 1] * dt
      sparkPos[j + 2] += sparkVel[j + 2] * dt
      if (sparkPos[j + 1] < 0.03) {
        sparkPos[j + 1] = 0.03
        sparkVel[j + 1] *= -0.35
        sparkVel[j] *= 0.55
        sparkVel[j + 2] *= 0.55
      }
      const k = clamp(sparkLife[i] * 1.6)
      sparkCol[j] = 1.7 * k
      sparkCol[j + 1] = 1.1 * k * k
      sparkCol[j + 2] = 0.35 * k * k * k
    }
    sparkGeo.attributes.position.needsUpdate = true
    sparkGeo.attributes.color.needsUpdate = true
  }

  /* красная вспышка по краям экрана в момент аварии — три удара, затем гаснет */
  const alarm = document.createElement("div")
  alarm.className = "pointer-events-none absolute inset-0"
  alarm.style.opacity = "0"
  o.layer.append(alarm)
  let alarmAge = 99
  /* волна и пунктирное кольцо */
  const plane = track(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2))
  const wave = add(new THREE.Mesh(plane, mat(ringFrag, { uRadius: { value: 0.2 }, uWidth: { value: 0.012 }, uDash: { value: 0 }, uFill: { value: 0 } })))
  const ring = add(new THREE.Mesh(plane, mat(ringFrag, { uRadius: { value: 0.42 }, uWidth: { value: 0.025 }, uDash: { value: 1 }, uFill: { value: 0 } })))
  /* контуры (до двух сразу: деталь и изолятор) */
  const fences = [0, 1].map(() => {
    const m = add(new THREE.Mesh(new THREE.BufferGeometry(), mat(fenceFrag, { uDash: { value: 0 }, uHeight: { value: 2.6 } }, THREE.DoubleSide)), 12)
    return { m, key: "" }
  })
  const dome = add(new THREE.Mesh(track(new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2)), mat(domeFrag, {}, THREE.DoubleSide)), 13)
  const curtain = add(new THREE.Mesh(track(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0).rotateY(Math.PI / 2)), mat(curtainFrag, { uFlash: { value: 0 } }, THREE.DoubleSide)))
  const pathMesh = add(new THREE.Mesh(new THREE.BufferGeometry(), mat(pathFrag)), 9)
  let pathKey = ""
  const band = add(new THREE.Mesh(plane, mat(bandFrag)), 8)
  const scan = add(new THREE.Mesh(track(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0).rotateY(Math.PI / 2)), mat(scanFrag, {}, THREE.DoubleSide)))
  const dotMat = new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false })
  const dot = add(new THREE.Mesh(track(new THREE.SphereGeometry(0.13, 12, 8)), dotMat), 14)
  const routeMat = new THREE.MeshBasicMaterial({ color: LEVEL_GLOW.warn, toneMapped: false })
  let trail: THREE.InstancedMesh | undefined
  const basics = [poleMat, orbMat, dotMat, routeMat]

  /* HTML: знак над маяком и подписи */
  const sign = document.createElement("div")
  sign.className = SIGN_CLASS
  sign.style.visibility = "hidden"
  o.layer.append(sign)
  let signLevel: Level | null = null
  const chips = new Map<string, { el: HTMLDivElement; at: THREE.Vector3; text: string; level: Level | null | undefined; used: boolean }>()
  let signAt: THREE.Vector3 | null = null
  /** Одновременные события сценария: метка в цехе, данные для карточки; номер держится, пока событие открыто. */
  type Side = { data: SideEvent; since: number; at: THREE.Vector3; pin: HTMLDivElement; pinKey: string; used: boolean }
  const sides = new Map<string, Side>()
  let sideSeq = 1
  let sideSig = ""
  /** Какое событие развёрнуто в карточке: null — основное. К нему ведёт выноска, его таймер в [data-timer]. */
  let selected: string | null = null
  let signNumbered = false
  let card: HTMLElement | null = null
  let timerEl: HTMLElement | null = null
  let noteEl: HTMLElement | null = null
  let leaderEl: HTMLElement | null = null
  /** Карточка и шкала: доля текущего этапа в CSS-переменной --step-k (заливка этапа без перерисовки React). */
  let progressEls: HTMLElement[] = []
  let stepK = -1
  let cardObserver: ResizeObserver | null = null
  let cardSize = { width: 0, height: 0, legend: 0, timeline: 0 }
  let cardFrame: { w: number; h: number; x: number; y: number; off: boolean } | null = null

  /** Сторона карточки и её экранное место: держим между кадрами, чтобы при облёте камеры карточка не прыгала. */
  let cardSide: "right" | "left" | null = null
  let cardAt: { left: number; upper: number } | null = null
  function placeCard() {
    if (!card) return
    const frame = cardFrame
    const { width, height, legend, timeline } = cardSize
    card.style.visibility = frame && width && height ? "visible" : "hidden"
    if (!frame || !width || !height) {
      cardSide = null
      cardAt = null
      return
    }

    const { w, h, x, y } = frame
    const off = frame.off || x < 0 || x > w || y < 0 || y > h
    const margin = 12
    const top = margin
    const bottom = h - (timeline ? 2 * margin + timeline : margin)
    // в углу карточка не закрывает цех: нужна ширина под карточку и ещё хотя бы под половину кадра
    const fits = w >= 2 * width + 4 * margin && bottom - (legend ? 2 * margin + legend : top) >= height
    const placement = fits ? "overlay" : "below"
    if (card.dataset.placement !== placement) card.dataset.placement = placement

    if (!fits) {
      card.style.transform = ""
      if (leaderEl) leaderEl.hidden = true
      return
    }

    // Карточка стоит в верхнем правом углу сцены и не ездит за маяком: событие и люди вокруг него остаются открыты.
    // Если маяк сам ушёл под угол — карточка переходит в левый угол, под легенду (с запасом, чтобы не прыгать на границе).
    const rightLeft = w - width - margin
    const underRight = !off && x > rightLeft - 48 && y < top + height + 48
    const underLeft = !off && x < width + 2 * margin + 48 && y < (legend ? 2 * margin + legend : top) + height + 48
    if (!cardSide) cardSide = underRight ? "left" : "right"
    else if (cardSide === "right" && underRight && !underLeft) cardSide = "left"
    else if (cardSide === "left" && !underRight) cardSide = "right"
    const right = cardSide === "right"
    const targetLeft = right ? rightLeft : margin
    const targetUpper = right ? top : legend ? 2 * margin + legend : top
    // место меняется только при смене угла или размера сцены: ставим сразу, а смену угла сглаживает CSS-переход,
    // поэтому карточка не застревает на полпути, даже когда сцена на паузе и кадры не идут
    const moved = cardAt !== null && (cardAt.left !== targetLeft || cardAt.upper !== targetUpper)
    if (moved) card.style.transition = reducedMotion() ? "" : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)"
    cardAt = { left: targetLeft, upper: targetUpper }
    const left = Math.round(targetLeft)
    const upper = Math.round(targetUpper)
    card.style.transform = `translate(${left}px, ${upper}px)`

    if (leaderEl) {
      leaderEl.hidden = off
      if (!off) {
        // выноска — от маяка к ближайшей точке карточки
        const ex = clamp(x, left + 8, left + width - 8)
        const ey = clamp(y, upper + 8, upper + height - 8)
        const dx = ex - x
        const dy = ey - y
        leaderEl.style.width = `${Math.hypot(dx, dy)}px`
        leaderEl.style.transform = `translate(${x - left}px, ${y - upper}px) rotate(${Math.atan2(dy, dx)}rad)`
      }
    }
  }

  /* состояние проигрывания */
  let current: Scenario | null = null
  let real = 0
  let stepIndex = -1
  let waveAge = -1
  let gap = -1
  let loop = true
  let tour = true
  let rich = true
  let focused = false
  let seeked = false
  let recording = true
  let feedKey = 0
  let time = 0
  const holds = new Map<number, "freeze" | "jitter" | "test">()
  let laneOff = false
  let dimK = 0
  let lastId: string | null = null
  const signPos = new THREE.Vector3()

  const totalReal = (s: Scenario) => s.steps.reduce((a, x) => a + x.real, 0)

  function emit(c: Ctx | null) {
    if (!current || stepIndex < 0) return o.onState(null)
    const st = current.steps[stepIndex]
    if (!st.level) return o.onState(null)
    o.onState({
      id: current.id,
      title: current.title,
      place: current.place,
      level: st.level,
      status: st.status ?? LEVEL_NAME[st.level],
      note: typeof st.note === "function" ? (c ? st.note(c) : "") : (st.note ?? ""),
      steps: current.steps.flatMap(({ title, at, level }, index) => level ? [{ title, at, index }] : []),
      step: current.steps.filter((x, i) => x.level && i <= stepIndex).length - 1,
      timerLabel: current.timerLabel,
      replay: !recording,
      events: [...sides.values()].map((x) => x.data),
    })
  }

  function start(id: string | null, record = true) {
    if (current) clearScene()
    current = SCENARIOS.find((s) => s.id === id) ?? null
    real = 0
    stepIndex = -1
    gap = -1
    focused = false
    seeked = false
    recording = record
    o.onState(null)
  }

  function nextId() {
    const i = SCENARIOS.findIndex(s => s.id === (current?.id ?? lastId))
    return SCENARIOS[(i + 1) % SCENARIOS.length].id
  }

  function finish() {
    if (!current) return
    const s = current
    if (recording) {
      const last = s.steps[s.steps.length - 1]
      const now = new Date()
      o.onFeed({
        key: ++feedKey,
        id: s.id,
        title: s.title,
        place: s.place,
        level: s.level,
        summary: s.summary(clock(last.at - s.timerFrom)),
        time: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
      })
    }
    if (focused && tour) o.home()
    focused = false
    current = null
    stepIndex = -1
    clearScene()
    o.onState(null)
    gap = loop && recording ? 2.6 : -1
  }

  /** Всё прячется, роботы работают, AGV проезда едет. */
  function clearScene() {
    for (const m of root.children) m.visible = false
    used.clear()
    for (const ch of chips.values()) ch.el.remove()
    chips.clear()
    sign.style.visibility = "hidden"
    signAt = null
    for (const x of sides.values()) x.pin.remove()
    sides.clear()
    sideSeq = 1
    sideSig = ""
    selected = null
    for (const rb of shop.robots) {
      rb.hold = null
      rb.holdT = null
    }
    shop.statusFocus?.(false)
    for (const a of shop.actors.crew) a.show(false)
    for (const a of shop.actors.carts) a.show(false)
    shop.actors.laneAgv(true)
    shop.cargo.reset()
    sparksAlive = 0
    sparkLife.fill(0)
    alarmAge = 99
    alarm.style.opacity = "0"
    if (dimK) o.dim((dimK = 0))
    cardFrame = null
    placeCard()
  }

  const v3 = new THREE.Vector3()

  function ctxFor(s: number, k: number, clockNow: number, reduced: boolean): Ctx {
    return {
      s,
      k,
      t: time,
      entered: false,
      clock: clockNow,
      reduced,
      shop,
      beacon(at, level, withBeam = false) {
        const h = level === "crit" || level === "safety" ? 6.4 : level === "ok" ? 4.6 : 5
        beaconGroup.position.set(at[0], 0, at[1])
        pole.scale.y = h - 0.3
        orb.position.y = h
        const c = glow(level)
        poleMat.color.set(c)
        orbMat.color.set(c).multiplyScalar(1.25)
        pillar.scale.y = h
        ;(pillar.material as THREE.ShaderMaterial).uniforms.uColor.value.set(c)
        show(beaconGroup)
        baseRing.position.set(at[0], 0.04, at[1])
        ;(baseRing.material as THREE.ShaderMaterial).uniforms.uColor.value.set(c)
        ;(baseRing.material as THREE.ShaderMaterial).uniforms.uOpacity.value = 0.55 + 0.25 * Math.sin(time * 3)
        show(baseRing)
        signAt = signPos.set(at[0], h + 0.9, at[1])
        // при нескольких событиях у основного маяка номер 1 — как в строке карточки
        const numbered = sides.size > 0
        if (signLevel !== level || signNumbered !== numbered) {
          signLevel = level
          signNumbered = numbered
          sign.innerHTML = signSvg(level, 30) + (numbered ? pinNumber(1, level) : "")
          sign.className = `${SIGN_CLASS} ${LEVEL_TEXT[level]}`
        }
        if (withBeam) {
          beamPivot.position.set(at[0], h, at[1])
          beamPivot.rotation.y = reduced ? 0.6 : -time * 2.4
          ;(beam.material as THREE.ShaderMaterial).uniforms.uColor.value.set(c)
          show(beamPivot)
          sweep.position.set(at[0], 0.06, at[1])
          const su = (sweep.material as THREE.ShaderMaterial).uniforms
          su.uAngle.value = beamPivot.rotation.y
          su.uColor.value.set(c)
          show(sweep)
        }
      },
      wave(at, level) {
        if (waveAge < 0 || reduced) return
        const life = 1.9
        if (waveAge > life) return
        const f = waveAge / life
        wave.position.set(at[0], 0.05, at[1])
        wave.scale.setScalar(36)
        const u = (wave.material as THREE.ShaderMaterial).uniforms
        u.uRadius.value = 0.02 + f * 0.46
        u.uWidth.value = 0.006 + f * 0.012
        u.uOpacity.value = (1 - f) * (1 - f)
        u.uColor.value.set(glow(level))
        show(wave)
      },
      ring(at, r) {
        ring.position.set(at[0], 0.05, at[1])
        ring.scale.setScalar(r / 0.42)
        const u = (ring.material as THREE.ShaderMaterial).uniforms
        u.uColor.value.set(glow(null))
        u.uOpacity.value = 0.55 + 0.3 * Math.sin(time * 4)
        show(ring)
      },
      fence(r, level, f = {}) {
        const slot = fences.find((x) => !used.has(x.m))
        if (!slot) return
        const h = f.h ?? 2.6
        const key = `${r.x0},${r.z0},${r.x1},${r.z1},${h}`
        if (slot.key !== key) {
          slot.m.geometry.dispose()
          slot.m.geometry = wallsGeometry(r, h)
          slot.key = key
        }
        const m = slot.m.material as THREE.ShaderMaterial
        m.uniforms.uColor.value.set(glow(level))
        m.uniforms.uDash.value = f.dashed ? 1 : 0
        m.uniforms.uHeight.value = h
        m.uniforms.uOpacity.value = clamp(f.fade ?? 1) * (0.85 + 0.15 * Math.sin(time * 3.2))
        // контур сквозь ограждение и оборудование — только с постобработкой
        m.depthTest = !rich
        show(slot.m)
      },
      dome(at, r, grow, fade) {
        dome.position.set(at[0], 0, at[1])
        dome.scale.set(r, Math.max(0.001, r * 0.8 * grow), r)
        const m = dome.material as THREE.ShaderMaterial
        m.uniforms.uColor.value.set(LEVEL_GLOW.safety)
        m.uniforms.uOpacity.value = fade
        show(dome)
      },
      curtain(x, z0, z1, flash) {
        curtain.position.set(x, 0.05, (z0 + z1) / 2)
        curtain.scale.set(1, 2.3, Math.abs(z1 - z0))
        const m = curtain.material as THREE.ShaderMaterial
        m.uniforms.uFlash.value = flash
        m.uniforms.uColor.value.set(LEVEL_GLOW.safety)
        m.uniforms.uOpacity.value = 1
        show(curtain)
      },
      path(pts, level, fade = 1) {
        const key = pts.join(";")
        if (key !== pathKey) {
          pathMesh.geometry.dispose()
          pathMesh.geometry = stripGeometry(pts, 0.36)
          pathKey = key
        }
        pathMesh.position.y = 0.045
        const m = pathMesh.material as THREE.ShaderMaterial
        m.uniforms.uColor.value.set(glow(level))
        m.uniforms.uOpacity.value = fade * fadeIn(s, 0.5)
        show(pathMesh)
      },
      follow(x, z) {
        if (tour && !reduced) o.follow?.(x, z)
      },
      band(r, fade) {
        band.position.set((r.x0 + r.x1) / 2, 0.04, (r.z0 + r.z1) / 2)
        band.scale.set(r.x1 - r.x0, 1, r.z1 - r.z0)
        const m = band.material as THREE.ShaderMaterial
        m.uniforms.uColor.value.set(LEVEL_GLOW.crit)
        m.uniforms.uOpacity.value = fade
        show(band)
      },
      scan(r, kk) {
        scan.position.set(r.x0 + 0.1 + (r.x1 - r.x0 - 0.2) * (reduced ? 0.5 : kk), 0.75, (r.z0 + r.z1) / 2)
        scan.scale.set(1, 1.2, r.z1 - r.z0)
        const m = scan.material as THREE.ShaderMaterial
        m.uniforms.uColor.value.set(LEVEL_GLOW.warn)
        m.uniforms.uOpacity.value = Math.sin(clamp(kk) * Math.PI) * 0.9 + 0.1
        show(scan)
      },
      trialRoute() {
        if (!trail) {
          const points = shop.toolRoute(R_L2_1)
          trail = add(new THREE.InstancedMesh(track(new THREE.SphereGeometry(0.075, 8, 6)), routeMat, points.length), 14)
          trail.name = "R2-tool-route"
          const matrix = new THREE.Matrix4()
          points.forEach((p, i) => trail!.setMatrixAt(i, matrix.makeTranslation(p.x, p.y, p.z)))
          trail.instanceMatrix.needsUpdate = true
        }
        show(trail)
      },
      dot(x, y, z, level) {
        dot.position.set(x, y, z)
        dot.scale.setScalar(1 + 0.35 * Math.sin(time * 8))
        dotMat.color.set(glow(level)).multiplyScalar(1.4)
        show(dot)
      },
      chip(key, at, text, level) {
        let ch = chips.get(key)
        if (!ch) {
          const el = document.createElement("div")
          el.className = "pointer-events-none absolute top-0 left-0 will-change-transform"
          o.layer.append(el)
          ch = { el, at: new THREE.Vector3(), text: "", level: undefined, used: true }
          chips.set(key, ch)
        }
        ch.used = true
        ch.at.set(...at)
        if (ch.level !== level) {
          ch.level = level
          ch.el.className = `pointer-events-none absolute top-0 left-0 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap shadow-[0_4px_14px_rgb(0_0_0/0.5)] will-change-transform ${
            level ? LEVEL_CHIP[level] : "border-white/15 bg-neutral-950/80 text-white"
          }`
        }
        if (ch.text !== text) ch.el.textContent = ch.text = text
      },
      dim(kk) {
        dimK = rich ? clamp(kk) : 0
      },
      burst(robot, n, power = 1) {
        if (reduced) return
        shop.robots[robot]?.tip.getWorldPosition(tipW)
        emitSparks(tipW, n, power)
      },
      alarm() {
        if (!reduced && alarmAge > 2.2) alarmAge = 0
      },
      hold(robot, mode) {
        holds.set(robot, mode)
      },
      event(key, e) {
        let x = sides.get(key)
        if (!x) {
          const pin = document.createElement("div")
          o.layer.append(pin)
          x = { data: { key, n: ++sideSeq, title: "", place: "", level: e.level, status: "", note: "", timerLabel: "" }, since: e.since, at: new THREE.Vector3(), pin, pinKey: "", used: true }
          sides.set(key, x)
        }
        x.used = true
        x.since = e.since
        x.at.set(e.site[0], 3.1, e.site[1])
        x.data = { key, n: x.data.n, title: e.title, place: e.place, level: e.level, status: e.status, note: e.note, timerLabel: e.timerLabel }
        const pinKey = `${e.level}:${x.data.n}`
        if (x.pinKey !== pinKey) {
          x.pinKey = pinKey
          x.pin.className = `${PIN_CLASS} ${LEVEL_CHIP[e.level]}`
          x.pin.innerHTML = signSvg(e.level, 14) + `<span class="tabular-nums">${x.data.n}</span>`
        }
      },
      laneAgv(on) {
        laneOff = !on
      },
    }
  }

  /** Шаг сценария по прошедшему времени показа; k — доля шага. */
  function locate(s: Scenario, r: number) {
    let acc = 0
    for (let i = 0; i < s.steps.length; i++) {
      const st = s.steps[i]
      if (r < acc + st.real) return { i, s: r - acc, k: (r - acc) / st.real }
      acc += st.real
    }
    return null
  }

  return {
    /** Запустить сценарий по id (null — остановить и убрать всё). */
    play(id: string | null) {
      if (current && focused && tour && !id) o.home()
      start(id)
    },
    /** Повтор из ленты оставляет исходную запись со временем события. */
    replay(id: string) {
      start(id, false)
    },
    seek(id: string, index: number) {
      if (current?.id !== id || !current.steps[index]?.level) return false
      clearScene()
      real = current.steps.slice(0, index).reduce((sum, step) => sum + step.real, 0)
      stepIndex = -1
      seeked = true
      return true
    },
    /**
     * Развернуть в карточке одно из одновременных событий (null — основное): к нему ведёт выноска,
     * в карточке его таймер; камера подлетает к нему, если камера идёт за событиями.
     */
    select(key: string | null) {
      const x = key ? sides.get(key) : undefined
      const next = x ? key : null
      if (next === selected) return
      selected = next
      if (tour && current) {
        focused = true
        o.focus(x ? viewAt(x.at.x, x.at.z, 4, 0.85) : current.view)
      }
    },
    /** Следующий по списку. */
    next() {
      if (current && focused && tour) o.home()
      start(nextId())
    },
    loop(on: boolean) {
      loop = on
      if (!on && !current) gap = -1
    },
    tour(on: boolean) {
      tour = on
    },
    /** Есть ли что проигрывать (держит кадры). */
    get active() {
      return !!current || gap >= 0
    },
    get id() {
      return current?.id ?? null
    },
    /** Постобработка включена: контур сквозь стены и приглушение цеха. */
    rich(on: boolean) {
      rich = on
      if (!on && dimK) o.dim((dimK = 0))
    },
    /** Карточка события (HTML страницы): прилипает к верху маяка; [data-timer] и [data-note] обновляются здесь. */
    attachCard(el: HTMLElement | null, legend: HTMLElement | null, timeline: HTMLElement | null) {
      cardObserver?.disconnect()
      card = el
      timerEl = el?.querySelector<HTMLElement>("[data-timer]") ?? null
      noteEl = el?.querySelector<HTMLElement>("[data-note]") ?? null
      leaderEl = el?.querySelector<HTMLElement>("[data-leader]") ?? null
      progressEls = [el, timeline].filter((e): e is HTMLElement => !!e)
      stepK = -1
      if (!el) return
      // Размеры читаем при изменении разметки, а не каждый кадр при движении камеры.
      cardObserver = new ResizeObserver(() => {
        cardSize = { width: el.offsetWidth, height: el.offsetHeight, legend: legend?.offsetHeight ?? 0, timeline: timeline?.offsetHeight ?? 0 }
        placeCard()
      })
      cardObserver.observe(el)
      if (legend) cardObserver.observe(legend)
      if (timeline) cardObserver.observe(timeline)
    },
    update(dt: number, t: number, reduced: boolean) {
      time = t
      for (const m of materials) m.uniforms.uTime.value = reduced ? 0 : t
      if (!current) {
        if (gap >= 0) {
          gap -= dt
          if (gap < 0) {
            start(nextId())
          }
        }
        if (!current) return
      }
      const sc = current
      real += dt
      if (real >= totalReal(sc)) {
        lastId = sc.id
        return finish()
      }
      const pos = locate(sc, real)!
      const st = sc.steps[pos.i]
      const next = sc.steps[pos.i + 1]
      const clockNow = next ? st.at + (next.at - st.at) * pos.k : st.at
      const entered = pos.i !== stepIndex
      if (entered) {
        stepIndex = pos.i
        waveAge = 0
        if (tour && (!st.follow || reduced) && (seeked || st.view || (st.focus && !focused))) {
          focused = true
          o.focus(st.view ?? sc.view)
        }
      } else waveAge += dt
      seeked = false
      // объявляем кадр заново
      used.clear()
      holds.clear()
      laneOff = false
      for (const ch of chips.values()) ch.used = false
      for (const x of sides.values()) x.used = false
      signAt = null
      const c = ctxFor(pos.s, pos.k, clockNow, reduced)
      c.entered = entered
      const prevDim = dimK
      dimK = 0
      sc.run(c, pos.i)
      for (const m of root.children) if (!used.has(m)) m.visible = false
      for (const [key, ch] of chips)
        if (!ch.used) {
          ch.el.remove()
          chips.delete(key)
        }
      for (const [key, x] of sides)
        if (!x.used) {
          x.pin.remove()
          sides.delete(key)
          if (selected === key) selected = null
        }
      const sig = [...sides.values()].map((x) => `${x.data.key}:${x.data.level}:${x.data.status}:${x.data.note}`).join("|")
      const sidesChanged = sig !== sideSig
      sideSig = sig
      shop.robots.forEach((rb, i) => (rb.hold = holds.get(i) ?? null))
      // пока событие не закрыто, кольца статуса вне события приглушены: в кадре одна точка фокуса
      shop.statusFocus?.(!!st.level && st.level !== "ok")
      shop.actors.laneAgv(!laneOff)
      // авария и безопасность: в момент инцидента — вспышка по краям экрана
      if (entered && (st.level === "crit" || st.level === "safety") && st.focus) c.alarm()
      stepSparks(dt)
      alarmAge += dt
      const pulse = alarmAge < 2.2 ? Math.pow(Math.max(0, Math.sin((alarmAge / 2.2) * Math.PI * 3)), 1.5) * (1 - alarmAge / 2.2) : 0
      const glowCol = st.level === "safety" ? LEVEL_GLOW.safety : LEVEL_GLOW.crit
      if (pulse > 0.002) {
        alarm.style.boxShadow = `inset 0 0 160px 40px ${glowCol}`
        alarm.style.opacity = pulse.toFixed(3)
      } else if (alarm.style.opacity !== "0") alarm.style.opacity = "0"
      if (dimK !== prevDim) o.dim(dimK)
      if (entered || sidesChanged) emit(c)
      // таймер и строка карточки — без перерисовки React; развёрнуто другое событие — его таймер и строка
      const open = selected ? sides.get(selected) : undefined
      if (timerEl) {
        const txt = clock(Math.max(0, clockNow - (open ? open.since : sc.timerFrom)))
        if (timerEl.textContent !== txt) timerEl.textContent = txt
      }
      if (card && sides.size)
        for (const el of card.querySelectorAll<HTMLElement>("[data-side-timer]")) {
          const x = sides.get(el.dataset.sideTimer ?? "")
          const txt = clock(Math.max(0, clockNow - (x ? x.since : sc.timerFrom)))
          if (el.textContent !== txt) el.textContent = txt
        }
      const k = Math.round(pos.k * 200) / 200
      if (k !== stepK) {
        stepK = k
        for (const e of progressEls) e.style.setProperty("--step-k", String(k))
      }
      if (noteEl) {
        const txt = open ? open.data.note : typeof st.note === "function" ? st.note(c) : (st.note ?? "")
        if (noteEl.textContent !== txt) noteEl.textContent = txt
      }
    },
    /** HTML поверх сцены: знак маяка, подписи, карточка — в экранные координаты. */
    place(w: number, h: number) {
      const put = (el: HTMLElement, p: THREE.Vector3, dy: number) => {
        v3.copy(p).project(camera)
        const off = Math.abs(v3.z) > 1 || Math.abs(v3.x) > 1.05 || Math.abs(v3.y) > 1.05
        el.style.visibility = off ? "hidden" : "visible"
        const x = ((v3.x + 1) / 2) * w
        const y = ((1 - v3.y) / 2) * h
        el.style.transform = `translate(${x.toFixed(1)}px, ${(y + dy).toFixed(1)}px) translate(-50%, -100%)`
        return { x, y, off }
      }
      const main = signAt ? put(sign, signAt, 14) : null
      if (!main) sign.style.visibility = "hidden"
      for (const ch of chips.values()) put(ch.el, ch.at, 0)
      let anchor = main
      for (const [key, x] of sides) {
        const p = put(x.pin, x.at, 0)
        if (key === selected) anchor = p
      }
      cardFrame = anchor && current?.steps[stepIndex]?.level ? { w, h, ...anchor } : null
      placeCard()
    },
    dispose() {
      cardObserver?.disconnect()
      clearScene()
      sign.remove()
      alarm.remove()
      sparkMat.dispose()
      for (const m of materials) m.dispose()
      for (const m of basics) m.dispose()
      for (const g of geometries) g.dispose()
      for (const f of fences) f.m.geometry.dispose()
      pathMesh.geometry.dispose()
      trail?.dispose()
      o.scene.remove(root)
    },
  }
}
