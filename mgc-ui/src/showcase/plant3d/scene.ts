/*
 * 3D-лэйаут цеха — модель из ролика «300 секунд» со свободной камерой. Этот модуль — рендер, цикл кадров и связка:
 *   ground.ts    — сетка и материал цеха;          machines.ts — станки, кран, крыши (неподвижное и подвижное);
 *   life.ts      — погрузчики, люди, AGV, колонны;  instancer.ts — сотни деталей → вызов отрисовки на вид детали;
 *   camera.ts    — перелёты, пролёт, экскурсия, WASD; status.ts — режим «Состояние»; hover.ts — наведение;
 *   timeline.ts  — смена во времени (машина времени); traffic.ts — карта перемещений; kpi.ts — столбики OEE;
 *   chart.ts     — «цех → диаграмма»; river.ts — река продукции; day.ts — сутки за 20 секунд.
 *
 * Производительность (threejs-performance):
 * - кадр рисуется только когда что-то меняется: камера, перелёт, ночь, идёт время смены, анимируются слои; в покое — ни одного;
 * - тени статичного цеха и станков считаются один раз (shadowMap.autoUpdate = false), подвижное теней не отбрасывает;
 * - MSAA самого холста, плотность пикселей не выше 1,25, MeshLambertMaterial;
 * - идущее время и слои («Состояние», карта перемещений, OEE) рисуются не чаще 30 кадров в секунду, камера — с частотой экрана;
 * - в кадре нет новых объектов, экземпляры обновляются, только когда что-то сдвинулось;
 * - программный WebGL (нет видеокарты, удалённый стол, тесты) — меньше пикселей и не чаще 10 кадров в секунду;
 * - пока сцену не видно (прокрутили, другая вкладка) — цикл стоит.
 */
import * as THREE from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"

import { type BuildUp, createBuildUp } from "./build"
import { createCameraPilot, type PlantAuto } from "./camera"
import { createChartLayer } from "./chart"
import { areaAt, MACHINE_INFO, PLANT_BOUNDS, PLANT_VIEWS } from "./data"
import { DAY_SECONDS, dayHour, dayLight } from "./day"
import { createGround } from "./ground"
import { createHover } from "./hover"
import { createInstancer } from "./instancer"
import { createKpiLayer, type KpiArea } from "./kpi"
import { agentState, type Agents, buildLife, lifeAt, roleOf } from "./life"
import { buildMachines, disposeMachines, type MachineType } from "./machines"
import { createMaleev } from "./maleev"
import { createRiver } from "./river"
import { createStatusOverlay, type StatusSpot } from "./status"
import { createStory } from "./story"
import { buildSchedule, downtimeLoad, modeAt, oeeAt, oeeMean, SHIFT, SHIFT_START_AT, type Mode, type OeeParts } from "./timeline"
import { createTrafficLayer } from "./traffic"
import { approach, clamp } from "./util"

export type KpiStats = {
  plant: OeeParts
  areas: (OeeParts & { name: string; machines: number })[]
  series: number[]
}

export type { PlantAuto }

const BG = "#121217"
const SUN_DAY = new THREE.Color("#fff3e2")
const SUN_NIGHT = new THREE.Color("#b8c8ff")
const MODE = ["работает", "нужен мастер", "простой"]

/** Что выбрано кликом. n — номер объекта своего вида (с нуля). */
export type PlantSelection =
  /**
   * mode — режим сигнальной колонны (0 работает, 1 вызов мастера, 2 простой); null — у оснастки колонны нет.
   * minutes — сколько минут длится режим, oee — OEE с начала смены (0…1); всё — на текущий момент смены.
   */
  | { kind: "machine"; n: number; area: string; type: MachineType; mode: number | null; minutes: number | null; oee: number | null }
  | { kind: "fork" | "agv"; n: number; area: string; moving: boolean }
  | { kind: "worker"; n: number; area: string; moving: boolean; role: "operator" | "master" | "setter" }
  | { kind: "area"; area: string }

export type PlantSceneOptions = {
  /** Папка с моделью: mesh.json, mesh.bin, plant_rgba.png, side.png, agents.json. */
  base: string
  /** Фокусируемый элемент сцены: в него встаёт холст, на нём слушаются клавиши. */
  host: HTMLElement
  /** Пролёт по цеху при открытии (не задаётся при «уменьшении движения»). */
  intro?: boolean
  /** Камера поехала сама или вернулась к пользователю (null). */
  onAuto?: (auto: PlantAuto | null) => void
  /** Выбор кликом сменился (null — сняли); для подвижных — и когда объект поехал или встал. */
  onSelect?: (selection: PlantSelection | null) => void
  /** Время смены сдвинулось само (идёт воспроизведение; не чаще 4 раз в секунду) или воспроизведение встало в конце смены. */
  onClock?: (clock: number, playing: boolean) => void
  /** Режим «Сутки»: час суток (не чаще 10 раз в секунду); null — сутки прошли или остановлены. */
  onDay?: (hour: number | null) => void
}

