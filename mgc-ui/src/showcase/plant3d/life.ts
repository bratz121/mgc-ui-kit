/*
 * «Живой цех»: погрузчики, люди, AGV и сигнальные колонны станков (из ролика «300 секунд», film/p3d/life.js).
 * Маршруты — agents.json: точки по свободным проходам плана. Всё — чистая функция времени t.
 * Здесь только «скелеты» объектов: рисует их instancer.ts — одним вызовом на каждую деталь.
 */
import * as THREE from "three"

type Point = [number, number]
export type Agents = {
  fork: { pts: Point[]; stops: number[] }[]
  ppl: { pts: Point[]; stops: number[]; seed: number }[]
  agv: { pts: Point[]; stops: number[] }[]
  /** x, y плана, высота и номер станка, на котором колонна. */
  andon: [number, number, number, number?][]
}

const fract = (x: number) => x - Math.floor(x)
const hash = (n: number) => fract(Math.sin(n * 127.1) * 43758.5453)

const ha = new THREE.Vector2()
const hb = new THREE.Vector2()
const pos = new THREE.Vector2()

/** Замкнутая ломаная: постоянная скорость, остановки на точках stops. */
class Track {
  p: THREE.Vector2[]
  c: number[]
  L: number
  v: number
  dw: number
  st: number[]
  T: number
  ph: number

  constructor(pts: Point[], stops: number[], v: number, dwell: number, phase: number) {
    this.p = pts.map(([x, y]) => new THREE.Vector2(x - 960, y - 540))
    const n = this.p.length
    this.c = [0]
    for (let i = 1; i <= n; i++) this.c.push(this.c[i - 1] + this.p[i % n].distanceTo(this.p[i - 1]))
    this.L = this.c[n]
    this.v = v
    this.dw = dwell
    this.st = [...new Set(stops.map((s) => Math.min(s, n - 1)))].sort((a, b) => a - b).map((i) => this.c[i])
    if (!this.st.length) this.st = [0]
    this.T = this.L / v + this.st.length * dwell
    this.ph = phase * this.T
  }

  /** Точка маршрута на пути s — в out (без новых объектов в кадре: мусорщик не дёргает анимацию). */
  at(s: number, out = new THREE.Vector2()) {
    s = ((s % this.L) + this.L) % this.L
    let lo = 0
    let hi = this.c.length - 1
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1
      if (this.c[m] <= s) lo = m
      else hi = m
    }
    const a = this.p[lo]
    const b = this.p[(lo + 1) % this.p.length]
    const k = (s - this.c[lo]) / Math.max(1e-6, this.c[lo + 1] - this.c[lo])
    return out.set(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k)
  }

  /** Где агент в момент t: s — путь по маршруту, moving — едет, u — доля стоянки. */
  state(t: number) {
    let r = (((t + this.ph) % this.T) + this.T) % this.T
    const s0 = this.st[0]
    for (let i = 0; i < this.st.length; i++) {
      if (r < this.dw) return { s: this.st[i], moving: false, u: r / this.dw }
      r -= this.dw
      const a = this.st[i]
      const b = i + 1 < this.st.length ? this.st[i + 1] : this.L + s0
      const d = (b - a) / this.v
      if (r < d) return { s: a + r * this.v, moving: true, u: 0 }
      r -= d
    }
    return { s: s0, moving: false, u: 0 }
  }

  heading(s: number) {
    const a = this.at(s - 7, ha)
    const b = this.at(s + 7, hb)
    return Math.atan2(-(b.y - a.y), b.x - a.x)
  }
}

const M = (color: string, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o })
function box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
  b.position.set(x, y, z)
  return b
}

