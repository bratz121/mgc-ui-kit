/*
 * Цех «Системы кузова»: зал, три линии сварки, ячейки мелких узлов и всё живое в нём. План — layout.ts (по эталонной схеме).
 * Линии не едут: вдоль каждой стоят кондукторы — столы с прижимами, на которых лежит свариваемый узел. Робот на центральной
 * дорожке поворачивается к кондуктору, проходит шов точками,
 * поворачивается ко второму; пока он у другого, прижимы открыты и оператор меняет узел.
 * Под каждым роботом — кольцо статуса: зелёное — работает, красное — простой (стоит по графику цеха или остановлен сценарием).
 * Неподвижное строится в statics, подвижное (роботы, узлы, прижимы, AGV, люди) — в dynamics; оба — «скелеты» для instancer.ts.
 */
import * as THREE from "three"

import { clamp, hash } from "@/showcase/plant3d/util"

import { HALL } from "./floor"
import type { Kit, V3 } from "./kit"
import { CELLS, LANE, LINE1, LINE2, LINE3, LINES, type LinePlan, type Rect, SPOTS, SUPPLY_SLOT, WELD_INSPECTION } from "./layout"
import { LEVEL_GLOW } from "./signs"

const ORANGE = "#ef6a12"
const YELLOW = "#f5c210"
const BLUE = "#1f56c0"
const DARK = "#3a3e44"
const RAW = "#a8b0b8"
const WHITE = "#e3e6e9"

