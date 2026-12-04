export type ChartTableColumn<T> = {
  key: keyof T & string
  label: string
  align?: "left" | "right"
  format?: (v: T[keyof T], row: T) => string
}