function makeFork(seed: number) {
  const g = new THREE.Group()
  const yel = M("#f0b419", { roughness: 0.45 })
  const dk = M("#2a2c31")
  const blk = M("#151515", { roughness: 0.9 })
  g.add(box(16, 8, 12, yel, 0, 6, 0), box(6, 9, 12, dk, -9, 6.5, 0)) // корпус, противовес
  g.add(box(4, 1.2, 1.2, dk, 2.6, 13.6, 0), driver(seed)) // руль и водитель
  for (const [x, z] of [[-4, -5], [-4, 5], [5, -5], [5, 5]]) g.add(box(1, 10, 1, dk, x, 15, z)) // стойки кабины
  g.add(box(11, 1, 12, dk, 0.5, 20, 0)) // крыша
  for (const [x, z] of [[-6, -6.5], [-6, 6.5], [6, -6.5], [6, 6.5]]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 2.4, 16), blk)
    w.rotation.x = Math.PI / 2
    w.position.set(x, 3, z)
    g.add(w)
  }
  g.add(box(2, 22, 10, dk, 9.5, 12, 0)) // мачта
  const car = new THREE.Group()
  car.position.set(11, 0, 0)
  car.add(box(12, 1, 2, dk, 6, 1.5, -3), box(12, 1, 2, dk, 6, 1.5, 3)) // вилы
  car.add(box(12, 1.6, 11, M("#8a6a42"), 6, 3, 0), box(10, 8, 9, M("#c79a5c", { roughness: 0.85 }), 6, 8, 0)) // поддон и коробка
  g.add(car)
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 2.4, 0.3) }))
  beacon.position.set(-4, 21.5, 0)
  g.add(beacon)
  const head = new THREE.Mesh(
    new THREE.ConeGeometry(16, 60, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: "#fff2d0", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  )
  head.rotation.z = Math.PI / 2
  head.position.set(40, 5, 0)
  g.add(head)
  return { g, car, beacon, head }
}

/*
 * Человек: таз → ноги на шарнире бедра (ботинки), верх на шарнире поясницы — красно-серая куртка (форма завода:
 * красный корпус, серые кокетка и рукава, световозвращающая полоса), руки на шарнире плеча (перчатки), голова, очки,
 * каска с козырьком. Роль видна по каске. Формы общие у всех людей — instancer.ts рисует каждую одним вызовом.
 */
const JACKET = "#c8312f"
const JACKET_GREY = "#5d636b"
/** Роль по номеру человека и цвет каски: белая — мастер, жёлтая — наладчик, оранжевая — оператор. */
export const roleOf = (seed: number): keyof typeof HELMET => (hash(seed) < 0.55 ? "operator" : hash(seed + 1) < 0.5 ? "master" : "setter")
const HELMET = { operator: "#f08a24", master: "#f4f4f0", setter: "#f3c21a" } as const
const G = {
  leg: new THREE.BoxGeometry(2, 6.2, 2),
  boot: new THREE.BoxGeometry(3, 1.2, 2.2),
  pelvis: new THREE.BoxGeometry(2.6, 1.8, 4.6),
  torso: new THREE.CylinderGeometry(2.5, 2.05, 6, 10),
  stripe: new THREE.CylinderGeometry(2.38, 2.3, 0.55, 10),
  yoke: new THREE.CylinderGeometry(2.56, 2.44, 1.7, 10),
  arm: new THREE.CapsuleGeometry(0.8, 4, 3, 8),
  hand: new THREE.SphereGeometry(0.85, 8, 6),
  head: new THREE.SphereGeometry(1.75, 14, 10),
  helmet: new THREE.SphereGeometry(2.05, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
  brim: new THREE.CylinderGeometry(2.3, 2.3, 0.25, 14),
  glasses: new THREE.BoxGeometry(0.4, 0.55, 2.6),
}
const part = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(geo, m)
  o.position.set(x, y, z)
  return o
}

/** Верх фигуры (от поясницы): куртка, руки, голова, каска. Общий у пешего человека и водителя погрузчика. */
function upperBody(seed: number) {
  const upper = new THREE.Group()
  const skin = M(hash(seed + 5) < 0.5 ? "#d9a27e" : "#c58b66")
  const hat = M(HELMET[roleOf(seed)])
  const grey = M(JACKET_GREY)
  const reflect = M("#e9edf0", { roughness: 0.3 })
  const glove = M("#4a4f57")
  upper.add(part(G.torso, M(JACKET), 0, 3, 0), part(G.yoke, grey, 0, 5, 0), part(G.stripe, reflect, 0, 2.2, 0))
  upper.add(part(G.head, skin, 0, 7.7, 0), part(G.glasses, M("#1d2026"), 1.5, 7.8, 0))
  upper.add(part(G.helmet, hat, 0, 8.1, 0), part(G.brim, hat, 0.55, 8.15, 0))
  const arms = [-1, 1].map((side) => {
    const arm = new THREE.Group()
    arm.position.set(0, 5.4, side * 2.95)
    arm.add(part(G.arm, grey, 0, -2.4, 0), part(G.hand, glove, 0, -5, 0))
    upper.add(arm)
    return arm
  })
  return { upper, arms }
}

