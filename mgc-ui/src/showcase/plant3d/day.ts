/*
 * «Сутки за 20 секунд»: свет цеха как чистая функция часа (skill threejs-impl-lighting — солнце как
 * DirectionalLight, небо и отражённый свет — HemisphereLight). Солнце встаёт на востоке, проходит над цехом и
 * садится на западе; у горизонта свет тёплый и тени длинные, ночью — луна, светильники и фары погрузчиков.
 * Без three: модуль отдаёт числа, сцена переносит их в свет, фон и туман.
 */

/** Длительность суток в режиме «Сутки», секунды; с какого часа начинаем (до рассвета — темно). */
export const DAY_SECONDS = 20
export const DAY_FROM = 4

export type DayLight = {
  /** 0 — день, 1 — ночь (как переключатель «Ночь»: светильники, фары, пол). */
  night: number
  /** Направление на солнце (или луну), единичный вектор: x — восток, y — вверх, z — юг. */
  sun: [number, number, number]
  /** Цвет солнца, линейный RGB 0…1, и его сила. */
  sunColor: [number, number, number]
  sunIntensity: number
  hemiIntensity: number
  /** Цвет фона и тумана, sRGB 0…1. */
  sky: [number, number, number]
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k) as [number, number, number]

const NOON = [1, 0.95, 0.88]
const LOW = [1, 0.55, 0.3]
const MOON = [0.72, 0.78, 1]
const SKY_DAY = [0.071, 0.071, 0.09] // как фон сцены #121217
const SKY_DUSK = [0.2, 0.1, 0.11]
const SKY_NIGHT = [0.03, 0.035, 0.055]

/** Свет на час суток (0…24, дробный). */
export function dayLight(hour: number): DayLight {
  const h = ((hour % 24) + 24) % 24
  const arc = Math.PI * ((h - 6) / 12) // 0 — восход, π/2 — полдень, π — закат
  const elev = Math.sin(arc) // > 0 — солнце над горизонтом
  const lit = smooth(-0.12, 0.3, elev)
  const warm = lit * (1 - smooth(0.08, 0.55, elev))
  const dusk = Math.max(0, 1 - Math.abs(elev) / 0.3) // сумерки у горизонта с обеих сторон
  const night = 1 - lit

  // солнце: днём — по дуге с востока на запад; ночью — луна высоко на юге
  const up = Math.max(0.16, elev) * 1.25
  const day = [Math.cos(arc), up, 0.45]
  const moon = [-0.35, 1.1, 0.6]
  const v = mix(day, moon, smooth(0.15, 0.9, night))
  const len = Math.hypot(...v)
  return {
    night,
    sun: [v[0] / len, v[1] / len, v[2] / len],
    sunColor: mix(mix(NOON, LOW, warm), MOON, night),
    sunIntensity: 0.6 + 2.0 * lit * (1 - 0.25 * warm),
    hemiIntensity: 0.45 + 0.95 * lit,
    sky: mix(mix(SKY_NIGHT, SKY_DAY, lit), SKY_DUSK, dusk * 0.85),
  }
}

/** Час суток для прогресса режима «Сутки» (0…1). */
export const dayHour = (progress: number) => (DAY_FROM + 24 * progress) % 24

/** «06:40». */
export function hourLabel(hour: number) {
  const m = Math.floor(hour * 60) % (24 * 60)
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`
}
