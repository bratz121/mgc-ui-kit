import { cn } from "cn"

import { formatNumber, meterParts, type MeterSegment } from "./logic"

import { layout } from "@/recipes/layout"
import { meterGroup } from "@/recipes/meter-group"

export type { MeterSegment } from "./logic"

/*
 * Из чего складывается целое: потери времени, причины брака. Одна полоса и список с числами и долями —
 * смысл понятен без цвета. Спецификация: docs/03-components.md → MeterGroup.
 */
export function MeterGroup({
  segments,
  total,
  unit,
  label,
  className,
}: {
  /** До 5 частей; остальное соберите в «Прочее». */
  segments: MeterSegment[]
  /** Целое, если части его не заполняют: 480 минут смены. Без него — сумма частей. */
  total?: number
  unit?: string
  /** Доступное имя: «Потери смены». */
  label: string
  className?: string
}) {
  const parts = meterParts(segments, total)
  return (
    <div data-slot="meter-group" role="group" aria-label={label} className={cn(layout.stack, className)}>
      <div aria-hidden className={meterGroup.bar}>
        {parts.map((p) => p.share > 0 && <span key={p.id} className="h-full min-w-1" style={{ width: `${p.share}%`, background: p.color }} />)}
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {parts.map((p) => (
          <li key={p.id} className="flex min-w-0 items-center gap-2">
            <span aria-hidden className="size-2.5 shrink-0 rounded-sm" style={{ background: p.color }} />
            <span className="min-w-0 break-words">{p.label}</span>
            <span className="font-medium whitespace-nowrap tabular-nums">{formatNumber(p.value)}{unit && ` ${unit}`}</span>
            <span className="text-muted-foreground whitespace-nowrap tabular-nums">{p.percent}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