const smooth = (x: number) => {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/* ───────────── робот ───────────── */

/** Поза: поворот колонны, плечо, локоть; z — где основание на рельсе (у робота без рельса — его место). */
type Pose = { yaw: number; a: number; e: number; z?: number }
export type Robot = {
  base: THREE.Group
  j1: THREE.Group
  j2: THREE.Group
  j3: THREE.Group
  j5: THREE.Group
  tip: THREE.Object3D
  flash: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>
  seed: number
  welding: boolean
  /** Где стоит и куда смотрит основание, масштаб (большие роботы линий — 1,3). */
  x: number
  z: number
  face: number
  scale: number
  /** Сценарий инцидента: freeze — замер, jitter — дёргается на месте, test — пробный цикл без сварки; null — работает. */
  hold: RobotHold
  holdT: number | null
  /** Простой вне сценария: робот стоит, кольцо красное. */
  down: boolean
}
export type RobotHold = null | "freeze" | "jitter" | "test"
const HOME: Pose = { yaw: 0, a: 0.05, e: 0.55 }
const GUN_TILT = -0.15
const GUN_COS = Math.cos(GUN_TILT)
const GUN_SIN = Math.sin(GUN_TILT)

/**
 * Шаблоны подвижного из Blender (узел kit в shop.glb): звенья робота — каждое в системе своего сустава, как группы ниже, —
 * и свариваемый узел 1×1 м (растягивается под кондуктор). Нет модели — всё собирается из примитивов kit.ts.
 */
export const WORKER_PARTS = ["hips", "torso", "thigh", "shank", "boot", "sleeve", "forearm", "head", "helmet"] as const
type WorkerPart = (typeof WORKER_PARTS)[number]
export type WorkerKit = Record<WorkerPart, THREE.Object3D>

export type ShopKit = {
  base: THREE.Object3D
  j1: THREE.Object3D
  j2: THREE.Object3D
  j3: THREE.Object3D
  j5: THREE.Object3D
  part: THREE.Object3D
  agvDrive?: THREE.Object3D
  agvBox?: THREE.Object3D
  agvPanelRack?: THREE.Object3D
  stockBox?: THREE.Object3D
  stockStamp?: THREE.Object3D
  clamp?: { body: THREE.Object3D; arm: THREE.Object3D }
  worker?: WorkerKit
}
let TPL: ShopKit | null = null

function robot(k: Kit, parent: THREE.Object3D, flashParent: THREE.Object3D, pos: V3, face: number, seed: number, scale = 1): Robot {
  const base = k.group(parent, pos, face)
  base.scale.setScalar(scale)
  const j1 = k.group(base, [0, 0.62, 0])
  const j2 = k.group(j1, [0.16, 0.56, 0])
  const j3 = k.group(j2, [0, 1.24, 0])
  const j5 = k.group(j3, [1.22, 0.1, 0])
  if (TPL) {
    const t = TPL
    for (const [g, from] of [
      [base, t.base],
      [j1, t.j1],
      [j2, t.j2],
      [j3, t.j3],
      [j5, t.j5],
    ] as const)
      g.add(from.clone())
  } else robotParts(k, base, j1, j2, j3, j5)
  const tip = new THREE.Object3D()
  tip.position.set(0.08, -0.68, 0)
  j5.add(tip)
  const flash = k.ball(flashParent, "add", "#ffe4b2", 0.16, [0, 0, 0]) as Robot["flash"]
  flash.visible = false
  return { base, j1, j2, j3, j5, tip, flash, seed, welding: false, x: pos[0], z: pos[2], face, scale, hold: null, holdT: null, down: false }
}

/** Робот из примитивов (запасной, когда нет модели из Blender). */
function robotParts(k: Kit, base: THREE.Group, j1: THREE.Group, j2: THREE.Group, j3: THREE.Group, j5: THREE.Group) {
  // постамент: плита с анкерами, «зебра» по краю, фланец
  k.rput(base, "paint", DARK, [1.05, 0.3, 1.05], [0, 0, 0])
  k.put(base, "hazard", "#ffffff", [1.08, 0.06, 1.08], [0, 0.3, 0])
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.cyl(base, "metal", "#9aa1a8", 0.04, 0.05, [sx * 0.42, 0.38, sz * 0.42], "y", true)
  k.cyl(base, "metal", "#55595e", 0.4, 0.08, [0, 0.4, 0])
  k.cone(base, "paint", ORANGE, 0.36, 0.2, [0, 0.52, 0])
  // поворотная колонна
  k.cyl(j1, "paint", ORANGE, 0.34, 0.14, [0, 0.07, 0])
  k.rput(j1, "paint", ORANGE, [0.62, 0.5, 0.58], [0.06, 0.08, 0])
  k.cyl(j1, "metal", "#3f4348", 0.13, 0.28, [-0.25, 0.4, 0.28], "z")
  k.cyl(j1, "metal", "#8d939a", 0.135, 0.04, [-0.25, 0.4, 0.43], "z")
  k.cyl(j1, "metal", "#3f4348", 0.11, 0.26, [-0.22, 0.24, -0.3], "z")
  // плечо: ступица, звено, мотор и пружинный балансир
  k.cyl(j2, "paint", ORANGE, 0.22, 0.6, [0, 0, 0], "z")
  k.cyl(j2, "metal", "#8d939a", 0.12, 0.62, [0, 0, 0], "z")
  k.rbox(j2, "paint", ORANGE, [0.3, 1.2, 0.3], [0, 0.62, 0.02])
  k.cyl(j2, "metal", "#3f4348", 0.14, 0.2, [0, 0, -0.38], "z")
  k.cyl(j2, "paint", "#d5d8db", 0.06, 0.75, [-0.22, 0.42, 0.22])
  k.capsule(j2, "rubber", "#141518", 0.05, 1.15, [-0.18, 0.62, -0.2])
  // предплечье: ступица локтя, кожух мотора-противовеса, звено, кабель
  k.cyl(j3, "paint", ORANGE, 0.19, 0.48, [0, 0, 0], "z")
  k.cyl(j3, "metal", "#8d939a", 0.1, 0.5, [0, 0, 0], "z")
  k.rbox(j3, "paint", ORANGE, [0.38, 0.32, 0.3], [0.12, 0.08, 0])
  k.cyl(j3, "paint", ORANGE, 0.12, 0.95, [0.72, 0.1, 0], "x")
  k.rbox(j3, "paint", DARK, [0.3, 0.3, 0.28], [-0.26, 0.06, 0])
  k.cyl(j3, "metal", "#3f4348", 0.1, 0.22, [-0.48, 0.06, 0], "x")
  k.capsule(j3, "rubber", "#141518", 0.045, 1.0, [0.55, 0.27, 0.06]).rotation.z = Math.PI / 2
  // кисть и сварочные клещи / горелка
  k.cyl(j5, "paint", ORANGE, 0.1, 0.24, [0, 0, 0], "z")
  k.cyl(j5, "metal", "#2b2d30", 0.06, 0.12, [0.06, -0.08, 0])
  k.rbox(j5, "metal", "#4a4e54", [0.18, 0.16, 0.14], [0.08, -0.2, 0])
  k.cyl(j5, "metal", "#2b2d30", 0.035, 0.34, [0.08, -0.42, 0])
  k.cyl(j5, "metal", "#c9a46a", 0.03, 0.08, [0.08, -0.62, 0])
}

function pose(rb: Robot, p: Pose) {
  rb.base.position.z = p.z ?? rb.z
  rb.j1.rotation.y = p.yaw
  rb.j2.rotation.z = -p.a
  rb.j3.rotation.z = p.e
  // кисть держит горелку почти вертикально, с лёгким наклоном
  rb.j5.rotation.z = p.a - p.e + GUN_TILT
}

/* ───────────── оснастка и тара ───────────── */

function fence(k: Kit, p: THREE.Object3D, a: [number, number], b: [number, number], h = 2.2) {
  const dx = b[0] - a[0]
  const dz = b[1] - a[1]
  const len = Math.hypot(dx, dz)
  const n = Math.max(1, Math.round(len / 1.4))
  const rot = -Math.atan2(dz, dx)
  for (let i = 0; i <= n; i++) {
    const x = a[0] + (dx * i) / n
    const z = a[1] + (dz * i) / n
    k.put(p, "paint", YELLOW, [0.07, h, 0.07], [x, 0, z])
    k.put(p, "paint", YELLOW, [0.16, 0.02, 0.16], [x, 0, z])
  }
  const mx = (a[0] + b[0]) / 2
  const mz = (a[1] + b[1]) / 2
  k.box(p, "paint", YELLOW, [len, 0.05, 0.05], [mx, h - 0.03, mz], rot)
  k.box(p, "paint", YELLOW, [len, 0.04, 0.04], [mx, 0.18, mz], rot)
  k.panel(p, "wire", "#3c4146", len, h - 0.3, [mx, (h + 0.1) / 2 + 0.05, mz], rot)
}


function wireBox(k: Kit, p: THREE.Object3D, x: number, y: number, z: number, frame: string, mesh: string, w = 1.2, d = 1.0, h = 0.95, load: string | null = "#8e959c", rot = 0) {
  const g = k.group(p, [x, y, z], rot)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.put(g, "paint", frame, [0.06, h, 0.06], [(sx * w) / 2, 0, (sz * d) / 2])
  k.put(g, "paint", frame, [w, 0.08, d], [0, 0, 0])
  for (const yy of [h - 0.04]) {
    k.box(g, "paint", frame, [w, 0.04, 0.04], [0, yy, d / 2])
    k.box(g, "paint", frame, [w, 0.04, 0.04], [0, yy, -d / 2])
    k.box(g, "paint", frame, [0.04, 0.04, d], [w / 2, yy, 0])
    k.box(g, "paint", frame, [0.04, 0.04, d], [-w / 2, yy, 0])
  }
  k.panel(g, "wire", mesh, w, h - 0.1, [0, h / 2 + 0.04, d / 2])
  k.panel(g, "wire", mesh, w, h - 0.1, [0, h / 2 + 0.04, -d / 2])
  k.panel(g, "wire", mesh, d, h - 0.1, [w / 2, h / 2 + 0.04, 0], Math.PI / 2)
  k.panel(g, "wire", mesh, d, h - 0.1, [-w / 2, h / 2 + 0.04, 0], Math.PI / 2)
  // детали внутри: штабель штамповок
  if (load) for (let i = 0; i < 4; i++) k.put(g, "metal", load, [w * 0.8, 0.12, d * 0.75], [0, 0.1 + i * 0.16, 0], (i % 2) * 0.04)
  return g
}


function pallet(k: Kit, p: THREE.Object3D, x: number, z: number, load: "sheets" | "boxes" | "none" = "sheets", rot = 0) {
  const g = k.group(p, [x, 0, z], rot)
  for (const sz of [-0.33, 0, 0.33]) k.put(g, "matte", "#9b7b52", [1.2, 0.1, 0.12], [0, 0, sz])
  for (let i = 0; i < 5; i++) k.put(g, "matte", "#b28f62", [0.14, 0.03, 0.8], [-0.5 + i * 0.25, 0.1, 0])
  if (load === "sheets") for (let i = 0; i < 6; i++) k.put(g, "metal", i % 2 ? "#a9b0b7" : "#9ba3ab", [1.1, 0.06, 0.74], [0, 0.13 + i * 0.065, 0])
  if (load === "boxes") {
    k.put(g, "matte", "#c7a77a", [1.1, 0.55, 0.74], [0, 0.13, 0])
    k.put(g, "matte", "#bf9d6f", [0.7, 0.4, 0.6], [0.1, 0.68, 0])
  }
}

function cabinet(k: Kit, p: THREE.Object3D, x: number, z: number, color: string, rot = 0, w = 0.8, h = 2.0) {
  const g = k.group(p, [x, 0, z], rot)
  k.put(g, "paint", DARK, [w + 0.04, 0.1, 0.54], [0, 0, 0])
  k.put(g, "paint", color, [w, h, 0.5], [0, 0.1, 0])
  k.put(g, "paint", "#2b2e33", [0.01, h - 0.2, 0.02], [0, 0.2, 0.26])
  k.box(g, "glow", "#48d06a", [0.05, 0.05, 0.02], [-w / 4, h - 0.2, 0.26])
  k.box(g, "glow", "#ffb21a", [0.05, 0.05, 0.02], [-w / 4 + 0.1, h - 0.2, 0.26])
  k.box(g, "paint", "#2a2d31", [0.22, 0.16, 0.02], [w / 4, h - 0.35, 0.26])
  k.put(g, "metal", "#9aa1a8", [0.5, 0.12, 0.4], [0, h + 0.1, 0])
}


/* ───────────── зал ───────────── */

function hall(k: Kit, p: THREE.Object3D) {
  const { x0, x1, z0, z1, h } = HALL
  const bay = 10
  // дальняя стена: пролёты профлиста между колоннами, цоколь, окна-ленты
  for (let x = x0; x < x1; x += bay) {
    const cx = x + bay / 2
    k.put(p, "clad", "#c3c7cb", [bay, h - 1.4, 0.2], [cx, 1.4, z0])
    k.put(p, "paint", "#7d8389", [bay, 1.4, 0.24], [cx, 0, z0])
    k.put(p, "glow", "#9fb4c8", [bay - 1.4, 0.9, 0.05], [cx, h - 2.6, z0 + 0.13])
    k.put(p, "paint", "#5c6268", [bay - 1.4, 0.08, 0.1], [cx, h - 1.7, z0 + 0.14])
  }
  for (const side of [-1, 1]) {
    const x = side < 0 ? x0 : x1
    for (let z = z0; z < z1; z += bay) {
      const cz = Math.min(z + bay / 2, z1 - 0.01)
      const len = Math.min(bay, z1 - z)
      k.put(p, "clad", "#bfc3c7", [0.2, h - 1.4, len], [x, 1.4, z + len / 2])
      k.put(p, "paint", "#7d8389", [0.24, 1.4, len], [x, 0, z + len / 2])
      k.put(p, "glow", "#9fb4c8", [0.05, 0.9, len - 1.4], [x - side * 0.13, h - 2.6, cz])
    }
  }
  // ворота в правой стене и электрощиты, гидранты
  k.put(p, "door", "#d5d8dc", [0.12, 4.6, 5], [x1 - 0.16, 0, 8])
  k.put(p, "hazard", "#ffffff", [0.14, 4.8, 0.3], [x1 - 0.18, 0, 5.35])
  k.put(p, "hazard", "#ffffff", [0.14, 4.8, 0.3], [x1 - 0.18, 0, 10.65])
  k.put(p, "door", "#d5d8dc", [0.12, 4.6, 5], [x0 + 0.16, 0, -14])
  for (const x of [-47, -21, 8, 33]) {
    k.put(p, "paint", "#d9dcdf", [1.2, 1.4, 0.35], [x, 1.2, z0 + 0.25])
    k.put(p, "paint", "#bfc3c7", [0.8, 1.0, 0.3], [x + 1.6, 1.4, z0 + 0.22])
  }
  for (const x of [-27, 14, 46]) {
    k.put(p, "paint", "#b8261e", [0.6, 0.8, 0.25], [x, 1.1, z0 + 0.22])
    k.put(p, "paint", "#c22a20", [0.18, 0.5, 0.18], [x + 0.6, 0, z0 + 0.3])
  }
  // колонны с «зеброй», подкрановая балка и светильники
  const col = (x: number, z: number) => {
    k.put(p, "paint", "#7c8288", [0.5, h, 0.5], [x, 0, z])
    k.put(p, "hazard", "#ffffff", [0.56, 1.5, 0.56], [x, 0, z])
  }
  for (let x = x0; x <= x1; x += bay) col(x, z0 + 0.4)
  for (let z = z0 + bay; z < z1; z += bay) {
    col(x0 + 0.4, z)
    col(x1 - 0.4, z)
  }
  k.put(p, "paint", "#646a70", [x1 - x0, 0.7, 0.5], [0, h - 1.2, z0 + 0.6])
  k.put(p, "paint", "#646a70", [0.5, 0.7, z1 - z0], [x0 + 0.6, h - 1.2, (z0 + z1) / 2])
  k.put(p, "paint", "#646a70", [0.5, 0.7, z1 - z0], [x1 - 0.6, h - 1.2, (z0 + z1) / 2])
  for (let x = x0 + bay / 2; x < x1; x += bay) {
    k.put(p, "paint", "#4a4f55", [1.3, 0.2, 0.5], [x, h - 1.55, z0 + 1.2])
    k.box(p, "glow", "#fff6e2", [1.1, 0.04, 0.36], [x, h - 1.57, z0 + 1.2]).name = "lamp_wall"
  }
  for (let z = z0 + bay / 2; z < z1; z += bay)
    for (const x of [x0 + 1.2, x1 - 1.2]) {
      k.put(p, "paint", "#4a4f55", [0.5, 0.2, 1.3], [x, h - 1.55, z])
      k.box(p, "glow", "#fff6e2", [0.36, 0.04, 1.1], [x, h - 1.57, z]).name = "lamp_wall"
    }
  // кабельный лоток и трубы вдоль дальней стены
  k.put(p, "metal", "#9aa1a8", [x1 - x0 - 2, 0.12, 0.5], [0, 5.2, z0 + 0.9])
  k.cyl(p, "paint", "#3e6fae", 0.12, x1 - x0 - 2, [0, 6.0, z0 + 0.55], "x", true)
  k.cyl(p, "paint", "#c9ced3", 0.09, x1 - x0 - 2, [0, 6.35, z0 + 0.55], "x", true)
}

/**
 * Передняя стена и перекрытие. Стена — над цоколем (цоколь стоит всегда): её прячут, когда камера перед цехом,
 * иначе она закрыла бы всё. Фермы с фонарями — когда камера внутри, под крышей; сверху они мешали бы смотреть.
 */
export function buildEnvelope(k: Kit, statics: THREE.Object3D, front: THREE.Object3D, roof: THREE.Object3D) {
  const { x0, x1, z1, h } = HALL
  const bay = 10
  for (let x = x0; x < x1; x += bay) {
    const cx = x + bay / 2
    k.put(statics, "paint", "#7d8389", [bay, 1.4, 0.24], [cx, 0, z1])
    k.put(statics, "hazard", "#ffffff", [0.56, 1.5, 0.56], [x, 0, z1 - 0.4])
    k.put(front, "clad", "#c3c7cb", [bay, h - 1.4, 0.2], [cx, 1.4, z1])
    k.put(front, "glow", "#9fb4c8", [bay - 1.4, 0.9, 0.05], [cx, h - 2.6, z1 - 0.13])
    k.put(front, "paint", "#7c8288", [0.5, h - 1.5, 0.5], [x, 1.5, z1 - 0.4])
  }
  k.put(front, "paint", "#646a70", [x1 - x0, 0.7, 0.5], [0, h - 1.2, z1 - 0.6])
  for (const x of [-30, 20]) {
    k.put(front, "door", "#d5d8dc", [6, 5.2, 0.14], [x, 1.4, z1 - 0.16])
    k.put(front, "hazard", "#ffffff", [0.3, 5.4, 0.16], [x - 3.15, 1.4, z1 - 0.2])
    k.put(front, "hazard", "#ffffff", [0.3, 5.4, 0.16], [x + 3.15, 1.4, z1 - 0.2])
  }
  // фермы поперёк цеха: пояса, стойки, раскосы; прогоны вдоль; световые фонари
  const roofY = h + 2.47
  const roofDepth = z1 - HALL.z0
  const roofCenter = (HALL.z0 + z1) / 2
  k.put(roof, "clad", "#555d66", [x1 - x0, .13, roofDepth], [0, roofY, roofCenter])
  for (const z of [HALL.z0, z1]) k.put(roof, "clad", "#687079", [x1 - x0, roofY - h + .04, .16], [0, h - .02, z])
  for (const x of [x0, x1]) k.put(roof, "clad", "#687079", [.16, roofY - h + .04, roofDepth], [x, h - .02, roofCenter])
  for (let z = HALL.z0 + bay; z < z1; z += bay) {
    k.put(roof, "paint", "#6c7279", [x1 - x0, 0.22, 0.22], [0, h + 0.1, z])
    k.put(roof, "paint", "#6c7279", [x1 - x0, 0.22, 0.22], [0, h + 1.9, z])
    for (let x = x0; x < x1; x += 2.5) {
      k.put(roof, "paint", "#7a8087", [0.1, 1.8, 0.1], [x, h + 0.2, z])
      k.beam(roof, "paint", "#7a8087", [x, h + 0.2, z], [x + 2.5, h + 1.9, z], 0.09)
    }
  }
  for (let x = x0 + 5; x < x1; x += 10) k.put(roof, "paint", "#5f656b", [0.18, 0.25, HALL.z1 - HALL.z0], [x, h + 2.1, (HALL.z0 + z1) / 2])
  for (let x = x0 + 15; x < x1; x += 30)
    for (let z = HALL.z0 + 5; z < z1; z += 10) k.put(roof, "glow", "#cfe0f0", [4, 0.05, 2.4], [x, h + 2.4, z])
  // подвесные светильники над линиями
  for (const x of [LINE1.robotX, LINE2.robotX, LINE3.robotX, CELLS.x])
    for (let z = -26; z <= 18; z += 7) {
      k.cyl(roof, "metal", "#2d3034", 0.015, 2.0, [x, h - 0.2, z], "y", true)
      k.cone(roof, "paint", "#3a3e44", 0.38, 0.28, [x, h - 1.3, z])
      k.cyl(roof, "glow", "#fff3dc", 0.3, 0.02, [x, h - 1.45, z]).name = "lamp_bay"
    }
}

/* ───────────── кондуктор, ячейка, ширма ───────────── */

/** Цикл робота: отрезки между позами (суставы — плавно), на сварке — искры. */
type Seg = { t0: number; t1: number; a: Pose; b: Pose; weld: boolean }
type Plan = { segs: Seg[]; T: number; offset: number }

/** Кондуктор: стол, штыри, свариваемый узел и четыре прижима. */
type Fixture = {
  x: number
  z: number
  rot: number
  w: number
  d: number
  part: THREE.Group
  clamps: THREE.Group[]
  /** Чей робот его варит и когда (окно в цикле робота); без робота — варят вручную по своему циклу. */
  plan: Plan | null
  busy: [number, number]
  offset: number
  /** Штампованный лист линии 3 (welding.py): шов — по плоским поясам между рёбрами. */
  stamped: boolean
}

const PART_Y = 1.04

function fixture(k: Kit, st: THREE.Object3D, dyn: THREE.Object3D, x: number, z: number, [w, d]: [number, number], rot = 0, offset = 0, detailed = false): Fixture {
  const g = k.group(st, [x, 0, z], rot)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.put(g, "paint", "#3d4248", [0.12, 0.8, 0.12], [sx * (w / 2 - 0.12), 0, sz * (d / 2 - 0.12)])
  for (const sz of [-1, 1]) k.put(g, "paint", "#3d4248", [w - 0.24, 0.08, 0.08], [0, 0.2, sz * (d / 2 - 0.12)])
  k.put(g, "metal", "#6d747b", [w, 0.1, d], [0, 0.8, 0])
  for (const [sx, sz] of [[-0.3, -0.3], [0.3, 0.3]]) k.put(g, "metal", "#c7a352", [0.07, 0.16, 0.07], [sx * w, 0.9, sz * d])
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.put(g, "metal", "#8a9198", [0.16, 0.1, 0.16], [sx * w * 0.28, 0.9, sz * d * 0.28])
  // узел: из Blender или из примитивов
  const part = k.group(dyn, [x, 0, z], rot)
  const pw = w * 0.74
  const pd = d * 0.7
  if (TPL) {
    const p = TPL.part.clone()
    p.scale.set(pw, 1, pd)
    part.add(p)
  } else partParts(k, part, pw, pd)
  // прижимы: стойка на столе, рычаг смотрит в центр и откидывается вверх
  const rig = k.group(dyn, [x, 0, z], rot)
  const clampKit = TPL?.clamp
  const clamps: THREE.Group[] = []
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const px = sx * (w / 2 - 0.16)
    const pz = sz * (d / 2 - 0.16)
    const yawG = k.group(rig, [px, 1.27, pz], Math.atan2(pz, -px))
    const arm = k.group(yawG, [0, 0, 0])
    if (clampKit) {
      yawG.add(clampKit.body.clone())
      arm.add(clampKit.arm.clone())
    } else {
      k.put(g, "paint", "#1f5fa6", [0.12, 0.36, 0.12], [px, 0.9, pz])
      k.box(arm, "paint", "#1f5fa6", [0.42, 0.07, 0.09], [0.2, 0, 0])
      k.box(arm, "metal", "#c7a352", [0.06, 0.12, 0.06], [0.38, -0.07, 0])
      if (detailed) {
        k.rbox(yawG, "paint", "#245a81", [0.18, 0.20, 0.16], [-0.08, -0.14, 0])
        k.cyl(arm, "metal", "#a3afb7", 0.056, 0.14, [0.015, 0, 0], "z", true)
        k.beam(arm, "metal", "#b8c5cb", [0.22, -.04, 0], [.36, -.16, 0], 0.048)
        k.box(arm, "matte", "#454c52", [0.10, .032, .10], [.38, -.188, 0])
      }
    }
    clamps.push(arm)
  }
  return { x, z, rot, w, d, part, clamps, plan: null, busy: [0, 0], offset, stamped: detailed }
}

