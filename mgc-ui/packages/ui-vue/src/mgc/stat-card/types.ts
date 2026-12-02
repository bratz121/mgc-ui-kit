export type StatCardTone = "none" | "steel" | "rose" | "olive" | "slate" | "ochre" | "brand"

export type StatCardChart =
  | { type: "bars"; data: number[]; labels?: string[] }
  | { type: "area"; data: number[]; labels?: string[] }
  | { type: "meter"; value: number; max?: number; target?: number }

export const fmt = (n: number) => n.toLocaleString("ru-RU", { maximumFractionDigits: 1 })
