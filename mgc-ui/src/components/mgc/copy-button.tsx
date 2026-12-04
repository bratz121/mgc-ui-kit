import * as React from "react"
import { CheckIcon, CopyIcon, TriangleAlertIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { copyText } from "./logic"

/*
 * Копирует номер заявки, код или ссылку. Работает и на HTTP, где navigator.clipboard недоступен.
 * Результат показывает значок и читает скринридер. Спецификация: docs/03-components.md → CopyButton.
 */
export function CopyButton({
  text,
  label = "Копировать",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children" | "onClick"> & {
  text: string
  /** Что копируем: «Копировать номер заявки». */
  label?: string
}) {
  const [state, setState] = React.useState<"idle" | "done" | "error">("idle")
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <span data-slot="copy-button" className="inline-flex">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={label}
        {...props}
        onClick={async (e) => {
          const ok = await copyText(text, e.currentTarget as HTMLElement)
          setState(ok ? "done" : "error")
          clearTimeout(timer.current)
          timer.current = setTimeout(() => setState("idle"), 2000)
        }}
      >
        {state === "done" ? <CheckIcon /> : state === "error" ? <TriangleAlertIcon className="text-warning" /> : <CopyIcon />}
      </Button>
      <span role="status" className="sr-only">{state === "done" ? "Скопировано" : state === "error" ? "Не удалось скопировать" : ""}</span>
    </span>
  )
}
