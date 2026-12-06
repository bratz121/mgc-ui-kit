/*
 * Наведение: кольцо под объектом и подсказка с названием у курсора.
 * Дёшево для слабых ПК (threejs-interaction): луч — не чаще 20 раз в секунду, только мышью (не пальцем и не при
 * перетаскивании), а что под лучом, решает вызывающий (find) — обычно узкий список экземпляров без сетки цеха.
 * Кадр нужен, только когда объект под курсором сменился.
 */
import * as THREE from "three"

export type Hover = { dispose: () => void }

const EVERY = 50

export function createHover({
  canvas,
  host,
  camera,
  scene,
  find,
  describe,
  wake,
}: {
  canvas: HTMLCanvasElement
  host: HTMLElement
  camera: THREE.Camera
  scene: THREE.Scene
  /** Объект под лучом (null — ничего интересного). */
  find: (raycaster: THREE.Raycaster) => THREE.Object3D | null
  /** Подпись и радиус кольца для объекта. */
  describe: (o: THREE.Object3D) => { text: string; size: number }
  wake: () => void
}): Hover {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1, 64),
    // поверх всего: кольцо на полу часто закрыто самим станком
    new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.45, depthWrite: false, depthTest: false, side: THREE.DoubleSide })
  )
  ring.rotation.x = -Math.PI / 2
  ring.visible = false
  ring.renderOrder = 2
  scene.add(ring)

  const tip = document.createElement("div")
  tip.className =
    "pointer-events-none absolute top-0 left-0 z-10 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground shadow-md ring-1 ring-foreground/10"
  tip.setAttribute("aria-hidden", "true")
  tip.hidden = true
  host.append(tip)

  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  let current: THREE.Object3D | null = null
  let at = 0
  let timer = 0
  let last = { x: 0, y: 0 }

  function show(o: THREE.Object3D | null) {
    if (o === current) return
    current = o
    ring.visible = !!o
    canvas.style.cursor = o ? "pointer" : ""
    if (o) {
      const { text, size } = describe(o)
      tip.textContent = text
      ring.scale.setScalar(size)
      ring.position.set(o.position.x, 1.4, o.position.z)
    }
    wake()
  }
  function probe() {
    at = performance.now()
    const r = canvas.getBoundingClientRect()
    ndc.set(((last.x - r.left) / r.width) * 2 - 1, -((last.y - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    show(find(raycaster))
    tip.hidden = !current
    if (current) tip.style.transform = `translate(${last.x - r.left + 14}px, ${last.y - r.top + 16}px)`
  }
  function clear() {
    window.clearTimeout(timer)
    timer = 0
    tip.hidden = true
    show(null)
  }
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch" || e.buttons) return clear()
    last = { x: e.clientX, y: e.clientY }
    const wait = EVERY - (performance.now() - at)
    if (wait <= 0) probe()
    else if (!timer)
      timer = window.setTimeout(() => {
        timer = 0
        probe()
      }, wait)
  }
  canvas.addEventListener("pointermove", onMove)
  canvas.addEventListener("pointerleave", clear)

  return {
    dispose() {
      window.clearTimeout(timer)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", clear)
      ring.removeFromParent()
      ring.geometry.dispose()
      ring.material.dispose()
      tip.remove()
    },
  }
}
