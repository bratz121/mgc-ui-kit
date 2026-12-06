/*
 * Слой «OEE участков»: над каждым станком с колонной — светящийся столбик, высота — OEE с начала смены,
 * цвет — относительно цели (зелёный ≥ 85 %, жёлтый ≥ 65 %, красный ниже); над участком — метка со средним.
 * OEE берётся из расписания смены (timeline.ts): двигаете шкалу времени — столбики растут и проседают.
 * Столбики — один InstancedMesh, светлые «крышки» — второй (два вызова отрисовки).
 * Включение — столбики вырастают волной от ближних к дальним.
 */
import * as THREE from "three"

import { createLabelLayer } from "./labels"
import { approach } from "./util"

/** Высота столбика при OEE 100 %: выше крыш (около 60), чтобы читались и с общего вида. */
const TALL = 150
const GOOD = 0.85
const FAIR = 0.65
const COLORS = { good: new THREE.Color(0.2, 0.8, 0.42), fair: new THREE.Color(1, 0.72, 0.16), poor: new THREE.Color(1, 0.28, 0.2) }
const tone = (oee: number) => (oee >= GOOD ? COLORS.good : oee >= FAIR ? COLORS.fair : COLORS.poor)
const dot = (oee: number) => (oee >= GOOD ? "bg-success" : oee >= FAIR ? "bg-warning" : "bg-destructive")

export type KpiBar = { x: number; z: number; size: number }
export type KpiArea = { name: string; members: number[] }

export type KpiLayer = {
  set: (on: boolean) => void
  update: (dt: number, reduced: boolean) => boolean
  place: () => void
  dispose: () => void
}

export function createKpiLayer({
  scene,
  host,
  camera,
  bars,
  areas,
  oeeOf,
}: {
  scene: THREE.Scene
  host: HTMLElement
  camera: THREE.Camera
  bars: KpiBar[]
  areas: KpiArea[]
  /** OEE станка k на текущий момент смены, 0…1. */
  oeeOf: (k: number) => number
}): KpiLayer {
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  const columns = new THREE.InstancedMesh(box, new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.72, depthWrite: false }), bars.length)
  const cap = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
    bars.length
  )
  for (let k = 0; k < bars.length; k++) {
    columns.setColorAt(k, COLORS.good)
    cap.setColorAt(k, COLORS.good)
  }
  for (const m of [columns, cap]) {
    m.visible = false
    m.frustumCulled = false
    m.renderOrder = 1
  }
  scene.add(columns, cap)

  /* метки участков: над серединой станков участка */
  const layer = createLabelLayer(host, camera)
  const tags = areas.map((a) => {
    const at = new THREE.Vector3()
    for (const k of a.members) at.add(new THREE.Vector3(bars[k].x, 0, bars[k].z))
    at.divideScalar(a.members.length).setY(TALL + 25)
    return { area: a, label: layer.add(at) }
  })

  // волна: ближе к центру плана — раньше
  const delay = bars.map((b) => Math.hypot(b.x, b.z) / 1400)
  const o = new THREE.Object3D()
  const c = new THREE.Color()
  let on = false
  let fade = 0
  let grow = 0
  return {
    set(next) {
      on = next
      if (next && fade === 0) grow = 0
    },
    update(dt, reduced) {
      const target = on ? 1 : 0
      let busy = fade !== target
      if (busy) {
        fade = reduced ? target : approach(fade, target, dt, 8)
        if (Math.abs(fade - target) < 0.01) fade = target
      }
      if (on && grow < 1.6) {
        grow = reduced ? 1.6 : Math.min(1.6, grow + dt / 1.1)
        busy = true
      }
      const shown = fade > 0
      columns.visible = cap.visible = shown
      layer.fade(shown ? fade : 0)
      if (!shown) return busy
      const oee = bars.map((_, k) => oeeOf(k))
      bars.forEach((b, k) => {
        const g = Math.min(1, Math.max(0, (grow - delay[k]) / 0.6))
        const e = 1 - Math.pow(1 - g, 3) // ease-out: быстро вверх, мягко встаёт
        const h = Math.max(0.01, TALL * oee[k] * e)
        o.position.set(b.x, 0, b.z)
        o.scale.set(b.size, h, b.size)
        o.updateMatrix()
        columns.setMatrixAt(k, o.matrix)
        columns.setColorAt(k, c.copy(tone(oee[k])))
        o.position.y = h + 0.3
        o.scale.set(b.size * 1.25, 1, b.size * 1.25)
        o.updateMatrix()
        cap.setMatrixAt(k, o.matrix)
        cap.setColorAt(k, c.copy(tone(oee[k])).multiplyScalar(1.4 * fade * e))
      })
      ;(columns.material as THREE.MeshLambertMaterial).opacity = 0.72 * fade
      for (const m of [columns, cap]) {
        m.instanceMatrix.needsUpdate = true
        m.instanceColor!.needsUpdate = true
      }
      for (const { area, label } of tags) {
        const avg = area.members.reduce((s, k) => s + oee[k], 0) / area.members.length
        label.set(`${area.name} · OEE ${Math.round(avg * 100)} %`, dot(avg))
      }
      layer.place()
      return busy
    },
    place: () => layer.place(),
    dispose() {
      columns.removeFromParent()
      cap.removeFromParent()
      box.dispose()
      cap.geometry.dispose()
      ;(columns.material as THREE.Material).dispose()
      ;(cap.material as THREE.Material).dispose()
      columns.dispose()
      cap.dispose()
      layer.dispose()
    },
  }
}
