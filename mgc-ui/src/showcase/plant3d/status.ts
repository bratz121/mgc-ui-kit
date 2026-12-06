/*
 * Режим «Состояние станков»: поверх цеха, включается и гаснет плавно.
 * - пятно цвета сигнальной колонны под каждым станком — один InstancedMesh (вызов отрисовки на все);
 *   простой и вызов мастера пульсируют, работающий станок светится ровно;
 * - метки «Простой · 12 мин» над станками, которым нужно внимание — HTML поверх холста (только они, без шума);
 *   режим и минуты — на текущий момент смены (машина времени): двигаете шкалу — метки и пятна меняются;
 * - поток продукции по проходам — одна лента со стрелками, стрелки бегут сдвигом текстуры (без пересборки сетки).
 * В выключенном режиме ничего из этого не рисуется и не пересчитывается.
 */
import * as THREE from "three"

import { PLANT_FLOWS } from "./data"
import { createLabelLayer } from "./labels"
import type { Mode } from "./timeline"
import { approach } from "./util"

/** Станок с колонной: где пятно и где метка. */
export type StatusSpot = { x: number; z: number; rot: number; w: number; d: number; top: THREE.Vector3 }

export type StatusOverlay = {
  set: (on: boolean) => void
  /** Шаг кадра. true — режим на экране и анимируется (нужны кадры). */
  update: (time: number, dt: number, reduced: boolean) => boolean
  /** Перенести метки за камерой (камера сдвинулась). */
  place: () => void
  dispose: () => void
}

const COLORS = [new THREE.Color(0.15, 0.85, 0.35), new THREE.Color(1, 0.72, 0.12), new THREE.Color(1, 0.22, 0.16)]
const FLOW = new THREE.Color("#3fa2ff")
const RIBBON = 7
/** Длина одной стрелки на ленте, в единицах сцены. */
const ARROW = 14

function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  draw(c.getContext("2d")!)
  return new THREE.CanvasTexture(c)
}

/** Лента вдоль ломаной: две вершины на точку, uv.x — пройденный путь (для стрелок). */
function ribbon(paths: [number, number][][]) {
  const pos: number[] = []
  const uvs: number[] = []
  const idx: number[] = []
  for (const path of paths) {
    let len = 0
    const start = pos.length / 3
    path.forEach(([x, y], i) => {
      const [ax, ay] = path[Math.max(0, i - 1)]
      const [bx, by] = path[Math.min(path.length - 1, i + 1)]
      const l = Math.hypot(bx - ax, by - ay) || 1
      const nx = (-(by - ay) / l) * (RIBBON / 2)
      const ny = ((bx - ax) / l) * (RIBBON / 2)
      if (i) len += Math.hypot(x - path[i - 1][0], y - path[i - 1][1])
      pos.push(x - 960 + nx, 1.3, y - 540 + ny, x - 960 - nx, 1.3, y - 540 - ny)
      uvs.push(len / ARROW, 1, len / ARROW, 0)
      if (i) {
        const k = start + (i - 1) * 2
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
      }
    })
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2))
  g.setIndex(idx)
  return g
}

export function createStatusOverlay({
  scene,
  host,
  camera,
  spots,
  modeOf,
}: {
  scene: THREE.Scene
  host: HTMLElement
  camera: THREE.Camera
  spots: StatusSpot[]
  /** Режим станка k сейчас и сколько секунд он длится. */
  modeOf: (k: number) => { mode: Mode; since: number }
}): StatusOverlay {
  const glow = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } as const

  /* пятна */
  const padTex = canvasTexture(64, 64, (ctx) => {
    ctx.filter = "blur(6px)"
    ctx.fillStyle = "#fff"
    ctx.fillRect(10, 10, 44, 44)
  })
  const pads = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: padTex, ...glow }), spots.length)
  const o = new THREE.Object3D()
  spots.forEach((s, k) => {
    o.position.set(s.x, 0.9, s.z)
    o.rotation.set(0, s.rot, 0)
    o.scale.set(s.w + 16, 1, s.d + 16)
    o.updateMatrix()
    pads.setMatrixAt(k, o.matrix)
    pads.setColorAt(k, COLORS[0])
  })
  pads.visible = false
  pads.renderOrder = 1

  /* поток продукции */
  const arrowTex = canvasTexture(64, 32, (ctx) => {
    ctx.strokeStyle = ctx.fillStyle = "#fff"
    ctx.lineWidth = 6
    ctx.lineJoin = "round"
    ctx.beginPath()
    ctx.moveTo(22, 5)
    ctx.lineTo(40, 16)
    ctx.lineTo(22, 27)
    ctx.stroke()
    ctx.globalAlpha = 0.35
    ctx.fillRect(0, 13, 64, 6)
  })
  arrowTex.wrapS = THREE.RepeatWrapping
  const flowMat = new THREE.MeshBasicMaterial({ map: arrowTex, side: THREE.DoubleSide, ...glow })
  const flow = new THREE.Mesh(ribbon(PLANT_FLOWS.map((f) => f.path)), flowMat)
  flow.visible = false
  flow.renderOrder = 1
  scene.add(pads, flow)

  /* метки — только у станков, которым нужно внимание */
  const layer = createLabelLayer(host, camera)
  const labels = spots.map((s) => layer.add(s.top))
  function relabel() {
    labels.forEach((label, k) => {
      const { mode, since } = modeOf(k)
      label.show(mode !== 0)
      if (mode) label.set(`${mode === 2 ? "Простой" : "Вызов мастера"} · ${Math.max(1, Math.round(since / 60))} мин`, mode === 2 ? "bg-destructive" : "bg-warning")
    })
  }

  let on = false
  let fade = 0
  const c = new THREE.Color()
  return {
    set(next) {
      on = next
    },
    update(time, dt, reduced) {
      const target = on ? 1 : 0
      const fading = fade !== target
      if (fading) {
        fade = reduced ? target : approach(fade, target, dt, 9)
        if (Math.abs(fade - target) < 0.01) fade = target
      }
      const shown = fade > 0
      pads.visible = flow.visible = shown
      layer.fade(fade)
      if (!shown) return fading
      relabel()
      flowMat.color.copy(FLOW).multiplyScalar(0.9 * fade)
      if (!reduced) arrowTex.offset.x -= dt * 1.6
      spots.forEach((_, k) => {
        const { mode } = modeOf(k)
        const pulse = mode === 0 || reduced ? 0.55 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * (mode === 2 ? 5 : 3) + k))
        pads.setColorAt(k, c.copy(COLORS[mode]).multiplyScalar(pulse * fade))
      })
      pads.instanceColor!.needsUpdate = true
      layer.place()
      return fading || !reduced
    },
    place: () => layer.place(),
    dispose() {
      pads.removeFromParent()
      flow.removeFromParent()
      pads.geometry.dispose()
      ;(pads.material as THREE.Material).dispose()
      pads.dispose()
      flow.geometry.dispose()
      flowMat.dispose()
      padTex.dispose()
      arrowTex.dispose()
      layer.dispose()
    },
  }
}
