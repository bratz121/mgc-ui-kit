/*
 * Станки и оснастка цеха — модели из простых деталей вместо «коробок» карты высот.
 *
 * Каждая модель собрана из двух общих форм (единичный куб и цилиндр), растянутых под деталь, и одного
 * материала Lambert с цветом детали. Поэтому весь парк — сотни станков и тысячи деталей — instancer.ts
 * сводит в два-три вызова отрисовки, а тени от него, как и от цеха, считаются один раз.
 *
 * Расстановка — по плану цеха (пиксели плана 1920×1080, как в agents.json): где на плане стоит станок,
 * там стоит модель. Карта высот под ними сплющивается в пол (scene.ts, flattenMachines).
 */
import * as THREE from "three"

import { MACHINE_INFO, type MachineType } from "./data"

export type { MachineType }

/** [вид, x, y (центр на плане), ширина, глубина, поворот в градусах]. Ширина — вдоль x плана при повороте 0. */
type Spot = [MachineType, number, number, number, number, number?]

const row = (type: MachineType, x0: number, x1: number, y: number, n: number, w: number, d: number, rot = 0): Spot[] =>
  Array.from({ length: n }, (_, i) => [type, n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1), y, w, d, rot] as Spot)
const col = (type: MachineType, x: number, y0: number, y1: number, n: number, w: number, d: number, rot = 0): Spot[] =>
  Array.from({ length: n }, (_, i) => [type, x, n === 1 ? (y0 + y1) / 2 : y0 + ((y1 - y0) * i) / (n - 1), w, d, rot] as Spot)

/* ── участок сборки: ячейки в жёлтой разметке, четыре ряда ── */
const ASSEMBLY: Spot[] = [
  ["robot", 719, 780, 60, 72],
  ["cnc", 784, 780, 40, 56, 90],
  ["robot", 861, 780, 82, 72],
  ["robot", 960, 780, 84, 72],
  ["robot", 1064, 780, 72, 72],
  ["robot", 1162, 780, 94, 72],
  ["robot", 1262, 780, 74, 72],
  ["press", 1334, 780, 40, 44],
  ["robot", 1418, 780, 96, 72],
  ["conveyor", 650, 790, 40, 12],
  ["cabinet", 640, 762, 12, 10],
  ["cabinet", 664, 762, 12, 10],

  ["lathe", 663, 868, 60, 34],
  ["cnc", 748, 868, 66, 40],
  ["injection", 852, 868, 92, 40],
  ["conveyor", 962, 860, 80, 14],
  ["bench", 945, 882, 30, 12],
  ["bench", 980, 882, 30, 12],
  ["cnc", 1062, 868, 60, 40],
  ["bench", 1145, 860, 52, 14],
  ["crates", 1145, 882, 26, 12],
  ["cnc", 1219, 868, 48, 40],

  ["robot", 663, 932, 64, 54],
  ["robot", 754, 932, 86, 54],
  ["robot", 843, 932, 64, 54],
  ["robot", 922, 932, 66, 54],
  ["cnc", 988, 932, 30, 46],
  ["robot", 1064, 932, 70, 54],
  ["lathe", 1145, 932, 62, 34],
  ["crates", 1213, 925, 18, 14],
  ["crates", 1232, 925, 18, 14],
  ["crates", 1222, 945, 18, 14],

  ["conveyor", 655, 990, 74, 14],
  ["cabinet", 700, 990, 12, 12],
  ["packer", 840, 990, 34, 28],
  ["cabinet", 876, 990, 14, 12],
  ["crates", 925, 990, 30, 14],
  ["cabinet", 980, 990, 14, 14],
  ["cabinet", 998, 990, 14, 14],
  ["crates", 1042, 990, 20, 20],
  ["crates", 1064, 990, 20, 20],
  ...row("press", 1100, 1236, 990, 6, 20, 28),
]

