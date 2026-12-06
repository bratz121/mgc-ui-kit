/*
 * 3D-лэйаут цеха — модель из ролика «300 секунд» (film/p3d/film3d.js) со свободной камерой:
 * вращать, сдвигать, приближать, перелетать между ракурсами.
 *
 * Производительность (threejs-performance):
 * - кадр рисуется только когда что-то меняется: камера, перелёт, ночь, «живой цех»; в покое — ни одного кадра;
 * - тени статичного цеха считаются один раз (shadowMap.autoUpdate = false), подвижные мелочи теней не отбрасывают;
 * - сотни деталей погрузчиков, людей, колонн и светильников — instancer.ts, по вызову на вид детали;
 * - без постобработки: MSAA самого холста, плотность пикселей не выше 1,25, цех — MeshLambertMaterial (дешевле PBR);
 * - «живой цех» выключен по умолчанию, а включённый рисуется не чаще 30 кадров в секунду; камера — с частотой экрана;
 * - в кадре нет новых объектов (мусорщик не дёргает анимацию), экземпляры обновляются, только когда что-то сдвинулось;
 * - программный WebGL (нет видеокарты, удалённый стол, тесты) — меньше пикселей и не чаще 10 кадров в секунду;
 * - пока сцену не видно (прокрутили, другая вкладка) — цикл стоит.
 */
import * as THREE from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js"
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js"
import { OutputPass } from "three/addons/postprocessing/OutputPass.js"
import { RenderPass } from "three/addons/postprocessing/RenderPass.js"

import { areaAt, PLANT_BOUNDS, PLANT_VIEWS } from "./data"
import { createInstancer } from "./instancer"
import { agentState, type Agents, buildLife, lifeAt } from "./life"
import { buildMachines, disposeMachines, FLOOR_PAINT, type MachineType } from "./machines"

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const inOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2
const approach = (x: number, target: number, dt: number, rate: number) => x + (target - x) * (1 - Math.exp(-dt * rate))
const BG = "#121217"
const SUN_DAY = new THREE.Color("#fff3e2")
const SUN_NIGHT = new THREE.Color("#b8c8ff")
const FLY = 1.2

/** Что выбрано кликом. n — номер объекта своего вида (с нуля). */
export type PlantSelection =
  /** mode — режим сигнальной колонны (0 работает, 1 вызов мастера, 2 простой); null — у оснастки колонны нет. */
  | { kind: "machine"; n: number; area: string; type: MachineType; mode: number | null }
  | { kind: "fork" | "agv"; n: number; area: string; moving: boolean }
  | { kind: "worker"; n: number; area: string; moving: boolean; role: "operator" | "master" | "setter" }
  | { kind: "area"; area: string }

export type PlantSceneOptions = {
  /** Выбор кликом сменился (null — сняли); для подвижных — и когда объект поехал или встал. */
  onSelect?: (selection: PlantSelection | null) => void
  /** Папка с моделью: mesh.json, mesh.bin, plant_rgba.png, side.png, agents.json. */
  base: string
  /** Фокусируемый элемент сцены: в него встаёт холст, на нём слушаются стрелки. */
  host: HTMLElement
}

