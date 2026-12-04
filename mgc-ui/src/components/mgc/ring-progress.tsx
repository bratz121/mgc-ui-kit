/*
 * Круговой прогресс: выполнение плана смены, OEE, заполненность. Образец — RingProgress (Mantine), progress-circle (Chakra).
 * Цвет по умолчанию — «где я» (--module-accent, у платформы графитовый); success / warning — по смыслу, красного нет.
 * target — метка плана на окружности. Внутри — значение или свой label.
 * Спецификация: docs/03-components.md → RingProgress.
 */
import * as React from "react"

import { cn } from "@/lib/utils"

import { ringProgress } from "@/recipes/ring-progress"

const TONE = {
  default: "stroke-module-accent",
  success: "stroke-success",
  warning: "stroke-warning",
} as const

export type RingProgressProps = {
  /** Текущее значение. */
  value: number
  max?: number
  /** Диаметр в пикселях. */
  size?: number
  /** Толщина кольца в пикселях. */
  thickness?: number
  tone?: keyof typeof TONE
  /** План: метка на окружности. */
  target?: number
  /** Содержимое центра вместо процента. */
  label?: React.ReactNode
  /** Подпись под значением в центре: «план 1 800». */
  sublabel?: React.ReactNode
  /** Доступное имя: «Выполнение плана смены». */
  "aria-label": string
  className?: string
}

export function RingProgress({ value, max = 100, size = 112, thickness = 10, tone = "default", target, label, sublabel, className, ...props }: RingProgressProps) {
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0
  const percent = Math.round(ratio * 100)
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  const targetRatio = target === undefined || max <= 0 ? undefined : Math.min(1, Math.max(0, target / max))
  // метка плана: короткий радиальный штрих поверх кольца, угол от 12 часов по часовой
  const angle = targetRatio === undefined ? 0 : targetRatio * 2 * Math.PI - Math.PI / 2
  const inner = r - thickness / 2 - 2
  const outer = r + thickness / 2 + 2
  const mid = size / 2
  return (
    <div
      data-slot="ring-progress"
      role="progressbar"
      aria-label={props["aria-label"]}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={`${percent}%${target !== undefined ? `, план ${Math.round((targetRatio ?? 0) * 100)}%` : ""}`}
      className={cn(ringProgress.root, className)}
      style={{ width: size, height: size }}
    >
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={mid} cy={mid} r={r} fill="none" strokeWidth={thickness} className="stroke-foreground/10" />
        <circle
          cx={mid}
          cy={mid}
          r={r}
          fill="none"
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          className={cn("transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none", TONE[tone], ratio === 0 && "opacity-0")}
        />
      </svg>
      {targetRatio !== undefined && (
        <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0">
          <line
            x1={mid + inner * Math.cos(angle)}
            y1={mid + inner * Math.sin(angle)}
            x2={mid + outer * Math.cos(angle)}
            y2={mid + outer * Math.sin(angle)}
            strokeWidth={2.5}
            strokeLinecap="round"
            className="stroke-foreground"
          />
        </svg>
      )}
      <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
        {label ?? <span className="text-xl font-semibold tabular-nums" style={{ fontSize: Math.max(12, size * 0.2) }}>{percent}%</span>}
        {sublabel && <span className="mt-0.5 max-w-[80%] text-xs text-muted-foreground">{sublabel}</span>}
      </div>
    </div>
  )
}