/** Узел из примитивов: лист, рёбра по краю, раскосы крест-накрест. */
function partParts(k: Kit, part: THREE.Group, pw: number, pd: number) {
  k.put(part, "metal", RAW, [pw, 0.04, pd], [0, 0.98, 0])
  for (const sz of [-1, 1]) k.put(part, "metal", "#9aa3ac", [pw, 0.07, 0.08], [0, 0.98, (sz * pd) / 2])
  for (const sx of [-1, 1]) k.put(part, "metal", "#9aa3ac", [0.08, 0.07, pd], [(sx * pw) / 2, 0.98, 0])
  k.beam(part, "metal", "#8d969f", [-pw / 2 + 0.06, PART_Y, -pd / 2 + 0.06], [pw / 2 - 0.06, PART_Y, pd / 2 - 0.06], 0.07)
  k.beam(part, "metal", "#8d969f", [-pw / 2 + 0.06, PART_Y, pd / 2 - 0.06], [pw / 2 - 0.06, PART_Y, -pd / 2 + 0.06], 0.07)
}

/** Точки шва в мире. На линии 3 — плоские пояса штамповки между рёбрами и окнами (welding.py). */
function seamPoints(f: Fixture, stamped: boolean) {
  const c = Math.cos(f.rot)
  const s = Math.sin(f.rot)
  const pts: THREE.Vector3[] = []
  const rows = stamped ? [-0.25, -0.075, 0.075, 0.25] : [-0.4, -0.13, 0.13, 0.4]
  const columns = stamped ? [-0.3, -0.15, 0, 0.15, 0.3, 0.405] : [-0.42, -0.21, 0, 0.21, 0.42]
  const y = stamped ? 0.998 : PART_Y + 0.012
  for (const u of columns)
    for (const v of rows) {
      const lx = u * f.w * 0.74
      const lz = v * f.d * 0.7
      pts.push(new THREE.Vector3(f.x + lx * c + lz * s, y, f.z - lx * s + lz * c))
    }
  return pts
}

/** Ячейка: жёлтая рама, сетка по торцам и снаружи (к дорожке открыта). */
function cage(k: Kit, st: THREE.Object3D, x0: number, x1: number, zc: number, d: number, toward: 1 | -1) {
  const h = 2.1
  const z0 = zc - d / 2
  const z1 = zc + d / 2
  const cx = (x0 + x1) / 2
  for (const x of [x0, x1]) for (const z of [z0, z1]) k.put(st, "paint", YELLOW, [0.08, h, 0.08], [x, 0, z])
  for (const z of [z0, z1]) {
    k.box(st, "paint", YELLOW, [x1 - x0, 0.06, 0.06], [cx, h, z])
    k.box(st, "paint", YELLOW, [x1 - x0, 0.05, 0.05], [cx, 0.2, z])
    k.panel(st, "wire", "#6f9fa8", x1 - x0, h - 0.35, [cx, h / 2 + 0.1, z])
  }
  const outer = toward > 0 ? x0 : x1
  const inner = toward > 0 ? x1 : x0
  k.box(st, "paint", YELLOW, [0.06, 0.06, d], [outer, h, zc])
  k.box(st, "paint", YELLOW, [0.06, 0.06, d], [inner, h, zc])
  k.panel(st, "wire", "#6f9fa8", d, h - 0.35, [outer, h / 2 + 0.1, zc], Math.PI / 2)
}

/** Сварочная ширма: одно прямое высокое полотно поперёк головы линии — стойки, зелёные шторки, верхняя штанга. */
function screen(k: Kit, p: THREE.Object3D, x0: number, x1: number, z: number, h = 4.6) {
  const len = x1 - x0
  const n = Math.max(1, Math.round(len / 2))
  const step = len / n
  for (let i = 0; i <= n; i++) {
    const x = x0 + step * i
    k.put(p, "paint", "#3a3f45", [0.07, h, 0.07], [x, 0, z])
    k.put(p, "paint", "#3a3f45", [0.5, 0.05, 0.5], [x, 0, z])
  }
  for (let i = 0; i < n; i++) k.panel(p, "curtain", "#2f8a52", step - 0.08, h - 0.35, [x0 + step * (i + 0.5), (h - 0.35) / 2 + 0.2, z], 0)
  k.box(p, "paint", "#3a3f45", [len, 0.05, 0.05], [(x0 + x1) / 2, h, z])
}

/* ───────────── робот у кондукторов ───────────── */

/** Геометрия руки (в долях масштаба робота): плечо, предплечье с наклоном, сдвиг плеча и горелки. */
const ARM = { L1: 1.24, L2: Math.hypot(1.22, 0.1), tilt: Math.atan2(0.1, 1.22), sx: 0.16, sy: 1.18 }

/** Поза, в которой горелка касается точки p (обратная задача: поворот колонны, плечо, локоть; кисть держит горелку вниз). */
function reachPose(rb: Robot, p: THREE.Vector3, lift = 0, z = rb.z) {
  const s = rb.scale
  const dx = p.x - rb.x
  const dz = p.z - z
  let yaw = Math.atan2(-dz, dx) - rb.face
  yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw))
  const { x: tipX, y: tipY } = rb.tip.position
  const tx = tipX * GUN_COS - tipY * GUN_SIN
  const ty = tipX * GUN_SIN + tipY * GUN_COS
  const wx = Math.hypot(dx, dz) - (tx + ARM.sx) * s
  const wy = p.y + lift - rb.base.position.y - (ty + ARM.sy) * s
  const L1 = ARM.L1 * s
  const L2 = ARM.L2 * s
  const r0 = Math.hypot(wx, wy)
  const r = clamp(r0, Math.abs(L1 - L2) + 0.05, (L1 + L2) * 0.985)
  const beta = Math.atan2(wy, wx)
  const th1 = beta + Math.acos(clamp((L1 * L1 + r * r - L2 * L2) / (2 * L1 * r), -1, 1))
  const a = Math.PI / 2 - th1
  const psi = Math.atan2(r * Math.sin(beta) - L1 * Math.sin(th1), r * Math.cos(beta) - L1 * Math.cos(th1))
  return { pose: { yaw, a, e: psi + a - ARM.tilt, z }, ok: r0 <= (L1 + L2) * 0.96 }
}

/**
 * Цикл робота: пауза дома → к первому кондуктору → шов из точек (подвод, сварка) → отвод → к следующему → домой.
 * Пока робот у кондуктора, прижимы закрыты; в остальное время оператор меняет узел.
 */