export type PlantScene = {
  /** Перелететь к ракурсу из PLANT_VIEWS. */
  view: (id: string, instant?: boolean) => void
  /** Приблизить (>1) или отдалить (<1). */
  zoom: (factor: number) => void
  night: (on: boolean, instant?: boolean) => void
  life: (on: boolean) => void
  /** Приближение колесом: только когда сцена в фокусе или на весь экран — иначе колесо листает страницу. */
  wheelZoom: (on: boolean) => void
  reducedMotion: (on: boolean) => void
  /** Снять выбор. */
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

/** Пол на случай, если рядом с пятном вообще нет пола (не бывает, но клетка не должна стать чёрной). */
const FLOOR = [170, 171, 176]
/** Шаг сетки, по которой усредняется пол для заливки пятен. */
const CELL = 12

/**
 * Готовит сетку и текстуру цеха к показу (один раз при загрузке):
 * - станки карты высот (всё ниже 34,5 — выше только стены и крыши) сплющиваются в пол: вместо них стоят модели
 *   machines.ts; боковины сплющенных станков становятся пустыми и выкидываются;
 * - на текстуре пятна под ними (и нарисованные машины из FLOOR_PAINT) заливаются цветом окружающего пола —
 *   средним по клеткам 12×12 без пятен, с плавным переходом, так что швов не видно;
 * - прозрачная часть плана остаётся прозрачной: шейдер красит её в цвет фона (uBg), края сетки за цехом не видны;
 * - сетка покрывает весь план 1920×1080, а сам цех — меньше половины: треугольники пола, все три вершины которых
 *   прозрачны, выкидываются — меньше работы и не нужен alphaTest. Стены остаются всегда: наружная сторона
 *   стоит на границе цеха, её вершины попадают в прозрачную часть плана.
 */
function prepare(pos: Float32Array, uv: Float32Array, normal: Float32Array, index: Uint32Array, image: CanvasImageSource & { width: number; height: number }) {
  const { width: w, height: h } = image
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const ctx = c.getContext("2d", { willReadFrequently: true })!
  ctx.drawImage(image, 0, 0)
  const img = ctx.getImageData(0, 0, w, h)
  const px = img.data
  // текстура перевёрнута по Y (flipY): v = 1 — верхняя строка картинки
  const nv = pos.length / 3
  const keep = new Uint8Array(nv)
  for (let v = 0; v < nv; v++) {
    const x = Math.min(w - 1, Math.max(0, Math.round(uv[v * 2] * (w - 1))))
    const y = Math.min(h - 1, Math.max(0, Math.round((1 - uv[v * 2 + 1]) * (h - 1))))
    keep[v] = px[(y * w + x) * 4 + 3] >= 128 ? 1 : 0
  }
  const tall = new Uint8Array(nv)
  const flat = new Uint8Array(nv)
  for (let v = 0; v < nv; v++) {
    const y = pos[v * 3 + 1]
    tall[v] = y > 0.5 ? 1 : 0
    if (y > 0.5 && y < 34.5) {
      pos[v * 3 + 1] = 0
      flat[v] = 1
    }
  }

  const mask = new Uint8Array(w * h)
  const paint = (x0: number, y0: number, x1: number, y1: number) => {
    for (let y = Math.max(0, Math.floor(y0)); y < Math.min(h, Math.ceil(y1)); y++) mask.fill(1, y * w + Math.max(0, Math.floor(x0)), y * w + Math.min(w, Math.ceil(x1)))
  }
  const out = new Uint32Array(index.length)
  let n = 0
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i], b = index[i + 1], d = index[i + 2]
    const up = Math.abs(normal[a * 3 + 1]) > 0.5
    if (flat[a] && flat[b] && flat[d] && up) {
      // крыша сплющенного станка → пятно на текстуре (с запасом в 3 пикселя на обводку)
      const xs = [pos[a * 3], pos[b * 3], pos[d * 3]]
      const zs = [pos[a * 3 + 2], pos[b * 3 + 2], pos[d * 3 + 2]]
      paint(Math.min(...xs) + 957, Math.min(...zs) + 537, Math.max(...xs) + 963, Math.max(...zs) + 543)
    }
    // боковина сплющенного станка: все вершины на полу — нулевой площади
    if (!up && pos[a * 3 + 1] === 0 && pos[b * 3 + 1] === 0 && pos[d * 3 + 1] === 0) continue
    const wall = !up && (tall[a] || tall[b] || tall[d])
    if (!wall && !(keep[a] || keep[b] || keep[d])) continue
    out[n++] = a
    out[n++] = b
    out[n++] = d
  }
  for (const r of FLOOR_PAINT) paint(...r)

  // средний цвет пола по клеткам — без пятен и без прозрачного
  const gw = Math.ceil(w / CELL)
  const gh = Math.ceil(h / CELL)
  const sum = new Float32Array(gw * gh * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (mask[i] || px[i * 4 + 3] < 128) continue
      // только серый пол: жёлтая разметка и цветные мелочи дали бы на заливке рыжие разводы
      const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2]
      if (Math.max(r, g, b) - Math.min(r, g, b) > 22 || r + g + b < 330) continue
      const k = (((y / CELL) | 0) * gw + ((x / CELL) | 0)) * 4
      sum[k] += px[i * 4]
      sum[k + 1] += px[i * 4 + 1]
      sum[k + 2] += px[i * 4 + 2]
      sum[k + 3]++
    }
  // пустые клетки (целиком под станком) берут цвет соседей — растим, пока не заполнится всё
  for (let pass = 0, empty = 1; empty && pass < 64; pass++) {
    empty = 0
    const next = sum.slice()
    for (let y = 0; y < gh; y++)
      for (let x = 0; x < gw; x++) {
        const k = (y * gw + x) * 4
        if (sum[k + 3]) continue
        empty++
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const xx = x + dx, yy = y + dy
          if (xx < 0 || yy < 0 || xx >= gw || yy >= gh) continue
          const j = (yy * gw + xx) * 4
          if (!sum[j + 3]) continue
          for (let q = 0; q < 3; q++) next[k + q] += sum[j + q] / sum[j + 3]
          next[k + 3]++
        }
      }
    sum.set(next)
  }
  const cell = (x: number, y: number, q: number) => {
    const k = (Math.min(gh - 1, Math.max(0, y)) * gw + Math.min(gw - 1, Math.max(0, x))) * 4
    return sum[k + 3] ? sum[k + q] / sum[k + 3] : FLOOR[q]
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (mask[i]) {
        // билинейно между центрами клеток — плавный переход
        const fx = x / CELL - 0.5, fy = y / CELL - 0.5
        const x0 = Math.floor(fx), y0 = Math.floor(fy)
        const tx = fx - x0, ty = fy - y0
        for (let q = 0; q < 3; q++)
          px[i * 4 + q] = (cell(x0, y0, q) * (1 - tx) + cell(x0 + 1, y0, q) * tx) * (1 - ty) + (cell(x0, y0 + 1, q) * (1 - tx) + cell(x0 + 1, y0 + 1, q) * tx) * ty
        px[i * 4 + 3] = 255
      }
    }
  ctx.putImageData(img, 0, 0)
  return { index: out.slice(0, n), canvas: c }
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

