import { useId, useState } from "react"
import { AlertCircleIcon, PlusIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { NumberInput } from "@/components/mgc/number-input"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { layout } from "@/recipes/layout"

export function DurationInput({ value, onValueChange, label, disabled }: {
  value: number | null
  onValueChange: (minutes: number | null) => void
  label: string
  disabled?: boolean
}) {
  const hours = value === null ? null : Math.floor(Math.max(0, value) / 60)
  const minutes = value === null ? null : Math.max(0, value) % 60
  const update = (h: number | null, m: number | null) => onValueChange(h === null && m === null ? null : Math.max(0, h ?? 0) * 60 + Math.max(0, m ?? 0))
  return (
    <fieldset className="min-w-0 grid gap-2 sm:grid-cols-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <NumberInput aria-label={`${label}, часы`} value={hours} min={0} unit="ч" disabled={disabled} onChange={(h) => update(h, minutes)} />
      <NumberInput aria-label={`${label}, минуты`} value={minutes} min={0} unit="мин" disabled={disabled} onChange={(m) => update(hours, m)} />
    </fieldset>
  )
}

export type NumericRange = { min: number | null; max: number | null }

export function RangeFields({ value, onValueChange, label, unit, precision, disabled }: {
  value: NumericRange
  onValueChange: (value: NumericRange) => void
  label: string
  unit?: string
  precision?: number
  disabled?: boolean
}) {
  const id = useId()
  const reversed = value.min !== null && value.max !== null && value.min > value.max
  return (
    <fieldset className="min-w-0 grid gap-2 sm:grid-cols-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="grid min-w-0 gap-1">
        <label htmlFor={`${id}-min`} className="text-xs text-muted-foreground">От</label>
        <NumberInput id={`${id}-min`} aria-label={`${label}, от`} aria-invalid={reversed || undefined} aria-describedby={reversed ? id : undefined} disabled={disabled} value={value.min} unit={unit} precision={precision} onChange={(min) => onValueChange({ ...value, min })} />
      </div>
      <div className="grid min-w-0 gap-1">
        <label htmlFor={`${id}-max`} className="text-xs text-muted-foreground">До</label>
        <NumberInput id={`${id}-max`} aria-label={`${label}, до`} aria-invalid={reversed || undefined} aria-describedby={reversed ? id : undefined} disabled={disabled} value={value.max} unit={unit} precision={precision} onChange={(max) => onValueChange({ ...value, max })} />
      </div>
      {reversed && <p id={id} role="status" className="text-sm text-warning sm:col-span-2">Начало диапазона больше конца.</p>}
    </fieldset>
  )
}

export type KeyValueEntry = { id: string; key: string; value: string }

export function KeyValueEditor({ items, onChange, onAdd, label = "Дополнительные параметры" }: {
  items: readonly KeyValueEntry[]
  onChange: (items: KeyValueEntry[]) => void
  onAdd: () => void
  label?: string
}) {
  const id = useId()
  const keys = items.map((item) => item.key.trim().toLocaleLowerCase("ru-RU"))
  return (
    <fieldset className="min-w-0 grid gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      {items.map((item, index) => {
        const duplicate = Boolean(keys[index] && keys.filter((key) => key === keys[index]).length > 1)
        const errorId = `${id}-${index}`
        const set = (patch: Partial<KeyValueEntry>) => onChange(items.map((entry) => entry.id === item.id ? { ...entry, ...patch } : entry))
        return (
          <div key={item.id} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg bg-muted/40 p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
            <Input className="col-span-2 sm:col-span-1" aria-label={`Параметр ${index + 1}`} aria-invalid={duplicate || undefined} aria-describedby={duplicate ? errorId : undefined} value={item.key} placeholder="Название" onChange={(event) => set({ key: event.currentTarget.value })} />
            <Input aria-label={`Значение параметра ${index + 1}`} value={item.value} placeholder="Значение" onChange={(event) => set({ value: event.currentTarget.value })} />
            <Button size="icon-sm" variant="ghost" aria-label={`Убрать параметр ${index + 1}`} onClick={() => onChange(items.filter((entry) => entry.id !== item.id))}><XIcon /></Button>
            {duplicate && <p id={errorId} className="col-span-full text-sm text-warning">Название параметра уже используется.</p>}
          </div>
        )
      })}
      <Button className="justify-self-start" variant="outline" size="sm" onClick={onAdd}><PlusIcon data-icon="inline-start" />Добавить параметр</Button>
    </fieldset>
  )
}

export type FormIssue = { fieldId: string; message: string }

