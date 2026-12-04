const NICE = [1, 2, 2.5, 5, 10]

/**
 * Круглые деления оси от min до ближайшего круглого значения ≥ max. count — желаемое число шагов.
 * Общий код для React (chart-kit.tsx) и Vue (packages/ui-vue).
 */
export function niceTicks(max: number, count = 5, min = 0): number[] {
  const span = Math.max(1e-9, max - min)
  const raw = span / count
  const pow = 10 ** Math.floor(Math.log10(raw))
  const step = (NICE.find((n) => n * pow >= raw) ?? 10) * pow
  const start = Math.floor(min / step) * step
  const end = Math.ceil(max / step) * step
  const out: number[] = []
  for (let v = start; v <= end + step / 2; v += step) out.push(Math.round(v * 1e6) / 1e6)
  return out
}
