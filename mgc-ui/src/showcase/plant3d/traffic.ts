/*
 * Слой «Карта перемещений» — цифровая «диаграмма спагетти» бережливого производства:
 * - тепловая карта на полу: где погрузчики, AGV и люди проводят больше времени за смену
 *   (медленнее идут — плотнее, стоянки — пятном);
 * - зоны риска: где плотный поток погрузчиков встречается с плотным потоком людей — красные кольца с метками.
 * Плотность считается один раз при загрузке по маршрутам agents.json; на экране — одна плоскость и одно кольцо
 * экземплярами (два вызова отрисовки). Появляется волной из центра.
 */
import * as THREE from "three"

import { createLabelLayer } from "./labels"
import type { Agents } from "./life"
import { approach } from "./util"

/** Сетка плотности: клетка — 5 пикселей плана 1920×1080. */
const CELL = 5
const GW = 1920 / CELL
const GH = 1080 / CELL

type Route = { pts: [number, number][]; stops: number[] }

/** Сколько времени агенты проводят в каждой клетке: путь шагами по 2 px, вес шага — время на нём. */
function density(routes: Route[], speed: number, dwell: number) {
  const g = new Float32Array(GW * GH)
  const splat = (x: number, y: number, w: number) => {
    const gx = Math.floor(x / CELL)
    const gy = Math.floor(y / CELL)
    if (gx >= 0 && gy >= 0 && gx < GW && gy < GH) g[gy * GW + gx] += w
  }
  for (const r of routes) {
    const n = r.pts.length
    for (let i = 0; i < n; i++) {
      const [ax, ay] = r.pts[i]
      const [bx, by] = r.pts[(i + 1) % n]
      const len = Math.hypot(bx - ax, by - ay)
      const steps = Math.max(1, Math.ceil(len / 2))
      for (let s = 0; s < steps; s++) splat(ax + ((bx - ax) * s) / steps, ay + ((by - ay) * s) / steps, len / steps / speed)
    }
    for (const s of r.stops) {
      const [x, y] = r.pts[Math.min(s, n - 1)]
      splat(x, y, dwell)
    }
  }
  return blur(blur(g, 3), 3)
}

/** Размытие квадратом радиуса r по x и по y (дважды подряд — почти гаусс). */
function blur(src: Float32Array, r: number) {
  const tmp = new Float32Array(src.length)
  const out = new Float32Array(src.length)
  const k = 1 / (2 * r + 1)
  for (let y = 0; y < GH; y++)
    for (let x = 0; x < GW; x++) {
      let s = 0
      for (let d = -r; d <= r; d++) s += src[y * GW + Math.min(GW - 1, Math.max(0, x + d))]
      tmp[y * GW + x] = s * k
    }
  for (let y = 0; y < GH; y++)
    for (let x = 0; x < GW; x++) {
      let s = 0
      for (let d = -r; d <= r; d++) s += tmp[Math.min(GH - 1, Math.max(0, y + d)) * GW + x]
      out[y * GW + x] = s * k
    }
  return out
}

/** Нормировка по 98-му процентилю ненулевых клеток: редкие пики не гасят всё остальное. */
function normalize(g: Float32Array) {
  const nz = [...g].filter((v) => v > 1e-6).sort((a, b) => a - b)
  const top = nz[Math.floor(nz.length * 0.98)] || 1
  return g.map((v) => Math.min(1, v / top))
}

/** Цвет тепловой карты — одна гамма (величина — один тон): тёмно-красный — редко, светло-коралловый — постоянно. */
const RAMP: [number, [number, number, number]][] = [
  [0, [110, 18, 28]],
  [0.55, [225, 45, 40]],
  [1, [255, 196, 182]],
]
function ramp(t: number): [number, number, number] {
  for (let i = 1; i < RAMP.length; i++) {
    const [b, cb] = RAMP[i]
    const [a, ca] = RAMP[i - 1]
    if (t <= b) {
      const k = (t - a) / (b - a)
      return [ca[0] + (cb[0] - ca[0]) * k, ca[1] + (cb[1] - ca[1]) * k, ca[2] + (cb[2] - ca[2]) * k]
    }
  }
  return RAMP.at(-1)![1]
}

/** Местные максимумы риска: не ближе 25 клеток друг к другу, самые сильные сначала. */
function hotspots(risk: Float32Array, limit: number) {
  const cand: { x: number; y: number; v: number }[] = []
  for (let y = 2; y < GH - 2; y += 2)
    for (let x = 2; x < GW - 2; x += 2) {
      const v = risk[y * GW + x]
      if (v > 0.12) cand.push({ x, y, v })
    }
  cand.sort((a, b) => b.v - a.v)
  const out: typeof cand = []
  for (const c of cand) {
    if (out.every((o) => Math.hypot(o.x - c.x, o.y - c.y) > 25)) out.push(c)
    if (out.length === limit) break
  }
  return out
}

export type TrafficLayer = {
  set: (on: boolean) => void
  update: (time: number, dt: number, reduced: boolean) => boolean
  place: () => void
  dispose: () => void
}