/* ── главный цех: платформа с ёмкостями, ряды станков, сборочная комната, конвейер, стеллажи ── */
const MAIN: Spot[] = [
  // платформа (сама — в scene: PLATFORM), ёмкости на ней
  ...row("drum", 690, 862, 222, 8, 16, 16),
  ...row("drum", 693, 803, 298, 6, 16, 16),
  ...row("drum", 785, 862, 397, 4, 16, 16),
  ["cabinet", 848, 322, 30, 12],

  // левый край: смесь станков
  ["cabinet", 493, 160, 14, 14],
  ["cabinet", 493, 180, 14, 14],
  ["cnc", 524, 155, 30, 26],
  ...col("cnc", 543, 185, 255, 3, 22, 18),
  ...col("lathe", 572, 170, 236, 2, 44, 20, 90),
  ["cnc", 601, 210, 26, 24],
  ["cabinet", 601, 240, 14, 12],
  ["cnc", 500, 250, 30, 26],

  // ряды тёмных термопластавтоматов
  ...row("molding", 555, 625, 313, 6, 11, 20),
  ...row("molding", 555, 625, 340, 6, 11, 20),

  // сборочная комната: три ряда столов лицом друг к другу
  ...[457, 517, 577].flatMap((x) => [
    ...col("bench", x - 9, 418, 560, 7, 16, 30, 90),
    ...col("bench", x + 9, 418, 560, 7, 16, 30, -90),
  ]),
  ...col("cabinet", 640, 405, 565, 6, 14, 14),
  ...row("cabinet", 545, 625, 388, 5, 14, 12),

  // правый край: поддоны, станки и П-образный конвейер
  ["cnc", 905, 97, 30, 28],
  ["injection", 890, 128, 40, 22],
  ["bench", 975, 90, 50, 14],
  ["cabinet", 847, 100, 12, 12],
  ["pallet", 962, 168, 40, 18],
  ["pallet", 962, 190, 40, 18],
  ["conveyor", 968, 270, 80, 12],
  ["cabinet", 985, 255, 14, 10],
  ["cabinet", 955, 255, 14, 10],
  ["conveyor", 968, 297, 70, 8],
  ["conveyor", 968, 360, 70, 8],
  ["conveyor", 935, 328, 60, 8, 90],
  ["conveyor", 1001, 328, 60, 8, 90],
  ...row("rack", 940, 1000, 475, 5, 70, 10, 90),

  // нижняя часть цеха
  ...row("molding", 690, 730, 512, 3, 12, 18),
  ...row("molding", 690, 730, 538, 3, 12, 18),
  ...row("molding", 826, 896, 547, 4, 13, 18),
  ...row("molding", 826, 896, 572, 4, 13, 18),
  ...row("molding", 722, 750, 432, 2, 14, 18),
  ["cnc", 780, 460, 26, 30],
  ["cnc", 832, 462, 24, 30],
  ["cnc", 875, 462, 26, 30],
  ["lathe", 792, 503, 40, 22],
  ["injection", 762, 535, 18, 50, 90],
]

/* ── склад: стеллаж, поддоны, упаковка ── */
const STORE: Spot[] = [
  ["rack", 1105, 294, 90, 22],
  ...col("pallet", 1032, 315, 358, 3, 22, 18),
  ...row("pallet", 1105, 1149, 361, 3, 20, 20),
  ...row("pallet", 1105, 1149, 384, 3, 20, 20),
  ...row("pallet", 1080, 1124, 508, 3, 20, 26),
  ...row("pallet", 1166, 1202, 508, 3, 17, 26),
  ["packer", 1187, 440, 40, 44],
  ["conveyor", 1147, 447, 70, 14, 90],
  ["cnc", 1032, 420, 26, 26],
  ["cabinet", 1032, 455, 16, 14],
]

export const MACHINE_SPOTS: Spot[] = [...ASSEMBLY, ...MAIN, ...STORE]

