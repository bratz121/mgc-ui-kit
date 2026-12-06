/*
 * Сборка цеха при открытии — первые 4 секунды, пока камера издалека начинает пролёт:
 *   0,0–1,7 с  луч-сканер расходится от центра плана, за ним проявляется пол с инженерной сеткой;
 *   0,9–2,1 с  стены и крыши поднимаются из пола (с лёгким перелётом и возвратом);
 *   1,5–3,5 с  станки, кран и оборудование крыш падают сверху волной от центра и садятся с отскоком;
 *   3,3 с      появляются люди и техника, сетка гаснет.
 * Ничего нового не строится: двигаются те же объекты-скелеты, что рисует instancer.ts, и одна uniform пола.
 */
import * as THREE from "three"

import { clamp } from "./util"

const SCAN = 1.7
/** Дальше всего от центра плана — угол цеха; до него и идёт фронт сканера. */
const SCAN_RADIUS = 1150
const RISE_AT = 0.9
const RISE = 1.2
const DROP_AT = 1.5
const DROP_SPREAD = 1.3
const DROP = 0.75
const DROP_HEIGHT = 320
const LIFE_AT = 3.3
const DONE = 3.9

const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const outBack = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2)
function outBounce(x: number) {
  const n = 7.5625
  const d = 2.75
  if (x < 1 / d) return n * x * x
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375
  return n * (x -= 2.625 / d) * x + 0.984375
}

export type BuildUp = {
  /** Идёт ли сборка: пока да, кадры нужны каждый раз, а станки надо перекладывать в экземпляры. */
  readonly active: boolean
  /** Шаг; true — сборка ещё идёт. По окончании вызывает onDone один раз. */
  update: (dt: number) => boolean
  /** Досрочно — всё на места (пользователь взял управление или ушёл со страницы). */
  finish: () => void
}

export function createBuildUp({
  build,
  drops,
  life,
  onDone,
}: {
  /** uniform сборки пола (ground.ts). */
  build: { value: THREE.Vector3 }
  /** Что падает сверху: группы станков, подвижных частей, крана и оборудования крыш. */
  drops: THREE.Object3D[]
  /** Люди и техника: появляются в конце. */
  life: THREE.Object3D
  onDone: () => void
}): BuildUp {
  const items = drops.map((o) => ({ o, y: o.position.y, at: DROP_AT + (DROP_SPREAD * Math.min(1, Math.hypot(o.position.x, o.position.z) / 700)) }))
  let t = 0
  let active = true

  function apply() {
    const scan = SCAN_RADIUS * inOut(clamp(t / SCAN))
    const rise = Math.max(0.001, outBack(clamp((t - RISE_AT) / RISE)))
    const glow = 1 - clamp((t - LIFE_AT) / (DONE - LIFE_AT))
    build.value.set(active ? scan : 1e5, active ? rise : 1, active ? glow : 0)
    for (const it of items) {
      const k = clamp((t - it.at) / DROP)
      it.o.visible = !active || k > 0
      it.o.position.y = it.y + (active ? DROP_HEIGHT * (1 - outBounce(k)) : 0)
    }
    life.visible = !active || t >= LIFE_AT
  }
  apply()

  return {
    get active() {
      return active
    },
    update(dt) {
      if (!active) return false
      t += dt
      if (t >= DONE) {
        active = false
        apply()
        onDone()
        return false
      }
      apply()
      return true
    },
    finish() {
      if (!active) return
      active = false
      apply()
      onDone()
    },
  }
}
