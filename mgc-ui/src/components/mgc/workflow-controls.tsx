import { useId, useState, type ComponentProps, type ReactNode } from "react"
import { EyeIcon, EyeOffIcon, SearchIcon, StarIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

interface SearchFieldProps extends Omit<ComponentProps<typeof InputGroupInput>, "value" | "onChange" | "type"> {
  value: string
  onValueChange: (value: string) => void
  label: string
}

/** Контролируемый поиск. Escape очищает поле и не закрывает внешний диалог, если запрос непустой. */
export function SearchField({ value, onValueChange, label, className, onKeyDown, disabled, readOnly, ...props }: SearchFieldProps) {
  return (
    <InputGroup data-search-field="" className={className}>
      <InputGroupAddon><SearchIcon /></InputGroupAddon>
      <InputGroupInput
        {...props}
        type="text"
        inputMode="search"
        aria-label={label}
        value={value}
        disabled={disabled}
        readOnly={readOnly}
        onChange={(event) => onValueChange(event.currentTarget.value)}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.key !== "Escape" || !value || disabled || readOnly || event.defaultPrevented || event.nativeEvent.isComposing) return
          event.preventDefault()
          event.stopPropagation()
          onValueChange("")
        }}
      />
      {value && !disabled && !readOnly && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Очистить поиск" onClick={(event) => {
            event.currentTarget.closest("[data-search-field]")?.querySelector("input")?.focus()
            onValueChange("")
          }}>
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}

interface PasswordInputProps extends Omit<ComponentProps<typeof InputGroupInput>, "type"> {
  label: string
}