/** Платформа под ёмкостями: [x0, y0, x1, y1] на плане, высота PLATFORM_H. */
export const PLATFORM: [number, number, number, number][] = [
  [665, 200, 900, 315],
  [765, 315, 900, 415],
]
const PLATFORM_H = 7

/* ── детали ── */
const BOX = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0) // низ детали — на её y
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 18).translate(0, 0.5, 0)

const C = {
  body: "#dfe3e8",
  white: "#f1f2f4",
  blue: "#2c5eae",
  dark: "#30363d",
  graphite: "#454c55",
  glass: "#1c2733",
  steel: "#a5adb6",
  orange: "#e08a2c",
  yellow: "#e2bd2a",
  carton: "#c49860",
  carton2: "#b58753",
  wood: "#a98454",
  green: "#3e7b4f",
  red: "#c4463c",
  tote: "#2f6fc0",
} as const

const materials = new Map<string, THREE.MeshLambertMaterial>()
const mat = (c: string) => {
  let m = materials.get(c)
  if (!m) materials.set(c, (m = new THREE.MeshLambertMaterial({ color: c })))
  return m
}
const fract = (x: number) => x - Math.floor(x)
const hash = (n: number) => fract(Math.sin(n * 91.7 + 3.1) * 43758.5453)

type Part = (color: string, x: number, y: number, z: number, sx: number, sy: number, sz: number, rx?: number, rz?: number) => THREE.Mesh
function parts(g: THREE.Group) {
  const add = (geo: THREE.BufferGeometry) => (color: string, x: number, y: number, z: number, sx: number, sy: number, sz: number, rx = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat(color))
    m.position.set(x, y, z)
    m.scale.set(sx, sy, sz)
    m.rotation.set(rx, 0, rz)
    g.add(m)
    return m
  }
  return { box: add(BOX) as Part, cyl: add(CYL) as Part }
}

