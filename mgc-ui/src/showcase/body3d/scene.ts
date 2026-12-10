/*
 * 3D-цех «Системы кузова»: shop.glb из Blender, warehouse.hdr — свет и блики цеха, concrete_* — бетон пола.
 *   floor.ts — пол с разметкой (холст); kit.ts — общие формы, материалы, текстуры; shop.ts — зал, линии, роботы, кузова, люди.
 * Производительность (threejs-performance):
 * - повторяющиеся детали сводятся instancer.ts в группы отрисовки;
 * - цикл стоит, пока сцену не видно; на паузе кадр рисуется только при движении камеры;
 * - программный WebGL — меньше пикселей;
 * - класс машины — по базе замеров видеокарт (@pmndrs/detect-gpu, gfxbench), а не по догадке из названия;
 * - качество подстраивается на ходу в обе стороны (лестница: разрешение и ступени эффектов), как PerformanceMonitor в drei;
 * - бетон в KTX2 (Basis): в видеопамяти остаётся сжатым, в 4–8 раз меньше JPG.
 * Постобработка: свечение, тон-маппинг AgX, виньетка и SMAA. Планарное отражение пола включается отдельно.
 */
import { getGPUTier, type ModelEntry, type TierResult } from "@pmndrs/detect-gpu"
import * as THREE from "three"
import { BloomEffect, EffectComposer, EffectPass, RenderPass, SMAAEffect, SMAAPreset, ToneMappingEffect, ToneMappingMode, VignetteEffect } from "postprocessing"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { HDRLoader } from "three/addons/loaders/HDRLoader.js"
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js"
import { Reflector } from "three/addons/objects/Reflector.js"

import { createInstancer } from "@/showcase/plant3d/instancer"
import { approach, clamp } from "@/showcase/plant3d/util"

import { createFloor, FLOOR_SCALE, type FloorMaps, HALL } from "./floor"
import { hallLamps, hallLightTexture } from "./hall-light"
import { createIncidents, type FeedEntry, type Incidents, type IncidentState, type IncidentView } from "./incidents"
import { createKit } from "./kit"
import { WELD_INSPECTION } from "./layout"
import { buildEnvelope, buildShop, WORKER_PARTS, type ShopKit, type WorkerKit } from "./shop"
import { createWeldSparks } from "./weld-sparks"

/** fov — угол обзора по вертикали, градусы (по умолчанию 36). */
export type BodyView = { id: string; title: string; position: [number, number, number]; target: [number, number, number]; fov?: number }
const FOV = 36

export const BODY_VIEWS: BodyView[] = [
  { id: "overview", title: "Общий вид", position: [0, 70, 50], target: [0, 0, -4], fov: 42 },
  { id: "top", title: "Сверху", position: [0, 118, 0.1], target: [0, 0, -1] },
  { id: "eye", title: "Из прохода", position: [-23, 2.1, 19], target: [-8, 1.6, -4] },
  { id: "line1", title: "Линия 1", position: [-27, 15, 14], target: [-43, 1, -10] },
  { id: "line2", title: "Линия 2", position: [9, 12, 12], target: [-6, 1, -8] },
  { id: "line3", title: "Линия 3", position: [38, 12, 6], target: [23, 1, -10] },
  { id: "weld-cell", title: "Сварочная ячейка", ...WELD_INSPECTION.view },
  { id: "line3-robots", title: "Роботы линии 3", position: [28.8, 4.8, -4.6], target: [23.65, 1.15, -8.2], fov: 40 },
  { id: "cells", title: "Ячейки", position: [35, 13, 10], target: [47, 1, -9] },
]

/** Вписывает пол и дальнюю стену в кадр, сохраняя исходный наклон камеры. */
export function fitOverview(aspect: number): BodyView {
  const view = BODY_VIEWS[0]
  const target = new THREE.Vector3(...view.target)
  const towardEye = new THREE.Vector3(...view.position).sub(target)
  const distance = towardEye.length()
  towardEye.normalize()
  const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), towardEye).normalize()
  const up = new THREE.Vector3().crossVectors(towardEye, right)
  const vertical = Math.tan(THREE.MathUtils.degToRad((view.fov ?? FOV) / 2)) * 0.94
  let fit = distance
  for (const x of [HALL.x0, HALL.x1]) {
    for (const [y, z] of [[0, HALL.z0], [0, HALL.z1], [HALL.h, HALL.z0]]) {
      const corner = new THREE.Vector3(x, y, z).sub(target)
      const along = corner.dot(towardEye)
      fit = Math.max(fit, along + Math.abs(corner.dot(right)) / (vertical * aspect), along + Math.abs(corner.dot(up)) / vertical)
    }
  }
  return { ...view, position: target.addScaledVector(towardEye, fit).toArray() }
}

export type BodyShop = {
  view: (id: string) => void
  play: (on: boolean) => void
  /** Постобработка: свечение и SMAA. false — простой рендер для слабых машин. */
  quality: (on: boolean) => void
  reflections: (on: boolean) => void
  readonly canReflect: boolean
  /** Включена ли постобработка сейчас (на телефоне по умолчанию нет; самопроверка может её снять). */
  readonly highQuality: boolean
  wheelZoom: (on: boolean) => void
  reducedMotion: (on: boolean) => void
  /** Перелёт камеры к точке (сценарии инцидентов). */
  focus: (v: IncidentView) => void
  seekIncidentStep: (id: string, index: number) => void
  /** Сценарии инцидентов — если их просили при создании. */
  incidents: Incidents | null
  dispose: () => void
}

const BG = "#16181c"

type Tier = "soft" | "tv" | "mobile" | "weak" | "strong"

/* базы замеров detect-gpu — из node_modules отдельными кусками сборки: грузится только файл нужного производителя */
const BENCHMARKS = import.meta.glob<ModelEntry[]>("/node_modules/@pmndrs/detect-gpu/dist/benchmarks/*.json", { import: "default" })
const loadBenchmarks = async (file: string) => {
  const load = BENCHMARKS[`/node_modules/@pmndrs/detect-gpu/dist/benchmarks/${file}`]
  if (!load) throw new Error(`нет базы ${file}`)
  return load()
}

/**
 * Класс машины до первого кадра. soft — WebGL без видеокарты; tv — браузер телевизора или приставки; mobile — планшет
 * или телефон; weak — слабая видеокарта; strong — всё включено. gpu — уровень 0–3 по базе замеров gfxbench
 * (≥15, ≥30, ≥60 кадров в эталонной сцене); не нашлась видеокарта — уровень по старым приметам.
 */
