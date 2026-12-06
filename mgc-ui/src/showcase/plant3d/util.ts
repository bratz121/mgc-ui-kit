/** Общие мелочи сцены: числа и плавность. */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const inOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2
/** Экспоненциальное приближение к цели — не зависит от частоты кадров. */
export const approach = (x: number, target: number, dt: number, rate: number) => x + (target - x) * (1 - Math.exp(-dt * rate))
export const fract = (x: number) => x - Math.floor(x)
/** Детерминированный «шум» 0…1 от числа — демо-данные и разброс без Math.random. */
export const hash = (n: number) => fract(Math.sin(n * 91.7 + 3.1) * 43758.5453)