/** Модель в локальных координатах: x — ширина, z — глубина (лицом к +z), y — вверх. Возвращает высоту колонны. */
function model(type: MachineType, g: THREE.Group, w: number, d: number, seed: number): number {
  const { box, cyl } = parts(g)
  switch (type) {
    case "cnc": {
      const h = 22 + Math.min(10, w / 6)
      box(C.dark, 0, 0, 0, w, 3, d)
      box(C.body, 0, 3, -d * 0.08, w, h - 3, d * 0.84)
      box(C.blue, 0, 5, d * 0.34 + 0.4, w * 0.92, h * 0.6, 0.8)
      box(C.glass, -w * 0.12, h * 0.32, d * 0.34 + 0.9, w * 0.42, h * 0.3, 0.6)
      box(C.steel, 0, h, -d * 0.08, w * 0.86, 2, d * 0.7)
      box(C.dark, w / 2 - 2.5, h * 0.4, d * 0.34 + 2, 4, 9, 2.5)
      box(C.graphite, -w * 0.25, 0, -d / 2 + 1.5, w * 0.35, 6, 3)
      return h + 2
    }
    case "lathe": {
      const h = 20
      box(C.dark, 0, 0, 0, w, 4, d * 0.8)
      box(C.white, w * 0.06, 4, -d * 0.05, w * 0.78, h - 4, d * 0.7)
      box(C.blue, -w * 0.39, 0, -d * 0.05, w * 0.2, h + 2, d * 0.74)
      box(C.blue, w * 0.1, 7, d * 0.31, w * 0.42, h - 10, 0.8)
      box(C.glass, w * 0.1, 10, d * 0.31 + 0.5, w * 0.32, h - 15, 0.6)
      box(C.dark, w * 0.42, h * 0.45, d * 0.3, 4, 8, 3)
      return h + 2
    }
    case "robot": {
      // ограждение: жёлтые стойки и две перекладины по периметру, спереди проём
      const ph = 16
      const xs = [-w / 2, -w / 6, w / 6, w / 2]
      const zs = [-d / 2, 0, d / 2]
      for (const x of xs) for (const z of [-d / 2, d / 2]) box(C.yellow, x, 0, z, 1.2, ph, 1.2)
      for (const z of zs) for (const x of [-w / 2, w / 2]) box(C.yellow, x, 0, z, 1.2, ph, 1.2)
      for (const y of [6, 14]) {
        box(C.yellow, 0, y, -d / 2, w, 0.9, 0.5)
        box(C.yellow, -w / 2, y, 0, 0.5, 0.9, d)
        box(C.yellow, w / 2, y, 0, 0.5, 0.9, d)
        box(C.yellow, -w / 3, y, d / 2, w / 3, 0.9, 0.5)
        box(C.yellow, w / 3, y, d / 2, w / 3, 0.9, 0.5)
      }
      // стол-кондуктор с деталью и позиционер
      box(C.steel, w * 0.16, 0, d * 0.05, w * 0.32, 8, d * 0.34)
      box(C.graphite, w * 0.16, 8, d * 0.05, w * 0.26, 3, d * 0.2)
      cyl(C.graphite, w * 0.16, 11, d * 0.05, 6, 2, 6)
      // робот: основание, поворотная колонна, два плеча и горелка
      const rx = -w * 0.18
      const rz = -d * 0.12
      cyl(C.graphite, rx, 0, rz, 10, 2, 10)
      cyl(C.orange, rx, 2, rz, 7, 6, 7)
      box(C.orange, rx + 2, 7, rz, 3.2, 14, 3.2, 0, -0.45)
      box(C.orange, rx + 10, 18, rz, 13, 3, 3, 0, -0.15)
      box(C.dark, rx + 16, 13, rz, 1.4, 6, 1.4)
      if (w > 80) {
        const sx = w * 0.36
        cyl(C.graphite, sx, 0, rz, 9, 2, 9)
        cyl(C.orange, sx, 2, rz, 6, 6, 6)
        box(C.orange, sx - 2, 7, rz, 3, 13, 3, 0, 0.45)
        box(C.orange, sx - 9, 17, rz, 12, 2.8, 2.8, 0, 0.15)
      }
      // шкаф управления робота
      box(C.blue, w / 2 - 5, 0, -d / 2 + 4.5, 7, 17, 5)
      box(C.dark, w / 2 - 5, 9, -d / 2 + 7.1, 4, 4, 0.4)
      return ph + 2
    }
    case "press": {
      const h = Math.max(30, Math.min(42, w * 1.1))
      const dd = d * 0.7
      box(C.dark, 0, 0, 0, w * 0.9, 9, dd)
      box(C.blue, -w * 0.38, 0, 0, w * 0.2, h, dd)
      box(C.blue, w * 0.38, 0, 0, w * 0.2, h, dd)
      box(C.blue, 0, h - 8, 0, w, 8, dd)
      box(C.steel, 0, h - 17, 0, w * 0.54, 9, dd * 0.7)
      box(C.steel, 0, 9, 0, w * 0.54, 2, dd * 0.7)
      box(C.dark, w / 2 + 1.5, 10, d * 0.2, 3, 10, 4)
      box(C.yellow, 0, 0, d / 2 - 1, w * 0.9, 0.6, 2)
      return h
    }
    case "molding": {
      const h = 15
      box(C.graphite, 0, 0, 0, w, h, d)
      box(C.blue, 0, h, 0, w * 0.9, 1.5, d * 0.9)
      box(C.glass, 0, h * 0.4, d / 2 + 0.1, w * 0.6, h * 0.35, 0.5)
      cyl(C.steel, 0, h + 1.5, -d * 0.2, 4, 5, 4)
      return h + 6
    }
    case "injection": {
      const h = 13
      box(C.graphite, 0, 0, 0, w, 6, d * 0.7)
      box(C.blue, -w * 0.28, 6, 0, w * 0.4, h, d * 0.7)
      box(C.body, w * 0.2, 6, 0, w * 0.55, h - 5, d * 0.5)
      cyl(C.steel, w * 0.3, 6 + h - 5, 0, 5, 7, 5)
      box(C.dark, -w * 0.05, 4, d * 0.4, 5, 10, 2)
      return h + 6
    }
    case "packer": {
      const h = 24
      box(C.white, 0, 0, 0, w, h, d * 0.8)
      box(C.glass, 0, h * 0.35, d * 0.4 + 0.1, w * 0.7, h * 0.35, 0.5)
      box(C.blue, 0, h, 0, w, 2, d * 0.8)
      box(C.steel, -w / 2 - 4, 0, 0, 8, 8, d * 0.4)
      box(C.dark, -w / 2 - 4, 8, 0, 8, 0.6, d * 0.34)
      return h + 2
    }
    case "drum": {
      const r = w
      cyl(C.dark, 0, PLATFORM_H, 0, r * 1.1, 2, r * 1.1)
      cyl(C.white, 0, PLATFORM_H + 2, 0, r, 15, r)
      cyl(C.steel, 0, PLATFORM_H + 17, 0, r * 0.6, 3, r * 0.6)
      cyl(C.graphite, 0, PLATFORM_H + 20, 0, r * 0.2, 4, r * 0.2)
      return 0
    }
    case "rack": {
      // стеллаж вдоль ширины: стойки, полки, коробки на трёх уровнях
      const h = 36
      const bays = Math.max(1, Math.round(w / 22))
      const bw = w / bays
      for (let i = 0; i <= bays; i++) box(C.orange, -w / 2 + i * bw, 0, 0, 1.2, h, d)
      for (const y of [1, 12.5, 24]) {
        box(C.blue, 0, y, 0, w, 1, d)
        for (let i = 0; i < bays; i++) {
          const k = hash(seed * 7 + i * 3 + y)
          if (k < 0.15) continue
          const cw = bw * (0.6 + 0.3 * k)
          box(k > 0.55 ? C.carton : C.carton2, -w / 2 + (i + 0.5) * bw, y + 1, 0, cw, 6 + 3 * k, d * 0.8)
        }
      }
      box(C.blue, 0, h - 1, 0, w, 1, d)
      return 0
    }
    case "pallet": {
      box(C.wood, 0, 0, 0, w, 2.5, d)
      const nx = w > 26 ? 2 : 1
      const levels = 1 + Math.floor(hash(seed) * 3)
      const cw = w / nx
      for (let l = 0; l < levels; l++)
        for (let i = 0; i < nx; i++) {
          const k = hash(seed * 3 + l * 5 + i)
          box(k > 0.5 ? C.carton : C.carton2, -w / 2 + (i + 0.5) * cw, 2.5 + l * 8, 0, cw - 1.2, 7.6, d - 1.2)
        }
      return 0
    }
    case "bench": {
      // стол лицом к +z: столешница, ножки, экран с полкой, монитор и стул
      const h = 10
      box(C.steel, 0, h, 0, w, 1, d)
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(C.dark, (sx * (w - 2)) / 2, 0, (sz * (d - 2)) / 2, 1, h, 1)
      box(C.blue, 0, h + 1, -d / 2 + 0.5, w, 8, 0.8)
      box(C.graphite, w * 0.15, h + 1, -d * 0.15, 6, 4.5, 0.6)
      box(C.carton, -w * 0.25, h + 1, 0, 5, 3, 4)
      box(C.tote, 0, 0, d / 2 + 3, 5, 6, 5)
      return 0
    }
    case "conveyor": {
      const legs = Math.max(2, Math.round(w / 16))
      for (let i = 0; i < legs; i++) box(C.graphite, -w / 2 + 2 + (i * (w - 4)) / (legs - 1), 0, 0, 1.2, 7, d * 0.9)
      box(C.steel, 0, 7, 0, w, 1.6, d)
      box(C.dark, 0, 8.6, 0, w - 1, 0.4, d * 0.8)
      const n = Math.floor(w / 26)
      for (let i = 0; i < n; i++) box(C.carton, -w / 2 + (i + 0.5) * (w / n), 9, 0, Math.min(8, d * 0.7), 5, d * 0.6)
      return 0
    }
    case "cabinet": {
      const h = 20
      const color = [C.blue, C.body, C.graphite, C.green][Math.floor(hash(seed) * 4)]
      box(color, 0, 0, 0, w, h, d)
      box(C.dark, 0, 2, d / 2, 0.4, h - 4, 0.3)
      box(C.steel, 0, h, 0, w, 0.8, d)
      return 0
    }
    case "crates": {
      const nx = Math.max(1, Math.round(w / 10))
      const nz = Math.max(1, Math.round(d / 10))
      for (let i = 0; i < nx; i++)
        for (let j = 0; j < nz; j++) {
          const lv = 1 + Math.floor(hash(seed + i * 3 + j) * 3)
          const x = -w / 2 + (i + 0.5) * (w / nx)
          const z = -d / 2 + (j + 0.5) * (d / nz)
          for (let l = 0; l < lv; l++) box(hash(seed + i + l) > 0.3 ? C.tote : C.red, x, l * 5, z, w / nx - 1, 4.6, d / nz - 1)
        }
      return 0
    }
  }
}

