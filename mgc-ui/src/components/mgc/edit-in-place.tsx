import * as React from "react"
import { CheckIcon, PencilIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"

/*
 * Правка одного значения на месте. Сохраняется только кнопкой или Enter (в многострочном поле — Ctrl + Enter):
 * уход из поля ничего не сохраняет. Ошибка сервера остаётся рядом с полем, введённый текст не пропадает.
 * Спецификация: docs/03-components.md → EditInPlace.
 */
export function EditInPlace({
  value,
  onSave,
  label,
  validate,
  multiline = false,
  emptyText = "Не указано",
  errorText = "Не удалось сохранить. Повторите",
  disabled = false,
  className,
}: {
  value: string
  /** Сохранить. Промис — ждём ответа; ошибка — поле остаётся открытым. */
  onSave: (value: string) => void | Promise<void>
  /** Что правим — доступное имя: «Исполнитель». */
  label: string
  /** Текст ошибки или null. */
  validate?: (value: string) => string | null
  multiline?: boolean
  emptyText?: string
  errorText?: string
  disabled?: boolean
  className?: string
}) {
  const errorId = React.useId()
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const field = React.useRef<HTMLInputElement & HTMLTextAreaElement>(null)
  const wasEditing = React.useRef(false)

  React.useEffect(() => {
    if (editing) field.current?.select()
    else if (wasEditing.current) trigger.current?.focus()
    wasEditing.current = editing
  }, [editing])

  async function save() {
    if (pending) return
    if (draft === value) return setEditing(false)
    const problem = validate?.(draft) ?? null
    setError(problem)
    if (problem) return
    setPending(true)
    try {
      await onSave(draft)
      setEditing(false)
    } catch {
      setError(errorText)
      field.current?.focus()
    } finally {
      setPending(false)
    }
  }

  if (!editing) {
    return (
      <button
        ref={trigger}
        type="button"
        data-slot="edit-in-place"
        disabled={disabled}
        onClick={() => {
          setDraft(value)
          setError(null)
          setEditing(true)
        }}
        className={cn(
          "group/edit -mx-2 inline-flex min-h-8 max-w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none pointer-coarse:min-h-11",
          className
        )}
      >
        <span className="sr-only">{label}: </span>
        <span className={cn("min-w-0 break-words whitespace-pre-line", !value && "text-muted-foreground")}>{value || emptyText}</span>
        {!disabled && <PencilIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />}
        {!disabled && <span className="sr-only">, изменить</span>}
      </button>
    )
  }

  const common = {
    ref: field,
    value: draft,
    "aria-label": label,
    "aria-invalid": !!error || undefined,
    "aria-describedby": error ? errorId : undefined,
    readOnly: pending,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setDraft(e.target.value)
      setError(null)
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.nativeEvent.isComposing) return
      if (e.key === "Enter" && (!multiline || e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        void save()
      } else if (e.key === "Escape") {
        // не закрываем вместе с правкой окно, в котором она стоит
        e.preventDefault()
        e.stopPropagation()
        if (!pending) setEditing(false)
      }
    },
  }
  return (
    <div data-slot="edit-in-place" aria-busy={pending || undefined} className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}>
      <div className="flex items-start gap-1">
        {multiline ? <Textarea {...common} /> : <Input {...common} />}
        <Button size="icon" aria-label="Сохранить" disabled={pending} onClick={() => void save()}>{pending ? <Spinner /> : <CheckIcon />}</Button>
        <Button variant="ghost" size="icon" aria-label="Отменить" disabled={pending} onClick={() => setEditing(false)}><XIcon /></Button>
      </div>
      {error && <p id={errorId} role="alert" className="text-sm text-warning">{error}</p>}
    </div>
  )
}
