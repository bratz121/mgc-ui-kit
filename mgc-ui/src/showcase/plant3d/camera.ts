/*
 * Пилот камеры: всё, что двигает камеру, кроме мыши (её ведёт OrbitControls).
 * - перелёт к ракурсу;
 * - пролёт при открытии — сплайн Катмулла — Рома через участки;
 * - экскурсия — перелёт к участку, медленный облёт, следующий;
 * - свободный полёт клавишами: W/S — туда, куда смотрит камера (и вверх-вниз по взгляду), A/D — вбок, Q/E — вниз и вверх,
 *   Shift — быстрее. Клавиши — по физическому коду (KeyW), поэтому работают в любой раскладке.
 * Пролёт и экскурсия прерываются при любом действии пользователя: мышь, колесо, клавиши, кнопки ракурсов.
 */
import * as THREE from "three"
import type { OrbitControls } from "three/addons/controls/OrbitControls.js"

import { PLANT_TOUR } from "./data"
import { clamp, inOutSine } from "./util"

type Vec = readonly [number, number, number]
export type Pose = { position: Vec; target: Vec }

/** Камера едет сама: пролёт при открытии или экскурсия по участкам. */
/** Камера едет сама: пролёт, экскурсия или сюжет (story.ts) — у последних двух карточка шага. */
export type PlantAuto = { kind: "intro" } | { kind: "tour" | "story"; title: string; text: string; step: number; total: number }

export type CameraPilot = {
  /** Шаг за кадр (time — секунды, dt — с прошлого кадра). true — камера ещё в движении, нужен следующий кадр. */
  update: (time: number, dt: number) => boolean
  /** Перелететь к ракурсу (прерывает пролёт и экскурсию). */
  flyTo: (pose: Pose, instant?: boolean) => void
  /** Пролёт от дальней точки к pose. */
  intro: (to: Pose) => void
  tour: (on: boolean) => void
  /** Пользователь взял камеру: перелёт, пролёт и экскурсия останавливаются. */
  stop: () => void
  dispose: () => void
}

const FLY = 1.2
const TOUR_FLY = 2.4
const INTRO = 9
const ORBIT = 6
const UP = new THREE.Vector3(0, 1, 0)
const MIN_Y = 12
const KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE", "ShiftLeft", "ShiftRight"])