export function FormErrorSummary({ issues, title = "Проверьте поля" }: { issues: readonly FormIssue[]; title?: string }) {
  const id = useId()
  if (!issues.length) return null
  return (
    <section aria-labelledby={id} className="rounded-xl border border-warning/40 bg-warning-soft p-3">
      <p id={id} className="flex items-center gap-2 text-sm font-semibold text-warning"><AlertCircleIcon aria-hidden="true" className="size-4" />{title}</p>
      <ul className="mt-2 grid gap-1">
        {issues.map((issue, index) => (
          <li key={`${issue.fieldId}-${index}`}>
            <a className="text-sm text-warning underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring" href={`#${encodeURIComponent(issue.fieldId)}`}
              onClick={(event) => {
                const target = document.getElementById(issue.fieldId)
                if (!target) return
                event.preventDefault()
                target.focus()
              }}>{issue.message}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function KeyboardShortcutInput({ value, onValueChange, label = "Сочетание клавиш" }: { value: readonly string[]; onValueChange: (keys: string[]) => void; label?: string }) {
  const [recording, setRecording] = useState(false)
  const id = useId()
  return (
    <section aria-labelledby={id} className="grid min-w-0 gap-2">
      <p id={id} className="text-sm font-medium">{label}</p>
      <div className={layout.wrapRow}>
        <div role="status" className="inline-flex min-h-8 flex-wrap items-center gap-1">
          {recording ? <span className="text-sm">Нажмите сочетание, Escape отменяет.</span>
            : value.length ? value.map((key) => <Kbd key={key}>{key}</Kbd>) : <span className="text-sm text-muted-foreground">Не назначено</span>}
        </div>
        <Button variant="outline" size="sm" aria-pressed={recording} onClick={() => setRecording((active) => !active)} onBlur={() => setRecording(false)}
          onKeyDown={(event) => {
            if (!recording || event.key === "Tab") return
            if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); setRecording(false); return }
            if (event.repeat || event.nativeEvent.isComposing || ["Control", "Shift", "Alt", "Meta"].includes(event.key)) return
            if (!event.ctrlKey && !event.altKey && !event.metaKey && !/^F\d+$/.test(event.key)) return
            event.preventDefault()
            event.stopPropagation()
            const key = event.key === " " ? "Пробел" : event.key.length === 1 ? event.key.toLocaleUpperCase("ru-RU") : event.key
            onValueChange([event.ctrlKey && "Ctrl", event.altKey && "Alt", event.shiftKey && "Shift", event.metaKey && "Meta", key].filter((item): item is string => Boolean(item)))
            setRecording(false)
          }}>Записать</Button>
        <Button variant="ghost" size="sm" disabled={!value.length} onClick={() => onValueChange([])}>Сбросить сочетание</Button>
      </div>
    </section>
  )
}

export type MentionOption = { handle: string; label: string }

export function MentionInput({ value, onValueChange, items, label, placeholder }: {
  value: string
  onValueChange: (text: string) => void
  items: readonly MentionOption[]
  label: string
  placeholder?: string
}) {
  const id = useId()
  const [focused, setFocused] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [index, setIndex] = useState(0)
  const token = /(?:^|\s)@([\p{L}\p{N}_-]*)$/u.exec(value)
  const query = token?.[1].toLocaleLowerCase("ru-RU") ?? ""
  const matches = token ? items.filter((item) => `${item.label} ${item.handle}`.toLocaleLowerCase("ru-RU").includes(query)).slice(0, 8) : []
  const open = focused && !dismissed && matches.length > 0
  const active = Math.min(index, matches.length - 1)
  const select = (item: MentionOption) => {
    const start = value.length - (token?.[1].length ?? 0) - 1
    onValueChange(`${value.slice(0, start)}@${item.handle} `)
    setDismissed(true)
    setIndex(0)
  }
  return (
    <div className="relative grid min-w-0 gap-1">
      <Input role="combobox" aria-label={label} aria-autocomplete="list" aria-expanded={open}
        aria-controls={open ? id : undefined} aria-activedescendant={open ? `${id}-${active}` : undefined}
        value={value} placeholder={placeholder}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onChange={(event) => { onValueChange(event.currentTarget.value); setIndex(0); setDismissed(false) }}
        onKeyDown={(event) => {
          if (!open || event.nativeEvent.isComposing) return
          if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); setDismissed(true) }
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault()
            const step = event.key === "ArrowDown" ? 1 : -1
            setIndex((active + step + matches.length) % matches.length)
          }
          if (event.key === "Enter") { event.preventDefault(); select(matches[active]) }
        }} />
      {open && (
        <ul id={id} role="listbox" aria-label="Пользователи для упоминания" className="grid max-h-64 gap-0.5 overflow-auto rounded-lg border bg-popover p-1 text-popover-foreground shadow-sm">
          {matches.map((item, i) => (
            <li role="option" id={`${id}-${i}`} key={item.handle} aria-selected={i === active} className={cn("flex min-w-0 flex-wrap gap-2 rounded-md p-2 text-sm pointer-coarse:min-h-11", i === active && "bg-selected")}
              onPointerDown={(event) => event.preventDefault()} onPointerMove={() => setIndex(i)} onClick={() => select(item)}>
              <span className="font-medium">{item.label}</span><span className="text-muted-foreground">@{item.handle}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
