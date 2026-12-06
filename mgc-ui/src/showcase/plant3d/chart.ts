/*
 * «Цех → диаграмма»: станки с колонной снимаются с мест, взлетают над крышами и выстраиваются в объёмную
 * диаграмму OEE — ряд на участок, в ряду от худшего к лучшему. Под каждым станком вырастает столб высотой OEE,
 * поперёк всех рядов — плоскость цели 85 %. Выключили — станки летят обратно и садятся на свои места.
 *
 * Двигаются сами «скелеты» станков (как при сборке цеха): instancer переносит их в экземпляры, так что наведение,
 * клик и карточка станка работают и в диаграмме. Время идёт — столбы и станки поднимаются и проседают.
 * Цвет — как у слоя OEE (skill dataviz, приём «выделение»): ниже цели — красный, в норме — светло-серый.
 *
 * Движение (skill animate / threejs-animation): у каждого станка своя задержка волной по рангу, путь — дуга
 * (подъём → перелёт по кривой Безье → посадка на столб), поворот и масштаб — по той же кривой.
 */
import * as THREE from "three"

import { createLabelLayer } from "./labels"
import { OEE_TARGET } from "./timeline"
import { approach, clamp } from "./util"

/** Высота основания диаграммы — над крышами (около 64), и высота столба при OEE 100 %. */
const BASE = 96
const TALL = 230
const ROW_GAP = 250
const WIDTH = 1500
/** Длительность перелёта одного станка и шаг волны между соседями по рангу, секунды. */
const FLIGHT = 1.7
const WAVE = 0.022

const COLORS = { met: new THREE.Color("#c4c8d0"), below: new THREE.Color("#ff4a3d") }

export type ChartItem = { obj: THREE.Object3D; w: number; d: number; area: string; title: string }

export type ChartLayer = {
  /** Включить/выключить диаграмму. Ранги считаются в момент включения. */
  set: (on: boolean) => void
  readonly on: boolean
  /** true — станки в пути или стоят в диаграмме (нужны кадры, тени, синхронизация экземпляров). */
  update: (dt: number, reduced: boolean) => { moving: boolean; shown: boolean }
  /** Поза камеры, с которой диаграмма видна целиком. */
  view: { position: [number, number, number]; target: [number, number, number] }
  place: () => void
  dispose: () => void
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const outBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2)

