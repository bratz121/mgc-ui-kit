/*
 * Малеев — пасхалка «Живого цеха»: самый низкий рабочий цеха сидит в «тюрьме» — открытой сверху длинной комнате
 * у северной стены главного цеха — и бегает по ней, пытаясь выбраться: подбегает к стене, прыгает, срывается.
 * Его можно схватить мышью (только его), поднять и бросить куда угодно; там он бегает уже по новому месту.
 * Двигается сам по себе, не по времени смены: это персонаж, а не данные.
 */
import * as THREE from "three"

import type { Figure } from "./life"

/** «Тюрьма»: внутренность открытой сверху комнаты у северной стены главного цеха (стены высотой 40 — x −458/−314, z −492/−438). */
export const JAIL = { x0: -448, x1: -324, z0: -480, z1: -449 }
/** Где бегает, когда его бросили не в тюрьму: квадрат вокруг места падения. */
const ROAM = 46
const RUN = 42
const HOLD_Y = 26
const GRAVITY = 260

type Box = { x0: number; x1: number; z0: number; z1: number }
type Mode = "run" | "climb" | "held" | "fall"

const inJail = (x: number, z: number) => x > JAIL.x0 - 6 && x < JAIL.x1 + 6 && z > JAIL.z0 - 6 && z < JAIL.z1 + 6

export function createMaleev(f: Figure) {
  let box: Box = JAIL
  let mode: Mode = "run"
  let x = (JAIL.x0 + JAIL.x1) / 2
  let z = (JAIL.z0 + JAIL.z1) / 2
  let y = 0
  let vy = 0
  let tx = x
  let tz = z
  let wall = false
  let t = 0
  let phase = 0
  let seed = 7

  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  /** Новая цель: в тюрьме чаще к стене (лезть), на воле — просто куда-то рядом. */
  function nextTarget() {
    const jailed = box === JAIL
    wall = jailed && rand() < 0.55
    tx = box.x0 + rand() * (box.x1 - box.x0)
    tz = box.z0 + rand() * (box.z1 - box.z0)
    if (wall) {
      const side = Math.floor(rand() * 4)
      if (side === 0) tx = box.x0
      else if (side === 1) tx = box.x1
      else if (side === 2) tz = box.z0
      else tz = box.z1
    }
  }
  nextTarget()

  const face = (dx: number, dz: number) => {
    if (Math.hypot(dx, dz) > 0.01) f.g.rotation.y = Math.atan2(-dz, dx)
  }
  const legs = (k: number) => {
    const sw = Math.sin(phase)
    f.legs[0].rotation.z = k * sw
    f.legs[1].rotation.z = -k * sw
  }

  function place() {
    f.g.position.set(x, y, z)
  }

  return {
    group: f.g,
    jailed: () => inJail(x, z),
    held: () => mode === "held",
    /** Схватили: поднимается над полом и болтает ногами. */
    grab() {
      mode = "held"
      y = HOLD_Y
      place()
    },
    /** Тащат: следует за курсором (точка на полу). */
    drag(p: THREE.Vector3) {
      if (mode !== "held") return
      x = p.x
      z = p.z
      place()
    },
    /** Отпустили: падает, на полу выбирает, где бегать. */
    drop() {
      if (mode !== "held") return
      mode = "fall"
      vy = 0
    },
    /** Кадр; false — стоит на месте (уменьшение движения), перерисовывать не нужно. */
    update(dt: number, reduced: boolean) {
      t += dt
      if (mode === "held") {
        phase += dt * 22
        legs(0.9)
        f.arms[0].rotation.z = 2.7 + 0.3 * Math.sin(t * 17)
        f.arms[1].rotation.z = 2.7 + 0.3 * Math.sin(t * 17 + 2)
        f.g.rotation.z = 0.25 * Math.sin(t * 6)
        f.body.position.y = 0
        return true
      }
      if (mode === "fall") {
        vy -= GRAVITY * dt
        y += vy * dt
        if (y <= 0) {
          y = 0
          f.g.rotation.z = 0
          box = inJail(x, z) ? JAIL : { x0: x - ROAM, x1: x + ROAM, z0: z - ROAM, z1: z + ROAM }
          mode = "run"
          nextTarget()
        }
        place()
        return true
      }
      if (reduced) return false
      if (mode === "climb") {
        // прыжки на стену: три попытки, руки вверх, потом срывается и бежит дальше
        const k = t / 0.55
        y = 9 * Math.abs(Math.sin(Math.PI * k))
        f.arms[0].rotation.z = 2.8
        f.arms[1].rotation.z = 2.6 + 0.4 * Math.sin(t * 20)
        f.body.position.y = 0
        legs(0.35)
        if (t > 1.65) {
          y = 0
          mode = "run"
          nextTarget()
        }
        place()
        return true
      }
      // бежит к цели, суетливо
      const dx = tx - x
      const dz = tz - z
      const d = Math.hypot(dx, dz)
      const step = RUN * dt
      if (d <= step) {
        x = tx
        z = tz
        if (wall) {
          // лицом к стене, которую берёт штурмом
          face(tx === box.x0 ? -1 : tx === box.x1 ? 1 : 0, tz === box.z0 ? -1 : tz === box.z1 ? 1 : 0)
          mode = "climb"
          t = 0
        } else nextTarget()
      } else {
        x += (dx / d) * step
        z += (dz / d) * step
        face(dx, dz)
      }
      phase += step / 3.5
      legs(0.7)
      f.arms[0].rotation.z = -0.7 * Math.sin(phase)
      f.arms[1].rotation.z = 0.7 * Math.sin(phase)
      f.upper.rotation.z = -0.22
      f.body.position.y = 0.6 * Math.abs(Math.cos(phase))
      y = 0
      place()
      return true
    },
  }
}

export type Maleev = ReturnType<typeof createMaleev>