export type PlantScene = {
  /** Сюжет «Вызов мастера»: камера сама показывает вызов, путь мастера и запуск станка. false — не запустился. */
  story: (on: boolean) => boolean
  /** Перелететь к ракурсу из PLANT_VIEWS. */
  view: (id: string, instant?: boolean) => void
  /** Приблизить (>1) или отдалить (<1). */
  zoom: (factor: number) => void
  night: (on: boolean, instant?: boolean) => void
  /** Машина времени: идёт ли время смены (люди, техника, станки двигаются), с какой скоростью и какой сейчас момент. */
  play: (on: boolean) => void
  speed: (times: number) => void
  /** Перейти к моменту смены, секунды от её начала (SHIFT). */
  seek: (clock: number) => void
  /** Сколько станков стоит в каждом отрезке смены (0…1) — полоска под шкалой времени. */
  downtimes: number[]
  /** Карта перемещений: тепловая карта проходов и зоны пересечения погрузчиков с людьми. */
  traffic: (on: boolean) => void
  /** Столбики OEE над станками и среднее по участкам. */
  kpi: (on: boolean) => void
  /** OEE на момент clock: цех целиком (A·P·Q), участки и ряд по смене (49 точек, шаг 15 мин) — для панели. */
  kpiStats: (clock?: number) => KpiStats
  /** Подсветить участок на столбиках (остальные гаснут); null — снять. */
  kpiFocus: (area: string | null) => void
  /** Режим «Состояние»: пятна статуса под станками, метки простоев, река продукции. */
  status: (on: boolean) => void
  /** «Цех → диаграмма»: станки взлетают и выстраиваются в объёмную диаграмму OEE; false — возвращаются. */
  chart: (on: boolean) => void
  /** «Сутки за 20 секунд»: солнце проходит по небу, ночью — светильники и фары. */
  day: (on: boolean) => void

  /** Экскурсия по участкам — камера облетает их сама, пока пользователь не возьмёт управление. */
  tour: (on: boolean) => void
  /** Приближение колесом: только когда сцена в фокусе или на весь экран — иначе колесо листает страницу. */
  wheelZoom: (on: boolean) => void
  reducedMotion: (on: boolean) => void
  /** Снять выбор и остановить пролёт или экскурсию. */
  clearSelection: () => void
  dispose: () => void
}

/** WebGL есть, но рисует процессор: SwiftShader, llvmpipe, «Microsoft Basic Render». */
function softwareGL() {
  const c = document.createElement("canvas")
  const gl = c.getContext("webgl2") ?? c.getContext("webgl")
  if (!gl) throw new Error("WebGL недоступен")
  const info = gl.getExtension("WEBGL_debug_renderer_info")
  const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ""
  gl.getExtension("WEBGL_lose_context")?.loseContext()
  return /swiftshader|llvmpipe|software|basic render/i.test(name)
}

async function load(base: string) {
  const get = async (name: string) => {
    const res = await fetch(`${base}/${name}`)
    if (!res.ok) throw new Error(`${name}: ${res.status}`)
    return res
  }
  const loader = new THREE.TextureLoader()
  const [meta, buf, agents, tex, side] = await Promise.all([
    get("mesh.json").then((r) => r.json() as Promise<{ nv: number; ni: number }>),
    get("mesh.bin").then((r) => r.arrayBuffer()),
    get("agents.json").then((r) => r.json() as Promise<Agents>),
    loader.loadAsync(`${base}/plant_rgba.png`),
    loader.loadAsync(`${base}/side.png`),
  ])
  return { meta, buf, agents, tex, side }
}

/** Мягкое пятно света (для лужиц от светильников) — радиальный градиент на холсте. */
function softTexture() {
  const c = document.createElement("canvas")
  c.width = c.height = 128
  const ctx = c.getContext("2d")!
  const gr = ctx.createRadialGradient(64, 64, 5, 64, 64, 64)
  gr.addColorStop(0, "rgba(255,255,255,1)")
  gr.addColorStop(0.6, "rgba(255,255,255,0.55)")
  gr.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = gr
  ctx.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

/** Ночные светильники под крышей и лужицы света на полу; зажигаются волной от центра цеха. */
function buildLamps(parent: THREE.Object3D, soft: THREE.Texture) {
  const lamps: { m: THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>; pool: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; d: number }[] = []
  const halls = [[440, 80, 1000, 580, 95, 90], [1040, 300, 1200, 580, 80, 90], [520, 740, 1500, 1010, 105, 90]]
  for (const [x0, y0, x1, y1, dx, dy] of halls)
    for (let x = x0 + dx / 2; x < x1; x += dx)
      for (let y = y0 + dy / 2; y < y1; y += dy) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(26, 2, 6), new THREE.MeshBasicMaterial({ color: "#000" }))
        m.position.set(x - 960, 64, y - 540)
        m.visible = false
        const pool = new THREE.Mesh(
          new THREE.PlaneGeometry(150, 150),
          new THREE.MeshBasicMaterial({ color: "#ffcf96", map: soft, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })
        )
        pool.rotation.x = -Math.PI / 2
        pool.position.set(x - 960, 1.5, y - 540)
        parent.add(m, pool)
        lamps.push({ m, pool, d: Math.hypot(x - 960, y - 560) })
      }
  /** night — 0…1, since — секунд с включения ночи. */
  return (night: number, since: number) => {
    for (const l of lamps) {
      const on = clamp((since - l.d / 900) / 0.3) * clamp(night * 1.5)
      l.m.visible = on > 0.001
      l.m.material.color.setRGB(2.0 * on, 1.6 * on, 1.1 * on)
      l.pool.material.opacity = 0.11 * on
    }
  }
}

