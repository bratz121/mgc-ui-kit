import { useId, useState, type ReactNode } from "react"
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon, MinusIcon, PlusIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Progress } from "@/components/ui/progress"
import { layout } from "@/recipes/layout"

export type AnnotationPoint = { x: number; y: number }
export type SceneAnnotation = AnnotationPoint & { id: string; label: string; color?: string }
const percent = (n: number) => Math.max(0, Math.min(100, Number.isFinite(n) ? n : 50))

export function ImageAnnotations({ children, items, selected, onSelect, onAdd, onRemove, label = "Разметка схемы" }: {
  children: ReactNode
  items: readonly SceneAnnotation[]
  selected: string | null
  onSelect: (id: string) => void
  onAdd?: (position: AnnotationPoint) => void
  onRemove?: (id: string) => void
  label?: string
}) {
  const [placing, setPlacing] = useState(false)
  const marked = items.find((item) => item.id === selected)
  const help = useId()
  const add = (x: number, y: number) => {
    if (!onAdd) return
    onAdd({ x: percent(Math.round(x * 100) / 100), y: percent(Math.round(y * 100) / 100) })
    setPlacing(false)
  }
  return (
    <section aria-label={label} className="grid min-w-0 gap-2">
      <div className="flex flex-wrap gap-2">
        {onAdd && <Button type="button" variant="outline" size="sm" aria-pressed={placing} aria-describedby={help} onClick={() => setPlacing((old) => !old)}>Поставить отметку</Button>}
        {onAdd && <Button type="button" variant="ghost" size="sm" onClick={() => add(50, 50)}>Добавить в центре</Button>}
        {onRemove && marked && <Button type="button" variant="ghost" size="sm" onClick={() => onRemove(marked.id)}>Убрать отметку</Button>}
      </div>
      <p id={help} role={placing ? "status" : undefined} className="text-xs text-muted-foreground">
        {placing ? "Нажмите на нужное место схемы. Кнопка «Добавить в центре» работает с клавиатуры." : marked ? `Выбрано: ${marked.label}` : "Выберите отметку на схеме или в списке."}
      </p>
      <div data-slot="annotation-surface" className={cn("relative isolate min-h-44 overflow-hidden rounded-xl border bg-muted/35", placing && "cursor-crosshair")}
        onClick={(event) => {
          if (!placing || (event.target as Element).closest("button")) return
          const box = event.currentTarget.getBoundingClientRect()
          add((event.clientX - box.left) * 100 / Math.max(1, box.width), (event.clientY - box.top) * 100 / Math.max(1, box.height))
        }}>
        <div className="absolute inset-0" inert aria-hidden="true">{children}</div>
        {items.map((item, index) => <button key={item.id} type="button" aria-label={`Отметка ${index + 1}: ${item.label}`}
          aria-pressed={item.id === selected}
          className={cn("absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bg-card text-xs font-semibold shadow-sm focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:size-11", item.id === selected && "border-foreground bg-primary text-primary-foreground")}
          style={{ left: `${percent(item.x)}%`, top: `${percent(item.y)}%`, borderColor: item.color }} onClick={() => onSelect(item.id)}>{index + 1}</button>)}
      </div>
      {items.length > 0 && <ul aria-label="Список отметок" className="flex flex-wrap gap-2">
        {items.map((item) => <li key={item.id}><Button type="button" size="sm" variant={item.id === selected ? "secondary" : "outline"} aria-pressed={item.id === selected} onClick={() => onSelect(item.id)}>{item.label}</Button></li>)}
      </ul>}
    </section>
  )
}

export type FileTransferState = "queued" | "uploading" | "paused" | "done" | "error"
export type FileTransfer = { id: string; label: string; state: FileTransferState; progress: number; detail?: string }
export type FileTransferAction = "start" | "pause" | "resume" | "retry" | "remove"

const TRANSFER_LABEL: Record<FileTransferState, string> = { queued: "В очереди", uploading: "Загрузка", paused: "Пауза", done: "Готово", error: "Не загружен" }
const ACTION: Record<Exclude<FileTransferState, "done">, { id: FileTransferAction; text: string }> = {
  queued: { id: "start", text: "Начать" },
  uploading: { id: "pause", text: "Приостановить" },
  paused: { id: "resume", text: "Продолжить" },
  error: { id: "retry", text: "Повторить" },
}

export function FileTransferQueue({ items, onAction, label = "Очередь файлов" }: {
  items: readonly FileTransfer[]
  onAction?: (id: string, action: FileTransferAction) => void
  label?: string
}) {
  return (
    <section aria-label={label} className="rounded-xl border bg-card">
      <p role="status" className="border-b p-3 text-sm font-medium">Готово файлов: {items.filter((item) => item.state === "done").length} из {items.length}</p>
      {items.length ? <ul className="divide-y divide-border">{items.map((item) => {
        const action = item.state === "done" ? null : ACTION[item.state]
        return <li key={item.id} className="grid min-w-0 gap-2 p-3">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
            <p className="min-w-0 break-words text-sm font-medium">{item.label}</p>
            <Badge variant={item.state === "error" ? "warning" : item.state === "done" ? "success" : "secondary"}>{TRANSFER_LABEL[item.state]}</Badge>
          </div>
          {item.detail && <p className="break-words text-xs text-muted-foreground">{item.detail}</p>}
          {item.state !== "queued" && <Progress aria-label={`Загрузка: ${item.label}`} value={item.state === "done" ? 100 : percent(item.progress)} />}
          {onAction && <div className="flex flex-wrap gap-2">
            {action && <Button type="button" variant="outline" size="sm" aria-label={`${action.text}: ${item.label}`} onClick={() => onAction(item.id, action.id)}>{action.text}</Button>}
            {item.state !== "uploading" && <Button type="button" variant="ghost" size="sm" aria-label={`Убрать: ${item.label}`} onClick={() => onAction(item.id, "remove")}>Убрать</Button>}
          </div>}
        </li>
      })}</ul> : <p className="p-3 text-sm text-muted-foreground">Файлов в очереди нет.</p>}
    </section>
  )
}

