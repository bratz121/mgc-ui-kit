/*
 * Слой «OEE участков»: над каждым станком с колонной — столбик, высота — OEE с начала смены.
 * Цвет — по приёму «выделение» (skill dataviz): ниже цели — красный, на цели и выше — нейтральный светло-серый,
 * так глаз сразу цепляется за отстающих. Цель — полупрозрачная плоскость на высоте 85 %:
 * сразу видно, кто до неё не дотягивает. Над участком — метка со средним; участок можно подсветить (focus).
 * OEE берётся из расписания смены (timeline.ts): двигаете шкалу времени — столбики растут и проседают.
 * Столбики — один InstancedMesh, светлые «крышки» — второй (два вызова отрисовки).
 * Включение — столбики вырастают волной от ближних к дальним.
 */
import * as THREE from "three"

import { createLabelLayer } from "./labels"
import { OEE_TARGET } from "./timeline"
import { approach } from "./util"

/** Высота столбика при OEE 100 %: выше крыш (около 60), чтобы читались и с общего вида. */
const TALL = 150
// сцена всегда на тёмном фоне: светло-серый — «в норме», красный — «ниже цели»
const COLORS = { met: new THREE.Color("#c4c8d0"), below: new THREE.Color("#ff4a3d"), muted: new THREE.Color("#3a3d44") }
const tone = (oee: number) => (oee >= OEE_TARGET ? COLORS.met : COLORS.below)
const dot = (oee: number) => (oee >= OEE_TARGET ? "bg-muted-foreground" : "bg-destructive")

export type KpiBar = { x: number; z: number; size: number }
export type KpiArea = { name: string; members: number[] }

export type KpiLayer = {
  set: (on: boolean) => void
  /** Подсветить участок (остальные столбики гаснут); null — все как есть. */
  focus: (area: string | null) => void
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
    columns.setColorAt(k, COLORS.met)
    cap.setColorAt(k, COLORS.met)
  }

  /* плоскость цели — на высоте 85 % по всему цеху, с рамкой */
  const TARGET_Y = TALL * OEE_TARGET
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(1180, 1040).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: "#cfe0ff", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
  )
  plane.position.y = TARGET_Y
  const frame = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-590, 0, -520), new THREE.Vector3(590, 0, -520), new THREE.Vector3(590, 0, 520), new THREE.Vector3(-590, 0, 520)]),
    new THREE.LineBasicMaterial({ color: "#cfe0ff", transparent: true, opacity: 0, depthWrite: false })
  )
  frame.position.y = TARGET_Y
  for (const m of [columns, cap, plane, frame]) {
    m.visible = false
    m.frustumCulled = false
    m.renderOrder = 1
  }
  scene.add(columns, cap, plane, frame)

  /* метки участков: над серединой станков участка */
  const layer = createLabelLayer(host, camera)
  const tags = areas.map((a) => {
    const at = new THREE.Vector3()
    for (const k of a.members) at.add(new THREE.Vector3(bars[k].x, 0, bars[k].z))
    at.divideScalar(a.members.length).setY(TALL + 25)
    return { area: a, label: layer.add(at) }
  })
  layer.add(new THREE.Vector3(-590, TARGET_Y, 520)).set(`Цель OEE ${Math.round(OEE_TARGET * 100)} %`)
  const areaOf = new Map<number, string>()
  for (const a of areas) for (const k of a.members) areaOf.set(k, a.name)
  let focused: string | null = null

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
    focus(area) {
      focused = area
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
      columns.visible = cap.visible = plane.visible = frame.visible = shown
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
        const dim = focused !== null && areaOf.get(k) !== focused
        columns.setColorAt(k, c.copy(dim ? COLORS.muted : tone(oee[k])))
        o.position.y = h + 0.3
        o.scale.set(b.size * 1.25, 1, b.size * 1.25)
        o.updateMatrix()
        cap.setMatrixAt(k, o.matrix)
        cap.setColorAt(k, c.copy(dim ? COLORS.muted : tone(oee[k])).multiplyScalar((dim ? 0.4 : 1.4) * fade * e))
      })
      ;(columns.material as THREE.MeshLambertMaterial).opacity = 0.78 * fade
      const reveal = fade * Math.min(1, Math.max(0, grow - 0.9) / 0.5) // цель проявляется, когда столбики почти выросли
      ;(plane.material as THREE.MeshBasicMaterial).opacity = 0.07 * reveal
      ;(frame.material as THREE.LineBasicMaterial).opacity = 0.45 * reveal
      for (const m of [columns, cap]) {
        m.instanceMatrix.needsUpdate = true
        m.instanceColor!.needsUpdate = true
      }
      for (const { area, label } of tags) {
        const avg = area.members.reduce((s, k) => s + oee[k], 0) / area.members.length
        label.set(`${area.name} · ${Math.round(avg * 100)} %`, dot(avg))
        label.show(focused === null || focused === area.name)
      }
      layer.place()
      return busy
    },
    place: () => layer.place(),
    dispose() {
      columns.removeFromParent()
      cap.removeFromParent()
      plane.removeFromParent()
      frame.removeFromParent()
      plane.geometry.dispose()
      ;(plane.material as THREE.Material).dispose()
      frame.geometry.dispose()
      ;(frame.material as THREE.Material).dispose()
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
