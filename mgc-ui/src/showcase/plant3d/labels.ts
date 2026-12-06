/*
 * HTML-метки поверх холста: «Простой · 12 мин», «OEE 78 %», «Пересечение потоков».
 * Метка привязана к точке сцены и каждый кадр ставится туда, куда эта точка проецируется.
 * Текст меняется, только если стал другим: DOM не трогаем зря.
 */
import * as THREE from "three"

const PILL =
  "absolute top-0 left-0 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-popover/95 px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-md ring-1 ring-foreground/10"

export type Label = {
  /** Текст и цвет точки (класс Tailwind, например bg-destructive); точка не нужна — dot не передавать. */
  set: (text: string, dot?: string) => void
  show: (on: boolean) => void
}

export function createLabelLayer(host: HTMLElement, camera: THREE.Camera) {
  const layer = document.createElement("div")
  layer.className = "pointer-events-none absolute inset-0 overflow-hidden"
  layer.setAttribute("aria-hidden", "true")
  layer.hidden = true
  host.append(layer)
  const items: { el: HTMLElement; dot: HTMLElement; text: Text; at: THREE.Vector3; on: boolean }[] = []
  const p = new THREE.Vector3()

  return {
    add(at: THREE.Vector3): Label {
      const el = document.createElement("div")
      el.className = PILL
      const dot = document.createElement("span")
      const text = document.createTextNode("")
      el.append(dot, text)
      layer.append(el)
      const item = { el, dot, text, at, on: true }
      items.push(item)
      return {
        set(value, dotClass) {
          if (text.data !== value) text.data = value
          const cls = dotClass ? `size-2 shrink-0 rounded-full ${dotClass}` : "hidden"
          if (dot.className !== cls) dot.className = cls
        },
        show(on) {
          item.on = on
          el.hidden = !on
        },
      }
    },
    /** Слой целиком: виден ли и насколько (плавное появление режима). */
    fade(k: number) {
      layer.hidden = k <= 0
      layer.style.opacity = String(k)
    },
    /** Поставить метки за камерой. */
    place() {
      if (layer.hidden) return
      const w = host.clientWidth
      const h = host.clientHeight
      for (const { el, at, on } of items) {
        if (!on) continue
        p.copy(at).project(camera)
        const off = p.z > 1 || Math.abs(p.x) > 1.05 || Math.abs(p.y) > 1.05
        el.style.visibility = off ? "hidden" : ""
        if (!off) el.style.transform = `translate(${((p.x + 1) / 2) * w}px, ${((1 - p.y) / 2) * h}px) translate(-50%, -100%)`
      }
    },
    dispose() {
      layer.remove()
    },
  }
}

export type LabelLayer = ReturnType<typeof createLabelLayer>