export async function createPlantScene({ base, host, intro = false, onAuto, onSelect, onClock, onDay }: PlantSceneOptions): Promise<PlantScene> {
  const lite = softwareGL()
  const data = await load(base)

  /* ── рендер и свет ── */
  const renderer = new THREE.WebGLRenderer({ antialias: !lite, powerPreference: "high-performance" })
  const BASE_PR = lite ? 0.5 : Math.min(window.devicePixelRatio, 1.25)
  renderer.setPixelRatio(BASE_PR)
  renderer.shadowMap.enabled = !lite
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.shadowMap.autoUpdate = false // цех не двигается — тени один раз
  renderer.toneMapping = THREE.NoToneMapping
  const canvas = renderer.domElement
  canvas.className = "absolute inset-0 size-full"
  canvas.setAttribute("aria-hidden", "true")
  canvas.dataset.quality = lite ? "lite" : "full"
  // прогрев рисует готовый цех — до первого кадра сборки холст не показываем, иначе цех мелькнёт целиком
  canvas.style.opacity = "0"
  host.prepend(canvas)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BG)
  scene.fog = new THREE.Fog(BG, 2400, 4600)
  const camera = new THREE.PerspectiveCamera(35, 16 / 9, 5, 6000)

  const hemi = new THREE.HemisphereLight("#dfe8ff", "#2a2622", 1.4)
  const sun = new THREE.DirectionalLight("#fff3e2", 2.6)
  sun.position.set(-700, 1400, -500)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(2048)
  Object.assign(sun.shadow.camera, { left: -800, right: 800, top: 700, bottom: -700, near: 600, far: 2600 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.6
  scene.add(hemi, sun, sun.target)

  /* ── цех, станки, жизнь ── */
  const ground = createGround({ ...data, renderer, background: BG })
  scene.add(ground.mesh)

  const machineRoot = new THREE.Group()
  /** Подвижные части станков: руки роботов, ползуны прессов, коробки на конвейерах, мостовой кран. */
  const rigRoot = new THREE.Group()
  const park = buildMachines(machineRoot, rigRoot)
  const MACHINES = park.machines
  const machineParts = createInstancer(machineRoot, scene)
  machineParts.sync()
  for (const m of machineParts.meshes()) {
    m.castShadow = m.receiveShadow = true
    m.instanceMatrix.setUsage(THREE.StaticDrawUsage)
    m.computeBoundingSphere()
  }
  park.animate(0, false)
  rigRoot.updateMatrixWorld(true)
  const rigParts = createInstancer(rigRoot, scene)
  for (const m of rigParts.meshes()) m.receiveShadow = true

  /** Станок → его сигнальная колонна в LIFE.andon (у оснастки и тары колонны нет). */
  const andonOf = new Map<number, number>()
  const andons: Agents["andon"] = []
  MACHINES.forEach((m, n) => {
    if (!m.andon) return
    andonOf.set(n, andons.length)
    andons.push([...m.andon, n])
  })
  const dynamic = new THREE.Group()
  const LIFE = buildLife(dynamic, { ...data.agents, andon: andons })
  const soft = softTexture()
  const lampsAt = buildLamps(dynamic, soft)
  scene.add(dynamic)
  const instancer = createInstancer(dynamic, scene)
  const maleev = createMaleev(LIFE.maleev)
  const maleevAt = new THREE.Vector3()

  /* ── смена во времени и слои поверх цеха: номер колонны k — одинаковый в LIFE.andon, расписании и слоях ── */
  const schedule = buildSchedule(LIFE.andon.length)
  const spots = [...andonOf].map(([n, a]): StatusSpot => {
    const m = MACHINES[n]
    const an = LIFE.andon[a].g.position
    return { x: m.g.position.x, z: m.g.position.z, rot: m.g.rotation.y, w: m.w, d: m.d, top: an.clone().setY(an.y + 18) }
  })
  const status = createStatusOverlay({ scene, host, camera, spots, modeOf: (k) => {
      const told = story.modeOf(k) // сюжет «Вызов мастера» ведёт свою колонну сам
      return told === null ? modeAt(schedule, k, clock) : { mode: told, since: 0 }
    },
  })
  const traffic = createTrafficLayer({ scene, host, camera, agents: data.agents })
  const areas = new Map<string, KpiArea>()
  spots.forEach((s, k) => {
    const name = areaAt(s.x + 960, s.z + 540)
    if (!areas.has(name)) areas.set(name, { name, members: [] })
    areas.get(name)!.members.push(k)
  })
  const kpi = createKpiLayer({
    scene,
    host,
    camera,
    bars: spots.map((s) => ({ x: s.x, z: s.z, size: clamp(Math.min(s.w, s.d) * 0.45, 8, 22) })),
    areas: [...areas.values()],
    oeeOf: (k) => oeeAt(schedule, k, clock),
  })
  const machineOfAndon = [...andonOf.keys()]
  const river = createRiver({ scene, spots, modeOf: (k) => LIFE.andon[k].mode as Mode })
  let kpiWanted = false
  const chart = createChartLayer({
    scene,
    host,
    camera,
    items: spots.map((sp, k) => {
      const m = MACHINES[machineOfAndon[k]]
      return { obj: m.g, w: m.w, d: m.d, area: areaAt(sp.x + 960, sp.z + 540), title: MACHINE_INFO[m.type].title }
    }),
    oeeOf: (k) => oeeAt(schedule, k, clock),
  })
  /** Режим «Сутки»: прогресс 0…1; −1 — выключен. */
  let dayAt = -1
  let daySent = 0
  const SUN_HOME = sun.position.clone()
  const SHADOW_BOX = { left: -800, right: 800, top: 700, bottom: -700 }
  const story = createStory({
    scene,
    host,
    camera,
    agents: data.agents,
    actor: LIFE.actor,
    onCard: (card) => {
      if (!card) clockDirty = true // колонна станка — снова по расписанию
      onAuto?.(card)
    },
    onEnd: () => pilot.flyTo(start),
  })
  /** Сюжет обрывает любое управление камерой пользователем: перетаскивание, полёт клавишами. */
  const stopStory = () => story.stop()
  const stopStoryKey = (e: KeyboardEvent) => {
    if (/^(Key[WASDQE]|Arrow)/.test(e.code)) story.stop()
  }

  /* ── что под лучом: экземпляры деталей (люди, техника, станки, их подвижные части) и — для клика — сетка цеха ── */
  const pickable = () => [...instancer.meshes(), ...rigParts.meshes(), ...machineParts.meshes()]
  const sourceOf = (hit: THREE.Intersection) =>
    hit.instanceId === undefined
      ? undefined
      : (instancer.source(hit.object, hit.instanceId) ?? rigParts.source(hit.object, hit.instanceId) ?? machineParts.source(hit.object, hit.instanceId))
  /** Объект с карточкой по цепочке родителей; колонна или рука робота ведут к самому станку. */
  function owner(o: THREE.Object3D | null | undefined): THREE.Object3D | null {
    for (; o; o = o.parent) {
      if (o.userData.kind === "machine") return MACHINES[o.userData.n as number].g
      if (o.userData.kind) return o
    }
    return null
  }
  function objectAt(raycaster: THREE.Raycaster, withGround: boolean): { obj: THREE.Object3D | null; point?: THREE.Vector3 } {
    // экземпляры разъезжаются — сферы для отсечения луча считаются заново (three.js кэширует их лениво)
    for (const m of instancer.meshes()) m.computeBoundingSphere()
    for (const m of rigParts.meshes()) m.computeBoundingSphere()
    for (const hit of raycaster.intersectObjects(withGround ? [...pickable(), ground.mesh] : pickable(), false)) {
      if (hit.object === ground.mesh) return { obj: null, point: hit.point }
      const o = owner(sourceOf(hit))
      if (o) return { obj: o }
    }
    return { obj: null }
  }
  const ringSize = (o: THREE.Object3D) => (o.userData.kind === "machine" ? MACHINES[o.userData.n as number].size : 18)

  function describe(obj: THREE.Object3D): PlantSelection | null {
    const d = obj.userData as { kind?: string; n?: number; role?: "operator" | "master" | "setter" }
    if (d.kind === undefined || d.n === undefined) return null
    const area = areaAt(obj.position.x + 960, obj.position.z + 540)
    if (d.kind === "machine") {
      const a = andonOf.get(d.n)
      if (a === undefined) return { kind: "machine", n: d.n, area, type: MACHINES[d.n].type, mode: null, minutes: null, oee: null }
      const now = modeAt(schedule, a, clock)
      return { kind: "machine", n: d.n, area, type: MACHINES[d.n].type, mode: now.mode, minutes: Math.round(now.since / 60), oee: oeeAt(schedule, a, clock) }
    }
    const { moving } = agentState(LIFE, d.kind, d.n, clock)
    if (d.kind === "worker") return { kind: "worker", n: d.n, area, moving, role: d.role ?? "operator" }
    return { kind: d.kind as "fork" | "agv", n: d.n, area, moving }
  }
  function hoverText(o: THREE.Object3D) {
    if (o.userData.kind === "maleev") return maleev.jailed() ? "Малеев · сидит, хочет выбраться — схватите и перенесите" : "Малеев · на свободе — схватите и перенесите"
    const sel = describe(o)
    if (sel?.kind === "machine") return MACHINE_INFO[sel.type].title + (sel.mode === null ? "" : ` · ${MODE[sel.mode]}`)
    if (sel?.kind === "worker") return sel.moving ? "Сотрудник · идёт" : "Сотрудник · у станка"
    if (sel?.kind === "fork") return sel.moving ? "Погрузчик · едет" : "Погрузчик · грузит"
    return "AGV · тележка-робот"
  }

  /* ── выбор кликом ── */
  const marker = new THREE.Mesh(
    new THREE.RingGeometry(0.78, 1, 64),
    // поверх всего: кольцо на полу часто закрыто самим станком
    new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.9, depthWrite: false, depthTest: false, side: THREE.DoubleSide })
  )
  marker.rotation.x = -Math.PI / 2
  marker.visible = false
  marker.renderOrder = 2
  scene.add(marker)
  let selected: { sel: PlantSelection; obj?: THREE.Object3D } | null = null
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2()

  function pick(clientX: number, clientY: number) {
    const r = canvas.getBoundingClientRect()
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    const { obj, point } = objectAt(raycaster, true)
    if (obj) select(obj)
    else if (point) select(null, { kind: "area", area: areaAt(point.x + 960, point.z + 540) }, point)
    else select(null)
  }
  function select(obj: THREE.Object3D | null, area?: PlantSelection, point?: THREE.Vector3) {
    const sel = obj ? describe(obj) : (area ?? null)
    selected = sel ? { sel, obj: obj ?? undefined } : null
    marker.visible = !!sel
    if (sel) {
      marker.scale.setScalar(obj ? ringSize(obj) : 60)
      const at = obj?.position ?? point!
      marker.position.set(at.x, 1.6, at.z)
    }
    onSelect?.(sel)
    wake()
  }
  /** Подвижный выбранный объект: кольцо едет следом, карточка узнаёт, когда он поехал или встал; станок — когда сменился режим. */
  function follow() {
    if (selected?.obj && selected.sel.kind === "machine") {
      const next = describe(selected.obj)
      const prev = selected.sel
      if (next?.kind === "machine" && (next.mode !== prev.mode || next.minutes !== prev.minutes || Math.round((next.oee ?? 0) * 100) !== Math.round((prev.oee ?? 0) * 100))) {
        selected.sel = next
        onSelect?.(next)
      }
      return
    }
    if (!selected?.obj || selected.sel.kind === "area") return
    if (!selected.obj.visible || !LIFE.root.visible) return select(null)
    marker.position.set(selected.obj.position.x, 1.6, selected.obj.position.z)
    const next = describe(selected.obj)
    const prev = selected.sel
    if (next && "moving" in next && "moving" in prev && (next.moving !== prev.moving || next.area !== prev.area)) {
      selected.sel = next
      onSelect?.(next)
    }
  }
  // клик — это нажать и отпустить почти на месте; иначе это было вращение камеры
  let down: { x: number; y: number; at: number } | null = null
  /* Малеева (и только его) можно схватить и бросить куда угодно: пока держим, камера не крутится. */
  const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
  const floorAt = new THREE.Vector3()
  const rayAt = (clientX: number, clientY: number) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
  }
  const onDragMove = (e: PointerEvent) => {
    if (!maleev.held()) return
    rayAt(e.clientX, e.clientY)
    if (raycaster.ray.intersectPlane(floor, floorAt)) {
      floorAt.x = clamp(floorAt.x, -PLANT_BOUNDS.x, PLANT_BOUNDS.x)
      floorAt.z = clamp(floorAt.z, -PLANT_BOUNDS.z, PLANT_BOUNDS.z)
      maleev.drag(floorAt)
      wake()
    }
  }
  /** Нажали рядом с Малеевым (издалека он в пару пикселей — хватаем с запасом в 22 px). */
  const nearMaleev = (x: number, y: number) => {
    const r = canvas.getBoundingClientRect()
    const p = maleevAt.copy(maleev.group.position).setY(maleev.group.position.y + 8).project(camera)
    if (p.z > 1) return false
    return Math.hypot(r.left + ((p.x + 1) / 2) * r.width - x, r.top + ((1 - p.y) / 2) * r.height - y) < 22
  }
  const onDown = (e: PointerEvent) => {
    down = e.button === 0 ? { x: e.clientX, y: e.clientY, at: performance.now() } : null
    if (e.button !== 0 || !LIFE.root.visible) return
    rayAt(e.clientX, e.clientY)
    if (!nearMaleev(e.clientX, e.clientY) && objectAt(raycaster, false).obj?.userData.kind !== "maleev") return
    // раньше OrbitControls (он подписан позже): выключенный, он это нажатие не возьмёт
    controls.enabled = false
    down = null
    try {
      canvas.setPointerCapture(e.pointerId) // тащим и за краем холста
    } catch {
      // указатель уже отпущен — тащим без захвата
    }
    canvas.style.cursor = "grabbing"
    maleev.grab()
    onDragMove(e)
  }
  const onUp = (e: PointerEvent) => {
    if (maleev.held()) {
      maleev.drop()
      controls.enabled = true
      canvas.style.cursor = ""
      wake()
      return
    }
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 5 && performance.now() - down.at < 500) pick(e.clientX, e.clientY)
    down = null
  }
  canvas.addEventListener("pointerdown", onDown)
  canvas.addEventListener("pointermove", onDragMove)
  canvas.addEventListener("pointerup", onUp)
  canvas.addEventListener("pointercancel", onUp)

  const hover = createHover({
    canvas,
    host,
    camera,
    scene,
    find: (ray) => objectAt(ray, false).obj,
    describe: (o) => ({ text: hoverText(o), size: ringSize(o) }),
    wake: () => wake(),
  })

  /*
   * Постобработки нет: каждый кадр — один и тот же проход. Раньше в покое дорисовывали GTAO (мягкие тени в углах),
   * но любое движение мыши или анимация снимали его — картинка заметно моргала.
   */

  /* ── камера ── */
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.screenSpacePanning = false // сдвиг — по полу цеха, а не по плоскости экрана
  controls.minDistance = 60
  controls.maxDistance = 3200
  const MAX_POLAR = THREE.MathUtils.degToRad(86) // не уходить под пол
  const ORBIT_MIN_H = 55 // выше станков с запасом
  controls.maxPolarAngle = MAX_POLAR
  controls.zoomToCursor = true
  controls.enableZoom = false
  controls.keyPanSpeed = 14
  controls.cursorStyle = "grab"
  controls.listenToKeyEvents(host)
  controls.addEventListener("change", () => {
    const tg = controls.target
    tg.x = clamp(tg.x, -PLANT_BOUNDS.x, PLANT_BOUNDS.x)
    tg.z = clamp(tg.z, -PLANT_BOUNDS.z, PLANT_BOUNDS.z)
    tg.y = clamp(tg.y, 0, 200)
    // вблизи не даём лечь к полу: станки пролетали сквозь объектив и на кадр закрывали весь экран — вспышка.
    // Высота над целью = расстояние · cos(наклона) — держим её не ниже ORBIT_MIN_H
    const d = camera.position.distanceTo(tg)
    controls.maxPolarAngle = Math.min(MAX_POLAR, Math.acos(Math.min(1, ORBIT_MIN_H / Math.max(d, 1))))
    wake()
  })
  const pilot = createCameraPilot({ camera, controls, host, reduced: () => reduced, onAuto, wake: () => wake() })
  /** Сборка цеха при открытии (только вместе с пролётом); любое действие пользователя ставит всё на места. */
  let build: BuildUp | null = null
  const finishBuild = () => build?.finish()
  controls.addEventListener("start", finishBuild)
  host.addEventListener("keydown", finishBuild)
  controls.addEventListener("start", stopStory)
  host.addEventListener("keydown", stopStoryKey)
  const now = () => performance.now() / 1000

  /* ── состояние ── */
  let reduced = false
  let playing = false
  let speed = 1
  /** Момент смены, секунды от её начала: по нему стоят люди и техника, горят колонны, считается OEE. */
  let clock = SHIFT_START_AT
  /** Время подвижных частей станков (свои циклы, не ускоряются: иначе вспышки сварки мигали бы стробоскопом). */
  let tm = 0
  let clockDirty = true
  let clockSent = 0
  let nightTarget = 0
  let night = 0
  let nightAt = -Infinity
  let dirty = true
  /** Детали (жизнь, светильники, станки) поменялись — переложить в экземпляры. */
  let needSync = true
  let chartClock = -1

  let last = now()
  let frames = 0
  /** Рисует кадр; false — сцена успокоилась, следующий кадр не нужен до нового действия. */
  function frame() {
    const time = now()
    const dt = Math.min(0.1, time - last)
    last = time
    let busy = dirty
    dirty = false

    if (pilot.update(time, dt)) busy = true
    const told = story.update(time, dt)
    if (told) {
      // сюжет ведёт камеру: мягко, чтобы смена шага не дёргала кадр
      const k = 1 - Math.exp(-dt * 2.4)
      camera.position.lerp(told.position, k)
      controls.target.lerp(told.target, k)
      busy = true
      needSync = true
    }
    if (controls.update(dt)) busy = true

    if (dayAt >= 0) {
      // ночь ведут сутки
    } else if (Math.abs(night - nightTarget) > 0.002) {
      night = reduced ? nightTarget : approach(night, nightTarget, dt, 3)
      busy = true
    } else if (night !== nightTarget) {
      night = nightTarget
      needSync = true
    }
    let since = reduced ? 9 : time - nightAt
    if (dayAt >= 0) {
      // сутки: свет — функция часа; тени перерисовываются каждый кадр (солнце движется)
      dayAt = Math.min(1, dayAt + dt / DAY_SECONDS)
      const hour = dayHour(dayAt)
      const L = dayLight(hour)
      night = L.night
      since = 9
      sun.position.set(L.sun[0] * 1700, L.sun[1] * 1700, L.sun[2] * 1700)
      sun.color.setRGB(...L.sunColor)
      sun.intensity = L.sunIntensity
      hemi.intensity = L.hemiIntensity
      ;(scene.background as THREE.Color).setRGB(...L.sky, THREE.SRGBColorSpace)
      scene.fog!.color.copy(scene.background as THREE.Color)
      if (!lite) renderer.shadowMap.needsUpdate = true
      needSync = true
      busy = true
      if (time - daySent > 0.1) {
        daySent = time
        onDay?.(hour)
      }
      if (dayAt >= 1) endDay()
    } else {
      hemi.intensity = 1.4 - 0.95 * night
      sun.intensity = 2.6 - 2.0 * night
      sun.color.copy(SUN_DAY).lerp(SUN_NIGHT, night)
    }
    ground.grade.value.set(0.72 - 0.26 * night, 0.72, 1.08)
    const lampsMoving = night !== nightTarget || (nightTarget > 0 && since < 2.5)
    if (lampsMoving) busy = true
    lampsAt(night, since)

    const live = playing && !reduced
    if (live) {
      tm += dt
      clock += dt * speed
      clockDirty = true
      if (clock >= SHIFT.length) {
        clock = SHIFT.length
        playing = false
        clockSent = -Infinity
      }
    }
    if (clockDirty) {
      LIFE.andon.forEach((s, k) => (s.mode = modeAt(schedule, k, clock).mode))
      needSync = true
      clockDirty = false
      if (time - clockSent > 0.25) {
        clockSent = time
        onClock?.(clock, playing)
      }
    }
    if (story.active) LIFE.andon.forEach((s, k) => (s.mode = story.modeOf(k) ?? s.mode))
    // слои ставят свои метки сами, пока видны
    const maleevBusy = LIFE.root.visible && maleev.update(dt, reduced)
    if (maleevBusy) needSync = true
    const layersBusy = [maleevBusy, status.update(time, dt, reduced), traffic.update(time, dt, reduced), kpi.update(dt, reduced), river.update(dt, reduced)].some(Boolean)
    const ch = chart.update(dt, reduced)
    if (ch.moving || (ch.shown && (live || chartClock !== clock))) {
      chartClock = clock
      machineRoot.updateMatrixWorld(true)
      machineParts.sync()
      if (!lite) renderer.shadowMap.needsUpdate = true
      if (!ch.moving) for (const m of machineParts.meshes()) m.computeBoundingSphere()
      busy = true
    }
    // в диаграмме колонны и подвижные части станков (руки роботов, ползуны) остались бы на полу — прячем
    if (rigRoot.visible === ch.shown) {
      rigRoot.visible = !ch.shown
      LIFE.andon.forEach((a) => (a.g.visible = !ch.shown))
      needSync = true
    }

    if (live || layersBusy) busy = true
    if (build?.active) {
      if (build.update(dt)) busy = true
      machineRoot.updateMatrixWorld(true)
      machineParts.sync()
      needSync = true
    }
    if (live || lampsMoving || needSync) {
      park.animate(tm, live)
      rigRoot.updateMatrixWorld(true)
      rigParts.sync()
      lifeAt(LIFE, clock, night, tm) // погрузчики и люди видны всегда; идущее время — это движение
      dynamic.updateMatrixWorld(true)
      instancer.sync()
      needSync = false
      follow()
    }

    renderer.render(scene, camera)
    // для проверки и отладки: вызовы отрисовки в кадре и сколько кадров нарисовано
    host.dataset.calls = String(renderer.info.render.calls)
    host.dataset.frames = String(++frames)
    // где на холсте Малеев (доли ширины и высоты) и сидит ли он — для автотестов
    const mp = maleevAt.copy(maleev.group.position).setY(maleev.group.position.y + 10).project(camera)
    host.dataset.maleev = `${((mp.x + 1) / 2).toFixed(3)},${((1 - mp.y) / 2).toFixed(3)},${maleev.jailed() ? "jail" : "free"}`
    return busy
  }

  /** Сутки прошли или остановлены: солнце и фон — на место, ночь — как на переключателе (плавно). */
  function endDay() {
    dayAt = -1
    sun.position.copy(SUN_HOME)
    Object.assign(sun.shadow.camera, SHADOW_BOX)
    sun.shadow.camera.updateProjectionMatrix()
    ;(scene.background as THREE.Color).set(BG)
    scene.fog!.color.set(BG)
    renderer.shadowMap.needsUpdate = true
    nightAt = nightTarget ? now() - 9 : nightAt
    onDay?.(null)
    wake()
  }

  /* ── цикл: только пока сцена на экране, вкладка видна и что-то меняется ── */
  /*
   * Разрешение постоянное: раньше в полёте оно падало до 55 % и подстраивалось на ходу — резкость
   * прыгала при каждом повороте и приближении, картинка мерцала. Слабым машинам — режим lite.
   */
  let raf = 0
  let onScreen = true
  let drawnAt = 0
  /** Кадр в работе: controls.update() внутри кадра шлёт «change» → wake() не должен заводить второй цикл. */
  let running = false
  const loop = () => {
    raf = 0
    if (!onScreen || document.hidden) return
    running = true
    try {
      step()
    } finally {
      running = false
    }
  }
  const step = () => {
    const t0 = performance.now()
    const interval = t0 - drawnAt
    // живой цех — тоже полные кадры: 30 в секунду и скачки 60↔30 при вращении глаз видел как мерцание
    const minGap = lite ? 100 : 0
    if (interval < minGap) {
      raf = requestAnimationFrame(loop)
      return
    }
    drawnAt = t0
    if (frame()) raf = requestAnimationFrame(loop)
  }
  function wake() {
    dirty = true
    if (!raf && !running && onScreen && !document.hidden) {
      last = now()
      raf = requestAnimationFrame(loop)
    }
  }
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    wake()
  })
  const onVisibility = () => wake()
  io.observe(host)
  document.addEventListener("visibilitychange", onVisibility)

  const resize = () => {
    const w = Math.max(1, host.clientWidth)
    const h = Math.max(1, host.clientHeight)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    // setSize очищает холст: рисуем сразу, иначе до следующего кадра мелькнёт пустой
    renderer.render(scene, camera)
    wake()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(host)

  const start = PLANT_VIEWS[0]
  camera.position.set(...start.position)
  controls.target.set(...start.target)
  controls.update()
  resize()
  await warmup()
  if (intro && !lite) {
    build = createBuildUp({
      build: ground.build,
      drops: [...machineRoot.children, ...rigRoot.children],
      life: LIFE.root,
      onDone: () => {
        machineRoot.updateMatrixWorld(true)
        machineParts.sync()
        for (const m of machineParts.meshes()) m.computeBoundingSphere()
        needSync = true
        wake()
      },
    })
    pilot.intro(start)
  }
  frame() // первый кадр — уже начальное состояние сборки (или готовый цех без неё)
  canvas.style.opacity = ""
  wake()

  /**
   * Прогрев до показа (пока на экране «Загружаем модель цеха…»): всё тяжёлое — сейчас, а не на первом движении.
   * Шейдеры собираются параллельно, текстуры уходят в видеокарту, тени рисуются один раз.
   */
  async function warmup() {
    for (const tx of [data.tex, data.side, soft]) renderer.initTexture(tx)
    await renderer.compileAsync(scene, camera)
    renderer.shadowMap.needsUpdate = true
    dynamic.updateMatrixWorld(true)
    instancer.sync()
    rigParts.sync()
    renderer.render(scene, camera)
  }

  return {
    story(on) {
      if (!on) {
        story.stop()
        return false
      }
      if (reduced) return false
      finishBuild()
      pilot.stop()
      const started = story.start({
        masters: LIFE.ppl.filter((w) => roleOf(w.seed) === "master").map((w) => ({ figure: w, at: () => [w.g.position.x + 960, w.g.position.z + 540] })),
        machines: spots.map((sp, k) => ({
          at: [sp.x + 960, sp.z + 540],
          title: MACHINE_INFO[MACHINES[machineOfAndon[k]].type].title,
          n: machineOfAndon[k],
          k,
          mode: () => modeAt(schedule, k, clock).mode,
        })),
      })
      wake()
      return started
    },
    view(id, instant) {
      finishBuild()
      story.stop()
      pilot.flyTo(PLANT_VIEWS.find((x) => x.id === id) ?? start, instant)
      wake()
    },
    zoom(factor) {
      pilot.stop()
      controls.dollyIn(1 / factor) // радиус орбиты × 1/factor (у OrbitControls «in» умножает радиус на масштаб)
      wake()
    },
    night(on, instant) {
      nightTarget = on ? 1 : 0
      if (on) nightAt = now()
      if (instant) night = nightTarget
      needSync = true
      wake()
    },
    play(on) {
      if (on && clock >= SHIFT.length) clock = 0
      playing = on
      clockDirty = true
      wake()
    },
    speed(times) {
      speed = times
    },
    seek(at) {
      clock = clamp(at, 0, SHIFT.length)
      clockDirty = true
      clockSent = now() // сам же и сдвинул — странице не сообщаем
      wake()
    },
    downtimes: downtimeLoad(schedule),
    traffic(on) {
      traffic.set(on)
      wake()
    },
    kpi(on) {
      kpiWanted = on
      if (!chart.on) kpi.set(on)
      wake()
    },
    kpiStats(at = clock) {
      const all = spots.map((_, k) => k)
      const series: number[] = []
      for (let i = 0; i <= 48; i++) series.push(oeeMean(schedule, all, (SHIFT.length * i) / 48).oee)
      return {
        plant: oeeMean(schedule, all, at),
        areas: [...areas.values()].map((a) => ({ name: a.name, machines: a.members.length, ...oeeMean(schedule, a.members, at) })),
        series,
      }
    },
    kpiFocus(area) {
      kpi.focus(area)
      wake()
    },
    status(on) {
      status.set(on)
      river.set(on)
      wake()
    },
    chart(on) {
      if (on === chart.on) return // страница передаёт состояние новой сцене — сборку цеха при открытии не обрываем
      finishBuild()
      story.stop()
      if (on) {
        kpi.set(false) // столбики над пустыми местами не нужны — OEE теперь сама диаграмма
        pilot.flyTo(chart.view)
      } else {
        kpi.set(kpiWanted)
        pilot.flyTo(start)
      }
      chart.set(on)
      wake()
    },
    day(on) {
      finishBuild()
      if (on) {
        dayAt = 0
        Object.assign(sun.shadow.camera, { left: -1050, right: 1050, top: 950, bottom: -950 }) // низкое солнце — длинные тени
        sun.shadow.camera.updateProjectionMatrix()
      } else if (dayAt >= 0) endDay()
      wake()
    },

    tour(on) {
      finishBuild()
      story.stop()
      pilot.tour(on)
      wake()
    },
    wheelZoom(on) {
      controls.enableZoom = on
    },
    clearSelection() {
      finishBuild()
      story.stop()
      select(null)
      pilot.stop()
    },
    reducedMotion(on) {
      reduced = on
      controls.enableDamping = !on
      wake()
    },
    dispose() {
      controls.removeEventListener("start", finishBuild)
      controls.removeEventListener("start", stopStory)
      host.removeEventListener("keydown", stopStoryKey)
      host.removeEventListener("keydown", finishBuild)
      cancelAnimationFrame(raf)
      raf = 0
      onScreen = false
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      canvas.removeEventListener("pointerdown", onDown)
      canvas.removeEventListener("pointermove", onDragMove)
      canvas.removeEventListener("pointerup", onUp)
      canvas.removeEventListener("pointercancel", onUp)
      hover.dispose()
      pilot.dispose()
      status.dispose()
      story.dispose()
      traffic.dispose()
      kpi.dispose()
      chart.dispose()
      river.dispose()
      marker.geometry.dispose()
      marker.material.dispose()
      controls.stopListenToKeyEvents()
      controls.dispose()
      instancer.dispose()
      machineParts.dispose()
      rigParts.dispose()
      disposeMachines()
      ground.dispose()
      for (const tx of [data.tex, data.side, soft]) tx.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