function planFor(rb: Robot, fixtures: Fixture[]): Plan {
  const home = (z: number): Pose => ({ ...HOME, z })
  const segs: Seg[] = []
  let t = 0
  let cur = home(rb.z)
  const go = (b: Pose, dur: number, weld = false) => {
    segs.push({ t0: t, t1: t + dur, a: cur, b, weld })
    t += dur
    cur = b
  }
  go(cur, 1 + hash(rb.seed) * 1.6)
  const robotAt = new THREE.Vector3()
  for (const f of fixtures) {
    const z = rb.z
    robotAt.set(rb.x, rb.base.position.y, z)
    const all = seamPoints(f, f.stamped).map((p) => ({ p, r: reachPose(rb, p, 0, z) }))
    let pts = all.filter((x) => x.r.ok)
    if (pts.length < 3) pts = all.sort((m, n) => m.p.distanceTo(robotAt) - n.p.distanceTo(robotAt)).slice(0, 3)
    pts.sort((m, n) => m.r.pose.yaw - n.r.pose.yaw)
    const n = Math.min(5, pts.length)
    const seam = Array.from({ length: n }, (_, i) => pts[Math.round((i * (pts.length - 1)) / Math.max(1, n - 1))])
    const start = t
    go(reachPose(rb, seam[0].p, 0.45, z).pose, 1.4)
    for (const q of seam) {
      go(q.r.pose, 0.45)
      go(q.r.pose, 0.9, true)
    }
    go(reachPose(rb, seam[n - 1].p, 0.45, z).pose, 0.45)
    f.busy = [start, t]
  }
  go(home(rb.z), 1.3 + Math.abs(rb.z - (cur.z ?? rb.z)) * 0.45)
  const plan = { segs, T: t, offset: hash(rb.seed + 3) * t }
  for (const f of fixtures) f.plan = plan
  return plan
}

const mod = (x: number, m: number) => ((x % m) + m) % m

function planAt(rb: Robot, plan: Plan, t: number) {
  const u = mod(t + plan.offset, plan.T)
  let s = plan.segs[plan.segs.length - 1]
  for (const x of plan.segs)
    if (u < x.t1) {
      s = x
      break
    }
  const f = smooth((u - s.t0) / (s.t1 - s.t0))
  const sway = s.weld ? Math.sin(t * 9 + rb.seed) * 0.012 : 0
  pose(rb, { yaw: lerp(s.a.yaw, s.b.yaw, f) + sway, a: lerp(s.a.a, s.b.a, f), e: lerp(s.a.e, s.b.e, f), z: lerp(s.a.z ?? rb.z, s.b.z ?? rb.z, f) })
  rb.welding = s.weld && u - s.t0 > 0.12
}

/** 1 внутри окна [a, b] по кругу длиной T, с плавными краями ramp. */
function windowAt(u: number, a: number, b: number, T: number, ramp: number) {
  const len = mod(b - a, T)
  const da = mod(u - a, T)
  return da <= len ? smooth(da / ramp) * smooth((len - da) / ramp) : 0
}

function openFixtureClamps(f: Fixture, opening: number) {
  const angle = lerp(-0.12, 1.15, opening)
  for (const clamp of f.clamps) clamp.rotation.z = angle
}

function fixtureAt(f: Fixture, t: number) {
  let closed: number
  let away: boolean
  if (f.plan) {
    const T = f.plan.T
    const u = mod(t + f.plan.offset, T)
    const [a, b] = f.busy
    closed = windowAt(u, a - 0.9, b + 0.4, T, 0.35)
    // узел меняют посреди открытого окна
    const open = T - (b - a + 1.3)
    const mid = b + 0.4 + open / 2
    away = open > 2.6 && Math.abs(mod(u - mid + T / 2, T) - T / 2) < 0.75
  } else {
    // ручной пост: оператор зажимает, варит, снимает
    const T = 12
    const u = mod(t + f.offset, T)
    closed = windowAt(u, 0, 8, T, 0.4)
    away = u > 9.4 && u < 10.6
  }
  openFixtureClamps(f, 1 - closed)
  f.part.visible = !away
}

/* ───────────── линии и ячейки ───────────── */

type Line = { robots: Robot[]; plans: Plan[]; fixtures: Fixture[] }

const minGap = (zs: number[]) => Math.min(...zs.slice(1).map((z, i) => z - zs[i]))

function buildLine(k: Kit, st: THREE.Object3D, dyn: THREE.Object3D, fx: THREE.Object3D, L: LinePlan, li: number): Line {
  const fixtures = L.fixtures.map((z, i) => fixture(k, st, dyn, L.fixtureX, z, L.fixtureSize, 0, i, L === LINE3))
  const d = minGap(L.fixtures) - 0.3
  const toward: 1 | -1 = L.robotX > L.fixtureX ? 1 : -1
  // клетка — от внешнего ограждения до кондуктора; кондуктор стоит снаружи, у дорожки робота
  const edge = L.fixtureX - toward * (L.fixtureSize[0] / 2 + 0.05)
  const outer = toward > 0 ? L.cageX[0] : L.cageX[1]
  for (const z of L.fixtures) cage(k, st, Math.min(outer, edge), Math.max(outer, edge), z, d, toward)
  // центральная дорожка: плита (линия 1) или рамка с перемычками
  const [sx0, sx1] = L.spine.x
  const [sz0, sz1] = L.spine.z
  const SPINE = "#c3c7cb"
  if (L.spine.solid) {
    k.put(st, "matte", SPINE, [sx1 - sx0, 0.1, sz1 - sz0], [(sx0 + sx1) / 2, 0, (sz0 + sz1) / 2])
    k.put(st, "paint", "#4c5157", [sx1 - sx0 - 1.4, 0.02, sz1 - sz0 - 5.4], [(sx0 + sx1) / 2 - 0.1, 0.1, (sz0 + sz1) / 2 - 2.2])
  } else {
    const strip = (x0: number, x1: number, z0: number, z1: number) => k.put(st, "matte", SPINE, [x1 - x0, 0.06, z1 - z0], [(x0 + x1) / 2, 0, (z0 + z1) / 2])
    strip(sx0, sx0 + 0.8, sz0, sz1)
    strip(sx1 - 0.7, sx1, sz0, sz1)
    for (const z of [sz0 + 0.35, sz1 - 0.35, ...L.spine.bars]) strip(Math.min(sx0, L.cageX[1] + 0.1), sx1, z - 0.35, z + 0.35)
  }
  // роботы — по одному на пару кондукторов; рядом стойка зачистки электродов
  const robots = L.robots.map((z0, i) => {
    // робот узла у фронта стоит ближе к своей паре: оттуда дотягивается до четырёх кондукторов
    const [x, z] = L.hub && i === L.robots.length - 1 ? L.hub.robot : [L.robotX, z0]
    const rb = robot(k, dyn, fx, [x, 0, z], toward > 0 ? Math.PI : 0, li * 10 + i + 1, 1.3)
    const sx = L.robotX + toward * 1.5
    k.put(st, "paint", "#7d848b", [0.45, 1.0, 0.45], [sx, 0, z - 1.7])
    k.put(st, "metal", "#3a3e44", [0.6, 0.25, 0.5], [sx, 1.0, z - 1.7])
    return rb
  })
  const plans = robots.map((rb, i) => planFor(rb, fixtures.slice(i * 2, i * 2 + 2)))
  // пустые ячейки по другую сторону дорожки
  if (L.feed) {
    const fd = minGap(L.feed.z) - 0.3
    const fx0 = L.feed.x[0]
    const fx1 = L.feed.x[1]
    for (const z of L.feed.z) cage(k, st, fx0, fx1, z, fd, toward > 0 ? -1 : 1)
  }
  // ограждение: от последней ячейки до фронта линии, поперёк фронта, справа
  const cageEnd = L.fixtures[L.fixtures.length - 1] + d / 2
  const right = L.feed ? L.feed.x[1] : sx1 + 0.9
  const rightFrom = L.feed ? L.feed.z[L.feed.z.length - 1] + (minGap(L.feed.z) - 0.3) / 2 : sz0 - 0.6
  fence(k, st, [L.cageX[0], cageEnd], [L.cageX[0], L.end])
  fence(k, st, [L.cageX[0], L.end], [sx0 - 0.4, L.end])
  fence(k, st, [sx1 + 0.4, L.end], [right, L.end])
  fence(k, st, [right, rightFrom], [right, L.end])
  if (L.screen) screen(k, st, L.cageX[0], right, sz0 - 0.3)
  else fence(k, st, [L.cageX[0], sz0 - 0.6], [right, sz0 - 0.6])
  return { robots, plans, fixtures }
}

function buildCells(k: Kit, st: THREE.Object3D, dyn: THREE.Object3D, fx: THREE.Object3D): Line {
  const { x, z: zs, size, robotX, fixtureX, fixtureDz, fixtureSize, table } = CELLS
  const [w, d] = size
  const RED = "#d8453b"
  const robots: Robot[] = []
  const plans: Plan[] = []
  const fixtures: Fixture[] = []
  // жёлтая рама участка; справа — проёмы к каждой ячейке (оттуда загружают)
  const xl = x - w / 2 - 0.9
  const xr = x + w / 2 + 0.9
  const top = zs[0] - d / 2 - 0.6
  const bottom = zs[zs.length - 1] + d / 2 + 0.6
  fence(k, st, [xl, top], [xr, top])
  fence(k, st, [xl, bottom], [xr, bottom])
  fence(k, st, [xl, top], [xl, bottom])
  let zf = top
  for (const z of zs) {
    fence(k, st, [xr, zf], [xr, z - 1.4])
    zf = z + 1.4
  }
  fence(k, st, [xr, zf], [xr, bottom])
  zs.forEach((z, i) => {
    // красная рама ячейки
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.put(st, "paint", RED, [0.14, 2.4, 0.14], [x + (sx * w) / 2, 0, z + (sz * d) / 2])
    for (const sz of [-1, 1]) k.box(st, "paint", RED, [w, 0.16, 0.16], [x, 2.4, z + (sz * d) / 2])
    for (const sx of [-1, 1]) k.box(st, "paint", RED, [0.16, 0.16, d], [x + (sx * w) / 2, 2.4, z])
    const rb = robot(k, dyn, fx, [robotX, 0, z], 0, 40 + i, 1)
    const pair = [fixture(k, st, dyn, fixtureX, z - fixtureDz, fixtureSize, 0, i), fixture(k, st, dyn, fixtureX, z + fixtureDz, fixtureSize, 0, i + 0.5)]
    robots.push(rb)
    plans.push(planFor(rb, pair))
    fixtures.push(...pair)
    // слева снаружи: сварочный источник и шкаф робота
    k.put(st, "paint", WHITE, [1.2, 1.5, 1.0], [xl - 1.0, 0, z - 1.6])
    k.put(st, "paint", "#2c3035", [0.9, 0.5, 0.02], [xl - 1.0, 0.8, z - 1.09])
    k.put(st, "paint", "#c62f26", [0.7, 1.1, 0.6], [xl - 0.8, 0, z + 1.8])
  })
  k.put(st, "matte", "#c9ccd0", [table.w, 0.9, table.d], [table.x, 0, table.z])
  for (const px of [42.6, 45, 47.4, 49.8]) k.put(st, "paint", YELLOW, [1.6, 0.04, 0.5], [px, 0, bottom + 2.4])
  return { robots, plans, fixtures }
}

/* ───────────── люди и AGV ───────────── */