/** Маска меняется на том же input: сохраняются значение, имя поля и автозаполнение. */
export function PasswordInput({ label, className, disabled, autoComplete = "current-password", ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  return (
    <InputGroup data-password-input="" className={className}>
      <InputGroupInput {...props} type={visible ? "text" : "password"} aria-label={label} autoComplete={autoComplete} disabled={disabled} />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          aria-label="Показать пароль"
          aria-pressed={visible}
          disabled={disabled}
          onClick={() => setVisible((old) => !old)}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

export type ActiveFilter = { id: string; label: string; value: string }

export function FilterBar({ filters, onRemove, onClear, label = "Активные фильтры", className }: {
  filters: readonly ActiveFilter[]
  onRemove: (id: string) => void
  onClear?: () => void
  label?: string
  className?: string
}) {
  if (!filters.length) return null
  return (
    <section aria-label={label} data-slot="filter-bar" className={cn("flex min-w-0 flex-wrap items-center gap-2", className)}>
      <ul className="flex min-w-0 flex-wrap gap-2" aria-label={label}>
        {filters.map((filter) => (
          <li key={filter.id} className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full border bg-muted py-0.5 pr-0.5 pl-2.5 text-sm">
            <span className="min-w-0 break-words"><span className="text-muted-foreground">{filter.label}:</span> {filter.value}</span>
            <Button
              variant="ghost"
              size="icon-xs"
              className="rounded-full"
              aria-label={`Убрать фильтр «${filter.label}: ${filter.value}»`}
              onClick={(event) => {
                const region = event.currentTarget.closest("[data-slot=filter-bar]")
                const buttons = [...(region?.querySelectorAll<HTMLButtonElement>("li button") ?? [])]
                const index = buttons.findIndex((button) => button === event.currentTarget)
                const next = buttons[index + 1] ?? buttons[index - 1] ?? region?.querySelector("button")
                if (next !== event.currentTarget) next?.focus()
                onRemove(filter.id)
              }}
            ><XIcon /></Button>
          </li>
        ))}
      </ul>
      {onClear && filters.length > 1 && <Button variant="ghost" size="sm" onClick={onClear}>Сбросить все</Button>}
    </section>
  )
}

export function BulkActionBar({ count, onClear, children, className }: { count: number; onClear: () => void; children?: ReactNode; className?: string }) {
  return (
    <div data-slot="bulk-action-bar" className={count > 0 ? cn("flex min-w-0 flex-wrap items-center gap-2 rounded-xl border bg-selected p-2", className) : undefined}>
      <span role="status" className={count > 0 ? "px-2 text-sm font-medium tabular-nums" : "sr-only"}>
        Выбрано: {Math.max(0, count).toLocaleString("ru-RU")}
      </span>
      {count > 0 && <>
        <div className="flex min-w-0 flex-wrap items-center gap-2">{children}</div>
        <Button className="ml-auto" variant="ghost" size="sm" onClick={onClear}>Снять выбор</Button>
      </>}
    </div>
  )
}

export type TransferOption = { id: string; label: string; description?: string; disabled?: boolean }

export function TransferList({ items, value, onValueChange, label, disabled = false, className }: {
  items: readonly TransferOption[]
  value: readonly string[]
  onValueChange: (value: string[]) => void
  label: string
  disabled?: boolean
  className?: string
}) {
  const [queries, setQueries] = useState(["", ""])
  const selected = new Set(value)
  const change = (ids: string[], add: boolean) => {
    const next = new Set(value)
    for (const id of ids) if (add) next.add(id); else next.delete(id)
    onValueChange([...next])
  }
  return (
    <section aria-label={label} data-slot="transfer-list" className={cn("grid w-full min-w-0 gap-3 md:grid-cols-2", className)}>
      {["Доступные", "Выбранные"].map((title, side) => {
        const query = queries[side]
        const section = items.filter((item) => selected.has(item.id) === (side === 1))
        const visible = section.filter((item) => `${item.label} ${item.description ?? ""}`.toLocaleLowerCase("ru-RU").includes(query.trim().toLocaleLowerCase("ru-RU")))
        const movable = visible.filter((item) => !item.disabled).map((item) => item.id)
        const verb = side === 0 ? "Добавить" : "Убрать"
        return (
          <fieldset key={title} className="min-w-0 rounded-xl border bg-card p-3">
            <legend className="px-1 text-sm font-medium">{title} <span className="text-muted-foreground">· {section.length}</span></legend>
            <SearchField label={`Поиск: ${title.toLowerCase()}`} placeholder="По названию" value={query} onValueChange={(text) => setQueries((old) => old.map((v, i) => i === side ? text : v))} disabled={disabled} />
            <ul className="mt-2 grid min-h-24 gap-1" aria-label={title}>
              {visible.map((item) => (
                <li key={item.id} className="flex min-w-0 items-center justify-between gap-2 rounded-md bg-muted/50 px-2 py-1">
                  <span className="min-w-0 break-words text-sm">{item.label}{item.description && <small className="block text-muted-foreground">{item.description}</small>}</span>
                  <Button variant="outline" size="sm" aria-label={`${verb}: ${item.label}`} disabled={disabled || item.disabled} onClick={(event) => {
                    event.currentTarget.closest("fieldset")?.querySelector("input")?.focus()
                    change([item.id], side === 0)
                  }}>{verb}</Button>
                </li>
              ))}
              {!visible.length && <li className="self-start p-2 text-sm text-muted-foreground">{query.trim() ? "Ничего не найдено" : "Список пуст"}</li>}
            </ul>
            <Button className="mt-2" variant="secondary" size="sm" disabled={disabled || !movable.length} onClick={(event) => {
              event.currentTarget.closest("fieldset")?.querySelector("input")?.focus()
              change(movable, side === 0)
            }}>{verb} видимые ({movable.length})</Button>
          </fieldset>
        )
      })}
    </section>
  )
}

export function Rating({ value, onValueChange, label, name, disabled, className }: {
  value: number
  onValueChange?: (value: number) => void
  label: string
  name?: string
  disabled?: boolean
  className?: string
}) {
  const id = useId()
  return (
    <div data-slot="rating" role={onValueChange ? "radiogroup" : "img"} aria-label={onValueChange ? label : `${label}: ${value} из 5`} className={cn("inline-flex flex-wrap items-center gap-0.5", className)}>
      {[1, 2, 3, 4, 5].map((score) => {
        const star = <StarIcon aria-hidden="true" className={cn("size-5", score <= value ? "fill-current text-foreground" : "text-muted-foreground")} />
        return onValueChange ? (
          <label key={score} className="relative grid size-9 place-items-center rounded-md hover:bg-muted has-focus-visible:ring-2 has-focus-visible:ring-ring pointer-coarse:size-11 has-disabled:opacity-50">
            <input className="sr-only" type="radio" name={name ?? id} value={score} checked={score === value} disabled={disabled} aria-label={`${score} из 5`} onChange={() => onValueChange(score)} />
            {star}
          </label>
        ) : <span key={score} className="p-1">{star}</span>
      })}
      <span aria-hidden="true" className="ml-2 text-sm tabular-nums text-muted-foreground">{value} / 5</span>
    </div>
  )
}