export type Machine = {
  g: THREE.Group
  type: MachineType
  /** Сигнальная колонна: [x, y плана, высота]; null — у оснастки и тары её нет. */
  andon: [number, number, number] | null
  /** Радиус кольца выделения. */
  size: number
}

/** Все станки — в root (их рисует instancer). Плюс платформа под ёмкостями. */
export function buildMachines(root: THREE.Object3D): Machine[] {
  const out: Machine[] = []
  MACHINE_SPOTS.forEach(([type, x, y, w, d, rot = 0], n) => {
    const g = new THREE.Group()
    g.position.set(x - 960, 0, y - 540)
    g.rotation.y = THREE.MathUtils.degToRad(rot)
    g.userData = { kind: "machine", n }
    const h = model(type, g, w, d, n + 1)
    root.add(g)
    let andon: Machine["andon"] = null
    if (MACHINE_INFO[type].andon) {
      // колонна — в заднем правом углу станка (с учётом поворота)
      const c = new THREE.Vector3(w / 2 - 2, 0, -d / 2 + 2).applyAxisAngle(new THREE.Vector3(0, 1, 0), g.rotation.y)
      andon = [x + c.x, y + c.z, h]
    }
    out.push({ g, type, andon, size: Math.max(w, d) * 0.62 + 4 })
  })
  const p = new THREE.Group()
  const { box } = parts(p)
  for (const [x0, y0, x1, y1] of PLATFORM) box(C.graphite, (x0 + x1) / 2 - 960, 0, (y0 + y1) / 2 - 540, x1 - x0, PLATFORM_H, y1 - y0)
  // ограждение по краю платформы
  box(C.yellow, 782.5 - 960, PLATFORM_H, 200 - 540, 235, 4, 0.8)
  box(C.yellow, 665 - 960, PLATFORM_H, 257.5 - 540, 0.8, 4, 115)
  box(C.yellow, 900 - 960, PLATFORM_H, 307.5 - 540, 0.8, 4, 215)
  root.add(p)
  buildRoofs(root)
  root.updateMatrixWorld(true)
  return out
}