export function createTrafficLayer({ scene, host, camera, agents }: { scene: THREE.Scene; host: HTMLElement; camera: THREE.Camera; agents: Agents }): TrafficLayer {
  // скорости и стоянки — как у маршрутов в life.ts (погрузчик 34 px/с, человек ~13, AGV 26)
  const forks = normalize(density([...agents.fork, ...agents.agv], 30, 2))
  const people = normalize(density(agents.ppl, 13, 4))
  const total = normalize(forks.map((v, i) => v + people[i]))
  const risk = forks.map((v, i) => Math.sqrt(v * people[i]))

  const px = new Uint8Array(GW * GH * 4)
  for (let gy = 0; gy < GH; gy++)
    for (let gx = 0; gx < GW; gx++) {
      const v = total[gy * GW + gx]
      const [r, g, b] = ramp(Math.pow(v, 0.7))
      const o = ((GH - 1 - gy) * GW + gx) * 4 // строки текстуры снизу вверх: v = 1 — верх плана
      px[o] = r
      px[o + 1] = g
      px[o + 2] = b
      px[o + 3] = Math.round(255 * 0.82 * Math.min(1, Math.max(0, (v - 0.02) / 0.22)))
    }
  const tex = new THREE.DataTexture(px, GW, GH, THREE.RGBAFormat)
  tex.magFilter = tex.minFilter = THREE.LinearFilter
  tex.needsUpdate = true

  const uniforms = { map: { value: tex }, uOpacity: { value: 0 }, uReveal: { value: 0 } }
  const heatMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    // волна из центра плана: за фронтом — карта, на фронте — светлая кромка
    fragmentShader: /* glsl */ `
      uniform sampler2D map; uniform float uOpacity; uniform float uReveal;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(map, vUv);
        float d = length((vUv - 0.5) * vec2(1.78, 1.0));
        float front = uReveal * 1.15;
        float shown = 1.0 - smoothstep(front - 0.1, front, d);
        float edge = smoothstep(0.1, 0.0, abs(d - front + 0.03)) * step(uReveal, 0.999);
        gl_FragColor = vec4(c.rgb + edge * 0.5, (c.a * shown + edge * 0.35 * c.a) * uOpacity);
      }`,
  })
  const heat = new THREE.Mesh(new THREE.PlaneGeometry(1920, 1080).rotateX(-Math.PI / 2), heatMat)
  heat.position.y = 1.1
  heat.renderOrder = 1
  heat.visible = false

  /* зоны риска */
  const spots = hotspots(risk, 4)
  const ringTex = (() => {
    const c = document.createElement("canvas")
    c.width = c.height = 128
    const ctx = c.getContext("2d")!
    ctx.strokeStyle = "#fff"
    ctx.lineWidth = 9
    ctx.setLineDash([16, 10])
    ctx.beginPath()
    ctx.arc(64, 64, 52, 0, Math.PI * 2)
    ctx.stroke()
    return new THREE.CanvasTexture(c)
  })()
  const rings = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
    Math.max(1, spots.length)
  )
  rings.count = spots.length
  for (let k = 0; k < spots.length; k++) rings.setColorAt(k, new THREE.Color(0, 0, 0)) // цвет экземпляров — сразу, до сборки шейдера
  rings.renderOrder = 2
  rings.visible = false
  rings.frustumCulled = false
  scene.add(heat, rings)

  const layer = createLabelLayer(host, camera)
  spots.forEach((s) => layer.add(new THREE.Vector3(s.x * CELL - 960, 14, s.y * CELL - 540)).set("Риск пересечения", "bg-destructive"))

  const o = new THREE.Object3D()
  const c = new THREE.Color()
  const RED = new THREE.Color(1, 0.25, 0.18)
  let on = false
  let fade = 0
  return {
    set(next) {
      on = next
      if (next && fade === 0) uniforms.uReveal.value = 0
    },
    update(time, dt, reduced) {
      const target = on ? 1 : 0
      let busy = fade !== target
      if (busy) {
        fade = reduced ? target : approach(fade, target, dt, 8)
        if (Math.abs(fade - target) < 0.01) fade = target
      }
      if (on && uniforms.uReveal.value < 1) {
        uniforms.uReveal.value = reduced ? 1 : Math.min(1, uniforms.uReveal.value + dt / 1.3)
        busy = true
      }
      const shown = fade > 0
      heat.visible = rings.visible = shown
      layer.fade(shown && uniforms.uReveal.value > 0.6 ? fade : 0)
      if (!shown) return busy
      uniforms.uOpacity.value = fade
      spots.forEach((s, k) => {
        const pulse = reduced ? 0 : 0.5 + 0.5 * Math.sin(time * 3 + k)
        o.position.set(s.x * CELL - 960, 1.4, s.y * CELL - 540)
        o.rotation.set(0, reduced ? 0 : time * 0.4, 0)
        o.scale.setScalar(70 + 14 * pulse)
        o.updateMatrix()
        rings.setMatrixAt(k, o.matrix)
        rings.setColorAt(k, c.copy(RED).multiplyScalar(fade * Math.min(1, uniforms.uReveal.value * 1.5) * (0.7 + 0.3 * pulse)))
      })
      rings.instanceMatrix.needsUpdate = true
      if (rings.instanceColor) rings.instanceColor.needsUpdate = true
      layer.place()
      return busy || !reduced
    },
    place: () => layer.place(),
    dispose() {
      heat.removeFromParent()
      rings.removeFromParent()
      heat.geometry.dispose()
      heatMat.dispose()
      tex.dispose()
      rings.geometry.dispose()
      ;(rings.material as THREE.Material).dispose()
      rings.dispose()
      ringTex.dispose()
      layer.dispose()
    },
  }
}
