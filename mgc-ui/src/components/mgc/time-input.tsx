import * as React from "react"
import { ClockIcon } from "lucide-react"
import { cn } from "cn"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { cleanTime, finishedTime, normalizeTime, stepTime, TIME_ERROR } from "./logic"

import { layout } from "@/recipes/layout"

/*
 * Ввод времени «ЧЧ:ММ», 24 часа. «805» и «8:05» превращаются в «08:05» после выхода из поля.
 * Пока ввод не закончен, значение пустое. ↑ ↓ — шаг step минут. Системного type="time" нет.
 * Спецификация: docs/03-components.md → TimeInput.
 */
export function TimeInput({
  value,
  onChange,
  step = 5,
  className,
  "aria-invalid": ariaInvalid,
  "aria-describedby": describedBy,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "onChange" | "step" | "type"> & {
  /** «ЧЧ:ММ» или пустая строка. */
  value: string
  onChange: (value: string) => void
  /** Шаг стрелок, минут. */
  step?: number
}) {
  const errorId = React.useId()
  const [draft, setDraft] = React.useState<string | null>(null)
  const [invalid, setInvalid] = React.useState(false)
  return (
    <div data-slot="time-input" className={cn(layout.field, className)}>
      <InputGroup>
        <InputGroupAddon><ClockIcon aria-hidden /></InputGroupAddon>
        <InputGroupInput
          placeholder="ЧЧ:ММ"
          {...props}
          inputMode="numeric"
          autoComplete="off"
          value={draft ?? value}
          aria-invalid={ariaInvalid || invalid || undefined}
          aria-describedby={[describedBy, invalid && errorId].filter(Boolean).join(" ") || undefined}
          className="min-w-0 tabular-nums"
          onChange={(e) => {
            const text = cleanTime(e.target.value)
            setDraft(text)
            setInvalid(false)
            onChange(finishedTime(text))
          }}
          onBlur={(e) => {
            if (draft !== null) {
              const next = normalizeTime(draft)
              setInvalid(next === null)
              if (next !== null) {
                setDraft(null)
                onChange(next)
              }
            }
            props.onBlur?.(e)
          }}
          onKeyDown={(e) => {
            props.onKeyDown?.(e)
            if (e.defaultPrevented || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return
            e.preventDefault()
            setDraft(null)
            setInvalid(false)
            onChange(stepTime(draft ?? value, e.key === "ArrowUp" ? step : -step))
          }}
        />
      </InputGroup>
      {invalid && <p id={errorId} role="alert" className="text-sm text-warning">{TIME_ERROR}</p>}
    </div>
  )
}
