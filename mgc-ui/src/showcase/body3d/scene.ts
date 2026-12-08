/*
 * 3D-цех «Системы кузова» — процедурная сцена без внешних моделей:
 *   floor.ts — пол с разметкой (холст); kit.ts — общие формы, материалы, текстуры; shop.ts — зал, линии, роботы, кузова, люди.
 * Производительность (threejs-performance):
 * - тысячи деталей из четырёх форм сводятся instancer.ts в несколько десятков вызовов отрисовки;
 * - тени неподвижного цеха считаются один раз; подвижное (роботы, кузова, люди) теней не перерисовывает;
 * - цикл стоит, пока сцену не видно; на паузе кадр рисуется только при движении камеры;
 * - программный WebGL — без теней, меньше пикселей.
 * Качество «как на рендере» (postprocessing + n8ao): затенение в углах и щелях (AO в половинном разрешении),
 * мягкое свечение ламп и искр, тон-маппинг AgX, виньетка, SMAA. Выключается переключателем «Высокое качество».
 */
import * as THREE from "three"
import { N8AOPostPass } from "n8ao"
import { BloomEffect, EffectComposer, EffectPass, RenderPass, SMAAEffect, SMAAPreset, ToneMappingEffect, ToneMappingMode, VignetteEffect } from "postprocessing"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"

import { createInstancer } from "@/showcase/plant3d/instancer"
import { approach, clamp } from "@/showcase/plant3d/util"

import { createFloor, HALL } from "./floor"
import { createKit } from "./kit"
import { buildShop } from "./shop"

export type BodyView = { id: string; title: string; position: [number, number, number]; target: [number, number, number] }

export const BODY_VIEWS: BodyView[] = [
  { id: "overview", title: "Общий вид", position: [0, 62, 66], target: [0, 0, -4] },
  { id: "top", title: "Сверху", position: [0, 118, 0.1], target: [0, 0, -1] },
  { id: "line1", title: "Линия 1", position: [-24, 16, 22], target: [-38, 1, -4] },
  { id: "line2", title: "Линия 2", position: [8, 12, 18], target: [-6, 1, -4] },
  { id: "line3", title: "Линия 3", position: [36, 11, 4], target: [22, 1, -12] },
  { id: "cells", title: "Ячейки", position: [32, 13, 12], target: [47, 1, -8] },
]

export type BodyShop = {
  view: (id: string) => void
  play: (on: boolean) => void
  labels: (on: boolean) => void
  /** Постобработка: AO, свечение, SMAA. false — простой рендер для слабых машин. */
  quality: (on: boolean) => void
  wheelZoom: (on: boolean) => void
  reducedMotion: (on: boolean) => void
  dispose: () => void
}

const BG = "#16181c"
const SPARKS = 36

function softwareGL() {
  const c = document.createElement("canvas")
  const gl = c.getContext("webgl2") ?? c.getContext("webgl")
  if (!gl) throw new Error("WebGL недоступен")
  const info = gl.getExtension("WEBGL_debug_renderer_info")
  const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ""
  gl.getExtension("WEBGL_lose_context")?.loseContext()
  return /swiftshader|llvmpipe|software|basic render/i.test(name)
}

export function createBodyShop({ host }: { host: HTMLElement }): BodyShop {
  const lite = softwareGL()
  // сглаживание делает SMAA в постобработке: у холста MSAA не нужен
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" })
  renderer.setPixelRatio(lite ? 0.6 : Math.min(window.devicePixelRatio, 1.25))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = !lite
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  const canvas = renderer.domElement
  canvas.className = "absolute inset-0 size-full"
  canvas.setAttribute("aria-hidden", "true")
  canvas.dataset.quality = lite ? "lite" : "full"
  host.prepend(canvas)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BG)
  scene.fog = new THREE.Fog(BG, 180, 320)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = env
  scene.environmentIntensity = 0.45

  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.3, 600)
  const composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, stencilBuffer: true, depthBuffer: true })
  composer.addPass(new RenderPass(scene, camera))
  const ao = new N8AOPostPass(scene, camera, 512, 512)
  Object.assign(ao.configuration, { aoRadius: 1.6, distanceFalloff: 0.8, intensity: 3.2, halfRes: true, transparencyAware: false })
  ao.setQualityMode("Medium")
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
  let hq = !lite
  const applyQuality = () => {
    // в цепочке тон-маппинг делает ToneMappingEffect; без неё — сам рендерер
    renderer.toneMapping = hq ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping
  }
  applyQuality()

  const hemi = new THREE.HemisphereLight("#e6edf5", "#3b3a38", 0.75)
  const sun = new THREE.DirectionalLight("#fff5e8", 1.7)
  sun.position.set(-28, 70, 34)
  sun.castShadow = !lite
  sun.shadow.mapSize.setScalar(4096)
  Object.assign(sun.shadow.camera, { left: -72, right: 72, top: 48, bottom: -48, near: 20, far: 170 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.0003
  sun.shadow.normalBias = 0.04
  sun.shadow.radius = 3
  scene.add(hemi, sun, sun.target)

  /* ── цех ── */
  const floor = createFloor(lite)
  scene.add(floor.mesh)
  const kit = createKit()
  const statics = new THREE.Group()
  const dynamics = new THREE.Group()
  const shop = buildShop(kit, statics, dynamics, dynamics)
  statics.updateMatrixWorld(true)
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

  /* ── подписи участков ── */
  const labelLayer = document.createElement("div")
  labelLayer.className = "pointer-events-none absolute inset-0 overflow-hidden"
  labelLayer.setAttribute("aria-hidden", "true")
  host.append(labelLayer)
  const labels = shop.anchors.map((a) => {
    const el = document.createElement("div")
    el.className = "absolute top-0 left-0 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-white shadow-sm backdrop-blur-sm will-change-transform"
    el.textContent = a.name
    labelLayer.append(el)
    return { el, at: a.at }
  })
  let showLabels = true
  const proj = new THREE.Vector3()
  function placeLabels(w: number, h: number) {
    labelLayer.style.display = showLabels ? "" : "none"
    if (!showLabels) return
    for (const l of labels) {
      proj.copy(l.at).project(camera)
      const off = proj.z > 1 || Math.abs(proj.x) > 1.2 || Math.abs(proj.y) > 1.2
      l.el.style.visibility = off ? "hidden" : "visible"
      l.el.style.transform = `translate(${((proj.x + 1) / 2) * w}px, ${((1 - proj.y) / 2) * h}px) translate(-50%, -100%)`
    }
  }

  /* ── камера ── */
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.maxPolarAngle = Math.PI * 0.47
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
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  function frame(now: number) {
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
    clampTarget()
    const moved = controls.update()
    if (hq) composer.render(dt)
    else renderer.render(scene, camera)
    placeLabels(size.w, size.h)
    raf = visible && (live || fly || moved) ? requestAnimationFrame(frame) : 0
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
    quality(on) {
      hq = on && !lite
      applyQuality()
      wake()
    },
    labels(on) {
      showLabels = on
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
      canvas.removeEventListener("wheel", onWheel)
      controls.dispose()
      still.dispose()
      moving.dispose()
      kit.dispose()
      floor.dispose()
      sparkGeo.dispose()
      sparkMat.dispose()
      composer.dispose()
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
      canvas.remove()
      labelLayer.remove()
    },
  }
}