export function createChartLayer({
  scene,
  host,
  camera,
  items,
  oeeOf,
}: {
  scene: THREE.Scene
  host: HTMLElement
  camera: THREE.Camera
  items: ChartItem[]
  oeeOf: (k: number) => number
}): ChartLayer {
  const home = items.map(({ obj }) => ({ p: obj.position.clone(), ry: obj.rotation.y, s: obj.scale.clone() }))

  /* ряды: участки по числу станков, в ряду — по рангу */
  const areaNames = [...new Set(items.map((i) => i.area))]
  const rows = areaNames
    .map((name) => ({ name, members: items.map((it, k) => (it.area === name ? k : -1)).filter((k) => k >= 0) }))
    .sort((a, b) => b.members.length - a.members.length)
  const maxCount = Math.max(...rows.map((r) => r.members.length))
  const slot = Math.min(48, WIDTH / maxCount)
  const rowZ = (r: number) => (r - (rows.length - 1) / 2) * ROW_GAP

  /** Место станка k в диаграмме: x, z и масштаб, чтобы влез в свой слот. */
  const spot = items.map(() => ({ x: 0, z: 0, scale: 1, delay: 0 }))
  function rank() {
    rows.forEach((row, r) => {
      const sorted = [...row.members].sort((a, b) => oeeOf(a) - oeeOf(b))
      const x0 = -((sorted.length - 1) * slot) / 2
      sorted.forEach((k, j) => {
        const it = items[k]
        spot[k] = { x: x0 + j * slot, z: rowZ(r), scale: Math.min(1, (slot * 0.78) / Math.max(it.w, it.d, 1)), delay: j * WAVE + r * 0.18 }
      })
    })
  }

  /* столбы и крышки — два InstancedMesh, плоскость цели — один квад на все ряды */
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  const pillars = new THREE.InstancedMesh(box, new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.85, emissive: "#1a1a1f" }), items.length)
  const caps = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
    items.length
  )
  for (let k = 0; k < items.length; k++) {
    pillars.setColorAt(k, COLORS.met)
    caps.setColorAt(k, COLORS.met)
  }
  const depth = (rows.length - 1) * ROW_GAP + 160
  const target = new THREE.Mesh(
    new THREE.PlaneGeometry(WIDTH + 140, depth).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: "#ffd9d4", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
  )
  target.position.y = BASE + TALL * OEE_TARGET
  const edge = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.PlaneGeometry(WIDTH + 140, depth).rotateX(-Math.PI / 2)),
    new THREE.LineBasicMaterial({ color: "#ff6a5c", transparent: true, opacity: 0, depthWrite: false })
  )
  edge.position.y = target.position.y
  /* основание рядов — тёмные «полки», на которых стоят столбы */
  const shelves = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: "#2b2d33", transparent: true, opacity: 0 }), rows.length)
  const o = new THREE.Object3D()
  rows.forEach((row, r) => {
    o.position.set(0, BASE - 3, rowZ(r))
    o.scale.set(row.members.length * slot + 40, 6, 70)
    o.updateMatrix()
    shelves.setMatrixAt(r, o.matrix)
  })
  for (const m of [pillars, caps, target, edge, shelves]) {
    m.visible = false
    m.frustumCulled = false
  }
  pillars.castShadow = true
  scene.add(pillars, caps, target, edge, shelves)

  /* подписи: ряд — участок и среднее, в ряду — худший станок; цель */
  const layer = createLabelLayer(host, camera)
  const rowTags = rows.map((row, r) => ({ row, label: layer.add(new THREE.Vector3((row.members.length * slot) / 2 + 30, BASE - 30, rowZ(r))) }))
  const worstTags = rows.map(() => {
    const at = new THREE.Vector3() // метка держит ссылку на точку — двигаем саму точку
    return { at, label: layer.add(at) }
  })
  const goal = layer.add(new THREE.Vector3(WIDTH / 2 + 70, target.position.y, -depth / 2))
  goal.set(`Цель OEE ${Math.round(OEE_TARGET * 100)} %`, "bg-destructive")

  let on = false
  /** Время с включения/выключения: ведёт волну перелётов. */
  let clock = 0
  let fade = 0
  let flying = false
  const p0 = new THREE.Vector3()
  const p1 = new THREE.Vector3()
  const p2 = new THREE.Vector3()
  const p3 = new THREE.Vector3()
  const at = new THREE.Vector3()
  const c = new THREE.Color()
  const lastDelay = () => Math.max(...spot.map((s) => s.delay)) + FLIGHT

  return {
    // три четверти слева: худшие станки (начало рядов) ближе к зрителю, ряды уходят вглубь
    view: { position: [-1050, BASE + 640, depth / 2 + 1500], target: [-120, BASE + 120, 0] },
    get on() {
      return on
    },
    set(next) {
      if (next === on) return
      if (next) rank()
      on = next
      clock = 0
      flying = true
    },
    update(dt, reduced) {
      if (!flying && !on) return { moving: false, shown: false }
      clock += reduced ? 1e3 : dt
      fade = reduced ? (on ? 1 : 0) : approach(fade, on ? 1 : 0, dt, 4)
      const total = lastDelay()
      items.forEach((it, k) => {
        const s = spot[k]
        const h = home[k]
        const oee = clamp(oeeOf(k), 0, 1)
        const top = BASE + TALL * oee
        // прямой ход: 0 — дома, 1 — в диаграмме; обратный — волна идёт от лучших к худшим
        const delay = on ? s.delay : total - FLIGHT - s.delay
        const raw = clamp((clock - delay) / FLIGHT)
        const u = on ? raw : 1 - raw
        const e = ease(u)
        // кривая Безье: дом → вверх над домом → вверх над целью → вершина столба
        p0.copy(h.p)
        p1.set(h.p.x, h.p.y + 140 + (k % 5) * 12, h.p.z)
        p2.set(s.x, top + 160, s.z)
        p3.set(s.x, top, s.z)
        const t = e
        const mt = 1 - t
        at.copy(p0).multiplyScalar(mt * mt * mt)
          .addScaledVector(p1, 3 * mt * mt * t)
          .addScaledVector(p2, 3 * mt * t * t)
          .addScaledVector(p3, t * t * t)
        it.obj.position.copy(at)
        it.obj.rotation.y = h.ry + (0 - h.ry) * e + Math.sin(Math.PI * e) * 0.6 // в полёте станок чуть разворачивается
        const sc = 1 + (s.scale - 1) * e
        it.obj.scale.set(h.s.x * sc, h.s.y * sc, h.s.z * sc)
        // столб вырастает под станком, когда тот почти сел
        const grow = clamp((u - 0.72) / 0.28)
        const gh = Math.max(0.01, (top - BASE) * (u >= 1 ? 1 : outBack(grow) * grow))
        const w = Math.max(8, slot * 0.5)
        o.position.set(s.x, BASE, s.z)
        o.rotation.set(0, 0, 0)
        o.scale.set(w, gh, w)
        o.updateMatrix()
        pillars.setMatrixAt(k, o.matrix)
        const tone = oee >= OEE_TARGET ? COLORS.met : COLORS.below
        pillars.setColorAt(k, c.copy(tone))
        o.position.set(s.x, BASE + gh, s.z)
        o.scale.set(w * 1.3, 1.2, w * 1.3)
        o.updateMatrix()
        caps.setMatrixAt(k, o.matrix)
        caps.setColorAt(k, c.copy(tone).multiplyScalar(1.5 * grow))
      })
      for (const m of [pillars, caps]) {
        m.instanceMatrix.needsUpdate = true
        m.instanceColor!.needsUpdate = true
      }
      const shown = fade > 0.002 || on
      for (const m of [pillars, caps, target, edge, shelves]) m.visible = shown
      ;(pillars.material as THREE.MeshLambertMaterial).opacity = 0.85 * fade
      ;(shelves.material as THREE.MeshLambertMaterial).opacity = 0.9 * fade
      const settle = on ? clamp((clock - total + 0.4) / 0.6) : fade
      ;(target.material as THREE.MeshBasicMaterial).opacity = 0.08 * settle
      ;(edge.material as THREE.LineBasicMaterial).opacity = 0.7 * settle
      layer.fade(settle)
      rowTags.forEach(({ row, label }) => {
        const avg = row.members.reduce((sum, k) => sum + oeeOf(k), 0) / row.members.length
        label.set(`${row.name} · ${Math.round(avg * 100)} %`, avg >= OEE_TARGET ? "bg-muted-foreground" : "bg-destructive")
      })
      rows.forEach((row, r) => {
        const worst = row.members.reduce((a, b) => (oeeOf(a) <= oeeOf(b) ? a : b))
        const tag = worstTags[r]
        tag.at.set(spot[worst].x, BASE + TALL * oeeOf(worst) + 34, spot[worst].z)
        tag.label.set(`Хуже всех: ${items[worst].title} · ${Math.round(oeeOf(worst) * 100)} %`, "bg-destructive")
      })
      layer.place()
      const moving = clock < total + 0.05
      if (!moving) {
        flying = false
        if (!on) {
          // все дома: возвращаем точные позы
          items.forEach((it, k) => {
            it.obj.position.copy(home[k].p)
            it.obj.rotation.y = home[k].ry
            it.obj.scale.copy(home[k].s)
          })
          for (const m of [pillars, caps, target, edge, shelves]) m.visible = false
          layer.fade(0)
          fade = 0
        }
      }
      return { moving: moving || Math.abs(fade - (on ? 1 : 0)) > 0.01, shown: on || flying }
    },
    place: () => layer.place(),
    dispose() {
      for (const m of [pillars, caps, target, edge, shelves]) {
        m.removeFromParent()
        m.geometry.dispose()
        ;(m.material as THREE.Material).dispose()
      }
      layer.dispose()
    },
  }
}