export type DocumentSheet = { id: string; label: string; content: ReactNode }

export function DocumentPager({ sheets, value, onValueChange, label = "Просмотр документа" }: {
  sheets: readonly DocumentSheet[]
  value: string
  onValueChange: (id: string) => void
  label?: string
}) {
  const [zoom, setZoom] = useState(100)
  const index = Math.max(0, sheets.findIndex((sheet) => sheet.id === value))
  const sheet = sheets[index]
  const move = (offset: number) => {
    const target = sheets[index + offset]
    if (target) onValueChange(target.id)
  }
  return (
    <section aria-label={label} className="grid min-w-0 gap-2 rounded-xl border bg-card p-3">
      {sheet ? <>
        <div className={layout.toolbar}>
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Предыдущая страница" disabled={index === 0} onClick={() => move(-1)}><ArrowLeftIcon /></Button>
          <NativeSelect aria-label="Страница документа" className="max-w-full" value={sheet.id} onChange={(event) => onValueChange(event.currentTarget.value)}>
            {sheets.map((item, i) => <NativeSelectOption value={item.id} key={item.id}>{i + 1}. {item.label}</NativeSelectOption>)}
          </NativeSelect>
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Следующая страница" disabled={index === sheets.length - 1} onClick={() => move(1)}><ArrowRightIcon /></Button>
          <span role="status" className="ml-auto shrink-0 text-xs tabular-nums text-muted-foreground">{index + 1} из {sheets.length}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button type="button" variant="outline" size="icon-sm" aria-label="Уменьшить масштаб" disabled={zoom <= 75} onClick={() => setZoom((old) => old - 25)}><MinusIcon /></Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => setZoom(100)} aria-label={`Сбросить масштаб: ${zoom}%`}>{zoom}%</Button>
          <Button type="button" variant="outline" size="icon-sm" aria-label="Увеличить масштаб" disabled={zoom >= 200} onClick={() => setZoom((old) => old + 25)}><PlusIcon /></Button>
        </div>
        <div role="region" aria-label={`Страница: ${sheet.label}`} tabIndex={0} className="min-w-0 overflow-auto rounded-lg border bg-muted/40 p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onKeyDown={(event) => {
            if (event.currentTarget !== event.target || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
            if (event.key === "ArrowLeft" && index > 0) { event.preventDefault(); move(-1) }
            if (event.key === "ArrowRight" && index < sheets.length - 1) { event.preventDefault(); move(1) }
          }}>
          <div data-slot="document-page" className="mx-auto min-w-0 rounded-md border bg-card p-3" style={{ width: "100%", zoom: zoom / 100 }}>{sheet.content}</div>
        </div>
      </> : <p className="text-sm text-muted-foreground">В документе пока нет страниц.</p>}
    </section>
  )
}

export function RepeatableFieldGroup<T extends { id: string }>({ items, onChange, onAdd, renderItem, label = "Группы полей", minimum = 0, maximum = 10 }: {
  items: readonly T[]
  onChange: (items: T[]) => void
  onAdd: () => void
  renderItem: (item: T, index: number) => ReactNode
  label?: string
  minimum?: number
  maximum?: number
}) {
  const move = (index: number, change: number) => {
    const next = [...items]
    const target = index + change
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }
  return (
    <fieldset className="grid min-w-0 gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <ol className="grid gap-2">
        {items.map((item, index) => <li key={item.id} className="min-w-0 rounded-xl border bg-card p-2.5">
          <div className="mb-2 flex min-w-0 flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium">Позиция {index + 1}</p>
            <div className="flex items-center gap-1">
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Поднять позицию ${index + 1}`} disabled={!index} onClick={() => move(index, -1)}><ArrowUpIcon /></Button>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Опустить позицию ${index + 1}`} disabled={index === items.length - 1} onClick={() => move(index, 1)}><ArrowDownIcon /></Button>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Удалить позицию ${index + 1}`} disabled={items.length <= minimum} onClick={() => onChange(items.filter((entry) => entry.id !== item.id))}><XIcon /></Button>
            </div>
          </div>
          {renderItem(item, index)}
        </li>)}
      </ol>
      {!items.length && <p className="text-sm text-muted-foreground">Добавьте первую позицию.</p>}
      <Button type="button" variant="outline" size="sm" className="justify-self-start" disabled={items.length >= maximum} onClick={onAdd}><PlusIcon data-icon="inline-start" />Добавить позицию</Button>
      {items.length >= maximum && <p className="text-xs text-muted-foreground">Достигнут лимит: {maximum}.</p>}
    </fieldset>
  )
}