export function disposeMachines() {
  for (const m of materials.values()) m.dispose()
  materials.clear()
}

/*
 * Крыши: на текстуре решётки вытяжек и вентиляторы только нарисованы — сверху они плоские, как картинка.
 * Ставим на их место объёмные короба и вентиляторы, по краю — парапет, плюс кондиционеры на свободных местах.
 * Координаты — по плану (тёмные пятна на крышах plant_rgba.png).
 */
type Roof = { rect: [number, number, number, number]; h: number; vents: [number, number, number, number][]; fans: [number, number][]; units: [number, number, number, number][] }
const ROOFS: Roof[] = [
  { rect: [1012, 47, 1222, 272], h: 58, vents: [[1066, 84, 21, 14], [1068, 228, 21, 16]], fans: [[1177, 92], [1178, 213], [1049, 171]], units: [[1135, 140, 28, 14], [1135, 178, 28, 14]] },
  {
    rect: [400, 596, 1024, 706],
    h: 58,
    vents: [[478, 641, 16, 24], [630, 641, 16, 24], [798, 641, 16, 24], [951, 641, 16, 24]],
    fans: [[567, 618], [716, 619], [886, 619]],
    units: [[555, 672, 26, 14], [720, 672, 26, 14], [880, 672, 26, 14]],
  },
  { rect: [1078, 596, 1236, 704], h: 58, vents: [[1159, 642, 16, 26]], fans: [[1125, 620]], units: [[1110, 672, 24, 14]] },
  { rect: [500, 798, 600, 952], h: 46, vents: [[547, 829, 18, 16]], fans: [[536, 925]], units: [[552, 885, 22, 14]] },
]

