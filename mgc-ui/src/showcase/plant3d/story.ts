/*
 * Сюжет «Вызов мастера» — сцена сама рассказывает, зачем нужна система:
 *   1. вызов — станок мигает жёлтым, камера подлетает к нему;
 *   2. маршрут — от ближайшего мастера по пешеходным проходам загорается дорожка, камера показывает её целиком;
 *   3. мастер идёт — камера за спиной, над головой таймер «сколько идти в реальном цехе»;
 *   4. станок работает — колонна зеленеет, камера облетает станок, потом возвращается к общему виду.
 * Маршрут — кратчайший путь по графу проходов (точки маршрутов людей и техники из agents.json).
 * Идёт «актёр» — копия мастера (life.ts), настоящего на время сюжета прячем: маршрут его не дёргает.
 */
import * as THREE from "three"

import { createLabelLayer } from "./labels"
import { type Agents, type Figure, poseWorker } from "./life"
import { ribbon } from "./ribbon"
import type { Mode } from "./timeline"
import { approach, clamp, inOutSine } from "./util"

type P = [number, number]

/** Скорость пешком в реальном цехе: 1 пиксель плана ≈ 10 см, 1,3 м/с. */
const WALK_REAL = 13
const CALL = 3.2
const ROUTE = 2.8
const FIX = 4.5
const GREEN_AT = 1.8

/* ── граф проходов ── */
function aisleGraph(agents: Agents) {
  const nodes: P[] = []
  const key = new Map<string, number>()
  const adj: { to: number; w: number }[][] = []
  const id = ([x, y]: P) => {
    const k = `${Math.round(x / 4)}:${Math.round(y / 4)}`
    let n = key.get(k)
    if (n === undefined) {
      n = nodes.length
      key.set(k, n)
      nodes.push([x, y])
      adj.push([])
    }
    return n
  }
  const link = (a: number, b: number) => {
    if (a === b) return
    const w = Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1])
    adj[a].push({ to: b, w })
    adj[b].push({ to: a, w })
  }
  for (const r of [...agents.ppl, ...agents.fork, ...agents.agv]) {
    const ids = r.pts.map((p) => id(p as P))
    ids.forEach((a, i) => link(a, ids[(i + 1) % ids.length]))
  }
  // маршруты пересекаются в проходах: близкие точки разных маршрутов — тоже связь
  for (let a = 0; a < nodes.length; a++)
    for (let b = a + 1; b < nodes.length; b++) if (Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1]) < 36) link(a, b)

  const nearest = ([x, y]: P) => {
    let best = 0
    let bd = Infinity
    nodes.forEach(([nx, ny], i) => {
      const d = Math.hypot(nx - x, ny - y)
      if (d < bd) {
        bd = d
        best = i
      }
    })
    return { node: best, dist: bd }
  }
  /** Дейкстра от узла: расстояния и откуда пришли. */
  const fromNode = (src: number) => {
    const dist = new Float64Array(nodes.length).fill(Infinity)
    const prev = new Int32Array(nodes.length).fill(-1)
    const done = new Uint8Array(nodes.length)
    dist[src] = 0
    for (;;) {
      let u = -1
      for (let i = 0; i < nodes.length; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i
      if (u < 0) break
      done[u] = 1
      for (const { to, w } of adj[u]) if (dist[u] + w < dist[to]) {
        dist[to] = dist[u] + w
        prev[to] = u
      }
    }
    const path = (to: number) => {
      const out: P[] = []
      for (let v = to; v >= 0; v = prev[v]) out.unshift(nodes[v])
      return out
    }
    return { dist, path }
  }
  return { nearest, fromNode }
}