function makeWorker(seed: number) {
  const g = new THREE.Group()
  const body = new THREE.Group()
  const pants = M(hash(seed + 6) < 0.5 ? "#23262d" : "#2c3440")
  const boot = M("#16181c")
  const legs = [-1, 1].map((side) => {
    const leg = new THREE.Group()
    leg.position.set(0, 7.4, side * 1.25)
    leg.add(part(G.leg, pants, 0, -3.1, 0), part(G.boot, boot, 0.45, -6.8, 0))
    body.add(leg)
    return leg
  })
  body.add(part(G.pelvis, pants, 0, 7.4, 0))
  const { upper, arms } = upperBody(seed)
  upper.position.y = 7.6
  body.add(upper)
  g.add(body)
  return { g, body, legs, arms, upper }
}

/** Водитель в кабине погрузчика: сидит, руки на руле. */
function driver(seed: number) {
  const { upper, arms } = upperBody(seed)
  upper.position.set(-1.5, 9.6, 0)
  upper.scale.setScalar(0.9)
  for (const a of arms) a.rotation.z = 1.05
  return upper
}

function makeAGV() {
  const g = new THREE.Group()
  g.add(box(18, 3, 11, M("#d9dde3", { roughness: 0.4 }), 0, 2.2, 0))
  const strip = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.8, 11.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 2.2, 2.6) }))
  strip.position.y = 1.6
  g.add(strip)
  g.add(box(13, 9, 9, M("#3d6fd1"), 0, 8.5, 0))
  return { g, strip }
}

type Fork = ReturnType<typeof makeFork> & { tr: Track }
type Worker = ReturnType<typeof makeWorker> & { tr: Track; seed: number }
type Agv = ReturnType<typeof makeAGV> & { tr: Track }
type Andon = { g: THREE.Group; ls: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>[]; cols: number[][]; mode: number; i: number }
export type Figure = ReturnType<typeof makeWorker>
/** actor — мастер для сюжетов (story.ts): скрыт, пока сюжет не идёт; его двигает сюжет, а не маршрут. */
/** maleev — Малеев (maleev.ts): ниже остальных, двигается сам, его можно схватить и перенести. */
export type Life = { root: THREE.Group; forks: Fork[]; ppl: Worker[]; agv: Agv[]; andon: Andon[]; actor: Figure; maleev: Figure }

/**
 * Поза человека: идёт (phase — фаза шага, растёт с пройденным путём) или работает на месте (blink — время).
 */
export function poseWorker(w: Figure, moving: boolean, phase: number, blink: number, seed: number) {
  const [lL, lR] = w.legs
  const [aL, aR] = w.arms
  if (moving) {
    const sw = Math.sin(phase)
    lL.rotation.z = 0.5 * sw
    lR.rotation.z = -0.5 * sw
    aL.rotation.z = -0.4 * sw // руки — навстречу ногам
    aR.rotation.z = 0.4 * sw
    w.body.position.y = 0.45 * Math.abs(Math.cos(phase))
    w.upper.rotation.z = -0.05
  } else {
    // работает у станка: наклоняется, руки тянутся к пульту и что-то делают
    const k = Math.max(0, Math.sin(blink * 2.1 + seed))
    lL.rotation.z = lR.rotation.z = 0
    w.body.position.y = 0
    w.upper.rotation.z = -0.16 - 0.1 * k
    aL.rotation.z = 0.95 + 0.25 * Math.sin(blink * 3.3 + seed)
    aR.rotation.z = 0.95 + 0.25 * Math.sin(blink * 3.3 + seed + 1.7)
  }
}

/** Что делает объект сейчас: едет/идёт или стоит (грузит, работает у станка). Для станка — режим колонны. */
export function agentState(L: Life, kind: string, n: number, t: number) {
  if (kind === "fork") return { moving: L.forks[n].tr.state(t).moving }
  if (kind === "worker") return { moving: L.ppl[n].tr.state(t).moving }
  if (kind === "agv") return { moving: L.agv[n].tr.state(t).moving }
  return { moving: false }
}