type Limb = { root: THREE.Group; mid: THREE.Group }
type Leg = Limb & { ankle: THREE.Group }
type Job = "work" | "walk" | "fetch" | "tablet" | "run"
type Person = {
  g: THREE.Group
  hips: THREE.Group
  chest: THREE.Group
  head: THREE.Group
  legs: Leg[]
  arms: Limb[]
  item: THREE.Object3D | null
  job: Job
  path: [number, number][] | null
  home: { x: number; z: number; rot: number }
  speed: number
  offset: number
}

const SKIN = ["#d8a988", "#c99572", "#e2b896", "#b9805d"]
const BLUE_SUIT = "#2d4f8f"
const GREY_SUIT = "#3a3f46"
const HIP_HEIGHT = .93
const BOOT_SOLE = .087
const WALK_PHASE = 4.4

/** Человек с суставами: таз → корпус → голова; плечо → локоть; бедро → колено. Лицом по +z. */
function person(k: Kit, p: THREE.Object3D, x: number, z: number, rot: number, suit: string, job: Job, path: [number, number][] | null = null, offset = 0): Person {
  const n = Math.floor(hash(offset * 7.1 + x) * 4)
  const g = k.group(p, [x, 0, z], rot)
  g.name = `operator-${job}`
  const worker = TPL?.worker
  const helmet = job === "tablet" ? "#e5e6e1" : suit === BLUE_SUIT ? "#f2c200" : "#e8531f"
  const colors = new Map([["M_worker_jacket", suit], ["M_worker_skin", SKIN[n]], ["M_worker_helmet", helmet]])
  const materials = new Map<THREE.Material, THREE.Material>()
  function mount(part: WorkerPart, parent: THREE.Object3D) {
    if (!worker) return false
    const model = worker[part].clone()
    model.traverse((object) => {
      const mesh = object as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>
      if (!mesh.isMesh) return
      const source = mesh.material
      const tint = colors.get(source.name)
      if (!tint) return
      let material = materials.get(source)
      if (!material) {
        const dyed = source.clone()
        dyed.color.set(tint)
        material = dyed
        materials.set(source, material)
      }
      mesh.material = material as THREE.MeshStandardMaterial
    })
    parent.add(model)
    return true
  }
  const hips = k.group(g, [0, HIP_HEIGHT, 0])
  if (!mount("hips", hips)) k.rbox(hips, "matte", "#28303b", [0.36, 0.2, 0.22], [0, 0, 0])
  const legs = [-1, 1].map((sx): Leg => {
    const root = k.group(hips, [sx * 0.1, -0.04, 0])
    if (!mount("thigh", root)) k.capsule(root, "matte", "#2a3442", 0.075, 0.48, [0, -0.22, 0])
    const mid = k.group(root, [0, -0.45, 0])
    if (!mount("shank", mid)) k.capsule(mid, "matte", "#2a3442", 0.065, 0.38, [0, -0.17, 0])
    const ankle = k.group(mid, [0, -.353, 0])
    if (!mount("boot", ankle)) k.rput(ankle, "rubber", "#1a1a1a", [0.13, 0.09, 0.27], [0, -BOOT_SOLE, 0.04])
    return { root, mid, ankle }
  })
  const chest = k.group(hips, [0, 0.08, 0])
  if (!mount("torso", chest)) {
    k.capsule(chest, "matte", suit, 0.17, 0.62, [0, 0.27, 0])
    k.rbox(chest, "matte", "#bacb49", [0.37, 0.07, 0.3], [0, 0.22, 0])
    k.rbox(chest, "matte", "#bacb49", [0.37, 0.07, 0.3], [0, 0.38, 0])
  }
  const head = k.group(chest, [0, .602, 0])
  if (!mount("head", head)) {
    k.capsule(head, "matte", SKIN[n], 0.05, 0.12, [0, 0.02, 0])
    k.ball(head, "matte", SKIN[n], 0.11, [0, 0.15, 0.01])
    k.box(head, "matte", "#2c3944", [0.16, 0.04, 0.02], [0, 0.17, 0.1])
  }
  if (job === "run") {
    // рыжая: пышные волосы, чёлка и хвост
    const HAIR = "#d4561c"
    k.dome(head, "matte", HAIR, 0.128, [0, 0.16, -0.01])
    k.ball(head, "matte", HAIR, 0.1, [0, 0.13, -0.06])
    k.box(head, "matte", HAIR, [0.2, 0.04, 0.06], [0, 0.24, 0.08])
    const tail = k.group(head, [0, 0.2, -0.12])
    k.capsule(tail, "matte", "#c54a14", 0.055, 0.3, [0, -0.12, -0.03])
    k.ball(head, "matte", "#e8531f", 0.03, [0, 0.21, -0.11])
  } else if (!mount("helmet", head)) {
    k.dome(head, "paint", helmet, 0.135, [0, 0.18, 0])
    k.cyl(head, "paint", helmet, 0.14, 0.015, [0, 0.18, 0.03])
  }
  const arms = [-1, 1].map((sx): Limb => {
    const root = k.group(chest, [sx * 0.23, 0.5, 0])
    if (!mount("sleeve", root)) k.capsule(root, "matte", suit, 0.06, 0.34, [0, -0.15, 0])
    const mid = k.group(root, [0, -0.3, 0])
    if (!mount("forearm", mid)) {
      k.capsule(mid, "matte", suit, 0.052, 0.3, [0, -0.13, 0])
      k.rbox(mid, "matte", "#2f3237", [0.09, 0.1, 0.07], [0, -0.3, 0])
    }
    return { root, mid }
  })
  let item: THREE.Object3D | null = null
  if (job === "tablet") item = k.rbox(arms[1].mid, "paint", "#1d2025", [0.2, 0.02, 0.28], [-0.08, -0.32, 0.08])
  if (job === "fetch") {
    item = k.group(chest, [0, 0.12, 0.34])
    const stamp = TPL?.stockStamp?.clone()
    if (stamp) {
      stamp.scale.set(.54, 1, .53)
      item.add(stamp)
    } else {
      k.put(item, "metal", RAW, [0.55, 0.08, 0.35], [0, 0, 0])
      k.put(item, "metal", "#949ca5", [0.4, 0.12, 0.06], [0, 0.08, 0.1])
    }
  }
  return { g, hips, chest, head, legs, arms, item, job, path, home: { x, z, rot }, speed: 1.15 + hash(offset) * 0.3, offset }
}

function pathLength(path: [number, number][]) {
  let s = 0
  for (let i = 0; i < path.length - 1; i++) s += Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1])
  return s
}
/** Точка и направление на ломаной по пройденному расстоянию (для замкнутой — по кругу). */
function along(path: [number, number][], d: number) {
  const L = pathLength(path)
  let r = ((d % L) + L) % L
  for (let i = 0; i < path.length - 1; i++) {
    const [ax, az] = path[i]
    const [bx, bz] = path[i + 1]
    const l = Math.hypot(bx - ax, bz - az)
    if (r <= l) return { x: ax + ((bx - ax) * r) / l, z: az + ((bz - az) * r) / l, rot: Math.atan2(bx - ax, bz - az) }
    r -= l
  }
  return { x: path[0][0], z: path[0][1], rot: 0 }
}

/** Шаг: фаза ph по длине пройденного; amp 0…1 — разгон и остановка. */
function gait(pp: Person, ph: number, amp: number, carry: boolean) {
  pp.legs.forEach((l, i) => {
    const s = Math.sin(ph + i * Math.PI)
    l.root.rotation.x = -s * 0.42 * amp
    l.mid.rotation.x = Math.max(0, Math.cos(ph + i * Math.PI)) * 0.75 * amp
    l.ankle.rotation.x = -(l.root.rotation.x + l.mid.rotation.x)
  })
  // Высота таза задаётся опорной ногой, поэтому плоская подошва остаётся на уровне пола.
  const reach = (leg: Leg) => -leg.root.position.y
    - leg.mid.position.y * Math.cos(leg.root.rotation.x)
    - leg.ankle.position.y * Math.cos(leg.root.rotation.x + leg.mid.rotation.x)
  pp.hips.position.set(Math.sin(ph) * .022 * amp, Math.max(reach(pp.legs[0]), reach(pp.legs[1])) + BOOT_SOLE, 0)
  pp.chest.rotation.y = Math.sin(ph) * 0.12 * amp
  pp.chest.rotation.x = 0.06 * amp
  pp.arms.forEach((a, i) => {
    if (carry) {
      a.root.rotation.x = -0.75
      a.mid.rotation.x = -0.85
      a.root.rotation.z = (i ? -1 : 1) * 0.12
      return
    }
    a.root.rotation.x = Math.sin(ph + i * Math.PI) * 0.45 * amp
    a.mid.rotation.x = -0.25 - Math.max(0, Math.sin(ph + i * Math.PI)) * 0.35 * amp
    a.root.rotation.z = (i ? -1 : 1) * 0.06
  })
}

function rest(pp: Person) {
  for (const l of pp.legs) l.root.rotation.x = l.mid.rotation.x = l.ankle.rotation.x = 0
  pp.hips.position.set(0, HIP_HEIGHT, 0)
  pp.hips.rotation.x = 0
  pp.chest.rotation.set(0, 0, 0)
}

const leftGrip = new THREE.Vector3()
const rightGrip = new THREE.Vector3()

function carryAtHands(pp: Person) {
  const item = pp.item
  if (!item) return
  const grip = (target: THREE.Vector3, arm: Limb) => target.set(0, -.307, .026)
    .applyQuaternion(arm.mid.quaternion).add(arm.mid.position)
    .applyQuaternion(arm.root.quaternion).add(arm.root.position)
  grip(leftGrip, pp.arms[0])
  grip(rightGrip, pp.arms[1])
  item.position.addVectors(leftGrip, rightGrip).multiplyScalar(.5)
  item.position.y -= .038
  item.rotation.z = Math.atan2(rightGrip.y - leftGrip.y, rightGrip.x - leftGrip.x)
}

/** Бегунья: 7 с бежит по кругу цеха, потом подпрыгивает, вскинув руки, и кричит «ВАУ!». */
const RUN = 7
const WOW = 1.6
const RUN_SPEED = 3.3
function runAt(pp: Person, t: number) {
  const cycle = RUN + WOW
  const n = Math.floor(t / cycle)
  const f = t - n * cycle
  const running = f < RUN
  const d = (n * RUN + Math.min(f, RUN)) * RUN_SPEED
  const at = along(pp.path!, d)
  pp.g.position.set(at.x, 0, at.z)
  pp.g.rotation.y = at.rot
  rest(pp)
  if (running) {
    const ph = d * 2.1
    pp.legs.forEach((l, i) => {
      const s = Math.sin(ph + i * Math.PI)
      l.root.rotation.x = -s * 0.8
      l.mid.rotation.x = Math.max(0, Math.cos(ph + i * Math.PI)) * 1.4 + 0.2
      l.ankle.rotation.x = -(l.root.rotation.x + l.mid.rotation.x) * .55
    })
    pp.hips.position.y = 0.95 + Math.abs(Math.sin(ph)) * 0.09
    pp.chest.rotation.x = 0.22
    pp.chest.rotation.y = Math.sin(ph) * 0.2
    pp.arms.forEach((a, i) => {
      a.root.rotation.x = Math.sin(ph + i * Math.PI) * 0.9
      a.mid.rotation.x = -1.4
      a.root.rotation.z = (i ? -1 : 1) * 0.1
    })
    pp.head.rotation.set(-0.1, 0, 0)
    return false
  }
  // прыжок с руками вверх
  const u = (f - RUN) / WOW
  const jump = Math.max(0, Math.sin(u * Math.PI * 2)) * (u < 0.5 ? 1 : 0.6)
  pp.g.position.y = jump * 0.45
  pp.hips.position.y = 0.93 - (1 - jump) * 0.08
  for (const l of pp.legs) {
    l.root.rotation.x = -0.25 * (1 - jump)
    l.mid.rotation.x = 0.5 * (1 - jump) + 0.15
    l.ankle.rotation.x = -.3 * (1 - jump)
  }
  pp.arms.forEach((a, i) => {
    a.root.rotation.x = -2.7 + Math.sin(u * 30) * 0.12
    a.root.rotation.z = (i ? -1 : 1) * 0.45
    a.mid.rotation.x = -0.25
  })
  pp.chest.rotation.x = -0.12
  pp.head.rotation.set(-0.35, Math.sin(u * 9) * 0.25, 0)
  return true
}