async function deviceTier(): Promise<{ tier: Tier; gpu: number; info: TierResult | null }> {
  const c = document.createElement("canvas")
  const gl = c.getContext("webgl2") ?? c.getContext("webgl")
  if (!gl) throw new Error("WebGL недоступен")
  const ext = gl.getExtension("WEBGL_debug_renderer_info")
  const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ""
  const timeout = new Promise<null>((r) => setTimeout(() => r(null), 2500))
  const info = await Promise.race([getGPUTier({ glContext: gl, override: { loadBenchmarks } }).catch(() => null), timeout])
  gl.getExtension("WEBGL_lose_context")?.loseContext()
  const known = info && (info.type === "BENCHMARK" || info.type === "BLOCKLISTED")
  if (/swiftshader|llvmpipe|software|basic render/i.test(name) || info?.type === "BLOCKLISTED") return { tier: "soft", gpu: 0, info }
  const ua = navigator.userAgent
  if (/smart-?tv|tizen|web0s|webos|netcast|bravia|android tv|aft[a-z]|crkey|hbbtv|viera|philipstv/i.test(ua)) return { tier: "tv", gpu: known ? Math.min(info.tier, 1) : 1, info }
  const touchTablet = navigator.maxTouchPoints > 1 && /macintosh/i.test(ua) // iPad притворяется Mac
  if (/android|iphone|ipad|mobile/i.test(ua) || touchTablet || info?.isMobile) return { tier: "mobile", gpu: known ? info.tier : 2, info }
  if (known) return { tier: info.tier >= 3 ? "strong" : "weak", gpu: info.tier, info }
  const nav = navigator as Navigator & { deviceMemory?: number }
  // нет в базе: старая встроенная графика Intel (HD/UHD), мало ядер или памяти — слабая; новые «Intel Graphics», Iris Xe и Arc тянут всё
  const oldIntel = /intel/i.test(name) && /\b(u?hd) graphics/i.test(name)
  if (oldIntel || (navigator.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4) return { tier: "weak", gpu: 2, info }
  return { tier: "strong", gpu: 3, info }
}

/**
 * Цех из Blender (blender/body-shop/build.py): неподвижное — цех, передняя стена, перекрытие; kit — шаблоны подвижного
 * (звенья роботов, свариваемый узел), из которых shop.ts собирает живых роботов.
 */
export type ShopModel = {
  statics: THREE.Object3D
  front: THREE.Object3D
  roof: THREE.Object3D
  kit: ShopKit | null
  weldDetail: Partial<Record<"j2" | "j3" | "j5", THREE.Object3D>>
}

/**
 * Материалы из GLB — под нашу сцену: сетка ограждений и ширмы — полупрозрачные без записи глубины (как в kit.ts),
 * свечение ламп — умеренное, чтобы bloom не выжигал (в Blender у ламп сила для Cycles).
 */
function tuneModel(root: THREE.Object3D) {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    const m = mesh.material as THREE.MeshStandardMaterial
    if (m.name === "M_wire") {
      // Порог выше средней непрозрачности плитки: на дальних мипах панель не становится сплошной.
      Object.assign(m, { transparent: false, alphaTest: 0.39, roughness: 0.74, depthWrite: true, side: THREE.DoubleSide })
    }
    if (m.name === "M_curtain") {
      Object.assign(m, { transparent: true, alphaTest: 0, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true })
      if (m.map) m.map.anisotropy = 8
    }
    if (m.name.startsWith("M_glow")) m.emissiveIntensity = m.name === "M_glow_lamp" ? 2.2 : m.name === "M_glow_window" ? 0.3 : 1.2
    if (m.map) m.map.anisotropy = Math.max(m.map.anisotropy, 4)
    if (m.roughnessMap) m.roughnessMap.anisotropy = Math.max(m.roughnessMap.anisotropy, 4)
  })
}

/** Бетон: KTX2 (сжат и в видеопамяти); браузер не потянул — JPG. Цех из Blender — если есть. */
async function loadAssets(base: string, skipHdr: boolean, renderer: THREE.WebGLRenderer) {
  const ktx2 = new KTX2Loader().setTranscoderPath(`${base}/../basis/`).detectSupport(renderer)
  const tl = new THREE.TextureLoader()
  const tex = (name: string) => ktx2.loadAsync(`${base}/${name}.ktx2`).catch(() => tl.loadAsync(`${base}/${name}.jpg`)).catch(() => null)
  const gltf = new GLTFLoader()
  const [hdr, diff, nor, rough, glb] = await Promise.all([
    skipHdr ? Promise.resolve(null) : new HDRLoader().loadAsync(`${base}/warehouse.hdr`).catch(() => null),
    tex("concrete_diff"),
    tex("concrete_nor"),
    tex("concrete_rough"),
    gltf.loadAsync(`${base}/shop.glb`).catch(() => null),
  ])
  ktx2.dispose()
  const maps: FloorMaps | null = diff && nor && rough ? { diff, nor, rough } : null
  let model: ShopModel | null = null
  const part = (name: string) => glb?.scene.getObjectByName(name)
  const [statics, front, roof] = [part("statics"), part("front"), part("roof")]
  if (statics && front && roof) {
    tuneModel(glb!.scene)
    const t = ["robot_base", "robot_j1", "robot_j2", "robot_j3", "robot_j5", "part"].map((n) => part("kit_" + n))
    const clampBody = part("kit_clamp_body")
    const clampArm = part("kit_clamp_arm")
    const worker = Object.fromEntries(WORKER_PARTS.map((key) => [key, part(`kit_worker_${key}`)]))
    const kit = t.every(Boolean) ? {
      base: t[0]!, j1: t[1]!, j2: t[2]!, j3: t[3]!, j5: t[4]!, part: t[5]!,
      agvDrive: part("kit_agv_drive"),
      agvBox: part("kit_agv_box"),
      agvPanelRack: part("kit_agv_panel_rack"),
      stockBox: part("kit_gbox_blue_empty"),
      stockStamp: part("kit_stock_stamp"),
      clamp: clampBody && clampArm ? { body: clampBody, arm: clampArm } : undefined,
      worker: WORKER_PARTS.every((key) => worker[key]) ? worker as WorkerKit : undefined,
    } : null
    model = {
      statics, front, roof, kit,
      weldDetail: { j2: part("kit_robot_j2_detail"), j3: part("kit_robot_j3_detail"), j5: part("kit_robot_j5_detail") },
    }
  }
  return { hdr, maps, model }
}

