import { CheckIcon, MinusIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { okNok } from "@/recipes/ok-nok"

/*
 * OkNok — результат проверки точки контроля: ОК (годен) / НОК (не годен) / Н/П (не применимо).
 * Цвет + иконка + слово — смысл не только в цвете. Клавиатура: стрелки внутри группы.
 * Спецификация: docs/03-components.md → OkNok.
 */

export type OkNokValue = "ok" | "nok" | "na" | null

const OPTIONS = [
  { value: "ok" as const, label: "ОК", long: "Годен", icon: CheckIcon, on: "border-success bg-success text-success-foreground" },
  { value: "nok" as const, label: "НОК", long: "Не годен", icon: XIcon, on: "border-warning bg-warning text-warning-foreground" },
  { value: "na" as const, label: "Н/П", long: "Не применимо", icon: MinusIcon, on: "border-foreground/40 bg-muted text-foreground" },
]

export function OkNok({
  value,
  onChange,
  allowNa = false,
  size = "default",
  label,
  disabled,
}: {
  value: OkNokValue
  onChange: (v: OkNokValue) => void
  allowNa?: boolean
  /** lg — терминал в цехе: кнопки 56px. */
  size?: "default" | "lg"
  /** Название точки контроля — для экранного диктора. */
  label: string
  disabled?: boolean
}) {
  const opts = allowNa ? OPTIONS : OPTIONS.slice(0, 2)
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex gap-1.5">
      {opts.map((o, i) => {
        const on = value === o.value
        const Icon = o.icon
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            title={o.long}
            disabled={disabled}
            tabIndex={on || (value === null && i === 0) ? 0 : -1}
            onClick={() => onChange(on ? null : o.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault()
                const next = opts[(i + (e.key === "ArrowRight" ? 1 : opts.length - 1)) % opts.length]
                onChange(next.value)
                ;(e.currentTarget.parentElement?.children[opts.indexOf(next)] as HTMLElement | undefined)?.focus()
              }
            }}
            className={cn(
              okNok.root,
              size === "lg" ? okNok.sizeLg : okNok.sizeSm,
              on ? o.on : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className={size === "lg" ? "size-5" : "size-3.5"} strokeWidth={2.5} />
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
