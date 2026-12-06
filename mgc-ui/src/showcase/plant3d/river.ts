/*
 * «Река продукции»: сотни светящихся деталей текут по маршрутам продукции (склад → сборка → отгрузка, подача сырья).
 * Скорость в каждой точке пути задаёт ближайший станок: работает — поток идёт, вызов мастера — замедляется,
 * простой — почти стоит. Детали не обгоняют друг друга и держат дистанцию, поэтому перед вставшим станком
 * сама собой собирается очередь — затор краснеет. Это видно сразу, без подписей.
 *
 * Отрисовка (threejs-performance): два InstancedMesh на все детали — сами детали и мягкое свечение под ними
 * (аддитивное, без записи глубины). В кадре — только сдвиг вдоль пути и цвет; новых объектов нет.
 */
import * as THREE from "three"

import { PLANT_FLOWS } from "./data"
import type { Mode } from "./timeline"
import { approach, clamp } from "./util"

/** Шаг деталей на свободном потоке и минимальная дистанция в очереди, единицы сцены. */
const SPACING = 9
const GAP = 6.5
/** Скорость свободного потока, единиц сцены в секунду, и множители по режиму ближайшего станка. */
const SPEED = 46
const BY_MODE = [1, 0.42, 0.05]
/** Станок влияет на поток, если ближе этого расстояния к пути. */
const REACH = 70

const FREE = new THREE.Color("#fff1e8")
const JAM = new THREE.Color("#ff3b2f")

type Path = {
  pts: THREE.Vector3[]
  /** Накопленная длина до каждой точки. */
  acc: number[]
  length: number
  /** Ближайший станок для отрезков пути по 6 единиц: индекс колонны или −1. */
  near: Int16Array
  /** Положения деталей вдоль пути, от головы к хвосту (по убыванию). */
  s: Float32Array
  /** Скорость каждой детали в прошлом кадре — для цвета. */
  v: Float32Array
  first: number
}

export type RiverLayer = {
  set: (on: boolean) => void
  /** Шаг кадра; true — поток на экране (нужны кадры). */
  update: (dt: number, reduced: boolean) => boolean
  /** Средняя загрузка потока 0…1 (1 — течёт свободно): для звука. */
  readonly flow: number
  dispose: () => void
}

