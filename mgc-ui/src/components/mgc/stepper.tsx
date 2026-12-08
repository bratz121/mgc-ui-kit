import { CheckIcon, MinusIcon, TriangleAlertIcon } from "lucide-react"
import { cn } from "cn"

import { resolveSteps, STEP_STATUS_LABEL, type StepperStep } from "./time-scale"

import { stepper as stepperClasses, stepperNav } from "@/recipes/stepper"

export type { StepperStep, StepStatus } from "./time-scale"

/*
 * Этапы процесса: где заявка сейчас и что дальше. В широком блоке этапы в ряд, в узком — столбцом
 * (по ширине самого блока, а не экрана). Статус передают знак и текст для скринридера, а не только цвет.
 * variant="nav" — оглавление записи: каждый шаг — кнопка (и будущий), onStepClick открывает раздел,
 * открытый шаг (active) — с кольцом. Статус empty — раздел не заполнен, пунктирный круг.
 * Спецификация: docs/03-components.md → Таймлайны.
 */
export function Stepper({
  steps,
  value,
  completed = false,
  orientation = "auto",
  onStepClick,
  variant = "default",
  active,
  label = "Этапы",
  className,
}: {
  steps: StepperStep[]
  /** id текущего этапа. */
  value?: string
  /** Процесс завершён: все этапы без своего статуса выполнены. */
  completed?: boolean
  /** vertical — всегда столбцом. */
  orientation?: "auto" | "vertical"
  /** Открыть этап. Будущие этапы не нажимаются (в variant="nav" — нажимаются все). */
  onStepClick?: (id: string) => void
  /** nav — навигация по разделам записи: шаг — кнопка, открытый шаг (active) — с кольцом. */
  variant?: "default" | "nav"
  /** id открытого шага в variant="nav". */
  active?: string
  /** Доступное имя списка. */
  label?: string
  className?: string
}) {
  const row = orientation === "auto"
  const nav = variant === "nav"
  return (
    <div data-slot="stepper" className={cn("@container w-full min-w-0", className)}>
      <ol aria-label={label} className={cn("flex flex-col", row && "@2xl:flex-row")}>
        {resolveSteps(steps, value, completed).map((step) => {
          const passed = step.status === "done" || step.status === "skipped"
          const body = (
            <>
              <span
                aria-hidden
                className={cn(
                  stepperClasses.marker,
                  step.status === "done" && "border-primary bg-primary text-primary-foreground",
                  step.status === "current" && stepperClasses.markerCurrent,
                  step.status === "upcoming" && "border-input bg-background text-muted-foreground",
                  step.status === "skipped" && stepperClasses.markerSkipped,
                  step.status === "problem" && "border-warning bg-warning-soft text-warning",
                  step.status === "empty" && stepperNav.markerEmpty,
                  nav && step.id === active && stepperNav.markerActive
                )}
              >
                {step.status === "done" ? <CheckIcon /> : step.status === "skipped" ? <MinusIcon /> : step.status === "problem" ? <TriangleAlertIcon /> : step.number}
              </span>
              <span className={stepperClasses.text}>
                <span data-slot="stepper-title" className={cn("text-sm leading-5 break-words", step.isCurrent ? "font-semibold" : "font-medium", !step.isCurrent && step.status !== "done" && step.status !== "problem" && "text-muted-foreground")}>
                  {step.title}
                  <span className="sr-only">, {STEP_STATUS_LABEL[step.status]}</span>
                </span>
                {step.description && <span className="text-xs break-words text-muted-foreground">{step.description}</span>}
              </span>
            </>
          )
          const layout = cn("flex min-w-0 gap-3", row && "@2xl:flex-col @2xl:gap-1")
          return (
            <li
              key={step.id}
              data-status={step.status}
              aria-current={step.isCurrent ? "step" : undefined}
              className={cn(stepperClasses.step, row && stepperClasses.stepRow)}
            >
              <span
                aria-hidden
                className={cn(
                  stepperClasses.connector,
                  row && stepperClasses.connectorRow,
                  passed ? "bg-primary" : "bg-border"
                )}
              />
              {onStepClick && (nav || step.status !== "upcoming") ? (
                <button
                  type="button"
                  aria-pressed={nav ? step.id === active : undefined}
                  onClick={() => onStepClick(step.id)}
                  className={cn(layout, nav ? stepperNav.button : stepperClasses.link)}
                >
                  {body}
                </button>
              ) : (
                <div className={layout}>{body}</div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
