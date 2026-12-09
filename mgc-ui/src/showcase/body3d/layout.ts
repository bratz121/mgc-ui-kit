/*
 * План цеха «Системы кузова» — снят с эталонной схемы (вид сверху): где стоят линии, роботы, кондукторы, места тары.
 * Пол (разметка) и сцена берут размеры отсюда, поэтому всегда совпадают. Метры; x — вдоль цеха слева направо,
 * z — от дальней стены (−36) к фронту (+34).
 *
 * Вдоль линии стоят неподвижные кондукторы (столы с прижимами). Робот обслуживает свою пару, а на линии 3 едет между ними на каретке.
 */

/** Зал: стены по x и z, высота до низа ферм. */
export const HALL = { x0: -60, x1: 60, z0: -36, z1: 34, h: 11 }

export type Rect = { x: number; z: number; w: number; d: number }

export type RailPlan = {
  halfGauge: number
  top: number
  deck: number
  stroke: number
  chain: { x: number; lowY: number; radius: number; anchor: number; length: number; pitch: number }
}

/** Линия: центральная дорожка, роботы и их кондукторы (по паре на робота), жёлтые ячейки с обеих сторон. */
export type LinePlan = {
  id: string
  /** Колонна кондукторов: x, их z, размер стола. */
  fixtureX: number
  fixtures: number[]
  fixtureSize: [number, number]
  /** Ячейки с кондукторами: от x0 до x1. */
  cageX: [number, number]
  /** Роботы: x и z на центральной дорожке. */
  robotX: number
  robots: number[]
  /** Пустые ячейки по другую сторону дорожки. */
  feed: { x: [number, number]; z: number[] } | null
  /** Сварочная ширма: прямое полотно поперёк головы линии, вплотную к раме. */
  screen: boolean
  /** Центральная дорожка: сплошная плита (line1) или рамка с перемычками. */
  spine: { x: [number, number]; z: [number, number]; solid: boolean; bars: number[] }
  rail?: RailPlan
  /** Конец ограждения у фронта линии. */
  end: number
  /**
   * Узел из четырёх кондукторов у фронта: последний робот линии (такой же, как остальные) стоит на месте в точке robot —
   * ближе к своей паре — и дотягивается до неё и до двух кондукторов сразу за концом дорожки (fixtures — их x, z;
   * size — стол, повёрнут поперёк линии).
   */
  hub?: { robot: [number, number]; fixtures: [number, number][]; size: [number, number] }
}

const pairs = (robots: number[], dz: number) => robots.flatMap((z) => [z - dz, z + dz])

const L1_ROBOTS = [-23.35, -12.75, -0.15]
const L2_ROBOTS = [-22.4, -12.6, -2.6, 7.2]
const L3_ROBOTS = [-27, -17.5, -8, 1.5, 11]

export const LINE1: LinePlan = {
  id: "line1",
  fixtureX: -46.4,
  fixtures: pairs(L1_ROBOTS, 2.4),
  fixtureSize: [2.2, 2.0],
  cageX: [-50.6, -45.3],
  robotX: -43.0,
  robots: L1_ROBOTS,
  feed: { x: [-38.4, -33.9], z: [-26, -21.2, -16.4, -11.6, -6.8, -2, 2.8] },
  screen: true,
  spine: { x: [-45.3, -38.4], z: [-29, 7.9], solid: true, bars: [] },
  end: 8.2,
}

export const LINE2: LinePlan = {
  id: "line2",
  fixtureX: -8.9,
  fixtures: pairs(L2_ROBOTS, 2.0),
  fixtureSize: [2.1, 1.9],
  cageX: [-13.1, -7.7],
  robotX: -5.4,
  robots: L2_ROBOTS,
  feed: { x: [-1.6, 1.2], z: [-25.6, -21.1, -16.6, -12.1, -7.6, -3.1, 1.4] },
  screen: true,
  spine: { x: [-7.6, -3.1], z: [-28.3, 9.0], solid: false, bars: [-17.5, -7.6, 2.3] },
  end: 16.2,
  // робот достаёт до ~3,2 м: отсюда до каждого из четырёх кондукторов достижимы 6–16 точек шва из 20
  hub: {
    robot: [-6.3, 7.4],
    fixtures: [
      [-6.8, 10.1],
      [-4.8, 10.1],
    ],
    size: [1.9, 1.7],
  },
}