export function createRiver({
  scene,
  spots,
  modeOf,
}: {
  scene: THREE.Scene
  spots: { x: number; z: number }[]
  modeOf: (k: number) => Mode
}): RiverLayer {
  let total = 0
  const paths: Path[] = PLANT_FLOWS.map((f) => {
    const pts = f.path.map(([x, y]) => new THREE.Vector3(x - 960, 3.2, y - 540))
    const acc = [0]
    for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + pts[i].distanceTo(pts[i - 1]))
    const length = acc.at(-1)!
    const near = new Int16Array(Math.ceil(length / 6) + 1).fill(-1)
    const p = new THREE.Vector3()
    for (let i = 0; i < near.length; i++) {
      at(pts, acc, i * 6, p)
      let best = REACH
      spots.forEach((sp, k) => {
        const d = Math.hypot(sp.x - p.x, sp.z - p.z)
        if (d < best) {
          best = d
          near[i] = k
        }
      })
    }
    const count = Math.floor(length / SPACING)
    const s = new Float32Array(count)
    for (let i = 0; i < count; i++) s[i] = length - i * SPACING - Math.random() * 2
    const path = { pts, acc, length, near, s, v: new Float32Array(count).fill(SPEED), first: total }
    total += count
    return path
  })

  function at(pts: THREE.Vector3[], acc: number[], s: number, out: THREE.Vector3) {
    let i = 1
    while (i < acc.length - 1 && acc[i] < s) i++
    const k = (s - acc[i - 1]) / Math.max(1e-6, acc[i] - acc[i - 1])
    return out.lerpVectors(pts[i - 1], pts[i], clamp(k))
  }

  const glow = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } as const
  const parts = new THREE.InstancedMesh(new THREE.BoxGeometry(6, 4.5, 6), new THREE.MeshBasicMaterial({ ...glow }), total)
  const soft = (() => {
    const c = document.createElement("canvas")
    c.width = c.height = 64
    const ctx = c.getContext("2d")!
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, "rgba(255,255,255,1)")
    g.addColorStop(0.35, "rgba(255,255,255,0.35)")
    g.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 64)
    return new THREE.CanvasTexture(c)
  })()
  const halos = new THREE.InstancedMesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: soft, ...glow }), total)
  for (let i = 0; i < total; i++) {
    parts.setColorAt(i, FREE)
    halos.setColorAt(i, FREE)
  }
  for (const m of [parts, halos]) {
    m.visible = false
    m.frustumCulled = false
    m.renderOrder = 2
  }
  scene.add(halos, parts)

  let on = false
  let fade = 0
  let flow = 1
  const o = new THREE.Object3D()
  const p = new THREE.Vector3()
  const ahead = new THREE.Vector3()
  const c = new THREE.Color()
  const speedAt = (path: Path, s: number) => {
    const k = path.near[clamp(Math.round(s / 6), 0, path.near.length - 1)]
    return SPEED * (k < 0 ? 1 : BY_MODE[modeOf(k)])
  }

  return {
    get flow() {
      return flow
    },
    set(next) {
      on = next
    },
    update(dt, reduced) {
      const target = on ? 1 : 0
      if (fade !== target) {
        fade = reduced ? target : approach(fade, target, dt, 6)
        if (Math.abs(fade - target) < 0.01) fade = target
      }
      const shown = fade > 0
      parts.visible = halos.visible = shown
      if (!shown) return false
      const step = reduced ? 0 : Math.min(dt, 0.05)
      let sumV = 0
      for (const path of paths) {
        const { s, v } = path
        // голова: дошла до конца — уходит в хвост (детали не обгоняют, порядок сохраняется)
        if (s[0] > path.length) {
          s.copyWithin(0, 1)
          s[s.length - 1] = Math.min(0, s[s.length - 2] - SPACING) // новая деталь — в начале пути, за хвостом
        }
        for (let i = 0; i < s.length; i++) {
          const want = speedAt(path, Math.max(0, s[i]))
          const next = s[i] + want * step
          // нельзя ближе GAP к детали впереди — так и получается очередь перед вставшим станком
          const limit = i === 0 ? Infinity : s[i - 1] - GAP
          const moved = Math.min(next, limit)
          v[i] = step > 0 ? (moved - s[i]) / step : want
          s[i] = moved
          sumV += v[i] / SPEED
        }
        for (let i = 0; i < s.length; i++) {
          const n = path.first + i
          const visible = s[i] >= 0 && s[i] <= path.length
          at(path.pts, path.acc, clamp(s[i], 0, path.length), p)
          at(path.pts, path.acc, clamp(s[i] + 2, 0, path.length), ahead)
          o.position.copy(p)
          o.rotation.set(0, Math.atan2(ahead.x - p.x, ahead.z - p.z), 0)
          // въезд и выезд — детали «вырастают» из пола и уходят в него
          const edge = clamp(Math.min(s[i], path.length - s[i]) / 14)
          o.scale.setScalar(visible ? edge * fade : 0)
          o.updateMatrix()
          parts.setMatrixAt(n, o.matrix)
          halos.setMatrixAt(n, o.matrix)
          const jam = 1 - clamp(v[i] / (SPEED * 0.6))
          c.copy(FREE).lerp(JAM, jam)
          parts.setColorAt(n, c)
          halos.setColorAt(n, c.multiplyScalar(0.9 * fade))
        }
      }
      flow = sumV / Math.max(1, total)
      for (const m of [parts, halos]) {
        m.instanceMatrix.needsUpdate = true
        m.instanceColor!.needsUpdate = true
      }
      return true
    },
    dispose() {
      for (const m of [parts, halos]) {
        m.removeFromParent()
        m.geometry.dispose()
        ;(m.material as THREE.Material).dispose()
        m.dispose()
      }
      soft.dispose()
    },
  }
}
