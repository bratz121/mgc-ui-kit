import { useId, type ComponentProps } from "react"
import { ArrowDownIcon, ArrowRightIcon, BellIcon, FileIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"

import { workflowRecords } from "@/recipes/workflow-records"

export function CharacterCountField({ value, onValueChange, label, maxLength, className, "aria-describedby": describedBy, ...props }: Omit<ComponentProps<typeof Textarea>, "value" | "onChange" | "maxLength"> & {
  value: string
  onValueChange: (value: string) => void
  label: string
  maxLength: number
}) {
  const counterId = useId()
  return (
    <div data-slot="character-count-field" className={cn(workflowRecords.characterCountField, className)}>
      <Textarea {...props} value={value} maxLength={maxLength} aria-label={label} aria-describedby={[describedBy, counterId].filter(Boolean).join(" ")} onChange={(event) => onValueChange(event.currentTarget.value)} />
      <p id={counterId} className={workflowRecords.counter}>
        <span className="sr-only">Длина текста: </span>{value.length} / {maxLength}
      </p>
    </div>
  )
}

export type ChoiceCardOption = { id: string; label: string; description?: string; disabled?: boolean }

export function ChoiceCardGroup({ options, value, onValueChange, label, name, disabled, className }: {
  options: readonly ChoiceCardOption[]
  value: string | null
  onValueChange: (id: string) => void
  label: string
  name?: string
  disabled?: boolean
  className?: string
}) {
  const id = useId()
  return (
    <div role="radiogroup" aria-label={label} data-slot="choice-card-group" className={cn(workflowRecords.choiceCardGroup, className)}>
      {options.map((option, index) => {
        const labelId = `${id}-label-${index}`
        const descriptionId = `${id}-description-${index}`
        return (
          <label key={option.id} className="relative grid min-w-0 gap-1 rounded-xl border bg-card p-3 hover:bg-muted/50 has-focus-visible:ring-2 has-focus-visible:ring-ring has-checked:border-foreground/50 has-checked:bg-selected has-disabled:opacity-50">
            <input type="radio" className="sr-only" name={name ?? id} value={option.id} checked={value === option.id} disabled={disabled || option.disabled} aria-labelledby={labelId} aria-describedby={option.description ? descriptionId : undefined} onChange={() => onValueChange(option.id)} />
            <span className="flex min-w-0 items-start gap-2">
              <span aria-hidden="true" className={cn("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border", value === option.id ? "border-foreground" : "border-input")}>
                {value === option.id && <span className="size-2 rounded-full bg-foreground" />}
              </span>
              <span id={labelId} className="min-w-0 break-words text-sm font-medium">{option.label}</span>
            </span>
            {option.description && <span id={descriptionId} className="pl-6 text-sm break-words text-muted-foreground">{option.description}</span>}
          </label>
        )
      })}
    </div>
  )
}

export type FieldChange = { id: string; label: string; before?: string | null; after?: string | null }

export function ChangeList({ changes, label = "Изменения полей", className }: { changes: readonly FieldChange[]; label?: string; className?: string }) {
  return (
    <section aria-label={label} data-slot="change-list" className={cn("w-full min-w-0 rounded-xl border bg-card", className)}>
      {changes.length ? (
        <dl className="divide-y divide-border">
          {changes.map((change) => (
            <div key={change.id} className="grid min-w-0 gap-2 p-3 text-sm sm:grid-cols-[minmax(8rem,1fr)_2fr]">
              <dt className="break-words font-medium">{change.label}</dt>
              <dd className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2">
                <span className="min-w-0 break-words text-muted-foreground"><span className="sr-only">Было: </span>{change.before || "Не задано"}</span>
                <ArrowRightIcon aria-hidden="true" className="mt-0.5 size-4 text-muted-foreground" />
                <span className="min-w-0 break-words font-medium"><span className="sr-only">Стало: </span>{change.after || "Не задано"}</span>
              </dd>
            </div>
          ))}
        </dl>
      ) : <p className="p-3 text-sm text-muted-foreground">Изменений нет</p>}
    </section>
  )
}

export type InboxNotice = { id: string; title: string; description?: string; timeLabel?: string; unread: boolean }

export function NotificationInbox({ items, onReadChange, onReadAll, onOpen, className }: {
  items: readonly InboxNotice[]
  onReadChange: (id: string, read: boolean) => void
  onReadAll?: () => void
  onOpen?: (id: string) => void
  className?: string
}) {
  const unread = items.filter((item) => item.unread).length
  return (
    <section aria-label="Входящие уведомления" data-slot="notification-inbox" className={cn("w-full min-w-0 rounded-xl border bg-card", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
        <p className="flex items-center gap-2 text-sm font-medium"><BellIcon aria-hidden="true" className="size-4" /> Уведомления <span role="status" className="rounded-md bg-muted px-2 py-0.5 tabular-nums text-muted-foreground">Новых: {unread}</span></p>
        {onReadAll && <Button variant="ghost" size="sm" disabled={!unread} onClick={onReadAll}>Прочитать все</Button>}
      </div>
      {items.length ? (
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.id} className={cn("flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-3", item.unread && "bg-muted/40")}>
              <div className="min-w-0 basis-48 grow">
                {onOpen ? (
                  <button type="button" className="max-w-full break-words text-left text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onOpen(item.id)}>{item.title}</button>
                ) : <span className="break-words text-sm font-medium">{item.title}</span>}
                {item.description && <p className="break-words text-sm text-muted-foreground">{item.description}</p>}
                {item.timeLabel && <p className="mt-0.5 text-xs text-muted-foreground">{item.timeLabel}</p>}
              </div>
              <Button variant="outline" size="sm" aria-label={`${item.unread ? "Прочитать" : "Вернуть в новые"}: ${item.title}`} onClick={() => onReadChange(item.id, item.unread)}>
                {item.unread ? "Прочитать" : "Вернуть в новые"}
              </Button>
            </li>
          ))}
        </ul>
      ) : <p className="p-3 text-sm text-muted-foreground">Уведомлений пока нет</p>}
    </section>
  )
}