/*
 * Лестница качества: ступень = доля разрешения × уровень эффектов. Уровни: 3 — отражения в половине разрешения;
 * 2 — отражения в трети разрешения; 1 — без отражений; 0 — без постобработки.
 * Сначала снимаются эффекты, разрешение — полное до последней ступени: уменьшенный кадр на большом экране мылится.
 */
const RUNGS = [
  { k: 1, level: 3 },
  { k: 1, level: 2 },
  { k: 1, level: 1 },
  { k: 1, level: 0 },
  { k: 0.85, level: 0 },
]
/** С какой ступени начинать: по классу машины и уровню видеокарты. */
function startRung(tier: Tier, gpu: number) {
  if (tier === "soft") return RUNGS.length - 1
  if (tier === "tv" || gpu <= 1) return 3
  if (tier === "mobile" || gpu === 2) return 1
  return 0
}

/** Столб света из фонаря: вертикальный градиент, аддитивно. */
function shaftTexture() {
  const c = document.createElement("canvas")
  c.width = 4
  c.height = 256
  const ctx = c.getContext("2d")!
  const g = ctx.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, "rgba(255,255,255,0.9)")
  g.addColorStop(0.5, "rgba(255,255,255,0.35)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 4, 256)
  return new THREE.CanvasTexture(c)
}