/** Длины по ломаной и точка/направление на пути s. */
function polyline(path: P[]) {
  const acc = [0]
  for (let i = 1; i < path.length; i++) acc.push(acc[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]))
  const length = acc.at(-1)!
  const at = (s: number): { x: number; y: number; dir: number } => {
    s = clamp(s, 0, length)
    let i = 1
    while (i < path.length - 1 && acc[i] < s) i++
    const [ax, ay] = path[i - 1]
    const [bx, by] = path[i]
    const k = (s - acc[i - 1]) / Math.max(1e-6, acc[i] - acc[i - 1])
    return { x: ax + (bx - ax) * k, y: ay + (by - ay) * k, dir: Math.atan2(-(by - ay), bx - ax) }
  }
  return { length, at }
}

const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`

export type StoryCard = { kind: "story"; title: string; text: string; step: number; total: number }
export type Pose = { position: THREE.Vector3; target: THREE.Vector3 }

/** Кто может прийти и куда: мастера (их фигура и где они сейчас на плане) и станки с колоннами. */
export type StoryCast = {
  masters: { figure: Figure; at: () => P }[]
  /** n — номер станка (для карточки), k — номер колонны (режим, расписание). */
  machines: { at: P; title: string; n: number; k: number; mode: () => Mode }[]
}

export function createStory({
  scene,
  host,
  camera,
  agents,
  actor,
  onCard,
  onEnd,
}: {
  scene: THREE.Scene
  host: HTMLElement
  camera: THREE.Camera
  agents: Agents
  actor: Figure
  /** Карточка шага (null — сюжет закончился или остановлен). */
  onCard: (card: StoryCard | null) => void
  /** Сюжет дошёл до конца сам — пора вернуть камеру к общему виду. */
  onEnd: () => void
}) {
  const graph = aisleGraph(agents)

  /* дорожка: прорисовывается по длине, по ней бегут штрихи; пройденное — тусклее */
  const uniforms = { uDraw: { value: 0 }, uWalked: { value: 0 }, uTime: { value: 0 }, uFade: { value: 0 } }
  const pathMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uDraw; uniform float uWalked; uniform float uTime; uniform float uFade;
      varying vec2 vUv;
      void main() {
        float s = vUv.x;
        if (s > uDraw) discard;
        float across = 1.0 - pow(abs(vUv.y * 2.0 - 1.0), 2.0);
        float dash = 0.55 + 0.45 * step(0.5, fract((s - uTime * 60.0) / 26.0));
        float head = smoothstep(40.0, 0.0, uDraw - s);
        float walked = s < uWalked ? 0.3 : 1.0;
        vec3 c = vec3(0.3, 0.8, 1.0) * dash * walked + vec3(0.8, 0.95, 1.0) * head;
        gl_FragColor = vec4(c * across * uFade, 1.0);
      }`,
  })
  let pathMesh: THREE.Mesh | null = null

  /* кольцо вокруг станка: жёлтое мигает, зелёное ровное */
  const ringTex = (() => {
    const c = document.createElement("canvas")
    c.width = c.height = 128
    const ctx = c.getContext("2d")!
    const g = ctx.createRadialGradient(64, 64, 34, 64, 64, 62)
    g.addColorStop(0, "rgba(255,255,255,0)")
    g.addColorStop(0.55, "rgba(255,255,255,1)")
    g.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  })()
  const ringMat = new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), ringMat)
  ring.visible = false
  ring.renderOrder = 2
  scene.add(ring)

  const layer = createLabelLayer(host, camera)
  const overActor = new THREE.Vector3()
  const overMachine = new THREE.Vector3()
  const actorLabel = layer.add(overActor)
  const machineLabel = layer.add(overMachine)

  type Run = {
    master: StoryCast["masters"][number]
    machine: StoryCast["machines"][number]
    line: ReturnType<typeof polyline>
    t: number
    phase: 0 | 1 | 2 | 3
    walked: number
    speed: number
    mode: Mode
    view: THREE.Vector3
  }
  let run: Run | null = null
  const YELLOW = new THREE.Color(1, 0.7, 0.12)
  const GREEN = new THREE.Color(0.2, 0.9, 0.4)
  const pose: Pose = { position: new THREE.Vector3(), target: new THREE.Vector3() }
  const v = new THREE.Vector3()

  function card() {
    if (!run) return onCard(null)
    const { machine, line } = run
    const meters = Math.round(line.length / 10)
    const cards: [string, string][] = [
      ["Вызов мастера", `${machine.title} № ${String(machine.n + 1).padStart(2, "0")}: оператор нажал кнопку на колонне — она мигает жёлтым.`],
      ["Ближайший мастер", `Система нашла свободного мастера: ${meters} м по пешеходным проходам, в обход погрузчиков.`],
      ["Мастер идёт", "Камера идёт за ним. Над головой — сколько идти в реальном цехе."],
      ["Станок снова работает", `Мастер на месте через ${mmss(line.length / WALK_REAL)} после вызова. Колонна снова зелёная.`],
    ]
    const [title, text] = cards[run.phase]
    onCard({ kind: "story", title, text, step: run.phase + 1, total: cards.length })
  }

  function cleanup() {
    if (!run) return
    run.master.figure.g.visible = true
    actor.g.visible = false
    ring.visible = false
    if (pathMesh) {
      pathMesh.removeFromParent()
      pathMesh.geometry.dispose()
      pathMesh = null
    }
    layer.fade(0)
    run = null
  }

  return {
    get active() {
      return run !== null
    },
    /** Режим колонны k на время сюжета (null — сюжет её не трогает). */
    modeOf(k: number): Mode | null {
      return run && run.machine.k === k ? run.mode : null
    },
    /** Начать: выбрать пару «мастер — работающий станок» с путём около 45 м. false — подходящей пары нет. */
    start(cast: StoryCast) {
      cleanup()
      let best: { m: StoryCast["masters"][number]; k: StoryCast["machines"][number]; path: P[]; score: number } | null = null
      for (const m of cast.masters) {
        const from = graph.nearest(m.at())
        const dj = graph.fromNode(from.node)
        for (const k of cast.machines) {
          if (k.mode() !== 0) continue
          const to = graph.nearest(k.at)
          if (to.dist > 90) continue
          const len = dj.dist[to.node]
          if (!Number.isFinite(len)) continue
          const score = Math.abs(len - 450)
          if (!best || score < best.score) best = { m, k, path: [m.at(), ...dj.path(to.node)], score }
        }
      }
      if (!best) return false
      const line = polyline(best.path)
      pathMesh = new THREE.Mesh(ribbon([best.path], { width: 7, y: 1.6 }), pathMat)
      pathMesh.renderOrder = 2
      scene.add(pathMesh)
      // смотреть на станок с той стороны, откуда смотрит камера сейчас
      const view = new THREE.Vector3().subVectors(camera.position, new THREE.Vector3(best.k.at[0] - 960, 0, best.k.at[1] - 540)).setY(0).normalize()
      run = { master: best.m, machine: best.k, line, t: 0, phase: 0, walked: 0, speed: clamp(line.length / 9, 40, 70), mode: 1, view }
      uniforms.uDraw.value = 0
      uniforms.uWalked.value = 0
      best.m.figure.g.visible = false
      actor.g.visible = true
      const p0 = line.at(0)
      actor.g.position.set(p0.x - 960, 0, p0.y - 540)
      actor.g.rotation.y = p0.dir
      ring.visible = true
      card()
      return true
    },
    stop() {
      if (!run) return
      cleanup()
      onCard(null)
    },
    /** Шаг сюжета: двигает актёра, дорожку, кольцо, метки; возвращает, куда смотреть камере (null — сюжета нет). */
    update(time: number, dt: number): Pose | null {
      if (!run) return null
      const r = run
      r.t += dt
      uniforms.uTime.value = time
      uniforms.uFade.value = approach(uniforms.uFade.value, 1, dt, 6)
      const [mx, my] = r.machine.at
      const machine = new THREE.Vector3(mx - 960, 0, my - 540)
      const end = r.line.at(r.line.length)
      let moving = false

      if (r.phase === 0) {
        // вызов: камера к станку
        pose.target.copy(machine).setY(10)
        pose.position.copy(machine).addScaledVector(r.view, 170).setY(150)
        if (r.t > CALL) {
          r.phase = 1
          r.t = 0
          card()
        }
      } else if (r.phase === 1) {
        // маршрут прорисовывается; камера отходит, чтобы видеть его целиком
        uniforms.uDraw.value = r.line.length * inOutSine(clamp(r.t / (ROUTE - 0.6)))
        const a = r.line.at(0)
        const mid = new THREE.Vector3((a.x + end.x) / 2 - 960, 0, (a.y + end.y) / 2 - 540)
        const span = Math.hypot(a.x - end.x, a.y - end.y)
        pose.target.copy(mid)
        pose.position.copy(mid).addScaledVector(r.view, span * 0.55 + 140).setY(span * 0.75 + 160)
        if (r.t > ROUTE) {
          r.phase = 2
          r.t = 0
          card()
        }
      } else if (r.phase === 2) {
        // мастер идёт, камера за спиной
        uniforms.uDraw.value = r.line.length
        r.walked = Math.min(r.line.length, r.walked + r.speed * dt)
        uniforms.uWalked.value = r.walked
        const p = r.line.at(r.walked)
        actor.g.position.set(p.x - 960, 0, p.y - 540)
        actor.g.rotation.y = p.dir
        moving = true
        const fwd = v.set(Math.cos(p.dir), 0, -Math.sin(p.dir))
        pose.target.copy(actor.g.position).addScaledVector(fwd, 40).setY(12)
        pose.position.copy(actor.g.position).addScaledVector(fwd, -150).setY(110)
        if (r.walked >= r.line.length) {
          r.phase = 3
          r.t = 0
          card()
        }
      } else {
        // на месте: лицом к станку, наладка; колонна зеленеет; камера облетает станок
        actor.g.rotation.y = Math.atan2(-(my - end.y), mx - end.x)
        if (r.t > GREEN_AT) r.mode = 0
        const ang = (r.t / FIX) * 0.9
        pose.target.copy(machine).setY(10)
        pose.position.copy(machine).addScaledVector(v.copy(r.view).applyAxisAngle(THREE.Object3D.DEFAULT_UP, ang), 160).setY(120)
        if (r.t > FIX) {
          cleanup()
          onCard(null)
          onEnd()
          return null
        }
      }
      poseWorker(actor, moving, (r.walked / 6) * Math.PI, time, 3)

      /* кольцо и метки */
      const blink = r.mode === 1 ? 0.55 + 0.45 * Math.sin(time * 6) : 1
      ring.position.set(machine.x, 1.8, machine.z)
      ring.scale.setScalar(90 + (r.mode === 1 ? 8 * Math.sin(time * 6) : 0))
      ringMat.color.copy(r.mode === 1 ? YELLOW : GREEN).multiplyScalar(blink)
      overMachine.copy(machine).setY(40)
      overActor.copy(actor.g.position).setY(34)
      machineLabel.set(r.mode === 1 ? "Вызов мастера" : "Работает", r.mode === 1 ? "bg-warning" : "bg-success")
      actorLabel.show(r.phase >= 1)
      const left = (r.line.length - r.walked) / WALK_REAL
      actorLabel.set(r.phase === 3 ? "Мастер на месте" : `Мастер · идти ${mmss(left)}`, "bg-info")
      layer.fade(1)
      layer.place()
      return pose
    },
    place: () => layer.place(),
    dispose() {
      cleanup()
      ring.removeFromParent()
      ring.geometry.dispose()
      ringMat.dispose()
      ringTex.dispose()
      pathMat.dispose()
      layer.dispose()
    },
  }
}

export type Story = ReturnType<typeof createStory>
