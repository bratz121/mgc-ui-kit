import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "cn"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { cleanNumber, formatNumber, numberDraft, parseNumber, rangeError, stepNumber } from "./logic"

import { layout } from "@/recipes/layout"

/*
 * Ввод числа с кнопками «−» и «+». Принимает запятую и точку, показывает разряды и единицу измерения.
 * Значение вне min…max не подменяется: поле показывает ошибку, а сохранять ли его, решает форма.
 * Колесо мыши значение не меняет. ↑ ↓ — шаг, с Shift — десять шагов.
 * Спецификация: docs/03-components.md → NumberInput.
 */
export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  precision = 0,
  unit,
  size = "default",
  disabled,
  className,
  "aria-invalid": ariaInvalid,
  "aria-describedby": describedBy,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "onChange" | "min" | "max" | "step" | "size" | "type"> & {
  /** null — пусто. */
  value: number | null
  onChange: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  /** Знаков после запятой при вводе; 0 — только целые. */
  precision?: number
  unit?: string
  /** lg — крупные кнопки для терминала и перчаток. */
  size?: "default" | "lg"
}) {
  const errorId = React.useId()
  // черновик — пока поле в фокусе: «12,» ещё не число, но стирать запятую нельзя
  const [draft, setDraft] = React.useState<string | null>(null)
  const error = rangeError(value, min, max, unit)
  const lg = size === "lg"

  const move = (delta: number) => {
    const next = stepNumber(value, delta, min, max)
    onChange(next)
    setDraft((d) => (d === null ? null : numberDraft(next)))
  }

  return (
    <div data-slot="number-input" className={cn(layout.field, className)}>
      {/* недоступная кнопка на границе не должна гасить всё поле */}
      <InputGroup className={cn(lg && "h-14", !disabled && "has-disabled:bg-transparent has-disabled:opacity-100 dark:has-disabled:bg-input/30")}>
        <InputGroupAddon>
          <InputGroupButton
            size={lg ? "icon-sm" : "icon-xs"}
            className={cn(lg && "size-12 [&>svg]:size-5")}
            tabIndex={-1}
            aria-label="Уменьшить"
            disabled={disabled || (min !== undefined && value !== null && value <= min)}
            onClick={() => move(-step)}
          >
            <MinusIcon />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupInput
          {...props}
          role="spinbutton"
          inputMode={precision > 0 ? "decimal" : "numeric"}
          autoComplete="off"
          disabled={disabled}
          value={draft ?? formatNumber(value)}
          aria-valuenow={value ?? undefined}
          aria-valuetext={value === null ? "пусто" : [formatNumber(value), unit].filter(Boolean).join(" ")}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-invalid={ariaInvalid || !!error || undefined}
          aria-describedby={[describedBy, error && errorId].filter(Boolean).join(" ") || undefined}
          className={cn("min-w-0 text-center tabular-nums", lg && "h-full text-2xl font-semibold md:text-2xl")}
          onFocus={(e) => {
            setDraft(numberDraft(value))
            props.onFocus?.(e)
          }}
          onBlur={(e) => {
            setDraft(null)
            props.onBlur?.(e)
          }}
          onChange={(e) => {
            const text = cleanNumber(e.target.value, precision, min === undefined || min < 0)
            if (text === null) return
            setDraft(text)
            const next = parseNumber(text)
            if (next !== undefined) onChange(next)
          }}
          onKeyDown={(e) => {
            props.onKeyDown?.(e)
            if (e.defaultPrevented || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return
            e.preventDefault()
            move((e.key === "ArrowUp" ? step : -step) * (e.shiftKey ? 10 : 1))
          }}
        />
        <InputGroupAddon align="inline-end">
          {unit && <InputGroupText aria-hidden>{unit}</InputGroupText>}
          <InputGroupButton
            size={lg ? "icon-sm" : "icon-xs"}
            className={cn(lg && "size-12 [&>svg]:size-5")}
            tabIndex={-1}
            aria-label="Увеличить"
            disabled={disabled || (max !== undefined && value !== null && value >= max)}
            onClick={() => move(step)}
          >
            <PlusIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {error && <p id={errorId} role="alert" className="text-sm text-warning">{error}</p>}
    </div>
  )
}