export async function createBodyShop({
  host,
  base,
  onSafe,
  incidents: withIncidents,
}: {
  host: HTMLElement
  base: string
  onSafe?: () => void
  /** Слой инцидентов: маяки, контуры, сценарии; состояние карточки и ленты — в эти функции. */
  incidents?: { onState: (s: IncidentState | null) => void; onFeed: (e: FeedEntry) => void }
}): Promise<BodyShop> {
  const { tier, gpu, info } = await deviceTier()
  const lite = tier === "soft"
  // планшет и слабая видеокарта используют один предел плотности пикселей
  const weak = tier === "weak" || tier === "mobile"
  const mobile = tier === "mobile"
  const tv = tier === "tv"
  /** Без видеокарты — не чаще 30 кадров в секунду: процессору нужно время и на страницу. */
  const minFrameMs = lite ? 1000 / 30 : 0
  // с постобработкой сглаживает SMAA, без неё (нижние ступени, телефон) — MSAA холста: иначе края лесенкой
  const renderer = new THREE.WebGLRenderer({ antialias: !lite, powerPreference: "high-performance" })
  /** Разрешение: экранное (до 1,25× на слабых, до 1,5× на сильных); лестница уменьшает его только на последней ступени. */
  const dpr = window.devicePixelRatio || 1
  const dprMax = lite ? 0.5 : tv ? 0.75 : Math.min(dpr, weak || gpu <= 2 ? 1.25 : 1.5)
  const dprMin = lite ? 0.35 : 0.5
  let rung = startRung(tier, gpu)
  renderer.setPixelRatio(Math.max(dprMin, dprMax * RUNGS[rung].k))
  // на телефонах и ТВ — без HDR: часть мобильных видеокарт портит его свёртку, и цех выходит белым
  const assets = await loadAssets(base, lite || tv || mobile, renderer)
  renderer.toneMapping = THREE.AgXToneMapping
  renderer.toneMappingExposure = 0.98
  const canvas = renderer.domElement
  canvas.className = "absolute inset-0 size-full"
  canvas.setAttribute("aria-hidden", "true")
  canvas.dataset.quality = tier
  canvas.dataset.gpu = info ? `${info.tier} ${info.type}${info.fps ? ` ${info.fps}fps` : ""} ${info.gpu ?? ""}`.trim() : "нет данных"
  host.prepend(canvas)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BG)
  scene.fog = new THREE.Fog(BG, 230, 430)
  const pmrem = new THREE.PMREMGenerator(renderer)
  // освещение и блики — от HDRI настоящего цеха; не загрузился — от процедурной комнаты
  let env: THREE.Texture
  if (assets.hdr) {
    assets.hdr.mapping = THREE.EquirectangularReflectionMapping
    env = pmrem.fromEquirectangular(assets.hdr).texture
    assets.hdr.dispose()
    scene.environmentIntensity = assets.model ? 0.86 : 0.75
  } else {
    env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environmentIntensity = 0.45
  }
  scene.environment = env

  const camera = new THREE.PerspectiveCamera(BODY_VIEWS[0].fov ?? FOV, 16 / 9, 0.3, 600)
  const vignetteDark = assets.model ? 0.22 : 0.45
  const vignette = new VignetteEffect({ offset: 0.3, darkness: vignetteDark })
  const composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, stencilBuffer: true, depthBuffer: true })
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(
    new EffectPass(
      camera,
      // у цеха из Blender светятся только лампы и индикаторы: порог выше, чем у белых ящиков и жёлтых ограждений под солнцем
      new BloomEffect({ luminanceThreshold: assets.model ? 1.6 : 0.85, luminanceSmoothing: 0.2, intensity: assets.model ? 0.45 : 0.7, mipmapBlur: true, radius: 0.6 }),
      new ToneMappingEffect({ mode: ToneMappingMode.AGX }),
      vignette,
      new SMAAEffect({ preset: SMAAPreset.HIGH })
    )
  )
  // телевизор и программный WebGL — без постобработки: простой рендер
  // телефон и планшет стартуют без постобработки: «Высокое качество» включают вручную
  let hq = !lite && !tv && !mobile
  let floorReflections = false
  let level = RUNGS[rung].level
  /** Постобработка идёт, если её разрешили (переключатель) и лестница не опустилась до уровня 0. */
  let post = false
  let inc: Incidents | null = null
  const applyQuality = () => {
    post = hq && level > 0
    inc?.rich(post)
    // в цепочке тон-маппинг делает ToneMappingEffect; без неё — сам рендерер
    // без цепочки — тот же AgX, что в ToneMappingEffect и в Blender: при смене ступени тон картинки не прыгает
    renderer.toneMapping = post ? THREE.NoToneMapping : THREE.AgXToneMapping
  }
  applyQuality()

  // цех из Blender: мягкий верхний свет зала, как на референсе, — без жёсткого «солнца», которое выбеливает светлое
  const hemi = new THREE.HemisphereLight("#e0e9f4", "#454955", assets.hdr ? 0.32 : 0.68)
  const sun = new THREE.DirectionalLight("#fff1df", assets.model ? 1.15 : 1.58)
  sun.position.set(-42, 48, 28)
  const fill = new THREE.DirectionalLight("#cadcff", 0.28)
  fill.position.set(44, 21, -32)
  scene.add(hemi, sun, fill)

  const kit = createKit()
  const statics = new THREE.Group()
  const dynamics = new THREE.Group()
  const shop = buildShop(kit, statics, dynamics, dynamics, assets.model?.kit ?? null, !!withIncidents)
  const front = new THREE.Group()
  const roof = new THREE.Group()
  // есть цех из Blender — неподвижное берём из него (те же координаты плана), процедурное остаётся запасным
  if (assets.model) {
    for (const [own, from] of [
      [statics, assets.model.statics],
      [front, assets.model.front],
      [roof, assets.model.roof],
    ] as const) {
      own.clear()
      own.add(...from.children)
    }
  } else buildEnvelope(kit, statics, front, roof)
  statics.updateMatrixWorld(true)
  front.updateMatrixWorld(true)
  roof.updateMatrixWorld(true)
  const lamps = hallLamps(statics, roof, assets.model !== null)
  const floor = createFloor(lite || tv ? FLOOR_SCALE.lite : mobile ? FLOOR_SCALE.weak : FLOOR_SCALE.full, assets.maps, hallLightTexture(lamps))
  scene.add(floor.mesh)
  // Отражение цеха опционально: пол смешивает проход Reflector с бликами от потолочных светильников.
  const reflector = new Reflector(floor.mesh.geometry, { textureWidth: 512, textureHeight: 512, clipBias: 0.002 })
  reflector.position.copy(floor.mesh.position)
  reflector.rotation.copy(floor.mesh.rotation)
  reflector.updateMatrixWorld()
  const reflMatrix = (reflector.material as THREE.ShaderMaterial).uniforms.textureMatrix.value as THREE.Matrix4
  const frontParts = createInstancer(front, scene)
  frontParts.sync()
  const roofParts = createInstancer(roof, scene)
  roofParts.sync()
  for (const m of [...frontParts.meshes(), ...roofParts.meshes()]) {
    m.instanceMatrix.setUsage(THREE.StaticDrawUsage)
  }
  /**
   * Внутри цеха под крышей — фермы и лучи; перед цехом или выше ферм — разрез без крыши и передней стены.
   * Порог по высоте — с запасом под фермами: камера у самой крыши (ракурсы событий на 11–12 м) упиралась в неё вплотную,
   * и вместо события в кадре были серые плоскости.
   */
  function envelopeFor(cam: THREE.Vector3) {
    const inside = cam.x > HALL.x0 && cam.x < HALL.x1 && cam.z > HALL.z0 && cam.z < HALL.z1 - 0.5 && cam.y < HALL.h - 2
    for (const m of frontParts.meshes()) m.visible = inside
    for (const m of roofParts.meshes()) m.visible = inside
    shafts.visible = inside
    dust.visible = inside
  }
  // Группы по геометрии и материалу общие для всего цеха. Камера меняет только список экземпляров внутри групп.
  const still = createInstancer(statics, scene, { compact: true })
  still.sync()
  for (const m of still.meshes()) {
    m.instanceMatrix.setUsage(THREE.StaticDrawUsage)
  }
  shop.animate(0)
  dynamics.updateMatrixWorld(true)
  const moving = createInstancer(dynamics, scene, { compact: true })
  if (shop.status) scene.add(shop.status)
  const viewProjection = new THREE.Matrix4()
  const staticView = new THREE.Matrix4()
  const frustum = new THREE.Frustum()
  let staticCulled = false
  let movingDirty = true
  // Мелкие крепления и проводка одной ячейки. Привязка в мировых координатах сохраняет прежнюю кинематику.
  const weldDetail = new THREE.Group()
  weldDetail.name = "weld-cell-detail"
  const detailLinks = (["j2", "j3", "j5"] as const).flatMap((key) => {
    const template = assets.model?.weldDetail[key]
    if (!template) return []
    const mesh = template.clone()
    mesh.matrixAutoUpdate = false
    weldDetail.add(mesh)
    return [{ mesh, joint: shop.weldRobot[key] }]
  })
  scene.add(weldDetail)
  const weldLocation = new THREE.Vector3(shop.weldRobot.x, 1.2, shop.weldRobot.z)

  /* ── лучи из фонарей и пыль в воздухе ── */
  const shaftMap = shaftTexture()
  const shaftMat = new THREE.MeshBasicMaterial({ color: "#fff3df", map: shaftMap, transparent: true, opacity: 0.033, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true })
  const shaftVaryings = "varying vec3 vShaftRadial; varying vec3 vShaftEye;"
  shaftMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${shaftVaryings}`)
      .replace("#include <project_vertex>", `#include <project_vertex>