function animatePerson(pp: Person, t: number) {
  const tt = t + pp.offset
  const look = Math.sin(tt * 0.37) * Math.sin(tt * 0.23 + 1)
  pp.head.rotation.y = look * 0.7
  pp.head.rotation.x = 0
  if (pp.job === "work") {
    // у поста: тянется к детали то одной, то другой рукой, наклоняется, переминается
    rest(pp)
    const w = Math.sin(tt * 1.3)
    const reach = 0.5 + 0.5 * Math.sin(tt * 0.9)
    pp.chest.rotation.x = 0.18 + reach * 0.22
    pp.hips.rotation.x = reach * 0.05
    pp.arms[0].root.rotation.x = -0.9 - reach * 0.5 + w * 0.15
    pp.arms[0].mid.rotation.x = -0.9 + reach * 0.5
    pp.arms[1].root.rotation.x = -0.7 - (1 - reach) * 0.4 - w * 0.15
    pp.arms[1].mid.rotation.x = -1.1 + (1 - reach) * 0.4
    pp.arms[0].root.rotation.z = 0.1
    pp.arms[1].root.rotation.z = -0.1
    pp.head.rotation.x = 0.35 + reach * 0.1
    pp.head.rotation.y = look * 0.25
    pp.legs[0].mid.rotation.x = Math.max(0, Math.sin(tt * 0.5)) * 0.12
    pp.g.position.x = pp.home.x + Math.sin(tt * 0.5) * 0.04
    return
  }
  if (pp.job === "tablet") {
    // мастер: смотрит в планшет, поднимает взгляд на линию, иногда делает пару шагов
    const step = Math.max(0, Math.sin(tt * 0.18))
    const walk = step > 0.92
    rest(pp)
    pp.arms[1].root.rotation.x = -0.55
    pp.arms[1].mid.rotation.x = -1.1
    pp.arms[0].root.rotation.x = walk ? 0 : -0.45
    pp.arms[0].mid.rotation.x = walk ? -0.2 : -1.2
    pp.arms[0].root.rotation.z = 0.35
    const reading = Math.sin(tt * 0.6) > -0.3
    pp.head.rotation.x = reading ? 0.55 : 0
    pp.head.rotation.y = reading ? 0 : look * 0.9
    pp.g.rotation.y = pp.home.rot + Math.sin(tt * 0.18) * 0.5
    if (walk) gait(pp, tt * 6, (step - 0.92) / 0.08, false)
    return
  }
  // ходит по маршруту туда и обратно: на концах — берёт или кладёт деталь (наклон), в пути — несёт
  const path = pp.path!
  const L = pathLength(path)
  const go = L / pp.speed
  const stop = 2.6
  const cycle = 2 * (go + stop)
  const f = ((tt % cycle) + cycle) % cycle
  const back = f >= go + stop
  const g = back ? f - go - stop : f
  const moving = g < go
  const d = moving ? g * pp.speed : L
  const pts = back ? [...path].reverse() : path
  const at = along(pts, Math.min(d, L - 0.0001))
  pp.g.position.set(at.x, 0, at.z)
  pp.g.rotation.y = at.rot
  // туда (от тары к посту) — с деталью, на посту кладёт; обратно — пустой, у тары берёт новую
  const half = !moving && (g - go) / stop >= 0.5
  const carrying = pp.job === "fetch" && (back ? half : moving || !half)
  if (pp.item) pp.item.visible = carrying
  if (moving) {
    const amp = clamp(g / 0.5) * clamp((go - g) / 0.5)
    gait(pp, d * WALK_PHASE, Math.max(0.15, amp), carrying)
    if (carrying) carryAtHands(pp)
    return
  }
  // наклон к стеллажу
  rest(pp)
  const u = (g - go) / stop
  const bend = Math.sin(u * Math.PI)
  pp.chest.rotation.x = bend * 0.75
  pp.hips.position.y = 0.93 - bend * 0.12
  for (const l of pp.legs) {
    l.root.rotation.x = -bend * 0.35
    l.mid.rotation.x = bend * 0.6
  }
  for (const a of pp.arms) {
    a.root.rotation.x = -0.3 - bend * 0.6
    a.mid.rotation.x = -0.3
  }
  if (carrying) carryAtHands(pp)
  pp.head.rotation.x = bend * 0.3
}

type Agv = { g: THREE.Group; path: [number, number][]; offset: number; beacon: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial> }

type AgvCargo = "stock" | "empty" | "panel"

function agv(k: Kit, p: THREE.Object3D, path: [number, number][], offset: number, cargo: AgvCargo = "stock"): Agv {
  const g = k.group(p)
  if (TPL?.agvDrive) g.add(TPL.agvDrive.clone())
  else {
    k.put(g, "paint", "#d9dcdf", [1.1, 0.3, 1.7], [0, 0.08, 0])
    k.put(g, "paint", ORANGE, [1.12, 0.06, 1.72], [0, 0.22, 0])
    k.put(g, "rubber", "#141518", [1.0, 0.1, 1.6], [0, 0, 0])
    k.cyl(g, "paint", "#25282c", 0.08, 0.1, [0, 0.43, 0.75])
  }
  const beacon = k.cyl(g, "add", "#2f9bff", 0.06, 0.06, [0.45, 0.42, 0.7]) as Agv["beacon"]
  if (cargo === "panel" && TPL?.agvPanelRack) g.add(TPL.agvPanelRack.clone())
  else if (TPL?.agvBox && TPL.stockStamp) {
    g.add(TPL.agvBox.clone())
    if (cargo === "stock") {
      for (let i = 0; i < 3; i++) {
        const stamp = TPL.stockStamp.clone()
        stamp.position.set(0, .645 + i * .068, (i - 1) * .023)
        stamp.rotation.y = (i - 1) * .055
        g.add(stamp)
      }
    }
  } else wireBox(k, g, 0, 0.38, 0, BLUE, "#2b4f8a", 1.0, 1.2, 0.8, cargo === "stock" ? "#8e959c" : null)
  return { g, path, offset, beacon }
}

/* ───────────── сборка цеха ───────────── */

/** Человек для сценария инцидента: прячется, когда не нужен; двигает его сценарий, а не animate(). */
export type Actor = {
  show: (on: boolean) => void
  /** Идёт по ломаной: d — пройденные метры; в конце — стоит. */
  walk: (path: [number, number][], d: number) => void
  /** Работает у поста в точке x, z лицом rot; t — время для движения рук. */
  work: (x: number, z: number, rot: number, t: number) => void
  readonly pos: THREE.Vector3
}
/** Тележка AGV для сценария: прячется, ставится в точку с поворотом. */
export type Cart = { show: (on: boolean) => void; at: (x: number, z: number, rot: number) => void; readonly pos: THREE.Vector3 }

export type Shop = {
  /** Бегунья: голова — над ней облачко «ВАУ!»; shouting — кричит ли сейчас. */
  wow: { head: THREE.Object3D; shouting: () => boolean }
  robots: Robot[]
  /** Кольца статуса роботов — отдельный слой для сцены (не через instancer). */
  status?: THREE.Object3D
  /** Идёт событие: кольца, которые к нему не относятся, приглушаются. */
  statusFocus?: (on: boolean) => void
  toolRoute: (index: number) => THREE.Vector3[]
  /** reduced — без пульса красных колец. */
  animate: (t: number, reduced?: boolean) => void
  /** Для сценариев инцидентов: ремонтник, наладчик, тележки и обычный AGV проезда у фронта (его прячут на время затора). */
  actors: { crew: Actor[]; carts: Cart[]; laneAgv: (on: boolean) => void }
  cargo: {
    partAt: (x: number, height: number, z: number, yaw?: number) => void
    openClamps: (opening: number) => void
    supply: (fraction: number, delivering: boolean) => void
    reset: () => void
  }
}

/** Что стоит на местах тары: по группе мест — свой набор (как на схеме). */
function stock(k: Kit, st: THREE.Object3D, spots: Rect[], seed: number, kinds: ("blue" | "blue2" | "white" | "pallet" | "boxes" | "red" | "empty")[]) {
  spots.forEach((r, i) => {
    const kind = kinds[Math.floor(hash(seed + i * 3.7) * kinds.length)]
    if (kind === "blue" || kind === "blue2") {
      wireBox(k, st, r.x, 0, r.z, BLUE, "#24477f", 1.4, 1.2, 0.95, "#8e959c", Math.PI / 2)
      if (kind === "blue2") wireBox(k, st, r.x, 1.02, r.z, BLUE, "#24477f", 1.4, 1.2, 0.95, "#a5acb3", Math.PI / 2)
    }
    if (kind === "white") wireBox(k, st, r.x, 0, r.z, "#cfd3d7", "#9aa0a6", 1.4, 1.2, 1.0, "#8e959c", Math.PI / 2)
    if (kind === "pallet" || kind === "boxes") pallet(k, st, r.x, r.z, kind === "pallet" ? "sheets" : "boxes", Math.PI / 2)
    if (kind === "red") wireBox(k, st, r.x, 0, r.z, "#c62f26", "#a12720", 1.4, 1.2, 0.8, "#8e959c", Math.PI / 2)
  })
}

/* ───────────── статус роботов ───────────── */

/** Роботы в простое по графику цеха (номер в общем списке: линия 1, 2, 3, ячейки) — не заняты ни одним сценарием. */
export const DOWN_ROBOTS = [LINE1.robots.length - 1, LINE1.robots.length + LINE2.robots.length + LINE3.robots.length - 1]

/** Стоит ли робот: простой по графику или его остановил сценарий (замер, рывки, пробный цикл после ремонта). */
export const robotDown = (rb: Robot) => rb.down || rb.hold !== null

/*
 * Кольцо статуса — шейдер на плоскости 1×1. Вблизи — тонкий обод со слабой заливкой; чем дальше камера, тем кольцо
 * крупнее и плотнее, так что с общего вида оно читается цветным пятном под роботом, а не теряется в мелочах цеха.
 * У простоя от робота расходится волна (при уменьшенном движении — нет).
 */
