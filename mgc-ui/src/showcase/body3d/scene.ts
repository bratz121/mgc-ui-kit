/*
 * 3D-цех «Системы кузова» — процедурная сцена; из файлов только CC0-ассеты Poly Haven (public/3d/body):
 *   warehouse.hdr — освещение и блики реального цеха (empty_warehouse_01), concrete_* — бетон пола (hangar_concrete_floor).
 *   floor.ts — пол с разметкой (холст); kit.ts — общие формы, материалы, текстуры; shop.ts — зал, линии, роботы, кузова, люди.
 * Производительность (threejs-performance):
 * - тысячи деталей из четырёх форм сводятся instancer.ts в несколько десятков вызовов отрисовки;
 * - тени неподвижного цеха считаются один раз; подвижное (роботы, кузова, люди) теней не перерисовывает;
 * - цикл стоит, пока сцену не видно; на паузе кадр рисуется только при движении камеры;
 * - программный WebGL — без теней, меньше пикселей.
 * Качество «как на рендере» (postprocessing + n8ao): затенение в углах и щелях (AO в половинном разрешении),
 * мягкое свечение ламп и искр, тон-маппинг AgX, виньетка, SMAA, отражения в полу (Reflector в половинном разрешении,
 * размытие по шероховатости). Всё это выключается переключателем «Высокое качество».
 */
import * as THREE from "three"
import { N8AOPostPass } from "n8ao"
import { BloomEffect, EffectComposer, EffectPass, RenderPass, SMAAEffect, SMAAPreset, ToneMappingEffect, ToneMappingMode, VignetteEffect } from "postprocessing"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"
import { HDRLoader } from "three/addons/loaders/HDRLoader.js"
import { Reflector } from "three/addons/objects/Reflector.js"

import { createInstancer } from "@/showcase/plant3d/instancer"
import { approach, clamp } from "@/showcase/plant3d/util"

import { createFloor, type FloorMaps, HALL } from "./floor"
import { createKit } from "./kit"
import { buildEnvelope, buildShop } from "./shop"

export type BodyView = { id: string; title: string; position: [number, number, number]; target: [number, number, number] }

export const BODY_VIEWS: BodyView[] = [
  { id: "overview", title: "Общий вид", position: [0, 62, 66], target: [0, 0, -4] },
  { id: "top", title: "Сверху", position: [0, 118, 0.1], target: [0, 0, -1] },
  { id: "eye", title: "Из прохода", position: [-17, 2.1, 21], target: [-9.5, 1.8, -6] },
  { id: "line1", title: "Линия 1", position: [-24, 16, 22], target: [-38, 1, -4] },
  { id: "line2", title: "Линия 2", position: [8, 12, 18], target: [-6, 1, -4] },
  { id: "line3", title: "Линия 3", position: [36, 11, 4], target: [22, 1, -12] },
  { id: "cells", title: "Ячейки", position: [32, 13, 12], target: [47, 1, -8] },
]

export type BodyShop = {
  view: (id: string) => void
  play: (on: boolean) => void
  /** Постобработка: AO, свечение, SMAA. false — простой рендер для слабых машин. */
  quality: (on: boolean) => void
  /** Включена ли постобработка сейчас (на телефоне по умолчанию нет; самопроверка может её снять). */
  readonly highQuality: boolean
  wheelZoom: (on: boolean) => void
  reducedMotion: (on: boolean) => void
  dispose: () => void
}

const BG = "#16181c"
const SPARKS = 36

/**
 * Класс машины до первого кадра: soft — WebGL без видеокарты; weak — встроенная графика старых ноутбуков,
 * мало ядер или памяти (сразу без отражений, тени и разрешение меньше); strong — всё включено.
 */
type Tier = "soft" | "tv" | "mobile" | "weak" | "strong"

/**
 * soft — WebGL без видеокарты; tv — браузер телевизора или приставки; mobile — планшет или телефон;
 * weak — старый ноутбук; strong — всё включено. От класса — стартовая ступень нагрузки (см. level).
 */