vShaftRadial = normalMatrix * vec3( normal.x, 0.0, normal.z );
vShaftEye = -mvPosition.xyz;`)
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${shaftVaryings}`)
      .replace("#include <map_fragment>", `#include <map_fragment>
float shaftChord = abs( dot( normalize( vShaftRadial ), normalize( vShaftEye ) ) );
diffuseColor.a *= smoothstep( 0.06, 0.86, shaftChord );`)
  }
  const shaftGeo = new THREE.CylinderGeometry(.28, 2.8, 1, 16, 1, true)
  const shafts = new THREE.InstancedMesh(shaftGeo, shaftMat, lamps.bay.length)
  shafts.name = "hall-light-shafts"
  const shaftMatrix = new THREE.Matrix4()
  lamps.bay.forEach(({ center }, index) => {
    shaftMatrix.makeScale(1, center.y, 1).setPosition(center.x, center.y / 2, center.z)
    shafts.setMatrixAt(index, shaftMatrix)
  })
  scene.add(shafts)
  const DUST = lite || tv ? 0 : weak ? 600 : 1600
  const dustPos = new Float32Array(DUST * 3)
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = HALL.x0 + Math.random() * (HALL.x1 - HALL.x0)
    dustPos[i * 3 + 1] = Math.random() * HALL.h
    dustPos[i * 3 + 2] = HALL.z0 + Math.random() * (HALL.z1 - HALL.z0)
  }
  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3))
  const dustMat = new THREE.PointsMaterial({ color: "#fff6e6", size: 0.035, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false })
  const dust = new THREE.Points(dustGeo, dustMat)
  dust.frustumCulled = false
  scene.add(dust)

  const weldSparks = createWeldSparks(scene, shop.robots)

  /* ── облачко «ВАУ!» над бегуньей ── */
  const labelLayer = document.createElement("div")
  labelLayer.className = "pointer-events-none absolute inset-0 overflow-hidden"
  labelLayer.setAttribute("aria-hidden", "true")
  host.append(labelLayer)
  const bubble = document.createElement("div")
  bubble.className =
    "absolute top-0 left-0 origin-bottom rounded-2xl bg-white px-3 py-1.5 text-lg font-black tracking-wide text-orange-600 shadow-lg transition-[opacity,scale] duration-200 will-change-transform after:absolute after:top-full after:left-1/2 after:-ml-1.5 after:border-x-6 after:border-t-8 after:border-x-transparent after:border-t-white"
  bubble.textContent = "ВАУ!"
  labelLayer.append(bubble)
  const proj = new THREE.Vector3()
  let shoutShown = false
  function placeLabels(w: number, h: number) {
    const on = shop.wow.shouting()
    if (on !== shoutShown) {
      shoutShown = on
      bubble.style.opacity = on ? "1" : "0"
      bubble.style.scale = on ? "1" : "0.4"
    }
    if (!on) return
    shop.wow.head.getWorldPosition(proj)
    proj.y += 0.55
    proj.project(camera)
    const off = proj.z > 1 || Math.abs(proj.x) > 1.1 || Math.abs(proj.y) > 1.1
    bubble.style.visibility = off ? "hidden" : "visible"
    // у края кадра облачко прижимается внутрь, а не обрезается
    const bx = clamp(((proj.x + 1) / 2) * w, 44, w - 44)
    const by = clamp(((1 - proj.y) / 2) * h, 56, h)
    bubble.style.transform = `translate(${bx}px, ${by}px) translate(-50%, -100%)`
  }
  bubble.style.opacity = "0"

  /* ── камера ── */
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.maxPolarAngle = Math.PI * 0.497
  controls.minDistance = 4
  controls.maxDistance = 170
  controls.enableZoom = false
  const home = fitOverview(host.clientHeight ? host.clientWidth / host.clientHeight || 16 / 9 : 16 / 9)
  camera.position.set(...home.position)
  controls.target.set(...home.target)
  controls.maxDistance = Math.max(170, camera.position.distanceTo(controls.target) * 1.05)
  controls.update()
  let overviewActive = true
  let fly: { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; fovFrom: number; fovTo: number; k: number } | null = null
  const clampTarget = () => {
    controls.target.x = clamp(controls.target.x, HALL.x0, HALL.x1)
    controls.target.z = clamp(controls.target.z, HALL.z0, HALL.z1 + 10)
    controls.target.y = clamp(controls.target.y, 0, 8)
  }
  /* полёт клавишами: W/S — вперёд-назад, A/D — вбок, Q/E — вниз-вверх, Shift — быстрее; работает, когда сцена в фокусе */
  const keys = new Set<string>()
  const FLY_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"])
  const followTarget = new THREE.Vector3()
  const followOffset = new THREE.Vector3(-4.4, 3.75, 4.9)
  const followDelta = new THREE.Vector3()
  let followRequested = false
  let following = false
  let followCancelled = false
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.target !== host || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === "Shift") keys.add("Shift")
    if (!FLY_KEYS.has(e.code)) return
    e.preventDefault()
    keys.add(e.code)
    overviewActive = false
    if (following) followCancelled = true
    fly = null
    wake()
  }
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.key === "Shift" ? "Shift" : e.code)
  }
  const onBlur = () => keys.clear()
  host.addEventListener("keydown", onKeyDown)
  window.addEventListener("keyup", onKeyUp)
  host.addEventListener("blur", onBlur)
  const fwd = new THREE.Vector3()
  const side = new THREE.Vector3()
  const step = new THREE.Vector3()
  function flyKeys(dt: number) {
    if (!keys.size) return false
    const k = (c: string) => (keys.has(c) ? 1 : 0)
    const ahead = k("KeyW") + k("ArrowUp") - k("KeyS") - k("ArrowDown")
    const across = k("KeyD") + k("ArrowRight") - k("KeyA") - k("ArrowLeft")
    const rise = k("KeyE") - k("KeyQ")
    if (!ahead && !across && !rise) return false
    camera.getWorldDirection(fwd)
    fwd.y = 0
    fwd.normalize()
    side.crossVectors(fwd, camera.up).normalize()
    const speed = (keys.has("Shift") ? 32 : 11) * dt
    step.copy(fwd).multiplyScalar(ahead * speed).addScaledVector(side, across * speed)
    step.y = rise * speed * 0.7
    if (camera.position.y + step.y < 0.8) step.y = 0.8 - camera.position.y
    camera.position.add(step)
    controls.target.add(step)
    return true
  }

  controls.addEventListener("start", () => {
    overviewActive = false
    if (following) followCancelled = true
    fly = null
  })
  controls.addEventListener("change", () => wake())

  /* ── цикл ── */
  let playing = true
  let reduced = false
  let pendingSeek = false
  /** Камера у события медленно облетает его (кинокадр); любое касание мыши или клавиша — управление снова у человека. */
  let drift = false
  let driftDir = 1
  controls.addEventListener("start", () => (drift = false))
  function flyTo(v: { position: [number, number, number]; target: [number, number, number]; fov?: number }) {
    overviewActive = false
    const to = new THREE.Vector3(...v.position)
    const tTo = new THREE.Vector3(...v.target)
    const fovTo = v.fov ?? FOV
    if (reduced) {
      camera.position.copy(to)
      controls.target.copy(tTo)
      camera.fov = fovTo
      camera.updateProjectionMatrix()
      fly = null
    } else fly = { from: camera.position.clone(), to, tFrom: controls.target.clone(), tTo, fovFrom: camera.fov, fovTo, k: 0 }
    wake()
  }
  function showOverview() {
    drift = false
    flyTo(fitOverview(camera.aspect))
    overviewActive = true
  }
  function followCart(dt: number) {
    if (!followRequested) {
      following = false
      followCancelled = false
      return
    }
    if (followCancelled) return
    if (!following) {
      flyTo({ position: followTarget.clone().add(followOffset).toArray(), target: followTarget.toArray(), fov: 40 })
      following = true
    }
    drift = false
    if (fly) {
      fly.to.copy(followTarget).add(followOffset)
      fly.tTo.copy(followTarget)
    } else {
      followDelta.copy(followTarget).sub(controls.target).multiplyScalar(1 - Math.exp(-dt * 10))
      controls.target.add(followDelta)
      camera.position.add(followDelta)
    }
  }
  /* цех вокруг события не приглушаем и не обесцвечиваем — он остаётся цветным; только виньетка чуть плотнее */
  function dimShop(k: number) {
    vignette.darkness = vignetteDark + 0.18 * k
  }
  if (withIncidents)
    inc = createIncidents({
      scene,
      camera,
      shop,
      layer: labelLayer,
      focus: (v) => {
        flyTo(v)
        drift = true
      },
      follow: (x, z) => {
        followTarget.set(x, 1.1, z)
        followRequested = true
      },
      home: showOverview,
      dim: dimShop,
      onState: withIncidents.onState,
      onFeed: withIncidents.onFeed,
    })
  inc?.rich(post)
  let visible = true
  let raf = 0
  let last = 0
  let t = 0
  let size = { w: 0, h: 0 }
  function resize() {
    const w = host.clientWidth
    const h = host.clientHeight
    if (!w || !h || (w === size.w && h === size.h)) return
    size = { w, h }
    renderer.setSize(w, h, false)
    composer.setSize(w, h, false)
    sizeReflection()
    camera.aspect = w / h
    const home = fitOverview(camera.aspect)
    controls.maxDistance = Math.max(170, new THREE.Vector3(...home.position).distanceTo(new THREE.Vector3(...home.target)) * 1.05)
    if (overviewActive) {
      if (fly) fly.to.set(...home.position)
      else camera.position.set(...home.position)
    }
    camera.updateProjectionMatrix()
  }

  function sizeReflection() {
    const pr = renderer.getPixelRatio()
    const div = level >= 3 ? 2 : 3
    reflector.getRenderTarget().setSize(Math.max(1, Math.round((size.w * pr) / div)), Math.max(1, Math.round((size.h * pr) / div)))
  }
  /*
   * Подстройка качества в обе стороны (как PerformanceMonitor в drei). Средний кадр дольше 18,5 мс 1,2 с подряд — ступень вниз;
   * 5 с подряд кадры ровные (не дольше 17,5 мс — то есть упираемся в частоту экрана) — ступень вверх. Если после подъёма
   * за 8 с дважды пришлось спуститься, эта ступень закрывается навсегда: качество не мигает туда-сюда,
   * а один случайный рывок (сборка мусора, переключение вкладки) её не закрывает.
   */
  let ema = 10
  let slow = 0
  let fast = 0
  let settle = 0
  let best = 0
  const fails = RUNGS.map(() => 0)
  let raisedAt = -Infinity
  /*
   * Смена ступени — в начале следующего кадра, до отрисовки. Замер идёт после draw(), а смена разрешения
   * пересоздаёт буфер холста и стирает уже нарисованный кадр: на экране на кадр мигал чёрный экран
   * (чаще всего в начале события — разворот камеры и новые эффекты дают тяжёлый кадр).
   */
  let pendingRung = -1
  function setRung(i: number) {
    rung = i
    const r = RUNGS[i]
    renderer.setPixelRatio(Math.max(dprMin, dprMax * r.k))
    size = { w: 0, h: 0 } // resize() в этом же кадре пересоздаст буферы под новое разрешение
    if (r.level !== level) {
      level = r.level
      applyQuality()
    }
    resize()
    ema = 10 // ниже обоих порогов: после смены ступени замер начинается с «успеваем»
    slow = fast = 0
    settle = 800
    host.dataset.level = String(level)
    host.dataset.rung = String(rung)
  }
  /*
   * Что считать «кадр не успевает». Есть таймер видеокарты — меряем саму работу: max(процессор, видеокарта), бюджет
   * 13 мс из 16,7. Интервал между кадрами тут не годится: браузер сам ограничивает частоту (энергосбережение Chrome — 30 fps,
   * батарея, фоновая панель), и лестница зря снимала бы качество. Нет таймера — по интервалу, как раньше.
   */
  const gl2 = renderer.getContext() as WebGL2RenderingContext
  const timer = gl2.getExtension("EXT_disjoint_timer_query_webgl2") as { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null
  let query: WebGLQuery | null = null
  let gpuMs = 0
  /** Результат прошлого замера видеокарты — без ожидания: не готов, значит спросим в следующем кадре. */
  function readGpu() {
    if (!timer || !query || !gl2.getQueryParameter(query, gl2.QUERY_RESULT_AVAILABLE)) return
    if (!gl2.getParameter(timer.GPU_DISJOINT_EXT)) gpuMs = gl2.getQueryParameter(query, gl2.QUERY_RESULT) / 1e6
    gl2.deleteQuery(query)
    query = null
  }
  function budget(spent: number, work: number) {
    const ms = timer ? Math.max(work, gpuMs) : spent
    const [over, under] = timer ? [13, 8] : [18.5, 17.5]
    ema += (ms - ema) * 0.1
    host.dataset.ms = ema.toFixed(1)
    host.dataset.gpu = gpuMs.toFixed(1)
    if ((settle -= spent) > 0) return
    slow = ema > over ? slow + spent : 0
    fast = ema < under ? fast + spent : 0
    const now = performance.now()
    if (slow >= 1200 && rung < RUNGS.length - 1) {
      if (now - raisedAt < 8000 && ++fails[rung] >= 2) best = Math.max(best, rung + 1)
      pendingRung = rung + 1
    } else if (fast >= 5000 && rung > best) {
      raisedAt = now
      pendingRung = rung - 1
    }
  }

  /*
   * Самопроверка первых кадров: если кадр почти белый (так ломаются некоторые мобильные видеокарты на постобработке,
   * HDR-освещении), по очереди отключаем постобработку и окружение.
   */
  const SANE_FRAMES = 6
  let sane = 0
  let safeStep = 0
  const px = new Uint8Array(4)
  function whiteFrame() {
    const gl = renderer.getContext()
    renderer.setRenderTarget(null)
    const W = gl.drawingBufferWidth
    const H = gl.drawingBufferHeight
    let bright = 0
    for (let i = 1; i <= 3; i++)
      for (let j = 1; j <= 3; j++) {
        gl.readPixels(Math.floor((W * i) / 4), Math.floor((H * j) / 4), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px)
        if (px[0] > 236 && px[1] > 236 && px[2] > 236) bright++
      }
    return bright >= 7
  }
  function checkFrame() {
    sane++
    if (sane < 2 || !whiteFrame()) return
    safeStep++
    host.dataset.safe = String(safeStep)
    if (safeStep === 1 && hq) {
      hq = false
      applyQuality()
      onSafe?.()
    } else if (safeStep <= 2 && scene.environment) {
      scene.environment = null
      hemi.intensity = 1.2
    } else return
    sane = 0
  }

  function frame(now: number) {
    if (minFrameMs && now - last < minFrameMs - 1) {
      raf = requestAnimationFrame(frame)
      return
    }
    const spent = now - last
    // raf не обнуляем до конца кадра: событие камеры внутри кадра не должно запустить второй цикл
    const dt = clamp((now - last) / 1000, 0, 0.05)
    last = now
    if (pendingRung >= 0) {
      setRung(pendingRung)
      pendingRung = -1
    }
    resize()
    // Пуск управляет работой оборудования и сценарием. Уменьшение движения смягчает искры.
    const seek = pendingSeek
    pendingSeek = false
    if (playing || seek) {
      const advance = seek ? 0 : dt
      t += advance
      followRequested = false
      if (inc?.active) inc.update(advance, t, reduced)
      followCart(dt)
      shop.animate(t, reduced)
      dynamics.updateMatrixWorld(true)
      movingDirty = true
      if (playing) weldSparks.step(advance, reduced)
    }
    if (fly) {
      fly.k = approach(fly.k, 1.02, dt, 2.6)
      const e = clamp(fly.k)
      camera.position.lerpVectors(fly.from, fly.to, e)
      controls.target.lerpVectors(fly.tFrom, fly.tTo, e)
      if (fly.fovFrom !== fly.fovTo) {
        camera.fov = fly.fovFrom + (fly.fovTo - fly.fovFrom) * e
        camera.updateProjectionMatrix()
      }
      if (fly.k >= 1) fly = null
    }
    const flying = flyKeys(dt)
    if (drift && !fly && !flying && !reduced && playing) {
      // 2,6° в секунду вокруг точки события; у стены зала облёт разворачивается, камера не уходит за стену
      const a = dt * 0.045 * driftDir
      const dx = camera.position.x - controls.target.x
      const dz = camera.position.z - controls.target.z
      const nx = controls.target.x + dx * Math.cos(a) - dz * Math.sin(a)
      const nz = controls.target.z + dx * Math.sin(a) + dz * Math.cos(a)
      const pad = 3
      if (nx > HALL.x0 + pad && nx < HALL.x1 - pad && nz > HALL.z0 + pad && nz < HALL.z1 - pad) {
        camera.position.x = nx
        camera.position.z = nz
      } else driftDir = -driftDir
    }
    clampTarget()
    const moved = controls.update()
    envelopeFor(camera.position)
    if (playing && !reduced) {
      // пыль медленно плывёт и поднимается
      dust.position.set(Math.sin(t * 0.05) * 0.6, (t * 0.08) % 1.2 - 0.6, Math.cos(t * 0.04) * 0.6)
    }
    readGpu()
    const measure = timer && !query
    if (measure) {
      query = gl2.createQuery()
      gl2.beginQuery(timer.TIME_ELAPSED_EXT, query!)
    }
    draw(dt)
    if (measure) gl2.endQuery(timer.TIME_ELAPSED_EXT)
    if (raf && spent > 0 && spent < 200) budget(spent, performance.now() - now)
    if (sane < SANE_FRAMES) checkFrame()
    placeLabels(size.w, size.h)
    inc?.place(size.w, size.h)
    // вызовы отрисовки за весь кадр: отражение, сцена и проходы постобработки
    host.dataset.calls = String(renderer.info.render.calls)
    renderer.info.reset()
    raf = visible && (playing || fly || moved || flying) ? requestAnimationFrame(frame) : 0
  }
  /** Сам кадр: отражение пола, сцена, постобработка. */
  function draw(dt: number) {
    const reflectFloor = floorReflections && level >= 1
    // У Reflector собственная камера: объекты за пределами основного кадра могут попасть в отражение.
    if (reflectFloor) {
      if (staticCulled) still.sync()
      if (staticCulled || movingDirty) moving.sync()
    } else {
      camera.updateWorldMatrix(true, false)
      viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      const viewChanged = !staticCulled || !staticView.equals(viewProjection)
      if (viewChanged) {
        frustum.setFromProjectionMatrix(viewProjection)
        still.sync(frustum)
        staticView.copy(viewProjection)
      }
      if (viewChanged || movingDirty) moving.sync(frustum)
    }
    staticCulled = !reflectFloor
    movingDirty = false
    const detailRange = weldDetail.visible ? 15 : 13
    weldDetail.visible = detailLinks.length > 0 && camera.position.distanceToSquared(weldLocation) < detailRange ** 2
    if (weldDetail.visible) {
      for (const { mesh, joint } of detailLinks) {
        mesh.matrix.copy(joint.matrixWorld)
        mesh.matrixWorldNeedsUpdate = true
      }
    }
    if (reflectFloor) {
      // отражение: пол и пыль в нём не нужны
      floor.mesh.visible = false
      dust.visible = false
      reflector.onBeforeRender(renderer, scene, camera, undefined as never, undefined as never, undefined as never)
      floor.mesh.visible = true
      envelopeFor(camera.position)
      floor.reflect(reflector.getRenderTarget().texture, reflMatrix, 0.6)
    } else floor.reflect(null, null, 0)
    if (post) composer.render(dt)
    else renderer.render(scene, camera)
  }
  /*
   * Замер до показа: пока видна заставка «Строим цех…», рисуем кадры с роботами в движении и спускаемся по лестнице,
   * пока кадр не уложится в бюджет. Так цех сразу открывается в том качестве, которое машина тянет, — без рывков
   * и без подстройки на глазах. Время меряет сама видеокарта (EXT_disjoint_timer_query_webgl2); нет расширения —
   * ждём конца кадра через readPixels (грубее: в замер попадает простой синхронизации, поэтому бюджет у него шире).
   */
  async function calibrate() {
    resize()
    if (!size.w) return
    const gl = renderer.getContext() as WebGL2RenderingContext
    const timer = gl.getExtension("EXT_disjoint_timer_query_webgl2") as { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null
    const one = new Uint8Array(4)
    const step = () => {
      t += 0.05
      shop.animate(t)
      dynamics.updateMatrixWorld(true)
      movingDirty = true
    }
    const median = (v: number[]) => v.sort((a, b) => a - b)[v.length >> 1] ?? Infinity
    // не кадрами браузера: в фоновой вкладке их нет совсем, и заставка висела бы, пока вкладку не откроют
    const tick = () => new Promise((r) => setTimeout(r, 0))
    // замер не дольше 3 с: на совсем медленной машине лучше открыть цех на достигнутой ступени (дальше подстроит лестница)
    const until = performance.now() + 3400
    async function cost() {
      draw(0.016) // первый кадр ступени — компиляция шейдеров, не в счёт
      const ms: number[] = []
      if (timer) {
        const qs: WebGLQuery[] = []
        for (let i = 0; i < 8; i++) {
          step()
          const q = gl.createQuery()!
          gl.beginQuery(timer.TIME_ELAPSED_EXT, q)
          draw(0.016)
          gl.endQuery(timer.TIME_ELAPSED_EXT)
          qs.push(q)
          await tick()
        }
        for (let tries = 0; tries < 30 && !gl.getQueryParameter(qs[qs.length - 1], gl.QUERY_RESULT_AVAILABLE); tries++) await new Promise((r) => setTimeout(r, 16))
        const disjoint = gl.getParameter(timer.GPU_DISJOINT_EXT)
        for (const q of qs) {
          if (!disjoint && gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) ms.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6)
          gl.deleteQuery(q)
        }
        if (ms.length >= 4) return median(ms)
      }
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one)
      for (let i = 0; i < 7; i++) {
        step()
        const t0 = performance.now()
        draw(0.016)
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one)
        ms.push((performance.now() - t0) * 0.75)
      }
      return median(ms)
    }
    /*
     * Бюджет видеокарты — 11 мс из 16,7: остальное — работа процессора (анимация, отрисовка ~3 мс), композитор браузера
     * и запас на сборку мусора и соседние вкладки. Разрешение (последняя ступень) снижаем, только если и без эффектов
     * кадр дольше 16 мс — иначе лучше чёткая картинка в чуть меньшем запасе.
     */
    // прогрев ~0,4 с: встроенная графика во время загрузки на низких частотах, и первые кадры вдвое дольше рабочих
    for (const end = performance.now() + 400; performance.now() < end; ) {
      step()
      draw(0.016)
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one)
      await tick()
    }
    const log: string[] = []
    for (;;) {
      const ms = await cost()
      log.push(`${rung}:${ms.toFixed(1)}${timer ? "" : "~"}`)
      const next = RUNGS[rung + 1]
      if (!next || ms <= 11 || (next.k < 1 && ms <= 16) || performance.now() > until) break
      setRung(rung + 1)
    }
    host.dataset.calibrated = log.join(" ")
    // выше замеренной ступени лестница не поднимается: подъём — смена шейдеров (рывок) и риск снова не успеть
    best = rung
    renderer.info.reset()
  }
  function wake() {
    if (raf || !visible) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting && document.visibilityState === "visible"
    wake()
  })
  io.observe(host)
  const onVis = () => {
    visible = document.visibilityState === "visible"
    wake()
  }
  document.addEventListener("visibilitychange", onVis)
  const ro = new ResizeObserver(() => wake())
  ro.observe(host)
  // шейдеры всех материалов — при загрузке, а не на первом кадре (иначе первый кадр подвисает)
  await renderer.compileAsync(scene, camera)
  renderer.info.autoReset = false
  await calibrate()
  // для замеров из консоли в режиме разработки
  if (import.meta.env.DEV) Object.assign(host, { __shop: { renderer, scene, camera, controls, draw, still, moving, frontParts, roofParts, floor, sun, setRung, weldDetail, weldRobot: shop.weldRobot } })
  wake()

  /* колесо — только в фокусе: иначе листает страницу */
  const onWheel = (e: WheelEvent) => {
    if (!controls.enableZoom) return
    e.preventDefault()
  }
  canvas.addEventListener("wheel", onWheel, { passive: false })

  return {
    view(id) {
      if (id === "overview") return showOverview()
      const v = BODY_VIEWS.find((x) => x.id === id)
      drift = false
      if (v) flyTo(v)
    },
    focus: flyTo,
    seekIncidentStep(id, index) {
      if (!inc?.seek(id, index)) return
      pendingSeek = true
      followCancelled = false
      following = false
      weldSparks.clear()
      wake()
    },
    incidents: inc,
    play(on) {
      playing = on
      wake()
    },
    get highQuality() {
      return hq
    },
    quality(on) {
      hq = on && !lite
      applyQuality()
      wake()
    },
    get canReflect() {
      return !lite && !tv
    },
    reflections(on) {
      floorReflections = on && !lite && !tv
      wake()
    },
    wheelZoom(on) {
      controls.enableZoom = on
    },
    reducedMotion(on) {
      if (reduced === on) return
      reduced = on
      weldSparks.clear()
      wake()
    },
    dispose() {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      host.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("keyup", onKeyUp)
      host.removeEventListener("blur", onBlur)
      canvas.removeEventListener("wheel", onWheel)
      controls.dispose()
      still.dispose()
      moving.dispose()
      kit.dispose()
      floor.dispose()
      weldSparks.dispose()
      composer.dispose()
      reflector.dispose()
      shop.status?.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return
        object.geometry.dispose()
        ;(object.material as THREE.Material).dispose()
      })
      weldDetail.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return
        object.geometry.dispose()
        ;(object.material as THREE.Material).dispose()
      })
      frontParts.dispose()
      roofParts.dispose()
      shaftGeo.dispose()
      shaftMat.dispose()
      shaftMap.dispose()
      shafts.dispose()
      dustGeo.dispose()
      dustMat.dispose()
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
      inc?.dispose()
      canvas.remove()
      labelLayer.remove()
    },
  }
}