const STATUS_VERT = /* glsl */ `
  uniform float uNear;
  uniform float uFar;
  uniform float uGrow;
  varying vec2 vUv;
  varying float vFar;
  void main() {
    vUv = uv;
    vec4 center = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float far = clamp((distance(center.xyz, cameraPosition) - uNear) / (uFar - uNear), 0.0, 1.0);
    vFar = far;
    float grow = 1.0 + far * uGrow;
    vec4 world = modelMatrix * instanceMatrix * vec4(position.x * grow, position.y, position.z * grow, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }`

const STATUS_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uWave;
  uniform float uFillFar;
  varying vec2 vUv;
  varying float vFar;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    if (r > 1.0) discard;
    float width = mix(0.045, 0.12, vFar);
    float rim = exp(-pow((r - 0.8) / width, 2.0));
    float fill = r < 0.8 ? mix(0.06 + 0.06 * r, uFillFar, vFar) : 0.0;
    float glow = r > 0.8 ? exp(-pow((r - 0.8) / 0.08, 2.0)) * 0.2 : 0.0;
    float ph = fract(uTime * 0.55);
    float wave = uWave * exp(-pow((r - mix(0.35, 1.0, ph)) / 0.06, 2.0)) * (1.0 - ph) * 0.9;
    float a = clamp(rim + fill + glow + wave, 0.0, 1.0) * uOpacity * (1.0 - smoothstep(0.92, 1.0, r));
    gl_FragColor = vec4(uColor, a);
    if (!(gl_FragColor.a >= 0.0) || !(dot(gl_FragColor.rgb, vec3(1.0)) >= 0.0)) discard;
    gl_FragColor = clamp(gl_FragColor, 0.0, 8.0);
    #include <colorspace_fragment>
  }`

/**
 * Кольца статуса под роботами, по иерархии внимания:
 * событие — красное, залито, дышит, от робота расходится волна (робота остановил сценарий);
 * простой по графику — ровный красный круг, без волны;
 * работает — тихий зелёный контур почти без заливки.
 * Пока идёт событие, всё, что к нему не относится, приглушается: в кадре одна точка фокуса.
 * Три InstancedMesh на все кольца; матрицы пересчитываются только при смене статуса.
 */
function statusRings(robots: Robot[]) {
  const group = new THREE.Group()
  group.name = "robot-status"
  const geometry = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
  const layer = (name: string, color: string, wave: number, fillFar: number) => {
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: 1 },
        uTime: { value: 0 },
        uWave: { value: wave },
        uFillFar: { value: fillFar },
        // от 14 м до 70 м кольцо растёт в 2,2 раза (ещё не касаясь соседей: роботы через 9,5–10,6 м) и заливается
        uNear: { value: 14 },
        uFar: { value: 70 },
        uGrow: { value: 1.2 },
      },
      vertexShader: STATUS_VERT,
      fragmentShader: STATUS_FRAG,
      transparent: true,
      depthWrite: false,
      // обычное смешивание, не сложение: на светлом полу сложение превращает красный в розовый
      blending: THREE.NormalBlending,
      toneMapped: false,
    })
    const mesh = new THREE.InstancedMesh(geometry, material, robots.length)
    mesh.name = name
    mesh.frustumCulled = false
    mesh.renderOrder = 2
    group.add(mesh)
    return mesh
  }
  const run = layer("robot-status-run", LEVEL_GLOW.ok, 0, 0.1)
  const idle = layer("robot-status-down", LEVEL_GLOW.crit, 0, 0.42)
  const alarm = layer("robot-status-alarm", LEVEL_GLOW.crit, 1, 0.5)
  const layers = [run, idle, alarm]
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0)
  const at = new THREE.Matrix4()
  let last = ""
  let focus = false
  let incident = false
  return {
    group,
    focus(on: boolean) {
      incident = on
    },
    update(t: number, reduced: boolean) {
      // 0 — работает, 1 — простой по графику, 2 — остановлен событием
      const key = robots.map((rb) => (rb.hold !== null ? 2 : rb.down ? 1 : 0)).join("")
      if (key !== last) {
        last = key
        robots.forEach((rb, i) => {
          const size = 3.1 * rb.scale
          // над шпалами и рельсами конвейера дорожки (0,23 м), чтобы обод не резался
          at.makeScale(size, 1, size).setPosition(rb.x, 0.25, rb.z)
          layers.forEach((m, state) => m.setMatrixAt(i, String(state) === key[i] ? at : hidden))
        })
        for (const m of layers) m.instanceMatrix.needsUpdate = true
      }
      focus = incident || last.includes("2")
      const breath = reduced ? 1 : 0.5 + 0.5 * Math.sin(t * 3.6)
      run.material.uniforms.uOpacity.value = focus ? 0.22 : 0.6
      idle.material.uniforms.uOpacity.value = focus ? 0.3 : 0.8
      const u = alarm.material.uniforms
      u.uTime.value = t
      u.uWave.value = reduced ? 0 : 1
      u.uOpacity.value = 0.75 + 0.25 * breath
    },
  }
}

export function buildShop(k: Kit, statics: THREE.Object3D, dynamics: THREE.Object3D, flashes: THREE.Object3D, tpl: ShopKit | null = null, withIncidents = false): Shop & { weldRobot: Robot } {
  TPL = tpl
  hall(k, statics)
  const lines = [...LINES.map((L, i) => buildLine(k, statics, dynamics, flashes, L, i)), buildCells(k, statics, dynamics, flashes)]
  const st = statics

  /* тара на местах (белые рамки на полу) */
  stock(k, st, SPOTS.line1Left, 1, ["blue", "blue", "boxes", "pallet", "empty"])
  stock(k, st, SPOTS.line1Right, 2, ["blue", "blue", "empty"])
  stock(k, st, SPOTS.line2Left, 3, ["white", "pallet", "boxes", "empty", "empty"])
  stock(k, st, SPOTS.line2Right, 4, ["pallet", "empty", "empty", "empty"])
  stock(k, st, SPOTS.line3Left, 5, ["blue2", "white", "boxes", "blue"])
  stock(k, st, [SPOTS.cellsRight[0]], 6, ["red"])
  stock(k, st, SPOTS.cellsRight.slice(1), 7, ["white", "boxes", "blue2", "pallet"])

  /* линия 1: шкаф в конце дорожки, синие шкафы, тележка, красный контейнер */
  k.put(st, "paint", WHITE, [3.6, 1.6, 2.6], [LINE1.robotX, 0, 9.9])
  k.put(st, "paint", "#1f4f9a", [1.6, 1.3, 1.4], [-51.4, 0, 7.0])
  k.put(st, "paint", "#2f5fb3", [1.4, 1.0, 1.2], [-49.6, 0, 8.1])
  k.box(st, "glow", "#48d06a", [0.2, 0.2, 0.05], [-51.9, 1.1, 7.72])
  const cart = k.group(st, [-45.4, 0, 12.4])
  k.put(cart, "paint", WHITE, [1.4, 1.0, 1.2], [0, 0.18, 0])
  k.put(cart, "paint", "#c62f26", [1.4, 0.3, 1.2], [0, 1.18, 0])
  for (const [dx, dz] of [[-0.5, -0.45], [0.5, -0.45], [-0.5, 0.45], [0.5, 0.45]]) k.cyl(cart, "rubber", "#151515", 0.09, 0.08, [dx, 0.09, dz], "x")
  wireBox(k, st, -32.4, 0, 9.8, "#c62f26", "#a12720", 1.4, 1.2, 0.8)

  /* линия 2: белые шкафы между ячейками, синий шкаф справа, ручной пост внизу, тара у фронта */
  for (const z of LINE2.spine.bars) k.put(st, "paint", WHITE, [1.3, 1.3, 1.3], [LINE2.fixtureX - 0.3, 0, z])
  k.put(st, "paint", BLUE, [1.5, 1.9, 9.4], [-0.2, 0, 8.4])
  k.box(st, "glow", "#5ab0ff", [0.02, 0.3, 0.5], [0.56, 1.5, 6])
  k.put(st, "paint", "#d9dcdf", [0.9, 0.8, 0.7], [2.3, 0, 4.6])
  k.put(st, "paint", BLUE, [0.9, 0.3, 0.7], [2.3, 0.8, 4.6])
  // узел у фронта линии 2: последний робот стоит на месте и варит четыре кондуктора — свою пару и два за концом дорожки
  const hub = LINE2.hub!
  const bottom = hub.fixtures.map(([x, z], i) => fixture(k, st, dynamics, x, z, hub.size, Math.PI / 2, 3 + i * 4.5))
  const l2 = lines[1]
  const last = l2.robots.length - 1
  l2.plans[last] = planFor(l2.robots[last], [...l2.fixtures.slice(last * 2, last * 2 + 2), ...bottom])
  l2.fixtures.push(...bottom)
  for (const x of [-7.4, -5.4, -3.4]) k.cone(st, "paint", ORANGE, 0.16, 0.7, [x, 0.35, 15.4])
  for (const [x, z] of [[-15.2, 13.6], [-13.6, 13.6], [-15.2, 15.2]]) wireBox(k, st, x, 0, z, "#cfd3d7", "#9aa0a6", 1.4, 1.2, 1.0)
  for (const x of [-11.6, -8.6, -5.6])
    for (const z of [18.2, 20.6]) {
      pallet(k, st, x, z, "none")
      wireBox(k, st, x, 0.13, z, "#d5d8db", "#a0a6ac", 1.2, 0.9, 0.9)
    }
  wireBox(k, st, -14.2, 0, 19.4, BLUE, "#24477f", 1.4, 1.2, 0.95)
  wireBox(k, st, -14.2, 1.02, 19.4, BLUE, "#24477f", 1.4, 1.2, 0.95)
  const trolley = k.group(st, [7.0, 0, 14.6])
  k.put(trolley, "paint", YELLOW, [1.0, 0.06, 1.4], [0, 0.25, 0])
  for (const sx of [-1, 1]) k.put(trolley, "paint", YELLOW, [0.05, 1.0, 0.05], [sx * 0.48, 0.25, -0.68])
  k.beam(trolley, "paint", YELLOW, [-0.48, 1.25, -0.68], [0.48, 1.25, -0.68], 0.05)
  for (const [dx, dz] of [[-0.4, -0.55], [0.4, -0.55], [-0.4, 0.55], [0.4, 0.55]]) k.cyl(trolley, "rubber", "#151515", 0.1, 0.06, [dx, 0.1, dz], "x")

  /* линия 3: шкафы роботов справа, отбойники, у фронта — красный контейнер, синий шкаф, белый ящик */
  for (const z of [-24, -19.5, -14, -9.5, -3, 1.5, 7.5]) cabinet(k, st, LINE3.spine.x[1] + 1.8, z, "#dfe2e5", -Math.PI / 2, 1.3, 1.7)
  for (let z = -26; z <= 14; z += 4.8) for (const dz of [-0.5, 0.5]) k.put(st, "paint", YELLOW, [0.15, 1.1, 0.15], [LINE3.spine.x[1] + 4.4, 0, z + dz])
  wireBox(k, st, 18.6, 0, 17.6, "#c62f26", "#a12720", 1.66, 1.46, 0.88, null)
  k.put(st, "paint", BLUE, [6.0, 1.6, 1.2], [23.8, 0, 16.9])
  k.put(st, "paint", "#d9dcdf", [1.8, 1.4, 1.4], [28, 0, 16.9])

  /* люди и AGV */
  const op = (L: LinePlan) => L.cageX[0] - 0.6
  const people: Person[] = [
    // операторы у ячеек: кладут детали в кондукторы
    person(k, dynamics, op(LINE1), LINE1.fixtures[1], Math.PI / 2, BLUE_SUIT, "work", null, 0),
    person(k, dynamics, op(LINE1), LINE1.fixtures[5], Math.PI / 2, GREY_SUIT, "work", null, 1.3),
    person(k, dynamics, op(LINE2), LINE2.fixtures[2], Math.PI / 2, BLUE_SUIT, "work", null, 2.1),
    person(k, dynamics, op(LINE2), LINE2.fixtures[6], Math.PI / 2, GREY_SUIT, "work", null, 5.2),
    person(k, dynamics, op(LINE3), LINE3.fixtures[1], Math.PI / 2, GREY_SUIT, "work", null, 0.7),
    person(k, dynamics, op(LINE3), LINE3.fixtures[7], Math.PI / 2, BLUE_SUIT, "work", null, 3.9),
    person(k, dynamics, CELLS.x + CELLS.size[0] / 2 + 1.6, CELLS.z[1], -Math.PI / 2, BLUE_SUIT, "work", null, 3.2),
    person(k, dynamics, CELLS.x + CELLS.size[0] / 2 + 1.6, CELLS.z[2], -Math.PI / 2, GREY_SUIT, "work", null, 1.9),
    // ручной пост линии 2: сварщик у двух кондукторов
    person(k, dynamics, -5.4, 15.0, Math.PI, GREY_SUIT, "work", null, 4.4),
    // подносят детали от тары к ячейкам
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "fetch", [[-53.8, -12], [-51.3, -12], [-51.3, -15.2]], 0.5),
    person(k, dynamics, 0, 0, 0, GREY_SUIT, "fetch", [[-18, -2.6], [-13.8, -2.6], [-13.8, -0.6]], 3),
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "fetch", [[16.2, -12.6], [17.1, -12.6], [17.1, -10.1]], 6),
    person(k, dynamics, 0, 0, 0, GREY_SUIT, "fetch", [[53.2, -6], [51.4, -6], [51.4, -11]], 1.7),
    // мастера с планшетами и проходящие по цеху
    person(k, dynamics, -22.8, 19, Math.PI * 0.85, "#4a5562", "tablet", null, 2.4),
    person(k, dynamics, 31.9, -6, Math.PI / 2, "#4a5562", "tablet", null, 6.6),
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "walk", [[-52, 28.6], [-12, 28.6]], 12),
    person(k, dynamics, 0, 0, 0, GREY_SUIT, "walk", [[12, 28.6], [52, 28.6]], 4),
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "walk", [[9.0, -30], [9.0, 18]], 7),
  ]
  // рыжая бегунья — по большому кругу цеха, в обход линий
  const runner = person(k, dynamics, 0, 0, 0, "#2f8f7d", "run", [[-58.5, 31.5], [58, 31.5], [58, -33.5], [38, -33.5], [38, 22], [-25, 22], [-25, -29], [-27.5, -29], [-27.5, 16], [-58.5, 16], [-58.5, 31.5]], 0)
  let shouting = false
  const agvs = [
    agv(k, dynamics, [[LANE.loopX[0], LANE.loopZ[1]], [LANE.loopX[1], LANE.loopZ[1]], [LANE.loopX[1], LANE.loopZ[0]], [LANE.loopX[0], LANE.loopZ[0]], [LANE.loopX[0], LANE.loopZ[1]]], 0),
    agv(k, dynamics, [[-56, 23.5], [56, 23.5], [56, 26.5], [-56, 26.5], [-56, 23.5]], 40),
  ]

  const robots = lines.flatMap((l) => l.robots)
  for (const i of DOWN_ROBOTS) robots[i].down = true
  // кольца — сразу в сцену (scene.ts), не в dynamics: instancer забирает оттуда все меши
  const rings = statusRings(robots)
  const fixtures = lines.flatMap((l) => l.fixtures)

  /* актёры сценариев инцидентов: созданы заранее (экземпляры собираются один раз), видны только в сценарии */
  const crewPeople = withIncidents ? [person(k, dynamics, 0, 0, 0, BLUE_SUIT, "walk", null, 9.1), person(k, dynamics, 0, 0, 0, GREY_SUIT, "walk", null, 2.7)] : []
  const crew: Actor[] = crewPeople.map((pp) => {
    pp.g.visible = false
    return {
      show: (on) => void (pp.g.visible = on),
      walk(path, d) {
        const L = pathLength(path)
        const at = along(path, Math.min(Math.max(d, 0), L - 0.0001))
        pp.g.position.set(at.x, 0, at.z)
        pp.g.rotation.y = at.rot
        pp.head.rotation.set(0, 0, 0)
        if (d > 0 && d < L) gait(pp, d * WALK_PHASE, clamp(d / 0.5) * clamp((L - d) / 0.5), false)
        else {
          rest(pp)
          for (const a of pp.arms) a.root.rotation.x = a.mid.rotation.x = 0
        }
      },
      work(x, z, rot, t) {
        pp.home = { x, z, rot }
        pp.g.position.set(x, 0, z)
        pp.g.rotation.y = rot
        pp.job = "work"
        animatePerson(pp, t)
        pp.job = "walk"
      },
      get pos() {
        return pp.g.position
      },
    }
  })
  const cartCargo: AgvCargo[] = ["panel", "empty", "stock", "stock"]
  const cartAgvs = withIncidents ? cartCargo.map((cargo) => agv(k, dynamics, [[0, 0], [1, 0]], 0, cargo)) : []
  const carts: Cart[] = cartAgvs.map((a) => {
    a.g.visible = false
    a.beacon.material.opacity = 0.9
    return {
      show: (on) => void (a.g.visible = on),
      at(x, z, rot) {
        a.g.position.set(x, 0.02, z)
        a.g.rotation.y = rot
      },
      get pos() {
        return a.g.position
      },
    }
  })
  const lane = agvs[1]
  const source = lines[2].fixtures[WELD_INSPECTION.fixture]
  let partInScenario = false
  let originalVisibility = true
  const plates: THREE.Object3D[] = []
  const stockStamp = tpl?.stockStamp
  const stockBox = tpl?.stockBox
  const binHeight = (i: number) => stockStamp ? .265 + i * .068 : .18 + i * .19
  if (withIncidents) {
    source.part.name = "incident-inspected-part"
    if (stockBox) {
      const bin = stockBox.clone()
      bin.position.set(SUPPLY_SLOT.x, 0, SUPPLY_SLOT.z)
      dynamics.add(bin)
    } else wireBox(k, dynamics, SUPPLY_SLOT.x, 0, SUPPLY_SLOT.z, BLUE, "#24477f", 1.4, 1.2, 0.95, null)
    for (let i = 0; i < 4; i++) {
      const plate = stockStamp?.clone() ?? k.box(dynamics, "metal", RAW, [0.85, 0.14, 1.0], [0, 0, 0])
      plate.name = `incident-supply-${i}`
      plate.position.set(SUPPLY_SLOT.x, binHeight(i), SUPPLY_SLOT.z)
      dynamics.add(plate)
      plates.push(plate)
    }
  }
  function supply(fraction: number, delivering: boolean) {
    plates.forEach((plate, i) => {
      const progress = clamp(plates.length * fraction - i)
      const inBinY = binHeight(i)
      plate.visible = delivering || progress >= 0.5
      if (delivering) {
        const from = cartAgvs[1].g.position
        const onAgvY = stockStamp ? from.y + .38 + inBinY : .61 + i * .18
        plate.position.set(lerp(from.x, SUPPLY_SLOT.x, progress), lerp(onAgvY, inBinY, progress) + Math.sin(progress * Math.PI) * 1.25, lerp(from.z, SUPPLY_SLOT.z, progress))
      } else plate.position.set(SUPPLY_SLOT.x, inBinY, SUPPLY_SLOT.z)
    })
  }

  return {
    wow: { head: runner.head, shouting: () => shouting },
    robots,
    status: rings.group,
    statusFocus: rings.focus,
    weldRobot: lines[2].robots[WELD_INSPECTION.robot],
    toolRoute(index) {
      // Та же кинематика, что у движущейся горелки; неподвижные выдержки не оставляют лишних точек.
      const rb = robots[index]
      const line = lines.find(l => l.robots.includes(rb))
      if (!line) return []
      const plan = line.plans[line.robots.indexOf(rb)]
      const saved = { z: rb.base.position.z, yaw: rb.j1.rotation.y, a: -rb.j2.rotation.z, e: rb.j3.rotation.z }
      const wrist = rb.j5.rotation.z
      const welding = rb.welding
      const points: THREE.Vector3[] = []
      const tip = new THREE.Vector3()
      for (let t = 0; t <= plan.T; t += 0.035) {
        planAt(rb, plan, t - plan.offset)
        rb.tip.getWorldPosition(tip)
        if (!points.length || points[points.length - 1].distanceToSquared(tip) >= 0.22 ** 2) points.push(tip.clone())
      }
      pose(rb, saved)
      rb.j5.rotation.z = wrist
      rb.welding = welding
      rb.tip.updateWorldMatrix(true, false)
      return points
    },
    actors: { crew, carts, laneAgv: (on) => void (lane.g.visible = on) },
    cargo: {
      openClamps: (opening) => openFixtureClamps(source, opening),
      partAt(x, height, z, yaw = source.rot) {
        if (!partInScenario) originalVisibility = source.part.visible
        partInScenario = true
        source.part.visible = true
        source.part.position.set(x, height - 0.98, z)
        source.part.rotation.y = yaw
      },
      supply,
      reset() {
        if (partInScenario) {
          source.part.position.set(source.x, 0, source.z)
          source.part.rotation.y = source.rot
          source.part.visible = originalVisibility
          partInScenario = false
        }
        supply(1, false)
      },
    },
    animate(t, reduced = false) {
      rings.update(t, reduced)
      for (const l of lines)
        l.robots.forEach((rb, i) => {
          const hold = rb.hold ?? (rb.down ? "freeze" : null)
          if (!hold) {
            rb.holdT = null
            planAt(rb, l.plans[i], t)
          } else {
            rb.holdT ??= t
            if (hold === "test") planAt(rb, l.plans[i], t)
            // рывки: поза из соседних моментов цикла, скачками
            else planAt(rb, l.plans[i], rb.holdT + (hold === "jitter" ? (Math.floor(t * 7) % 3) * 0.09 * Math.sin(t * 31) : 0))
            rb.welding = false
          }
        })
      for (const f of fixtures) if (!partInScenario || f !== source) fixtureAt(f, t)
      for (const p of people) animatePerson(p, t)
      shouting = runAt(runner, t)
      for (const a of agvs) {
        const L = pathLength(a.path)
        const at = along(a.path, t * 1.4 + a.offset)
        const ahead = along(a.path, t * 1.4 + a.offset + 1.2)
        a.g.position.set(at.x, 0.02, at.z)
        a.g.rotation.y = Math.atan2(ahead.x - at.x, ahead.z - at.z)
        a.beacon.material.opacity = 0.5 + 0.5 * Math.sin(t * 6 + L)
      }
    },
  }
}