export async function createPlantScene({ base, host, onSelect }: PlantSceneOptions): Promise<PlantScene> {
  const lite = softwareGL()
  const data = await load(base)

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

  /* ── цех: одна сетка из карты высот плана; стены берут цвет из side.png ── */
  const { tex, side } = data
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  side.colorSpace = THREE.SRGBColorSpace
  side.minFilter = THREE.LinearFilter
  side.magFilter = THREE.LinearFilter
  side.generateMipmaps = false
  const uGrade = { value: new THREE.Vector3(0.72, 0.72, 1.08) }

  const { nv, ni } = data.meta
  const geo = new THREE.BufferGeometry()
  const position = new Float32Array(data.buf, 0, nv * 3)
  const uv = new Float32Array(data.buf, nv * 12, nv * 2)
  const normal = new Float32Array(data.buf, nv * 20, nv * 3)
  const prepared = prepare(position, uv, normal, new Uint32Array(data.buf, nv * 32, ni), tex.image)
  tex.image = prepared.canvas as unknown as HTMLImageElement // холст с залитыми пятнами вместо картинки
  tex.needsUpdate = true
  geo.setAttribute("position", new THREE.BufferAttribute(position, 3))
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2))
  geo.setAttribute("normal", new THREE.BufferAttribute(normal, 3))
  geo.setIndex(new THREE.BufferAttribute(prepared.index, 1))
  geo.computeBoundingSphere()
  // без alphaTest: discard в шейдере выключает раннее отсечение по глубине — на встроенной видеокарте это главный тормоз
  const pm = new THREE.MeshLambertMaterial({ map: tex })
  pm.onBeforeCompile = (sh) => {
    sh.uniforms.uSide = { value: side }
    sh.uniforms.uGrade = uGrade
    sh.uniforms.uBg = { value: new THREE.Color(BG) }
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vUp;\nvarying float vH;")
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nvUp = abs(objectNormal.y);\nvH = position.y;")
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vUp;\nvarying float vH;\nuniform sampler2D uSide;\nuniform vec3 uGrade;\nuniform vec3 uBg;")
      .replace(
        "#include <map_fragment>",
        // боковины: цвет из side.png и затенение к полу (дешёвая замена AO — станки читаются объёмом);
        // крыши станков чуть светлее пола, чтобы силуэт отделялся сверху
        "#include <map_fragment>\nfloat texA = diffuseColor.a;\nfloat wall = smoothstep(0.0, 0.6, 1.0 - vUp);\ndiffuseColor.rgb = mix(diffuseColor.rgb, texture2D(uSide, vMapUv).rgb, wall);\ndiffuseColor.rgb *= mix(1.0, mix(0.42, 1.08, smoothstep(0.0, 26.0, vH)), wall);\ndiffuseColor.rgb *= 1.0 + 0.08 * (1.0 - wall) * smoothstep(1.0, 6.0, vH);"
      )
      // грейд ролика: темнее и спокойнее сырого рендера
      .replace(
        "#include <opaque_fragment>",
        "#include <opaque_fragment>\nvec3 cc = gl_FragColor.rgb;\nfloat lm = dot(cc, vec3(0.2126,0.7152,0.0722));\ncc = mix(vec3(lm), cc, uGrade.y) * uGrade.x;\ncc = (cc - 0.18) * uGrade.z + 0.18;\ngl_FragColor.rgb = max(cc, 0.0);\ngl_FragColor.rgb = mix(uBg, gl_FragColor.rgb, max(smoothstep(0.2, 0.8, texA), wall));"
      )
  }
  const plant = new THREE.Mesh(geo, pm)
  plant.castShadow = plant.receiveShadow = true
  plant.matrixAutoUpdate = false
  scene.add(plant)

  /* ── станки: модели из деталей, все — экземплярами в 2–3 вызова; не двигаются — тени один раз вместе с цехом ── */
  const machineRoot = new THREE.Group()
  const MACHINES = buildMachines(machineRoot)
  const machineParts = createInstancer(machineRoot, scene)
  machineParts.sync()
  for (const m of machineParts.meshes()) {
    m.castShadow = m.receiveShadow = true
    m.instanceMatrix.setUsage(THREE.StaticDrawUsage)
    m.computeBoundingSphere()
  }
  /** Станок → его сигнальная колонна в LIFE.andon (у оснастки и тары колонны нет). */
  const andonOf = new Map<number, number>()
  const andons: Agents["andon"] = []
  MACHINES.forEach((m, n) => {
    if (!m.andon) return
    andonOf.set(n, andons.length)
    andons.push([...m.andon, n])
  })

  /* ── подвижное и мигающее: «живой цех» и ночные светильники, рисует instancer ── */
  const dynamic = new THREE.Group()
  const LIFE = buildLife(dynamic, { ...data.agents, andon: andons })

  const softCanvas = document.createElement("canvas")
  softCanvas.width = softCanvas.height = 128
  const ctx = softCanvas.getContext("2d")!
  const gr = ctx.createRadialGradient(64, 64, 5, 64, 64, 64)
  gr.addColorStop(0, "rgba(255,255,255,1)")
  gr.addColorStop(0.6, "rgba(255,255,255,0.55)")
  gr.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = gr
  ctx.fillRect(0, 0, 128, 128)
  const soft = new THREE.CanvasTexture(softCanvas)

  const lamps: { m: THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>; pool: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; d: number }[] = []
  const halls: number[][] = [[440, 80, 1000, 580, 95, 90], [1040, 300, 1200, 580, 80, 90], [520, 740, 1500, 1010, 105, 90]]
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
        dynamic.add(m, pool)
        lamps.push({ m, pool, d: Math.hypot(x - 960, y - 560) })
      }
  scene.add(dynamic)
  const instancer = createInstancer(dynamic, scene)

  /* ── выбор кликом: луч в экземпляры (погрузчики, люди, колонны станков) и в сетку цеха ── */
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

  function describe(obj: THREE.Object3D): PlantSelection | null {
    const d = obj.userData as { kind?: string; n?: number; role?: "operator" | "master" | "setter" }
    if (d.kind === undefined || d.n === undefined) return null
    if (d.kind === "machine") {
      const m = MACHINES[d.n]
      const a = andonOf.get(d.n)
      return { kind: "machine", n: d.n, area: areaAt(m.g.position.x + 960, m.g.position.z + 540), type: m.type, mode: a === undefined ? null : LIFE.andon[a].mode }
    }
    const area = areaAt(obj.position.x + 960, obj.position.z + 540)
    const { moving } = agentState(LIFE, d.kind, d.n, t)
    if (d.kind === "worker") return { kind: "worker", n: d.n, area, moving, role: d.role ?? "operator" }
    return { kind: d.kind as "fork" | "agv", n: d.n, area, moving }
  }
  function pick(clientX: number, clientY: number) {
    const r = canvas.getBoundingClientRect()
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    // экземпляры разъехались — сфера для отсечения луча считается заново (лениво кэшируется в three.js)
    for (const m of instancer.meshes()) m.computeBoundingSphere()
    for (const hit of raycaster.intersectObjects([...instancer.meshes(), ...machineParts.meshes(), plant], false)) {
      if (hit.object === plant) return select(null, { kind: "area", area: areaAt(hit.point.x + 960, hit.point.z + 540) }, hit.point)
      const src = hit.instanceId === undefined ? undefined : (instancer.source(hit.object, hit.instanceId) ?? machineParts.source(hit.object, hit.instanceId))
      for (let o: THREE.Object3D | null | undefined = src; o; o = o.parent) {
        // колонна станка ведёт к самому станку: кольцо — вокруг станка, а не колонны
        if (o.userData.kind === "machine") return select(MACHINES[o.userData.n as number].g)
        if (o.userData.kind) return select(o)
      }
    }
    select(null)
  }
  function select(obj: THREE.Object3D | null, area?: PlantSelection, point?: THREE.Vector3) {
    const sel = obj ? describe(obj) : (area ?? null)
    selected = sel ? { sel, obj: obj ?? undefined } : null
    marker.visible = !!sel
    if (sel) {
      const size = sel.kind === "machine" ? MACHINES[sel.n].size : sel.kind === "area" ? 60 : 18
      marker.scale.setScalar(size)
      const at = obj?.position ?? point!
      marker.position.set(at.x, 1.6, at.z)
    }
    onSelect?.(sel)
    wake()
  }
  /** Подвижный выбранный объект: кольцо едет следом, карточка узнаёт, когда он поехал или встал. */
  function follow() {
    if (!selected?.obj || selected.sel.kind === "machine" || selected.sel.kind === "area") return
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
  const onDown = (e: PointerEvent) => {
    down = e.button === 0 ? { x: e.clientX, y: e.clientY, at: performance.now() } : null
  }
  const onUp = (e: PointerEvent) => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 5 && performance.now() - down.at < 500) pick(e.clientX, e.clientY)
    down = null
  }
  canvas.addEventListener("pointerdown", onDown)
  canvas.addEventListener("pointerup", onUp)

  /*
   * Кадр в покое — с мягкими тенями в углах (GTAO, как в ролике): камера встала — один такой кадр.
   * В полёте его нет, поэтому облёт не тормозит; без видеокарты — не рисуем совсем.
   */
  const composer = lite ? null : new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }))
  let gtao: GTAOPass | null = null
  if (composer) {
    composer.addPass(new RenderPass(scene, camera))
    gtao = new GTAOPass(scene, camera, 1, 1)
    gtao.updateGtaoMaterial({ radius: 14, distanceExponent: 1.6, thickness: 5, scale: 1.1, samples: 16 })
    gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 })
    composer.addPass(gtao)
    composer.addPass(new OutputPass())
  }
  let sharp = false

  /* ── камера ── */
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.screenSpacePanning = false // сдвиг — по полу цеха, а не по плоскости экрана
  controls.minDistance = 60
  controls.maxDistance = 3200
  controls.maxPolarAngle = THREE.MathUtils.degToRad(86) // не уходить под пол
  controls.zoomToCursor = true
  controls.enableZoom = false
  controls.keyPanSpeed = 14
  controls.cursorStyle = "grab"
  controls.listenToKeyEvents(host)

  const fly = { from: { p: new THREE.Vector3(), t: new THREE.Vector3() }, to: { p: new THREE.Vector3(), t: new THREE.Vector3() }, at: -Infinity }
  const now = () => performance.now() / 1000

  /* ── состояние ── */
  let reduced = false
  let lifeOn = true
  let nightTarget = 0
  let night = 0
  let nightAt = -Infinity
  let t = 0
  let dirty = true
  /** Детали (жизнь, светильники) поменялись — переложить в экземпляры. */
  let needSync = true
  /** Кадр нужен только «живому цеху» — хватит 30 в секунду. */
  let lifeOnly = false

  controls.addEventListener("start", () => {
    fly.at = -Infinity // пользователь взял камеру — перелёт прерывается
  })
  controls.addEventListener("change", () => {
    const tg = controls.target
    tg.x = clamp(tg.x, -PLANT_BOUNDS.x, PLANT_BOUNDS.x)
    tg.z = clamp(tg.z, -PLANT_BOUNDS.z, PLANT_BOUNDS.z)
    tg.y = clamp(tg.y, 0, 200)
    wake()
  })

  let last = now()
  let frames = 0
  /** Рисует кадр; false — сцена успокоилась, следующий кадр не нужен до нового действия. */
  function frame(hq = false) {
    const time = now()
    const dt = Math.min(0.1, time - last)
    last = time
    let busy = dirty
    dirty = false

    const k = (time - fly.at) / FLY
    if (k >= 0 && k <= 1) {
      const e = inOutSine(k)
      camera.position.lerpVectors(fly.from.p, fly.to.p, e)
      controls.target.lerpVectors(fly.from.t, fly.to.t, e)
      busy = true
    } else if (k > 1 && fly.at > -Infinity) {
      camera.position.copy(fly.to.p)
      controls.target.copy(fly.to.t)
      fly.at = -Infinity
    }
    if (controls.update(dt)) busy = true

    if (Math.abs(night - nightTarget) > 0.002) {
      night = reduced ? nightTarget : approach(night, nightTarget, dt, 3)
      busy = true
    } else if (night !== nightTarget) {
      night = nightTarget
      needSync = true
    }
    const n = night
    hemi.intensity = 1.4 - 0.95 * n
    sun.intensity = 2.6 - 2.0 * n
    sun.color.copy(SUN_DAY).lerp(SUN_NIGHT, n)
    uGrade.value.set(0.72 - 0.26 * n, 0.72, 1.08)
    const lampT = reduced ? 9 : time - nightAt
    const lampsMoving = Math.abs(night - nightTarget) > 0 || (nightTarget > 0 && lampT < 2.5)
    if (lampsMoving) busy = true
    let resync = lampsMoving || needSync
    for (const l of lamps) {
      const on = clamp((lampT - l.d / 900) / 0.3) * clamp(n * 1.5)
      l.m.visible = on > 0.001
      l.m.material.color.setRGB(2.0 * on, 1.6 * on, 1.1 * on)
      l.pool.material.opacity = 0.11 * on
    }

    lifeOnly = !busy && lifeOn && !reduced
    if (lifeOn && !reduced) {
      t += dt
      busy = true
      resync = true
    }
    if (resync) {
      lifeAt(LIFE, t, n) // погрузчики и люди видны всегда; «жизнь» — это движение
      dynamic.updateMatrixWorld(true)
      instancer.sync()
      needSync = false
      follow()
    }

    if (hq && composer) composer.render()
    else renderer.render(scene, camera)
    sharp = hq
    // для проверки и отладки: вызовы отрисовки в кадре и сколько кадров нарисовано
    host.dataset.calls = String(renderer.info.render.calls)
    host.dataset.frames = String(++frames)
    return busy
  }

  /* ── цикл: только пока сцена на экране, вкладка видна и что-то меняется ── */
  /*
   * Адаптивное разрешение: пока камера летит и кадр не успевает за экраном — меньше пикселей (до 55 %),
   * успевает с запасом — обратно. Остановились — один чёткий кадр в полном разрешении.
   */
  let raf = 0
  let onScreen = true
  let drawnAt = 0
  let moving = false
  let motionScale = 1
  let scale = 1
  let ema = 16
  let counted = 0
  const applyScale = (k: number) => {
    if (Math.abs(k - scale) < 0.02) return
    scale = k
    renderer.setPixelRatio(BASE_PR * k)
    renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight), false)
    composer?.setPixelRatio(BASE_PR * k)
    composer?.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight))
  }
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
    const minGap = lite ? 100 : lifeOnly ? 32 : 0
    if (interval < minGap) {
      raf = requestAnimationFrame(loop)
      return
    }
    drawnAt = t0
    if (frame()) {
      if (!moving) {
        moving = true
        counted = 0
        ema = minGap || 16.7
        applyScale(motionScale)
      } else if (interval < 200 && !lite) {
        ema = ema * 0.85 + interval * 0.15
        const target = Math.max(16.7, minGap)
        if (++counted % 12 === 0) {
          if (ema > target * 1.3) motionScale = Math.max(0.55, motionScale * 0.85)
          else if (ema < target * 1.08) motionScale = Math.min(1, motionScale * 1.08)
          applyScale(motionScale)
        }
      }
      raf = requestAnimationFrame(loop)
    } else {
      // сцена успокоилась: полное разрешение и один кадр с AO
      moving = false
      if (scale !== 1) applyScale(1)
      if (!sharp && composer) frame(true)
    }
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
  io.observe(host)
  document.addEventListener("visibilitychange", wake)

  const resize = () => {
    const w = Math.max(1, host.clientWidth)
    const h = Math.max(1, host.clientHeight)
    renderer.setSize(w, h, false)
    composer?.setPixelRatio(renderer.getPixelRatio())
    composer?.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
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
  wake()

  /**
   * Прогрев до показа (пока на экране «Загружаем модель цеха…»): всё тяжёлое — сейчас, а не на первом движении.
   * Шейдеры собираются параллельно, текстуры уходят в видеокарту, тени рисуются один раз, а пробный облёт
   * (24 кадра) меряет видеокарту и сразу выбирает разрешение для полёта — без подстройки на ходу.
   */
  async function warmup() {
    for (const tx of [tex, side, soft]) renderer.initTexture(tx)
    await renderer.compileAsync(scene, camera)
    renderer.shadowMap.needsUpdate = true
    dynamic.updateMatrixWorld(true)
    instancer.sync()
    renderer.render(scene, camera)
    composer?.render() // шейдеры GTAO — тоже сейчас, а не на первой остановке камеры
    if (lite || document.hidden) return
    const nextFrame = () => new Promise<number>((r) => {
      const id = setTimeout(() => r(performance.now()), 100) // вкладку свернули — не ждём кадра вечно
      requestAnimationFrame((t) => {
        clearTimeout(id)
        r(t)
      })
    })
    const p0 = camera.position.clone()
    const offset = new THREE.Vector3()
    const axis = new THREE.Vector3(0, 1, 0)
    let prev = await nextFrame()
    const gaps: number[] = []
    for (let i = 0; i < 24; i++) {
      offset.subVectors(p0, controls.target).applyAxisAngle(axis, (i + 1) * 0.02)
      camera.position.copy(controls.target).add(offset)
      camera.lookAt(controls.target)
      renderer.render(scene, camera)
      const t = await nextFrame()
      if (i >= 4) gaps.push(t - prev) // первые кадры — разгон драйвера
      prev = t
    }
    camera.position.copy(p0)
    camera.lookAt(controls.target)
    gaps.sort((a, b) => a - b)
    const typical = gaps[Math.floor(gaps.length / 2)]
    // пикселей ∝ квадрату масштаба: успеть в 60 кадров/с → масштаб = √(16,7 / время кадра)
    motionScale = typical < 19 ? 1 : clamp(Math.sqrt(16.7 / typical) * 0.95, 0.55, 1)
    host.dataset.motionScale = motionScale.toFixed(2)
  }

  return {
    view(id, instant) {
      const v = PLANT_VIEWS.find((x) => x.id === id) ?? start
      fly.from.p.copy(camera.position)
      fly.from.t.copy(controls.target)
      fly.to.p.set(...v.position)
      fly.to.t.set(...v.target)
      fly.at = instant || reduced ? now() - FLY - 1 : now()
      if (instant || reduced) {
        camera.position.copy(fly.to.p)
        controls.target.copy(fly.to.t)
        fly.at = -Infinity
      }
      wake()
    },
    zoom(factor) {
      fly.at = -Infinity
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
    life(on) {
      lifeOn = on
      needSync = true
      wake()
    },
    wheelZoom(on) {
      controls.enableZoom = on
    },
    clearSelection() {
      select(null)
    },
    reducedMotion(on) {
      reduced = on
      controls.enableDamping = !on
      wake()
    },
    dispose() {
      cancelAnimationFrame(raf)
      raf = 0
      onScreen = false
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", wake)
      canvas.removeEventListener("pointerdown", onDown)
      canvas.removeEventListener("pointerup", onUp)
      marker.geometry.dispose()
      marker.material.dispose()
      controls.stopListenToKeyEvents()
      controls.dispose()
      instancer.dispose()
      machineParts.dispose()
      disposeMachines()
      gtao?.dispose()
      composer?.dispose()
      geo.dispose()
      pm.dispose()
      for (const tx of [tex, side, soft]) tx.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