export const LINE3: LinePlan = {
  id: "line3",
  fixtureX: 20.9,
  fixtures: pairs(L3_ROBOTS, 2.1),
  fixtureSize: [2.0, 1.9],
  cageX: [17.6, 22.0],
  robotX: 24.0,
  robots: L3_ROBOTS,
  feed: null,
  screen: false,
  spine: { x: [22.7, 28.7], z: [-31, 15.5], solid: false, bars: [-22.25, -12.75, -3.25, 6.25] },
  rail: {
    halfGauge: 0.55, top: 0.234, deck: 0.52, stroke: 1.45,
    chain: { x: 1.12, lowY: 0.175, radius: 0.175, anchor: 2.85, length: 6.0, pitch: 0.135 },
  },
  end: 15.8,
}

export const LINES = [LINE1, LINE2, LINE3]

/** Кондуктор 5 и обслуживающий его робот линии 3. */
export const WELD_INSPECTION = {
  fixture: 4,
  robot: 2,
  view: {
    position: [18.75, 4.7, -13.6] as [number, number, number],
    target: [22.0, 1.85, -9.25] as [number, number, number],
    fov: 46,
  },
}

/** Ячейки мелких узлов: робот слева, два кондуктора справа, красная рама. */
export const CELLS = {
  x: 46.2,
  z: [-21.45, -12.85, 1.4],
  size: [5.6, 6.0] as [number, number],
  robotX: 45.3,
  fixtureX: 47.8,
  fixtureDz: 1.45,
  fixtureSize: [1.6, 1.3] as [number, number],
  /** Стол между второй и третьей ячейкой. */
  table: { x: 46.7, z: -5.95, w: 5.9, d: 6.4 },
}

const column = (x: number, z0: number, step: number, n: number, w: number, d: number): Rect[] => Array.from({ length: n }, (_, i) => ({ x, z: z0 + i * step, w, d }))

/** Места тары (белые рамки на полу) — группами, чтобы сцена знала, что на них ставить. */
export const SPOTS = {
  line1Left: [...column(-55.6, -26, 3.2, 11, 2.4, 2.6), ...column(-52.6, -26, 3.2, 11, 2.4, 2.6)],
  line1Right: column(-31.2, -26, 3.2, 11, 2.2, 2.6),
  line2Left: [...column(-19.3, -24, 3.4, 11, 2.2, 2.2), ...column(-16.7, -24, 3.4, 11, 2.2, 2.2)],
  line2Right: [...column(4.5, -24, 3.4, 11, 2.2, 2.2), ...column(7.2, -24, 3.4, 11, 2.2, 2.2)],
  line3Left: column(14.6, -30, 2.6, 19, 2.0, 2.2),
  cellsRight: column(54.4, -25, 3.3, 11, 2.2, 2.6),
}

// Свободная размеченная позиция у R2 в обоих вариантах цеха (GLB и процедурном).
export const SUPPLY_SLOT = SPOTS.line1Right[5]

/** Зоны участков на полу. */
export const ZONES: { x0: number; z0: number; x1: number; z1: number; color: "yellow" | "white"; dash?: boolean }[] = [
  { x0: -58.2, z0: -28.6, x1: -28.6, z1: 15, color: "yellow" },
  { x0: -21.2, z0: -28.2, x1: 9.2, z1: 21.6, color: "white", dash: true },
  { x0: 13.2, z0: -32.2, x1: 34.6, z1: 20.4, color: "white", dash: true },
  { x0: 39.2, z0: -27, x1: 57.2, z1: 10, color: "white", dash: true },
]

/** Проезды: лента AGV вдоль фронта и петля вокруг линии 3. */
export const LANE = { z: [23.5, 26.5] as [number, number], loopX: [10.2, 36.2] as [number, number], loopZ: [-33.4, 21] as [number, number] }
