import { CheckIcon, MinusIcon, TriangleAlertIcon } from "lucide-react"
import { cn } from "cn"

import { resolveSteps, STEP_STATUS_LABEL, type StepperStep } from "./time-scale"

export type { StepperStep, StepStatus } from "./time-scale"

/*
 * Этапы процесса: где заявка сейчас и что дальше. В широком блоке этапы в ряд, в узком — столбцом
 * (по ширине самого блока, а не экрана). Статус передают знак и текст для скринридера, а не только цвет.
 * Спецификация: docs/03-components.md → Таймлайны.
 */
export function Stepper({
  steps,
  value,
  completed = false,
  orientation = "auto",
  onStepClick,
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
  /** Открыть этап. Будущие этапы не нажимаются. */
  onStepClick?: (id: string) => void
  /** Доступное имя списка. */
  label?: string
  className?: string
}) {
  const row = orientation === "auto"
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
                  "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums [&_svg]:size-4",
                  step.status === "done" && "border-primary bg-primary text-primary-foreground",
                  step.status === "current" && "border-2 border-primary bg-background text-foreground",
                  step.status === "upcoming" && "border-input bg-background text-muted-foreground",
                  step.status === "skipped" && "border-dashed border-muted-foreground bg-background text-muted-foreground",
                  step.status === "problem" && "border-warning bg-warning-soft text-warning"
                )}
              >
                {step.status === "done" ? <CheckIcon /> : step.status === "skipped" ? <MinusIcon /> : step.status === "problem" ? <TriangleAlertIcon /> : step.number}
              </span>
              <span className="flex min-w-0 flex-col gap-0.5 pt-1.5 text-left">
                <span className={cn("text-sm leading-5 break-words", step.isCurrent ? "font-semibold" : "font-medium", !step.isCurrent && step.status !== "done" && step.status !== "problem" && "text-muted-foreground")}>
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
              className={cn("group/step relative min-w-0 pb-5 last:pb-0", row && "@2xl:flex-1 @2xl:pr-4 @2xl:pb-0 @2xl:last:pr-0")}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-9 bottom-1 left-4 w-px -translate-x-1/2 group-last/step:hidden",
                  row && "@2xl:top-4 @2xl:right-2 @2xl:bottom-auto @2xl:left-10 @2xl:h-px @2xl:w-auto @2xl:translate-x-0",
                  passed ? "bg-primary" : "bg-border"
                )}
              />
              {onStepClick && step.status !== "upcoming" ? (
                <button
                  type="button"
                  onClick={() => onStepClick(step.id)}
                  className={cn(layout, "rounded-md outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50")}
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