export function buildRoofs(root: THREE.Object3D) {
  const g = new THREE.Group()
  const { box, cyl } = parts(g)
  const X = (x: number) => x - 960
  const Z = (y: number) => y - 540
  for (const { rect: [x0, y0, x1, y1], h, vents, fans, units } of ROOFS) {
    // парапет по краю крыши
    const t = 1.6
    box(C.body, X((x0 + x1) / 2), h, Z(y0 + 1), x1 - x0 - 2, 2.4, t)
    box(C.body, X((x0 + x1) / 2), h, Z(y1 - 1), x1 - x0 - 2, 2.4, t)
    box(C.body, X(x0 + 1), h, Z((y0 + y1) / 2), t, 2.4, y1 - y0 - 2)
    box(C.body, X(x1 - 1), h, Z((y0 + y1) / 2), t, 2.4, y1 - y0 - 2)
    // вытяжки: короб на основании, сверху ламели
    for (const [x, y, w, d] of vents) {
      const cx = X(x + w / 2)
      const cz = Z(y + d / 2)
      box(C.steel, cx, h, cz, w + 3, 2, d + 3)
      box("#8b929a", cx, h + 2, cz, w, 4, d)
      box(C.dark, cx, h + 6, cz, w - 2, 0.3, d - 2)
      const n = Math.max(3, Math.round(w / 3))
      for (let i = 0; i < n; i++) box(C.body, cx - w / 2 + 1.5 + (i * (w - 3)) / (n - 1), h + 6, cz, 0.7, 0.8, d - 2)
    }
    // крышные вентиляторы
    for (const [x, y] of fans) {
      cyl(C.steel, X(x), h, Z(y), 11, 3, 11)
      cyl("#7d848c", X(x), h + 3, Z(y), 9, 2, 9)
      cyl(C.dark, X(x), h + 5, Z(y), 5, 0.6, 5)
    }
    // кондиционеры: корпус и два вентилятора сверху
    for (const [x, y, w, d] of units) {
      box("#c7ccd2", X(x), h, Z(y), w, 9, d)
      box(C.dark, X(x), h + 2, Z(y) + d / 2, w * 0.8, 4, 0.3)
      for (const s of [-1, 1]) cyl(C.dark, X(x) + (s * w) / 4, h + 9, Z(y), d * 0.6, 0.6, d * 0.6)
    }
  }
  root.add(g)
}

/** Где на текстуре пола нарисованы машины, которых в сцене нет (стоянка погрузчика): [x0, y0, x1, y1] плана. */
export const FLOOR_PAINT: [number, number, number, number][] = [[908, 512, 982, 576]]
