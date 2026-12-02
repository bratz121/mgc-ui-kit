import { inject, type Component, type ComputedRef, type InjectionKey } from "vue"

/** Серии графика: подпись, значок и цвет (или пара цветов для тем). Цвет доступен как var(--color-<ключ>). */
export type ChartConfig = Record<
  string,
  { label?: string; icon?: Component } & ({ color?: string; theme?: never } | { color?: never; theme: { light: string; dark: string } })
>

export const CHART_KEY: InjectionKey<ComputedRef<ChartConfig>> = Symbol("mgc-chart")

export function useChart() {
  const config = inject(CHART_KEY, null)
  if (!config) throw new Error("Подсказка и легенда графика должны быть внутри ChartContainer")
  return config
}

/* eslint-disable-next-line @typescript-eslint/no-explicit-any -- строка подсказки: тип зависит от вида графика */
export type ChartPayloadItem = Record<string, any>

/** Настройка серии по записи подсказки или легенды (как в React-ките). */
export function configOf(config: ChartConfig, item: ChartPayloadItem, key: string) {
  const row = item.payload && typeof item.payload === "object" ? (item.payload as Record<string, unknown>) : undefined
  const name = typeof item[key] === "string" ? (item[key] as string) : typeof row?.[key] === "string" ? (row[key] as string) : key
  return name in config ? config[name] : config[key]
}