export function buildLife(parent: THREE.Object3D, A: Agents): Life {
  const root = new THREE.Group()
  parent.add(root)
  // мастер для сюжетов — в белой каске, как у мастеров участка
  let actorSeed = 900
  while (roleOf(actorSeed) !== "master") actorSeed++
  const actor = makeWorker(actorSeed)
  actor.g.scale.setScalar(1.45)
  actor.g.visible = false
  root.add(actor.g)
  const maleev = makeWorker(4242)
  maleev.g.scale.setScalar(1.05) // на голову ниже остальных (у них 1,45)
  maleev.g.userData = { kind: "maleev" }
  root.add(maleev.g)
  const L: Life = { root, forks: [], ppl: [], agv: [], andon: [], actor, maleev }
  A.fork.forEach((r, i) => {
    const f = makeFork(i + 31)
    f.g.scale.setScalar(1.3)
    f.g.userData = { kind: "fork", n: i }
    root.add(f.g)
    L.forks.push({ ...f, tr: new Track(r.pts, r.stops, 34, 2.2, i * 0.37) })
  })
  A.ppl.forEach((r, i) => {
    const w = makeWorker(r.seed)
    w.g.scale.setScalar(1.45)
    w.g.userData = { kind: "worker", n: i, role: roleOf(r.seed) } // роль видна по цвету каски
    root.add(w.g)
    L.ppl.push({ ...w, tr: new Track(r.pts, r.stops, 11 + 4 * hash(r.seed), 2.5 + 3 * hash(r.seed + 3), hash(r.seed + 4)), seed: r.seed })
  })
  A.agv.forEach((r, i) => {
    const a = makeAGV()
    a.g.scale.setScalar(1.3)
    a.g.userData = { kind: "agv", n: i }
    root.add(a.g)
    L.agv.push({ ...a, tr: new Track(r.pts, r.stops, 26, 1.5, 0.2) })
  })
  const pole = new THREE.CylinderGeometry(0.5, 0.5, 7, 6)
  const lamp = new THREE.CylinderGeometry(1.5, 1.5, 2.4, 12)
  A.andon.forEach(([x, y, h, machine], i) => {
    const g = new THREE.Group()
    g.position.set(x - 960, h, y - 540)
    g.userData = { kind: "machine", n: machine ?? i }
    const p = new THREE.Mesh(pole, M("#444"))
    p.position.y = 3.5
    g.add(p)
    const cols = [[0.2, 3, 0.4], [3, 1.9, 0.2], [3, 0.25, 0.2]]
    const ls = cols.map((_, k) => {
      const m = new THREE.Mesh(lamp, new THREE.MeshBasicMaterial({ color: "#222" }))
      m.position.y = 7.5 + k * 2.5
      g.add(m)
      return m
    })
    root.add(g)
    L.andon.push({ g, ls, cols, mode: hash(i + 9) < 0.72 ? 0 : hash(i + 9) < 0.93 ? 1 : 2, i })
  })
  return L
}

/**
 * Положение всего живого в момент t (время смены). blink — своё время для мигания и движений на месте:
 * при ускоренной перемотке смены колонны и руки не превращаются в стробоскоп.
 */
export function lifeAt(L: Life, t: number, night: number, blink = t) {
  for (const f of L.forks) {
    const st = f.tr.state(t)
    const p = f.tr.at(st.s, pos)
    f.g.position.set(p.x, 0, p.y)
    f.g.rotation.y = f.tr.heading(st.s + (st.moving ? 0 : 0.01))
    const fl = st.moving ? 0 : Math.sin(Math.PI * Math.min(1, st.u * 1.15)) // на стоянке вилы поднимаются и опускаются
    f.car.position.y = 9 * fl
    f.beacon.visible = Math.floor(blink * 3.2 + f.tr.ph) % 2 === 0
    f.head.material.opacity = 0.16 * night
  }
  for (const w of L.ppl) {
    const st = w.tr.state(t)
    const p = w.tr.at(st.s, pos)
    w.g.position.set(p.x, 0, p.y)
    if (st.moving) w.g.rotation.y = w.tr.heading(st.s)
    poseWorker(w, st.moving, (st.s / 6) * Math.PI, blink, w.seed)
  }
  for (const a of L.agv) {
    const st = a.tr.state(t)
    const p = a.tr.at(st.s, pos)
    a.g.position.set(p.x, 0, p.y)
    a.g.rotation.y = a.tr.heading(st.s)
    ;(a.strip.material as THREE.MeshBasicMaterial).color.setRGB(0.3, 2.2 * (st.moving ? 1 : 0.5 + 0.5 * Math.sin(t * 6)), 2.6)
  }
  for (const s of L.andon) {
    for (let k = 0; k < 3; k++) {
      const on = k !== s.mode ? 0 : s.mode === 0 ? 1 : Math.floor(blink * (s.mode + 1) + s.i) % 2
      const c = s.cols[k]
      s.ls[k].material.color.setRGB(0.12 + c[0] * on, 0.12 + c[1] * on, 0.12 + c[2] * on)
    }
  }
}