export type ChecklistEntry = { id: string; label: string; description?: string; disabled?: boolean }

export function Checklist({ items, value, onValueChange, label, className }: {
  items: readonly ChecklistEntry[]
  value: readonly string[]
  onValueChange: (value: string[]) => void
  label: string
  className?: string
}) {
  const id = useId()
  const selected = new Set(value)
  const complete = items.filter((item) => selected.has(item.id)).length
  return (
    <section aria-label={label} data-slot="checklist" className={cn("w-full min-w-0 rounded-xl border bg-card p-3", className)}>
      <div className="mb-3 grid gap-1">
        <p role="status" className="text-sm font-medium tabular-nums">Выполнено: {complete} из {items.length}</p>
        {items.length > 0 && <progress value={complete} max={items.length} aria-label="Выполнение чек-листа" className="h-2 w-full accent-primary" />}
      </div>
      <ul className="grid gap-1">
        {items.map((item, index) => {
          const itemId = `${id}-${index}`
          return (
            <li key={item.id}>
              <label className={cn("flex min-h-10 items-center gap-3 rounded-md px-2 py-1 text-sm", selected.has(item.id) && "bg-selected", item.disabled && "opacity-60")}>
                <Checkbox checked={selected.has(item.id)} disabled={item.disabled} aria-labelledby={itemId} aria-describedby={item.description ? `${itemId}-hint` : undefined} onCheckedChange={(checked) => {
                  const next = new Set(value)
                  if (checked) next.add(item.id)
                  else next.delete(item.id)
                  onValueChange([...next])
                }} />
                <span className="min-w-0 break-words"><span id={itemId}>{item.label}</span>{item.description && <small id={`${itemId}-hint`} className="block text-muted-foreground">{item.description}</small>}</span>
              </label>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export type AttachmentItem = { id: string; name: string; detail?: string }

export function AttachmentList({ items, onDownload, onRemove, className }: {
  items: readonly AttachmentItem[]
  onDownload?: (id: string) => void
  onRemove?: (id: string) => void
  className?: string
}) {
  return (
    <section aria-label="Вложения" data-slot="attachment-list" className={cn("w-full min-w-0 rounded-xl border bg-card", className)}>
      {items.length ? (
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.id} className="flex min-w-0 items-center gap-2 p-2.5">
              <FileIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 break-words text-sm font-medium">{item.name}{item.detail && <small className="block text-muted-foreground">{item.detail}</small>}</span>
              {onDownload && <Button variant="outline" size="icon-sm" aria-label={`Скачать ${item.name}`} onClick={() => onDownload(item.id)}><ArrowDownIcon /></Button>}
              {onRemove && <Button variant="ghost" size="icon-sm" aria-label={`Убрать ${item.name}`} onClick={() => onRemove(item.id)}><XIcon /></Button>}
            </li>
          ))}
        </ul>
      ) : <p className="p-3 text-sm text-muted-foreground">Вложений нет</p>}
    </section>
  )
}
