/*
 * Цех «Системы кузова»: зал, четыре участка сварки и всё живое в нём.
 *   Линия 1 — основание пола; линия 2 — боковины и каркас; линия 3 — каркас кузова; ячейки — мелкие узлы на поворотных столах.
 * Неподвижное строится в statics, подвижное (роботы, кузова, прижимы, AGV, люди) — в dynamics; оба — «скелеты» для instancer.ts.
 * Такт линии: кузова едут на один пост (move секунд), стоят, роботы варят; прижимы закрываются на время стоянки.
 * На каждом посту к кузову «привариваются» новые детали — видно, как он собирается по ходу линии.
 */
import * as THREE from "three"

import { clamp, hash } from "@/showcase/plant3d/util"

import { HALL } from "./floor"
import type { Kit, V3 } from "./kit"

const ORANGE = "#e66d12"
const YELLOW = "#f0b90f"
const GREEN = "#2f6b45"
const BLUE = "#2f5fb3"
const DARK = "#3a3e44"
const RAW = "#a8b0b8"
const WHITE = "#e3e6e9"

const smooth = (x: number) => {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/* ───────────── робот ───────────── */

type Pose = { yaw: number; a: number; e: number }
export type Robot = {
  j1: THREE.Group
  j2: THREE.Group
  j3: THREE.Group
  j5: THREE.Group
  tip: THREE.Object3D
  flash: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>
  seed: number
  welding: boolean
  points: Pose[]
}
const HOME: Pose = { yaw: 0, a: 0.05, e: 0.55 }

function robot(k: Kit, parent: THREE.Object3D, flashParent: THREE.Object3D, pos: V3, face: number, seed: number): Robot {
  const base = k.group(parent, pos, face)
  // постамент: плита с анкерами, «зебра» по краю, фланец
  k.rput(base, "paint", DARK, [1.05, 0.3, 1.05], [0, 0, 0])
  k.put(base, "hazard", "#ffffff", [1.08, 0.06, 1.08], [0, 0.3, 0])
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.cyl(base, "metal", "#9aa1a8", 0.04, 0.05, [sx * 0.42, 0.38, sz * 0.42], "y", true)
  k.cyl(base, "metal", "#55595e", 0.4, 0.08, [0, 0.4, 0])
  k.cone(base, "paint", ORANGE, 0.36, 0.2, [0, 0.52, 0])
  const j1 = k.group(base, [0, 0.62, 0])
  // поворотная колонна
  k.cyl(j1, "paint", ORANGE, 0.34, 0.14, [0, 0.07, 0])
  k.rput(j1, "paint", ORANGE, [0.62, 0.5, 0.58], [0.06, 0.08, 0])
  k.cyl(j1, "metal", "#3f4348", 0.13, 0.28, [-0.25, 0.4, 0.28], "z")
  k.cyl(j1, "metal", "#8d939a", 0.135, 0.04, [-0.25, 0.4, 0.43], "z")
  k.cyl(j1, "metal", "#3f4348", 0.11, 0.26, [-0.22, 0.24, -0.3], "z")
  const j2 = k.group(j1, [0.16, 0.56, 0])
  // плечо: ступица, звено, мотор и пружинный балансир
  k.cyl(j2, "paint", ORANGE, 0.22, 0.6, [0, 0, 0], "z")
  k.cyl(j2, "metal", "#8d939a", 0.12, 0.62, [0, 0, 0], "z")
  k.rbox(j2, "paint", ORANGE, [0.3, 1.2, 0.3], [0, 0.62, 0.02])
  k.cyl(j2, "metal", "#3f4348", 0.14, 0.2, [0, 0, -0.38], "z")
  k.cyl(j2, "paint", "#d5d8db", 0.06, 0.75, [-0.22, 0.42, 0.22])
  k.capsule(j2, "rubber", "#141518", 0.05, 1.15, [-0.18, 0.62, -0.2])
  const j3 = k.group(j2, [0, 1.24, 0])
  // предплечье: ступица локтя, кожух мотора-противовеса, звено, кабель
  k.cyl(j3, "paint", ORANGE, 0.19, 0.48, [0, 0, 0], "z")
  k.cyl(j3, "metal", "#8d939a", 0.1, 0.5, [0, 0, 0], "z")
  k.rbox(j3, "paint", ORANGE, [0.38, 0.32, 0.3], [0.12, 0.08, 0])
  k.cyl(j3, "paint", ORANGE, 0.12, 0.95, [0.72, 0.1, 0], "x")
  k.rbox(j3, "paint", DARK, [0.3, 0.3, 0.28], [-0.26, 0.06, 0])
  k.cyl(j3, "metal", "#3f4348", 0.1, 0.22, [-0.48, 0.06, 0], "x")
  k.capsule(j3, "rubber", "#141518", 0.045, 1.0, [0.55, 0.27, 0.06]).rotation.z = Math.PI / 2
  const j5 = k.group(j3, [1.22, 0.1, 0])
  // кисть и сварочные клещи / горелка
  k.cyl(j5, "paint", ORANGE, 0.1, 0.24, [0, 0, 0], "z")
  k.cyl(j5, "metal", "#2b2d30", 0.06, 0.12, [0.06, -0.08, 0])
  k.rbox(j5, "metal", "#4a4e54", [0.18, 0.16, 0.14], [0.08, -0.2, 0])
  k.cyl(j5, "metal", "#2b2d30", 0.035, 0.34, [0.08, -0.42, 0])
  k.cyl(j5, "metal", "#c9a46a", 0.03, 0.08, [0.08, -0.62, 0])
  const tip = new THREE.Object3D()
  tip.position.set(0.08, -0.68, 0)
  j5.add(tip)
  const flash = k.ball(flashParent, "add", "#bcd8ff", 0.16, [0, -50, 0]) as Robot["flash"]
  const r = (n: number) => hash(seed * 13.7 + n)
  const points: Pose[] = [0, 1, 2, 3].map((i) => ({ yaw: lerp(-0.55, 0.55, (i + r(i)) / 4), a: 0.5 + r(i + 10) * 0.25, e: -0.05 + r(i + 20) * 0.2 }))
  return { j1, j2, j3, j5, tip, flash, seed, welding: false, points }
}

function pose(rb: Robot, p: Pose) {
  rb.j1.rotation.y = p.yaw
  rb.j2.rotation.z = -p.a
  rb.j3.rotation.z = p.e
  // кисть держит горелку почти вертикально, с лёгким наклоном
  rb.j5.rotation.z = p.a - p.e - 0.15
}

/** Работа робота за стоянку: u 0…1 — доля стоянки; −1 — линия едет, робот дома. */
function robotAt(rb: Robot, u: number, t: number) {
  rb.welding = false
  if (u < 0) return pose(rb, HOME)
  const K = rb.points.length
  const inU = (u - 0.08) / 0.82
  if (inU < 0 || inU >= 1) {
    const back = inU < 0 ? smooth(u / 0.08) : 1 - smooth((u - 0.9) / 0.1)
    const p = inU < 0 ? rb.points[0] : rb.points[K - 1]
    return pose(rb, { yaw: lerp(HOME.yaw, p.yaw, back), a: lerp(HOME.a, p.a, back), e: lerp(HOME.e, p.e, back) })
  }
  const i = Math.min(K - 1, Math.floor(inU * K))
  const f = inU * K - i
  const from = rb.points[Math.max(0, i - 1)]
  const to = rb.points[i]
  const m = i === 0 ? 1 : smooth(f / 0.25)
  const sway = Math.sin(t * 9 + rb.seed) * 0.015
  pose(rb, { yaw: lerp(from.yaw, to.yaw, m) + sway, a: lerp(from.a, to.a, m), e: lerp(from.e, to.e, m) })
  rb.welding = f > 0.3 && Math.sin(t * 23 + rb.seed * 5) > -0.6
}

/* ───────────── кузов ───────────── */

type Part = { o: THREE.Object3D; stage: number }
type Body = { g: THREE.Group; parts: Part[] }

/** Кузов «в белом»: z — вперёд по ходу линии, начало — середина пола на высоте лонжеронов. stages — сколько постов на линии. */
function body(k: Kit, parent: THREE.Object3D, kind: "floor" | "full", stages: number): Body {
  const g = k.group(parent)
  const parts: Part[] = []
  const st = (f: number) => Math.max(0, Math.round(f * stages))
  const add = (f: number, ...o: THREE.Object3D[]) => o.forEach((x) => parts.push({ o: x, stage: st(f) }))
  // салазки-скид — всегда
  k.put(g, "metal", "#2a2c30", [0.12, 0.12, 4.4], [-0.55, -0.12, 0])
  k.put(g, "metal", "#2a2c30", [0.12, 0.12, 4.4], [0.55, -0.12, 0])
  // пол
  add(0, k.put(g, "metal", RAW, [1.56, 0.05, 3.9], [0, 0.06, 0]), k.put(g, "metal", "#949ca5", [0.3, 0.16, 2.2], [0, 0.1, 0.1]))
  for (const sx of [-1, 1]) {
    add(0, k.put(g, "metal", "#8f98a1", [0.12, 0.2, 3.9], [sx * 0.78, 0, 0]))
    add(0.2, k.put(g, "metal", "#9aa3ac", [0.1, 0.14, 1.2], [sx * 0.42, 0.02, 1.75]), k.put(g, "metal", "#9aa3ac", [0.1, 0.14, 1.0], [sx * 0.42, 0.02, -1.6]))
  }
  for (const z of [-0.9, 0, 0.9]) add(0.35, k.put(g, "metal", "#8a939c", [1.5, 0.08, 0.1], [0, 0.11, z]))
  if (kind === "floor") {
    for (const sx of [-1, 1]) add(0.6, k.put(g, "metal", "#a3abb3", [0.3, 0.06, 0.5], [sx * 0.35, 0.12, -0.4]), k.put(g, "metal", "#a3abb3", [0.3, 0.06, 0.5], [sx * 0.35, 0.12, 0.5]))
    add(0.8, k.put(g, "metal", "#97a0a9", [1.5, 0.35, 0.06], [0, 0.06, 1.3]), k.put(g, "metal", "#97a0a9", [1.4, 0.3, 0.06], [0, 0.06, -1.9]))
    return { g, parts }
  }
  // моторный щит, задняя панель, арки
  add(0.15, k.put(g, "metal", "#9aa2ab", [1.5, 0.62, 0.05], [0, 0.08, 1.05]), k.put(g, "metal", "#9aa2ab", [1.5, 0.5, 0.05], [0, 0.08, -1.92]))
  for (const sx of [-1, 1]) for (const z of [-1.35, 1.45]) add(0.15, k.put(g, "metal", "#8d969f", [0.24, 0.42, 0.8], [sx * 0.62, 0.08, z]))
  // боковины: стойки, порог, крыло, задняя четверть
  for (const sx of [-1, 1]) {
    const x = sx * 0.78
    add(
      0.4,
      k.beam(g, "metal", RAW, [x, 0.2, 1.0], [sx * 0.72, 1.22, 0.55], 0.08),
      k.beam(g, "metal", RAW, [x, 0.2, -0.15], [sx * 0.74, 1.27, -0.15], 0.11, 0.14),
      k.beam(g, "metal", RAW, [x, 0.2, -1.6], [sx * 0.72, 1.22, -1.05], 0.1),
      k.beam(g, "metal", RAW, [sx * 0.72, 1.24, 0.55], [sx * 0.72, 1.25, -1.05], 0.08),
      k.put(g, "metal", "#9ca5ae", [0.05, 0.45, 1.05], [x, 0.18, 1.55]),
      k.put(g, "metal", "#9ca5ae", [0.05, 0.55, 1.1], [x, 0.18, -1.45])
    )
  }
  // крыша: дуги, рамка стекла, панель
  for (const z of [-0.95, -0.25, 0.45]) add(0.6, k.put(g, "metal", "#8f98a1", [1.44, 0.05, 0.06], [0, 1.24, z]))
  add(0.6, k.put(g, "metal", "#8f98a1", [1.44, 0.07, 0.08], [0, 1.22, 0.57]))
  add(0.75, k.put(g, "metal", "#b1b9c1", [1.46, 0.03, 1.66], [0, 1.28, -0.24]))
  // двери, капот, крышка багажника
  for (const sx of [-1, 1]) add(0.9, k.put(g, "metal", "#a6aeb6", [0.05, 0.6, 1.05], [sx * 0.82, 0.24, 0.42]), k.put(g, "metal", "#a6aeb6", [0.05, 0.58, 0.9], [sx * 0.82, 0.24, -0.6]))
  const hood = k.box(g, "metal", "#aab2ba", [1.4, 0.04, 1.0], [0, 0.72, 1.55])
  hood.rotation.x = 0.12
  add(1, hood, k.put(g, "metal", "#aab2ba", [1.36, 0.04, 0.55], [0, 0.74, -1.72]))
  return { g, parts }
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

/** Ограждение по ломаной с проходами: gaps — номера отрезков, которые пропустить. */
function fenceLoop(k: Kit, p: THREE.Object3D, pts: [number, number][], gaps: number[] = []) {
  for (let i = 0; i < pts.length - 1; i++) if (!gaps.includes(i)) fence(k, p, pts[i], pts[i + 1])
}

function wireBox(k: Kit, p: THREE.Object3D, x: number, y: number, z: number, frame: string, mesh: string, w = 1.2, d = 1.0, h = 0.95, load = "#8e959c", rot = 0) {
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
  for (let i = 0; i < 4; i++) k.put(g, "metal", load, [w * 0.8, 0.12, d * 0.75], [0, 0.1 + i * 0.16, 0], (i % 2) * 0.04)
  return g
}

function rackColumn(k: Kit, p: THREE.Object3D, x: number, z0: number, z1: number, step: number, frame: string, mesh: string, levels = 2, rot = 0) {
  for (let z = z0, i = 0; z <= z1; z += step, i++) for (let l = 0; l < levels; l++) if (hash(x * 3 + i * 7 + l) > 0.12 || l === 0) wireBox(k, p, x, l * 1.02, z, frame, mesh, 1.2, 1.0, 0.95, hash(i + l) > 0.5 ? "#8e959c" : "#a5acb3", rot)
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

/** Пульт оператора с экраном и сигнальной колонной. */
function hmi(k: Kit, p: THREE.Object3D, x: number, z: number, rot = 0) {
  const g = k.group(p, [x, 0, z], rot)
  k.put(g, "paint", "#5d636a", [0.12, 1.2, 0.12], [0, 0, 0])
  k.put(g, "paint", "#d8dbde", [0.5, 0.36, 0.12], [0, 1.2, 0])
  k.box(g, "glow", "#5ab0ff", [0.4, 0.26, 0.01], [0, 1.38, 0.065])
  k.cyl(g, "paint", "#3a3d42", 0.04, 0.4, [0.2, 1.75, 0])
  k.cyl(g, "glow", "#38d26a", 0.05, 0.1, [0.2, 2.0, 0])
  k.cyl(g, "paint", "#b48a1a", 0.05, 0.1, [0.2, 2.1, 0])
  k.cyl(g, "paint", "#8a2a24", 0.05, 0.1, [0.2, 2.2, 0])
}

function platform(k: Kit, p: THREE.Object3D, x: number, z: number, w: number, d: number, h: number, stairSide: 1 | -1) {
  const g = k.group(p, [x, 0, z])
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.put(g, "paint", YELLOW, [0.1, h, 0.1], [(sx * w) / 2, 0, (sz * d) / 2])
  k.put(g, "metal", "#7d848b", [w, 0.08, d], [0, h, 0])
  const rail = (a: V3, b: V3) => k.beam(g, "paint", YELLOW, a, b, 0.05)
  for (const yy of [h + 0.55, h + 1.1]) {
    rail([-w / 2, yy, -d / 2], [w / 2, yy, -d / 2])
    rail([-w / 2, yy, d / 2], [w / 2, yy, d / 2])
    rail([(-stairSide * w) / 2, yy, -d / 2], [(-stairSide * w) / 2, yy, d / 2])
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.put(g, "paint", YELLOW, [0.05, 1.1, 0.05], [(sx * w) / 2, h, (sz * d) / 2])
  const steps = Math.round(h / 0.22)
  for (let i = 0; i < steps; i++) k.put(g, "metal", "#80878e", [0.9, 0.05, 0.28], [(stairSide * w) / 2 + stairSide * (0.15 + (steps - i) * 0.25), (i + 1) * 0.22 - 0.05, 0])
  rail([(stairSide * w) / 2, h + 1.0, 0.48], [(stairSide * w) / 2 + stairSide * (steps + 0.5) * 0.25, 1.0, 0.48])
  rail([(stairSide * w) / 2, h + 1.0, -0.48], [(stairSide * w) / 2 + stairSide * (steps + 0.5) * 0.25, 1.0, -0.48])
}

/** Закрытый пост (зелёная кабина у входа линии или станция выгрузки): проём к линии со стороны open. */
function booth(k: Kit, p: THREE.Object3D, x: number, z: number, color: string, open: 1 | -1, w = 5.4, d = 6.2, h = 4.4) {
  const g = k.group(p, [x, 0, z])
  const t = 0.1
  k.put(g, "paint", color, [t, h, d], [-w / 2, 0, 0])
  k.put(g, "paint", color, [t, h, d], [w / 2, 0, 0])
  k.put(g, "paint", color, [w, h, t], [0, 0, (-open * d) / 2])
  // стена с проёмом под кузов
  const ow = 2.6
  const oh = 2.6
  k.put(g, "paint", color, [(w - ow) / 2, h, t], [-(w + ow) / 4, 0, (open * d) / 2])
  k.put(g, "paint", color, [(w - ow) / 2, h, t], [(w + ow) / 4, 0, (open * d) / 2])
  k.put(g, "paint", color, [ow, h - oh, t], [0, oh, (open * d) / 2])
  k.put(g, "hazard", "#ffffff", [ow + 0.1, 0.12, t + 0.04], [0, oh - 0.12, (open * d) / 2])
  // рёбра жёсткости и крыша
  for (let i = -2; i <= 2; i++) {
    k.put(g, "paint", "#244f35", [0.06, h, 0.12], [-w / 2 - 0.05, 0, (i * d) / 5])
    k.put(g, "paint", "#244f35", [0.06, h, 0.12], [w / 2 + 0.05, 0, (i * d) / 5])
  }
  k.put(g, "metal", "#6f767d", [w + 0.1, 0.1, d + 0.1], [0, h, 0])
  k.put(g, "metal", "#9aa1a8", [1.4, 0.6, 1.0], [-1, h + 0.1, -1])
  k.cyl(g, "metal", "#7c838a", 0.35, 0.5, [1.2, h + 0.35, 1.2])
  for (const sx of [-1, 1]) {
    k.beam(g, "paint", YELLOW, [(sx * w) / 2, h + 1.0, -d / 2], [(sx * w) / 2, h + 1.0, d / 2], 0.05)
    for (let i = 0; i <= 4; i++) k.put(g, "paint", YELLOW, [0.05, 1.0, 0.05], [(sx * w) / 2, h, -d / 2 + (i * d) / 4])
  }
  k.beam(g, "paint", YELLOW, [-w / 2, h + 1.0, -d / 2], [w / 2, h + 1.0, -d / 2], 0.05)
  k.beam(g, "paint", YELLOW, [-w / 2, h + 1.0, d / 2], [w / 2, h + 1.0, d / 2], 0.05)
  // световая полоса над проёмом
  k.box(g, "glow", "#ffe9b8", [1.6, 0.06, 0.04], [0, oh + 0.3, (open * d) / 2 + open * 0.07])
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
    k.box(p, "glow", "#fff6e2", [1.1, 0.04, 0.36], [x, h - 1.57, z0 + 1.2])
  }
  for (let z = z0 + bay / 2; z < z1; z += bay)
    for (const x of [x0 + 1.2, x1 - 1.2]) {
      k.put(p, "paint", "#4a4f55", [0.5, 0.2, 1.3], [x, h - 1.55, z])
      k.box(p, "glow", "#fff6e2", [0.36, 0.04, 1.1], [x, h - 1.57, z])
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
  for (const x of [-38, -6, 22, 47])
    for (let z = -26; z <= 18; z += 7) {
      k.cyl(roof, "metal", "#2d3034", 0.015, 2.0, [x, h - 0.2, z], "y", true)
      k.cone(roof, "paint", "#3a3e44", 0.38, 0.28, [x, h - 1.3, z])
      k.cyl(roof, "glow", "#fff3dc", 0.3, 0.02, [x, h - 1.45, z])
    }
}

/* ───────────── линии ───────────── */

type LineDef = {
  name: string
  x: number
  /** Вход (кабина) — слот 0; посты 1…n; выход — слот n+1. */
  z0: number
  n: number
  pitch: number
  /** Такт и сколько из него линия едет. */
  T: number
  move: number
  offset: number
  body: "floor" | "full"
  robots: [station: number, side: 1 | -1][]
  exit: string
}

export const LINES: LineDef[] = [
  { name: "Линия 1 · основание пола", x: -38, z0: -27, n: 7, pitch: 5, T: 13, move: 3.2, offset: 0, body: "floor", robots: [[2, 1], [3, -1], [5, 1]], exit: WHITE },
  { name: "Линия 2 · боковины", x: -6, z0: -27, n: 8, pitch: 4.6, T: 12, move: 3, offset: 4.1, body: "full", robots: [[2, -1], [3, -1], [4, -1], [5, -1], [6, 1]], exit: "#c9cdd1" },
  { name: "Линия 3 · каркас кузова", x: 22, z0: -26, n: 8, pitch: 4.8, T: 14, move: 3.4, offset: 8.3, body: "full", robots: [[2, 1], [3, 1], [4, -1], [5, 1], [6, 1]], exit: BLUE },
]

type Line = Omit<LineDef, "robots"> & { bodies: Body[]; robots: Robot[]; clamps: THREE.Group[] }

function buildLine(k: Kit, st: THREE.Object3D, dyn: THREE.Object3D, fx: THREE.Object3D, def: LineDef, li: number): Line {
  const { x, z0, n, pitch } = def
  const zEnd = z0 + (n + 1) * pitch
  booth(k, st, x, z0, GREEN, 1)
  booth(k, st, x, zEnd, def.exit, -1, 5.0, 5.4, 3.6)
  platform(k, st, x - 4.4, z0 + 1.2, 2.2, 2.4, 2.6, -1)
  // путь конвейера: рельсы, шпалы, мостки по бокам
  const len = zEnd - z0
  const zc = (z0 + zEnd) / 2
  for (const sx of [-1, 1]) {
    k.put(st, "metal", "#5f666d", [0.16, 0.55, len], [x + sx * 0.55, 0, zc])
    k.put(st, "metal", "#b4bac0", [0.1, 0.06, len], [x + sx * 0.55, 0.55, zc])
    k.put(st, "metal", "#a8aeb4", [1.15, 0.14, len - 4], [x + sx * 1.55, 0, zc])
    k.put(st, "paint", YELLOW, [0.06, 0.02, len - 4], [x + sx * 2.1, 0.14, zc])
  }
  for (let z = z0 + 1; z < zEnd; z += 1.2) k.put(st, "metal", "#4d5359", [1.3, 0.12, 0.16], [x, 0, z])
  const clamps: THREE.Group[] = []
  for (let s = 1; s <= n; s++) {
    const z = z0 + s * pitch
    // стол-кондуктор: рама, опоры, базирующие штыри
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        k.put(st, "metal", "#6d747b", [0.14, 0.62, 0.14], [x + sx * 0.75, 0, z + sz * 1.6])
        k.put(st, "metal", "#c7a352", [0.06, 0.14, 0.06], [x + sx * 0.6, 0.66, z + sz * 1.6])
      }
    k.put(st, "metal", "#7b828a", [1.7, 0.1, 0.14], [x, 0.56, z - 1.6])
    k.put(st, "metal", "#7b828a", [1.7, 0.1, 0.14], [x, 0.56, z + 1.6])
    // прижимные стойки с поворотными прижимами
    for (const sx of [-1, 1])
      for (const sz of [-1.1, 0.2, 1.3]) {
        k.put(st, "paint", "#4f565d", [0.16, 1.05, 0.16], [x + sx * 1.05, 0, z + sz])
        const c = k.group(dyn, [x + sx * 1.05, 1.08, z + sz], sx > 0 ? Math.PI : 0)
        k.box(c, "paint", "#1f5fa6", [0.5, 0.08, 0.1], [0.25, 0, 0])
        k.box(c, "metal", "#c7a352", [0.06, 0.14, 0.06], [0.48, -0.08, 0])
        clamps.push(c)
      }
    // пульт у каждого второго поста, пакеты кабеля
    if (s % 2 === 0) hmi(k, st, x + (li === 1 ? 3.0 : -3.0), z + 1.7, li === 1 ? -Math.PI / 2 : Math.PI / 2)
    k.put(st, "rubber", "#1c1e21", [0.3, 0.12, 1.4], [x - 1.55, 0.14, z])
  }
  // ограждение с проходами
  const zf0 = z0 + 3.4
  const zf1 = zEnd - 2.9
  fenceLoop(k, st, [[x - 3.6, zf0], [x - 3.6, zf1]])
  fenceLoop(k, st, [[x + 3.6, zf0], [x + 3.6, zf1]])
  fenceLoop(k, st, [[x - 3.6, zf1], [x - 2.5, zf1]])
  fenceLoop(k, st, [[x + 2.5, zf1], [x + 3.6, zf1]])
  // кузова
  const bodies: Body[] = []
  for (let i = 0; i <= n; i++) bodies.push(body(k, dyn, def.body, n))
  // роботы — на постаментах между столом и ограждением
  const robots = def.robots.map(([s, side], i) => robot(k, dyn, fx, [x + side * 2.65, 0, z0 + s * pitch + (i % 2 ? 0.5 : -0.5)], side > 0 ? Math.PI : 0, li * 10 + i + 1))
  // шкафы роботов за ограждением
  def.robots.forEach(([s, side], i) => cabinet(k, st, x + side * 4.5, z0 + s * pitch + (i % 2 ? 0.8 : -0.8), "#d4d7da", side > 0 ? -Math.PI / 2 : Math.PI / 2, 0.9, 1.9))
  return { ...def, bodies, robots, clamps }
}

/** Такт линии на момент t: сколько постов пройдено (дробно — в движении) и доля стоянки (−1 — едет). */
function lineClock(l: Pick<LineDef, "offset" | "T" | "move">, t: number) {
  const tt = t + l.offset
  const cycle = Math.floor(tt / l.T)
  const f = tt - cycle * l.T
  const moving = f < l.move
  return { pos: cycle + (moving ? smooth(f / l.move) : 1), dwell: moving ? -1 : (f - l.move) / (l.T - l.move) }
}

function animateLine(l: Line, t: number) {
  const { pos, dwell } = lineClock(l, t)
  const slots = l.n + 1
  l.bodies.forEach((b, i) => {
    const s = (((i + pos) % slots) + slots) % slots
    const station = Math.floor(s + 1e-6)
    b.g.position.set(l.x, 0.72, l.z0 + s * l.pitch)
    b.g.visible = s > 0.02
    for (const p of b.parts) p.o.visible = station > p.stage || (station === p.stage && (dwell < 0 ? s - station > 0.001 || p.stage === 0 : dwell > 0.5))
  })
  // прижимы закрыты на время стоянки
  const close = dwell < 0 ? 0 : smooth(dwell / 0.06) * (1 - smooth((dwell - 0.93) / 0.07))
  for (const c of l.clamps) c.rotation.z = lerp(1.1, -0.1, close)
  l.robots.forEach((r, i) => robotAt(r, dwell < 0 ? -1 : clamp((dwell - i * 0.02) / 0.96), t))
}

/* ───────────── ячейки мелких узлов ───────────── */

type Cell = { table: THREE.Group; robot: Robot; offset: number }

function buildCells(k: Kit, st: THREE.Object3D, dyn: THREE.Object3D, fx: THREE.Object3D): Cell[] {
  const cells: Cell[] = []
  ;[-21, -9.5, 2].forEach((z, i) => {
    const x = 46.5
    fenceLoop(k, st, [[x - 5, z - 4.4], [x + 4.2, z - 4.4], [x + 4.2, z + 4.4], [x - 5, z + 4.4]], [])
    fence(k, st, [x - 5, z - 4.4], [x - 5, z - 1])
    fence(k, st, [x - 5, z + 1.6], [x - 5, z + 4.4])
    // световая завеса у загрузки
    k.put(st, "paint", "#2c2f33", [0.1, 1.8, 0.1], [x - 5, 0, z - 0.6])
    k.put(st, "paint", "#2c2f33", [0.1, 1.8, 0.1], [x - 5, 0, z + 1.2])
    k.put(st, "glow", "#ff6a3d", [0.03, 1.6, 0.03], [x - 4.95, 0.1, z - 0.6])
    // сварочный источник и шкаф ячейки
    const m = k.group(st, [x + 2.6, 0, z - 2.6])
    k.put(m, "paint", WHITE, [2.0, 2.2, 1.4], [0, 0, 0])
    k.put(m, "paint", "#2c3035", [1.6, 0.8, 0.02], [0, 1.1, 0.71])
    k.box(m, "glow", "#5ab0ff", [0.4, 0.3, 0.01], [-0.4, 1.5, 0.725])
    k.put(m, "metal", "#9aa1a8", [1.2, 0.3, 1.0], [0, 2.2, 0])
    cabinet(k, st, x + 3.4, z + 2.6, WHITE, -Math.PI / 2, 1.0, 2.1)
    // поворотный стол: основание и кондукторы с двух сторон
    k.cyl(st, "paint", DARK, 1.0, 0.55, [x - 1.8, 0.275, z + 0.3])
    const table = k.group(dyn, [x - 1.8, 0.55, z + 0.3])
    k.put(table, "metal", "#7b828a", [3.4, 0.12, 1.1], [0, 0, 0])
    k.put(table, "paint", YELLOW, [0.12, 1.2, 1.1], [0, 0.12, 0])
    for (const sx of [-1, 1]) {
      k.put(table, "metal", "#a3abb3", [1.1, 0.25, 0.7], [sx * 1.1, 0.12, 0])
      k.put(table, "metal", RAW, [0.9, 0.35, 0.12], [sx * 1.1, 0.37, 0.15])
      k.put(table, "paint", "#1f5fa6", [0.1, 0.3, 0.1], [sx * 1.55, 0.12, -0.3])
      k.put(table, "paint", "#1f5fa6", [0.1, 0.3, 0.1], [sx * 0.65, 0.12, -0.3])
    }
    const rb = robot(k, dyn, fx, [x + 0.8, 0, z + 0.3], Math.PI, 40 + i)
    cells.push({ table, robot: rb, offset: i * 3.3 })
    hmi(k, st, x - 5.6, z - 1.8, Math.PI / 2)
  })
  return cells
}

function animateCells(cells: Cell[], t: number) {
  const T = 11
  const turn = 2.2
  for (const c of cells) {
    const tt = t + c.offset
    const cycle = Math.floor(tt / T)
    const f = tt - cycle * T
    c.table.rotation.y = Math.PI * (cycle + (f < turn ? smooth(f / turn) : 1))
    robotAt(c.robot, f < turn ? -1 : clamp((f - turn) / (T - turn)), t)
  }
}

/* ───────────── люди и AGV ───────────── */

type Limb = { root: THREE.Group; mid: THREE.Group }
type Job = "work" | "walk" | "fetch" | "tablet" | "run"
type Person = {
  g: THREE.Group
  hips: THREE.Group
  chest: THREE.Group
  head: THREE.Group
  legs: Limb[]
  arms: Limb[]
  item: THREE.Object3D | null
  job: Job
  path: [number, number][] | null
  home: { x: number; z: number; rot: number }
  speed: number
  offset: number
}

const SKIN = ["#d8a988", "#c99572", "#e2b896", "#b9805d"]

/** Человек с суставами: таз → корпус → голова; плечо → локоть; бедро → колено. Лицом по +z. */
function person(k: Kit, p: THREE.Object3D, x: number, z: number, rot: number, suit: string, job: Job, path: [number, number][] | null = null, offset = 0): Person {
  const n = Math.floor(hash(offset * 7.1 + x) * 4)
  const g = k.group(p, [x, 0, z], rot)
  const hips = k.group(g, [0, 0.93, 0])
  k.rbox(hips, "matte", "#28303b", [0.36, 0.2, 0.22], [0, 0, 0])
  const legs = [-1, 1].map((sx): Limb => {
    const root = k.group(hips, [sx * 0.1, -0.04, 0])
    k.capsule(root, "matte", "#2a3442", 0.075, 0.48, [0, -0.22, 0])
    const mid = k.group(root, [0, -0.45, 0])
    k.capsule(mid, "matte", "#2a3442", 0.065, 0.46, [0, -0.2, 0])
    k.rput(mid, "rubber", "#1a1a1a", [0.13, 0.09, 0.27], [0, -0.48, 0.04])
    return { root, mid }
  })
  const chest = k.group(hips, [0, 0.08, 0])
  k.capsule(chest, "matte", suit, 0.17, 0.62, [0, 0.27, 0])
  k.rbox(chest, "matte", "#d7ff3a", [0.37, 0.07, 0.3], [0, 0.22, 0])
  k.rbox(chest, "matte", "#d7ff3a", [0.37, 0.07, 0.3], [0, 0.38, 0])
  k.box(chest, "glow", "#f4f4f4", [0.3, 0.025, 0.02], [0, 0.3, 0.155])
  const head = k.group(chest, [0, 0.62, 0])
  k.capsule(head, "matte", SKIN[n], 0.05, 0.12, [0, 0.02, 0])
  k.ball(head, "matte", SKIN[n], 0.11, [0, 0.15, 0.01])
  if (job === "run") {
    // рыжая: пышные волосы, чёлка и хвост
    const HAIR = "#d4561c"
    k.dome(head, "matte", HAIR, 0.128, [0, 0.16, -0.01])
    k.ball(head, "matte", HAIR, 0.1, [0, 0.13, -0.06])
    k.box(head, "matte", HAIR, [0.2, 0.04, 0.06], [0, 0.24, 0.08])
    const tail = k.group(head, [0, 0.2, -0.12])
    k.capsule(tail, "matte", "#c54a14", 0.055, 0.3, [0, -0.12, -0.03])
    k.ball(head, "matte", "#e8531f", 0.03, [0, 0.21, -0.11])
  } else {
    const helmet = job === "tablet" ? "#f4f4f4" : suit === "#2d4f8f" ? "#f2c200" : "#e8531f"
    k.dome(head, "paint", helmet, 0.135, [0, 0.18, 0])
    k.cyl(head, "paint", helmet, 0.14, 0.015, [0, 0.18, 0.03])
  }
  k.box(head, "matte", "#1d2228", [0.16, 0.04, 0.02], [0, 0.17, 0.1])
  const arms = [-1, 1].map((sx): Limb => {
    const root = k.group(chest, [sx * 0.23, 0.5, 0])
    k.capsule(root, "matte", suit, 0.06, 0.34, [0, -0.15, 0])
    const mid = k.group(root, [0, -0.3, 0])
    k.capsule(mid, "matte", suit, 0.052, 0.3, [0, -0.13, 0])
    k.rbox(mid, "matte", "#2f3237", [0.09, 0.1, 0.07], [0, -0.3, 0])
    return { root, mid }
  })
  let item: THREE.Object3D | null = null
  if (job === "tablet") item = k.rbox(arms[1].mid, "paint", "#1d2025", [0.2, 0.02, 0.28], [-0.08, -0.32, 0.08])
  if (job === "fetch") {
    item = k.group(chest, [0, 0.12, 0.34])
    k.put(item, "metal", RAW, [0.55, 0.08, 0.35], [0, 0, 0])
    k.put(item, "metal", "#949ca5", [0.4, 0.12, 0.06], [0, 0.08, 0.1])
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
  })
  pp.hips.position.y = 0.93 + Math.abs(Math.cos(ph)) * 0.035 * amp - 0.02 * amp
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
  for (const l of pp.legs) l.root.rotation.x = l.mid.rotation.x = 0
  pp.hips.position.y = 0.93
  pp.hips.rotation.x = 0
  pp.chest.rotation.set(0, 0, 0)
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
    gait(pp, d * 3.2, Math.max(0.15, amp), carrying)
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
  pp.head.rotation.x = bend * 0.3
}

type Agv = { g: THREE.Group; path: [number, number][]; offset: number; beacon: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial> }

function agv(k: Kit, p: THREE.Object3D, path: [number, number][], offset: number): Agv {
  const g = k.group(p)
  k.put(g, "paint", "#d9dcdf", [1.1, 0.3, 1.7], [0, 0.08, 0])
  k.put(g, "paint", ORANGE, [1.12, 0.06, 1.72], [0, 0.22, 0])
  k.put(g, "rubber", "#141518", [1.0, 0.1, 1.6], [0, 0, 0])
  k.cyl(g, "paint", "#25282c", 0.08, 0.1, [0, 0.43, 0.75])
  const beacon = k.cyl(g, "add", "#2f9bff", 0.06, 0.06, [0.45, 0.42, 0.7]) as Agv["beacon"]
  wireBox(k, g, 0, 0.38, 0, BLUE, "#2b4f8a", 1.0, 1.2, 0.8)
  return { g, path, offset, beacon }
}

/* ───────────── сборка цеха ───────────── */

export type Shop = {
  /** Бегунья: голова — над ней облачко «ВАУ!»; shouting — кричит ли сейчас. */
  wow: { head: THREE.Object3D; shouting: () => boolean }
  robots: Robot[]
  animate: (t: number) => void
}

export function buildShop(k: Kit, statics: THREE.Object3D, dynamics: THREE.Object3D, flashes: THREE.Object3D): Shop {
  hall(k, statics)
  const lines = LINES.map((d, i) => buildLine(k, statics, dynamics, flashes, d, i))
  const cells = buildCells(k, statics, dynamics, flashes)

  /* участок линии 1: колонны синей тары по обе стороны, шкаф выгрузки, красная тележка */
  rackColumn(k, statics, -44.4, -20, 12.5, 2.35, BLUE, "#24477f")
  rackColumn(k, statics, -31.6, -20, 12.5, 2.35, BLUE, "#24477f", 1)
  for (let z = -19.5; z <= 11; z += 4.7) pallet(k, statics, -48.6, z, hash(z) > 0.5 ? "sheets" : "boxes", Math.PI / 2)
  cabinet(k, statics, -33.6, 17.2, WHITE, 0, 1.6, 2.2)
  cabinet(k, statics, -42.6, 17.4, "#cfd3d7", 0, 1.0, 1.4)
  k.put(statics, "paint", "#b3261e", [1.2, 0.8, 0.9], [-30.5, 0.2, 18.5])
  for (const [dx, dz] of [[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]]) k.cyl(statics, "rubber", "#151515", 0.1, 0.08, [-30.5 + dx, 0.1, 18.5 + dz], "x")
  k.put(statics, "paint", "#1f4f9a", [1.0, 1.0, 0.8], [-42.8, 0, 19.6])
  k.put(statics, "paint", "#d7dadd", [1.3, 1.1, 1.0], [-36.5, 0, 21.3])
  k.put(statics, "paint", "#b5261d", [1.0, 0.35, 1.0], [-36.5, 1.1, 21.3])

  /* участок линии 2: белая сетчатая тара на местах, синие шкафы справа, тара у фронта */
  for (let z = -18.4; z <= 12; z += 3.1) {
    wireBox(k, statics, -16.6, 0.12, z + 0.55, "#cfd3d7", "#9aa0a6", 1.4, 1.1, 1.0)
    if (hash(z * 2) > 0.3) wireBox(k, statics, -14.1, 0.12, z + 0.55, "#cfd3d7", "#9aa0a6", 1.4, 1.1, 1.0)
    if (hash(z * 5) > 0.55) pallet(k, statics, 3.5, z + 1.1, "sheets")
    if (hash(z * 7) > 0.6) pallet(k, statics, 6.1, z + 1.1, "boxes")
  }
  for (let z = 4; z <= 13; z += 1.4) cabinet(k, statics, 1.0, z, BLUE, -Math.PI / 2, 1.2, 1.8)
  for (let i = 0; i < 6; i++) wireBox(k, statics, -9.6 + (i % 3) * 1.6, 0, 18.6 + Math.floor(i / 3) * 1.5, "#d5d8db", "#a0a6ac", 1.3, 1.2, 1.0)
  rackColumn(k, statics, -19, 18.5, 21, 1.4, BLUE, "#24477f", 2, Math.PI / 2)
  // тележка-рокла в проходе
  const cart = k.group(statics, [7.5, 0, 16.5])
  k.put(cart, "paint", YELLOW, [1.0, 0.06, 1.4], [0, 0.25, 0])
  for (const sx of [-1, 1]) k.put(cart, "paint", YELLOW, [0.05, 1.0, 0.05], [sx * 0.48, 0.25, -0.68])
  k.beam(cart, "paint", YELLOW, [-0.48, 1.25, -0.68], [0.48, 1.25, -0.68], 0.05)
  for (const [dx, dz] of [[-0.4, -0.55], [0.4, -0.55], [-0.4, 0.55], [0.4, 0.55]]) k.cyl(cart, "rubber", "#151515", 0.1, 0.06, [dx, 0.1, dz], "x")
  pallet(k, cart, 0, 0, "sheets")
  cart.children[cart.children.length - 1].position.y = 0.28

  /* участок линии 3: колонна синих стеллажей слева, белые шкафы справа, станция выгрузки и красный контейнер */
  rackColumn(k, statics, 16.1, -21, 15, 2.25, BLUE, "#24477f", 2)
  for (let z = -20; z <= 12; z += 2.6) cabinet(k, statics, 28.7, z, "#dfe2e5", -Math.PI / 2, 1.3, 1.7)
  k.put(statics, "paint", "#b3261e", [1.3, 0.9, 1.1], [18.6, 0.15, 20.6])
  for (let z = -18; z <= 12; z += 5) for (const sx of [-1, 1]) k.put(statics, "paint", YELLOW, [0.15, 1.1, 0.15], [32.5 + sx * 0.0, 0, z + sx * 0.6])

  /* ячейки: синие стеллажи вдоль правой стены, поддоны, красный ящик */
  rackColumn(k, statics, 55.4, -24, 10, 2.25, BLUE, "#24477f", 2)
  for (let z = -22; z <= 8; z += 3.4) pallet(k, statics, 52.4, z, hash(z + 3) > 0.4 ? "sheets" : "none")
  k.put(statics, "paint", "#b3261e", [1.2, 0.8, 1.0], [53.5, 0.1, -25.6])
  for (let x = 41; x <= 51; x += 2.2) wireBox(k, statics, x, 0, 13.4, "#cfd3d7", "#9aa0a6", 1.4, 1.1, 1.0)

  /* отбойники у колонн проезда */
  for (const x of [-25, 10, 34]) {
    k.put(statics, "hazard", "#ffffff", [0.3, 1.0, 0.3], [x, 0, 24.8])
    k.put(statics, "hazard", "#ffffff", [0.3, 1.0, 0.3], [x, 0, 27.6])
  }

  /* люди и AGV */
  const BLUE_SUIT = "#2d4f8f"
  const GREY_SUIT = "#3a3f46"
  const people: Person[] = [
    // у постов загрузки
    person(k, dynamics, -40.6, -12.2, Math.PI / 2, BLUE_SUIT, "work", null, 0),
    person(k, dynamics, -35.5, 3, -Math.PI / 2, GREY_SUIT, "work", null, 1.3),
    person(k, dynamics, -8.5, -17.6, Math.PI / 2, BLUE_SUIT, "work", null, 2.1),
    person(k, dynamics, -3.5, 10.6, -Math.PI / 2, GREY_SUIT, "work", null, 5.2),
    person(k, dynamics, 24.5, -15.4, -Math.PI / 2, GREY_SUIT, "work", null, 0.7),
    person(k, dynamics, 19.5, 6.8, Math.PI / 2, BLUE_SUIT, "work", null, 3.9),
    person(k, dynamics, 41.6, -9.2, Math.PI / 2, BLUE_SUIT, "work", null, 3.2),
    person(k, dynamics, 41.6, 2.6, Math.PI / 2, GREY_SUIT, "work", null, 1.9),
    person(k, dynamics, 41.6, -20.7, Math.PI / 2, BLUE_SUIT, "work", null, 4.4),
    // подносят детали от тары к постам
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "fetch", [[-43.2, -3], [-41.6, -3], [-41.6, -7.6]], 0.5),
    person(k, dynamics, 0, 0, 0, GREY_SUIT, "fetch", [[-14, -6.2], [-11.2, -6.2], [-9.6, -8]], 3),
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "fetch", [[17.3, 1.5], [19.2, 1.5], [19.4, -1.6]], 6),
    person(k, dynamics, 0, 0, 0, GREY_SUIT, "fetch", [[52.4, -5], [49, -5], [45.3, -8.6]], 1.7),
    // мастера с планшетами и проходящие по цеху
    person(k, dynamics, -26.5, 22, Math.PI * 0.85, "#4a5562", "tablet", null, 2.4),
    person(k, dynamics, 11, -4, -Math.PI / 2, "#4a5562", "tablet", null, 6.6),
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "walk", [[-23.6, 23], [-23.6, -14], [-19.2, -14]], 0),
    person(k, dynamics, 0, 0, 0, GREY_SUIT, "walk", [[34.2, -28], [34.2, 18], [30, 23]], 7),
    person(k, dynamics, 0, 0, 0, BLUE_SUIT, "walk", [[-52, 25.5], [-12, 25.5]], 12),
    person(k, dynamics, 0, 0, 0, GREY_SUIT, "walk", [[12, 27.5], [52, 27.5]], 4),
  ]
  // рыжая бегунья — по большому кругу цеха
  const runner = person(k, dynamics, 0, 0, 0, "#2f8f7d", "run", [[-53, 29], [57.6, 29], [57.6, -31], [37, -31], [37, 22], [-24.5, 22], [-24.5, -34], [-53, -34], [-53, 29]], 0)
  let shouting = false
  const loop: [number, number][] = [[-23, 24], [35.5, 24], [35.5, -32.8], [-23, -32.8], [-23, 24]]
  const agvs = [agv(k, dynamics, loop, 0), agv(k, dynamics, loop, 60)]

  const robots = [...lines.flatMap((l) => l.robots), ...cells.map((c) => c.robot)]

  return {
    wow: { head: runner.head, shouting: () => shouting },
    robots,
    animate(t) {
      for (const l of lines) animateLine(l, t)
      animateCells(cells, t)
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