function deviceTier(): Tier {
  const c = document.createElement("canvas")
  const gl = c.getContext("webgl2") ?? c.getContext("webgl")
  if (!gl) throw new Error("WebGL недоступен")
  const info = gl.getExtension("WEBGL_debug_renderer_info")
  const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ""
  gl.getExtension("WEBGL_lose_context")?.loseContext()
  if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return "soft"
  const ua = navigator.userAgent
  if (/smart-?tv|tizen|web0s|webos|netcast|bravia|android tv|aft[a-z]|crkey|hbbtv|viera|philipstv/i.test(ua)) return "tv"
  const touchTablet = navigator.maxTouchPoints > 1 && /macintosh/i.test(ua) // iPad притворяется Mac
  if (/android|iphone|ipad|mobile/i.test(ua) || touchTablet) return "mobile"
  const nav = navigator as Navigator & { deviceMemory?: number }
  // старая встроенная графика Intel (HD/UHD); новые «Intel Graphics», Iris Xe и Arc тянут всё
  const oldIntel = /intel/i.test(name) && /\b(u?hd) graphics/i.test(name)
  if (oldIntel || (navigator.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4) return "weak"
  return "strong"
}

async function loadAssets(base: string, lite: boolean) {
  const tl = new THREE.TextureLoader()
  const [hdr, diff, nor, rough] = await Promise.all([
    lite ? Promise.resolve(null) : new HDRLoader().loadAsync(`${base}/warehouse.hdr`).catch(() => null),
    tl.loadAsync(`${base}/concrete_diff.jpg`).catch(() => null),
    tl.loadAsync(`${base}/concrete_nor.jpg`).catch(() => null),
    tl.loadAsync(`${base}/concrete_rough.jpg`).catch(() => null),
  ])
  const maps: FloorMaps | null = diff && nor && rough ? { diff, nor, rough } : null
  return { hdr, maps }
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

export async function createBodyShop({ host, base, onSafe }: { host: HTMLElement; base: string; onSafe?: () => void }): Promise<BodyShop> {
  const tier = deviceTier()
  const lite = tier === "soft"
  // планшет и старый ноутбук — одинаково: без отражений, AO попроще, тени 2048, разрешение 1×
  const weak = tier === "weak" || tier === "mobile"
  const mobile = tier === "mobile"
  const tv = tier === "tv"
  /** Без видеокарты — не чаще 30 кадров в секунду: процессору нужно время и на страницу. */
  const minFrameMs = lite ? 1000 / 30 : 0
  // на телефонах и ТВ — без HDR: часть мобильных видеокарт портит его свёртку, и цех выходит белым
  const assets = await loadAssets(base, lite || tv || mobile)
  // сглаживание делает SMAA в постобработке: у холста MSAA не нужен
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" })
  renderer.setPixelRatio(lite ? 0.5 : tv ? 0.75 : weak ? 1 : Math.min(window.devicePixelRatio, 1.25))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = !lite && !tv
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  const canvas = renderer.domElement
  canvas.className = "absolute inset-0 size-full"
  canvas.setAttribute("aria-hidden", "true")
  canvas.dataset.quality = tier
  host.prepend(canvas)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BG)
  scene.fog = new THREE.Fog(BG, 180, 320)
  const pmrem = new THREE.PMREMGenerator(renderer)
  // освещение и блики — от HDRI настоящего цеха; не загрузился — от процедурной комнаты
  let env: THREE.Texture
  if (assets.hdr) {
    assets.hdr.mapping = THREE.EquirectangularReflectionMapping
    env = pmrem.fromEquirectangular(assets.hdr).texture
    assets.hdr.dispose()
    scene.environmentIntensity = 0.75
  } else {
    env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environmentIntensity = 0.45
  }
  scene.environment = env

  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.3, 600)
  const composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, stencilBuffer: true, depthBuffer: true })
  composer.addPass(new RenderPass(scene, camera))
  const ao = new N8AOPostPass(scene, camera, 512, 512)
  Object.assign(ao.configuration, { aoRadius: 1.6, distanceFalloff: 0.8, intensity: 3.2, halfRes: true, transparencyAware: false })
  ao.setQualityMode(weak ? "Performance" : "Medium")
  composer.addPass(ao)
  composer.addPass(
    new EffectPass(
      camera,
      new BloomEffect({ luminanceThreshold: 0.85, luminanceSmoothing: 0.2, intensity: 0.7, mipmapBlur: true, radius: 0.6 }),
      new ToneMappingEffect({ mode: ToneMappingMode.AGX }),
      new VignetteEffect({ offset: 0.3, darkness: 0.45 }),
      new SMAAEffect({ preset: SMAAPreset.HIGH })
    )
  )
  // телевизор и программный WebGL — без постобработки: простой рендер
  // телефон и планшет стартуют без постобработки: «Высокое качество» включают вручную
  let hq = !lite && !tv && !mobile
  /*
   * Ступени нагрузки (только вниз, по одной и навсегда — без мерцания): 3 — всё; 2 — отражения в трети разрешения и AO «Performance»;
   * 1 — без отражений; 0 — без постобработки. Ступень снижается, если 1,5 с подряд кадр идёт дольше 18 мс.
   */
  let level = lite || tv ? 0 : weak ? 1 : 3
  let slow = 0
  let ema = 16.7
  const applyQuality = () => {
    // в цепочке тон-маппинг делает ToneMappingEffect; без неё — сам рендерер
    renderer.toneMapping = hq ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping
  }
  applyQuality()

  const hemi = new THREE.HemisphereLight("#e6edf5", "#3b3a38", assets.hdr ? 0.45 : 0.75)
  const sun = new THREE.DirectionalLight("#fff5e8", 1.7)
  sun.position.set(-28, 70, 34)
  sun.castShadow = !lite
  sun.shadow.mapSize.setScalar(weak ? 2048 : 4096)
  Object.assign(sun.shadow.camera, { left: -72, right: 72, top: 48, bottom: -48, near: 20, far: 170 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.0003
  sun.shadow.normalBias = 0.04
  sun.shadow.radius = 3
  scene.add(hemi, sun, sun.target)

  /* ── цех ── */
  const floor = createFloor(lite || tv, assets.maps)
  scene.add(floor.mesh)
  // отражение: Reflector не в сцене — рисуем его отражённую камеру сами, пол смешивает с Френелем
  const reflector = new Reflector(floor.mesh.geometry, { textureWidth: 512, textureHeight: 512, clipBias: 0.002 })
  reflector.position.copy(floor.mesh.position)
  reflector.rotation.copy(floor.mesh.rotation)
  reflector.updateMatrixWorld()
  const reflMatrix = (reflector.material as THREE.ShaderMaterial).uniforms.textureMatrix.value as THREE.Matrix4
  const kit = createKit()
  const statics = new THREE.Group()
  const dynamics = new THREE.Group()
  const shop = buildShop(kit, statics, dynamics, dynamics)
  const front = new THREE.Group()
  const roof = new THREE.Group()
  buildEnvelope(kit, statics, front, roof)
  statics.updateMatrixWorld(true)
  front.updateMatrixWorld(true)
  roof.updateMatrixWorld(true)
  const frontParts = createInstancer(front, scene)
  frontParts.sync()
  const roofParts = createInstancer(roof, scene)
  roofParts.sync()
  for (const m of [...frontParts.meshes(), ...roofParts.meshes()]) {
    m.receiveShadow = true
    m.instanceMatrix.setUsage(THREE.StaticDrawUsage)
  }
  /** Внутри цеха под крышей — фермы и лучи; перед цехом — без передней стены. */
  function envelopeFor(cam: THREE.Vector3) {
    const inside = cam.x > HALL.x0 && cam.x < HALL.x1 && cam.z > HALL.z0 && cam.z < HALL.z1 - 0.5 && cam.y < HALL.h + 1
    for (const m of frontParts.meshes()) m.visible = inside
    for (const m of roofParts.meshes()) m.visible = inside
    shafts.visible = inside
    dust.visible = inside
  }
  const still = createInstancer(statics, scene)
  still.sync()
  for (const m of still.meshes()) {
    const transparent = (m.material as THREE.Material).transparent
    m.castShadow = !transparent
    m.receiveShadow = true
    m.instanceMatrix.setUsage(THREE.StaticDrawUsage)
  }
  shop.animate(0)
  dynamics.updateMatrixWorld(true)
  const moving = createInstancer(dynamics, scene)
  for (const m of moving.meshes()) m.receiveShadow = true
  renderer.shadowMap.needsUpdate = true

  /* ── лучи из фонарей и пыль в воздухе ── */
  const shaftMap = shaftTexture()
  const shaftMat = new THREE.MeshBasicMaterial({ color: "#fff3df", map: shaftMap, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  const shaftGeo = new THREE.CylinderGeometry(1.6, 2.6, HALL.h + 2, 24, 1, true)
  const shafts = new THREE.Group()
  for (let x = HALL.x0 + 15; x < HALL.x1; x += 30)
    for (let z = HALL.z0 + 5; z < HALL.z1; z += 10) {
      const m = new THREE.Mesh(shaftGeo, shaftMat)
      m.position.set(x + 2.5, (HALL.h + 2) / 2, z + 1.5)
      m.rotation.z = -0.22
      m.rotation.x = 0.12
      shafts.add(m)
    }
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

  /* ── искры сварки: на каждого робота свой пучок, гаснут по пути и отскакивают от пола ── */
  const N = shop.robots.length * SPARKS
  const sparkPos = new Float32Array(N * 3)
  const sparkCol = new Float32Array(N * 3)
  const vel = new Float32Array(N * 3)
  const life = new Float32Array(N)
  const sparkGeo = new THREE.BufferGeometry()
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3).setUsage(THREE.DynamicDrawUsage))
  sparkGeo.setAttribute("color", new THREE.BufferAttribute(sparkCol, 3).setUsage(THREE.DynamicDrawUsage))
  const sparkMat = new THREE.PointsMaterial({ size: 0.07, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  const sparks = new THREE.Points(sparkGeo, sparkMat)
  sparks.frustumCulled = false
  scene.add(sparks)
  const tipAt = new THREE.Vector3()

  function stepSparks(dt: number) {
    shop.robots.forEach((rb, r) => {
      rb.tip.getWorldPosition(tipAt)
      // вспышка дуги — масштабом: материал общий на всех
      const f = rb.welding ? 0.7 + Math.random() * 0.6 : 0
      rb.flash.position.copy(tipAt)
      rb.flash.scale.setScalar(Math.max(0.0001, f * 0.35))
      rb.flash.visible = rb.welding
      rb.flash.updateMatrixWorld()
      for (let i = r * SPARKS; i < (r + 1) * SPARKS; i++) {
        const j = i * 3
        if (life[i] <= 0) {
          if (!rb.welding || Math.random() > 0.35) {
            sparkCol[j] = sparkCol[j + 1] = sparkCol[j + 2] = 0
            continue
          }
          life[i] = 0.25 + Math.random() * 0.45
          sparkPos[j] = tipAt.x
          sparkPos[j + 1] = tipAt.y
          sparkPos[j + 2] = tipAt.z
          const a = Math.random() * Math.PI * 2
          const s = 1.2 + Math.random() * 2.8
          vel[j] = Math.cos(a) * s
          vel[j + 1] = Math.random() * 2.5
          vel[j + 2] = Math.sin(a) * s
        }
        life[i] -= dt
        vel[j + 1] -= 9.8 * dt
        sparkPos[j] += vel[j] * dt
        sparkPos[j + 1] += vel[j + 1] * dt
        sparkPos[j + 2] += vel[j + 2] * dt
        if (sparkPos[j + 1] < 0.02) {
          sparkPos[j + 1] = 0.02
          vel[j + 1] *= -0.3
          vel[j] *= 0.5
          vel[j + 2] *= 0.5
        }
        const k = clamp(life[i] * 2.4)
        sparkCol[j] = 1.6 * k
        sparkCol[j + 1] = 1.05 * k * k
        sparkCol[j + 2] = 0.45 * k * k * k
      }
    })
    sparkGeo.attributes.position.needsUpdate = true
    sparkGeo.attributes.color.needsUpdate = true
  }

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
  const home = BODY_VIEWS[0]
  camera.position.set(...home.position)
  controls.target.set(...home.target)
  controls.update()
  let fly: { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; k: number } | null = null
  const clampTarget = () => {
    controls.target.x = clamp(controls.target.x, HALL.x0, HALL.x1)
    controls.target.z = clamp(controls.target.z, HALL.z0, HALL.z1 + 10)
    controls.target.y = clamp(controls.target.y, 0, 8)
  }
  /* полёт клавишами: W/S — вперёд-назад, A/D — вбок, Q/E — вниз-вверх, Shift — быстрее; работает, когда сцена в фокусе */
  const keys = new Set<string>()
  const FLY_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"])
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.target !== host || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === "Shift") keys.add("Shift")
    if (!FLY_KEYS.has(e.code)) return
    e.preventDefault()
    keys.add(e.code)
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
    fly = null
  })
  controls.addEventListener("change", () => wake())

  /* ── цикл ── */
  let playing = true
  let reduced = false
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
    camera.updateProjectionMatrix()
  }

  function sizeReflection() {
    const pr = renderer.getPixelRatio()
    const div = level >= 3 ? 2 : 3
    reflector.getRenderTarget().setSize(Math.max(1, Math.round((size.w * pr) / div)), Math.max(1, Math.round((size.h * pr) / div)))
  }
  function budget(ms: number) {
    ema += (ms - ema) * 0.1
    host.dataset.ms = ema.toFixed(1)
    if (!hq || level === 0) return
    slow = ema > 18 ? slow + ms : 0
    if (slow < 1500) return
    slow = 0
    level--
    if (level === 2) {
      ao.setQualityMode("Performance")
      sizeReflection()
    }
    if (level === 0) {
      hq = false
      applyQuality()
    }
    host.dataset.level = String(level)
  }

  /*
   * Самопроверка первых кадров: если кадр почти белый (так ломаются некоторые мобильные видеокарты на постобработке,
   * HDR-освещении или тенях), по очереди отключаем это — постобработку, HDR, тени — и проверяем снова.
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
    } else if (renderer.shadowMap.enabled) {
      renderer.shadowMap.enabled = false
      scene.traverse((o) => {
        const m = (o as THREE.Mesh).material as THREE.Material | undefined
        if (m) m.needsUpdate = true
      })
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
    resize()
    const live = playing && !reduced
    if (live) {
      t += dt
      shop.animate(t)
      dynamics.updateMatrixWorld(true)
      stepSparks(dt)
      moving.sync()
    }
    if (fly) {
      fly.k = approach(fly.k, 1.02, dt, 2.6)
      const e = clamp(fly.k)
      camera.position.lerpVectors(fly.from, fly.to, e)
      controls.target.lerpVectors(fly.tFrom, fly.tTo, e)
      if (fly.k >= 1) fly = null
    }
    const flying = flyKeys(dt)
    clampTarget()
    const moved = controls.update()
    envelopeFor(camera.position)
    if (live) {
      // пыль медленно плывёт и поднимается
      dust.position.set(Math.sin(t * 0.05) * 0.6, (t * 0.08) % 1.2 - 0.6, Math.cos(t * 0.04) * 0.6)
    }
    if (raf && spent > 0 && spent < 200) budget(spent)
    if (hq && level >= 2) {
      // отражение: пол и пыль в нём не нужны
      floor.mesh.visible = false
      dust.visible = false
      reflector.onBeforeRender(renderer, scene, camera, undefined as never, undefined as never, undefined as never)
      floor.mesh.visible = true
      envelopeFor(camera.position)
      floor.reflect(reflector.getRenderTarget().texture, reflMatrix, 1)
    } else floor.reflect(null, null, 0)
    if (hq) composer.render(dt)
    else renderer.render(scene, camera)
    if (sane < SANE_FRAMES) checkFrame()
    placeLabels(size.w, size.h)
    // вызовы отрисовки за весь кадр: отражение, сцена и проходы постобработки
    host.dataset.calls = String(renderer.info.render.calls)
    renderer.info.reset()
    raf = visible && (live || fly || moved || flying) ? requestAnimationFrame(frame) : 0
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
  wake()

  /* колесо — только в фокусе: иначе листает страницу */
  const onWheel = (e: WheelEvent) => {
    if (!controls.enableZoom) return
    e.preventDefault()
  }
  canvas.addEventListener("wheel", onWheel, { passive: false })

  return {
    view(id) {
      const v = BODY_VIEWS.find((x) => x.id === id)
      if (!v) return
      const to = new THREE.Vector3(...v.position)
      const tTo = new THREE.Vector3(...v.target)
      if (reduced) {
        camera.position.copy(to)
        controls.target.copy(tTo)
        fly = null
      } else fly = { from: camera.position.clone(), to, tFrom: controls.target.clone(), tTo, k: 0 }
      wake()
    },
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
    wheelZoom(on) {
      controls.enableZoom = on
    },
    reducedMotion(on) {
      reduced = on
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
      sparkGeo.dispose()
      sparkMat.dispose()
      composer.dispose()
      reflector.dispose()
      frontParts.dispose()
      roofParts.dispose()
      shaftGeo.dispose()
      shaftMat.dispose()
      shaftMap.dispose()
      dustGeo.dispose()
      dustMat.dispose()
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
      canvas.remove()
      labelLayer.remove()
    },
  }
}