export function createCameraPilot({
  camera,
  controls,
  host,
  reduced,
  onAuto,
  wake,
}: {
  camera: THREE.PerspectiveCamera
  controls: OrbitControls
  /** На нём слушаются клавиши полёта (фокусируемый элемент сцены). */
  host: HTMLElement
  /** «Уменьшение движения»: перелёты мгновенные, без облёта. */
  reduced: () => boolean
  onAuto?: (auto: PlantAuto | null) => void
  /** Нужен кадр (нажали клавишу полёта). */
  wake: () => void
}): CameraPilot {
  const fly = { from: new THREE.Vector3(), fromT: new THREE.Vector3(), to: new THREE.Vector3(), toT: new THREE.Vector3(), at: -Infinity, dur: FLY }
  type Auto =
    | { kind: "intro"; at: number; P: THREE.CatmullRomCurve3; T: THREE.CatmullRomCurve3 }
    | { kind: "tour"; i: number; orbitAt: number; off: THREE.Vector3 }
  let auto: Auto | null = null
  const now = () => performance.now() / 1000

  function startFly({ position, target }: Pose, instant: boolean, dur = FLY) {
    fly.from.copy(camera.position)
    fly.fromT.copy(controls.target)
    fly.to.set(...position)
    fly.toT.set(...target)
    fly.dur = dur
    fly.at = now()
    if (instant || reduced()) {
      camera.position.copy(fly.to)
      controls.target.copy(fly.toT)
      fly.at = -Infinity
    }
  }
  function stop() {
    fly.at = -Infinity
    if (!auto) return
    auto = null
    onAuto?.(null)
  }
  function tourStop(i: number) {
    const s = PLANT_TOUR[i % PLANT_TOUR.length]
    startFly(s, false, TOUR_FLY)
    auto = { kind: "tour", i, orbitAt: -1, off: new THREE.Vector3() }
    onAuto?.({ kind: "tour", title: s.title, text: s.text, step: (i % PLANT_TOUR.length) + 1, total: PLANT_TOUR.length })
  }

  /* ── клавиши ── */
  const keys = new Set<string>()
  const onKeyDown = (e: KeyboardEvent) => {
    if (!KEYS.has(e.code) || e.ctrlKey || e.metaKey || e.altKey) return
    keys.add(e.code)
    if (e.code.startsWith("Shift")) return
    e.preventDefault()
    stop()
    wake()
  }
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code)
  const onBlur = () => keys.clear()
  host.addEventListener("keydown", onKeyDown)
  host.addEventListener("keyup", onKeyUp)
  host.addEventListener("blur", onBlur)
  controls.addEventListener("start", stop)

  const look = new THREE.Vector3()
  const right = new THREE.Vector3()
  const move = new THREE.Vector3()
  const axis = (plus: string, minus: string) => (keys.has(plus) ? 1 : 0) - (keys.has(minus) ? 1 : 0)
  /** Свободный полёт: камера и точка, вокруг которой она вращается, сдвигаются вместе. */
  function walk(dt: number) {
    const forward = axis("KeyW", "KeyS")
    const strafe = axis("KeyD", "KeyA")
    const lift = axis("KeyE", "KeyQ")
    if (!forward && !strafe && !lift) return false
    // скорость растёт с расстоянием до цели: вблизи — аккуратно, сверху — через весь цех за пару секунд
    const fast = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 2.6 : 1
    const v = clamp(camera.position.distanceTo(controls.target) * 0.7, 70, 700) * fast * dt
    look.subVectors(controls.target, camera.position).normalize()
    right.crossVectors(look, UP).normalize()
    move.set(0, 0, 0).addScaledVector(look, forward * v).addScaledVector(right, strafe * v)
    move.y += lift * v * 0.6
    // не под пол: ниже MIN_Y камера скользит по горизонтали
    if (camera.position.y + move.y < MIN_Y) move.y = MIN_Y - camera.position.y
    camera.position.add(move)
    controls.target.add(move)
    if (controls.target.y < 0) controls.target.y = 0
    return true
  }

  return {
    update(time, dt) {
      let busy = walk(dt)
      if (auto?.kind === "intro") {
        const k = (time - auto.at) / INTRO
        if (k >= 1) {
          camera.position.copy(auto.P.points.at(-1)!)
          controls.target.copy(auto.T.points.at(-1)!)
          stop()
        } else {
          const e = inOutSine(k)
          auto.P.getPointAt(e, camera.position)
          auto.T.getPointAt(e, controls.target)
        }
        return true
      }
      const k = (time - fly.at) / fly.dur
      if (k >= 0 && k <= 1) {
        const e = inOutSine(k)
        camera.position.lerpVectors(fly.from, fly.to, e)
        controls.target.lerpVectors(fly.fromT, fly.toT, e)
        return true
      }
      if (k > 1 && fly.at > -Infinity) {
        camera.position.copy(fly.to)
        controls.target.copy(fly.toT)
        fly.at = -Infinity
      }
      if (auto?.kind === "tour") {
        // долетели — медленный облёт участка, потом следующий
        if (auto.orbitAt < 0) {
          auto.orbitAt = time
          auto.off.subVectors(camera.position, controls.target)
        }
        const o = (time - auto.orbitAt) / ORBIT
        if (o >= 1) tourStop(auto.i + 1)
        else if (!reduced()) camera.position.copy(controls.target).add(move.copy(auto.off).applyAxisAngle(UP, 0.45 * inOutSine(o)))
        busy = true
      }
      return busy
    },
    flyTo(pose, instant = false) {
      stop()
      startFly(pose, instant)
    },
    intro(to) {
      // издалека — к сварочной линии — над платформой смесителей — к общему виду
      const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
      auto = {
        kind: "intro",
        at: now(),
        P: new THREE.CatmullRomCurve3([v(1500, 1500, 1700), v(700, 520, 1000), v(-120, 150, 560), v(-420, 190, 60), v(-300, 520, 500), v(...to.position)]),
        T: new THREE.CatmullRomCurve3([v(0, 0, 0), v(0, 0, 330), v(140, 10, 260), v(-190, 10, -250), v(-60, 0, -60), v(...to.target)]),
      }
      auto.P.getPointAt(0, camera.position)
      auto.T.getPointAt(0, controls.target)
      onAuto?.({ kind: "intro" })
    },
    tour(on) {
      if (on) return tourStop(0)
      // «Пропустить» пролёт — коротким перелётом к его концу, а не оставить камеру посреди пути
      const end = auto?.kind === "intro" ? { position: auto.P.points.at(-1)!.toArray(), target: auto.T.points.at(-1)!.toArray() } : null
      stop()
      if (end) startFly(end, false)
    },
    stop,
    dispose() {
      host.removeEventListener("keydown", onKeyDown)
      host.removeEventListener("keyup", onKeyUp)
      host.removeEventListener("blur", onBlur)
      controls.removeEventListener("start", stop)
    },
  }
}
