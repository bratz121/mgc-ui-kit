import { ref, type Ref } from "vue"

export type LegendItem = { key: string; label: string; color: string; value?: string | number }

/** Видимость серий для InteractiveLegend: скрыть, подсветить, «только эта». */
export function useSeriesVisibility(keys: string[]) {
  const hidden: Ref<Set<string>> = ref(new Set())
  const hover = ref<string | null>(null)
  const toggle = (k: string) => {
    const next = new Set(hidden.value)
    if (!next.delete(k) && next.size < keys.length - 1) next.add(k) // хотя бы одна серия остаётся видимой
    hidden.value = next
  }
  const only = (k: string) => (hidden.value = new Set(keys.filter((x) => x !== k)))
  const reset = () => (hidden.value = new Set())
  const setHover = (k: string | null) => (hover.value = k)
  /** Прозрачность серии с учётом наведения на легенду. */
  const opacity = (k: string) => (hover.value && hover.value !== k ? 0.2 : 1)
  return { hidden, hover, setHover, toggle, only, reset, opacity }
}
