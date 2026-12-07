import * as React from "react"
import { createPortal } from "react-dom"
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragMoveEvent,
  type DragStartEvent,
} from "@dnd-kit/core"
import {
  AlertTriangleIcon,
  ArrowDownIcon,
  CheckCircle2Icon,
  CopyIcon,
  CopyPlusIcon,
  InboxIcon,
  MinusIcon,
  PlusIcon,
  Maximize2Icon,
  Minimize2Icon,
  RotateCcwIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react"
import { cn } from "cn"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  bottom,
  checkLayout,
  clampRect,
  COLS,
  compact,
  firstFree,
  place,
  toCode,
  type Block,
  type BlockKind,
} from "./grid"

/*
 * Конструктор экрана: палитра компонентов → сетка 12 колонок внутри каркаса платформы.
 * Каркас (меню, шапка) не редактируется — у него фиксированные места. Двигается только рабочая область.
 * Мышь/касание — перетаскивание (dnd-kit), клавиатура — стрелки двигают, Shift+стрелки меняют размер.
 */

const ROW = 36 // высота ряда, px
const GAP = 8

type Def = { title: string; group: string; w: number; h: number; hint: string }

export const KINDS: Record<BlockKind, Def> = {
  "page-header": {
    title: "Заголовок страницы",
    group: "Заголовок",
    w: 8,
    h: 2,
    hint: "h1 и контекст",
  },
  tabs: {
    title: "Вкладки",
    group: "Заголовок",
    w: 12,
    h: 1,
    hint: "под заголовком",
  },
  primary: {
    title: "Главная кнопка",
    group: "Действия",
    w: 2,
    h: 1,
    hint: "одна на экран",
  },
  button: {
    title: "Кнопка",
    group: "Действия",
    w: 2,
    h: 1,
    hint: "второстепенная",
  },
  "actions-bar": {
    title: "Панель действий",
    group: "Действия",
    w: 12,
    h: 1,
    hint: "низ формы",
  },
  toolbar: {
    title: "Поиск и фильтры",
    group: "Данные",
    w: 12,
    h: 1,
    hint: "над таблицей",
  },
  table: {
    title: "Таблица",
    group: "Данные",
    w: 12,
    h: 6,
    hint: "реестр записей",
  },
  kpi: {
    title: "Показатель",
    group: "Данные",
    w: 3,
    h: 2,
    hint: "KPI-карточка",
  },
  chart: {
    title: "График",
    group: "Данные",
    w: 6,
    h: 5,
    hint: "карточка графика",
  },
  list: { title: "Список", group: "Данные", w: 4, h: 5, hint: "строки Item" },
  card: {
    title: "Карточка",
    group: "Данные",
    w: 4,
    h: 4,
    hint: "блок с заголовком",
  },
  details: {
    title: "Описание записи",
    group: "Данные",
    w: 6,
    h: 4,
    hint: "поле — значение",
  },
  form: { title: "Форма", group: "Ввод", w: 6, h: 5, hint: "группа полей" },
  field: { title: "Поле", group: "Ввод", w: 3, h: 2, hint: "подпись + ввод" },
  alert: {
    title: "Предупреждение",
    group: "Состояния",
    w: 12,
    h: 1,
    hint: "Alert",
  },
  empty: {
    title: "Пустое состояние",
    group: "Состояния",
    w: 6,
    h: 4,
    hint: "нет данных",
  },
}

const GROUPS = ["Заголовок", "Действия", "Данные", "Ввод", "Состояния"]

let seq = 0
const newId = () => `b${Date.now().toString(36)}${(seq++).toString(36)}`

const b = (
  kind: BlockKind,
  x: number,
  y: number,
  w?: number,
  h?: number
): Block => ({
  id: newId(),
  kind,
  x,
  y,
  w: w ?? KINDS[kind].w,
  h: h ?? KINDS[kind].h,
})

const TEMPLATES: { id: string; title: string; make: () => Block[] }[] = [
  {
    id: "registry",
    title: "Реестр",
    make: () => [
      b("page-header", 0, 0, 8),
      b("button", 8, 0),
      b("primary", 10, 0),
      b("toolbar", 0, 2),
      b("table", 0, 3, 12, 7),
    ],
  },
  {
    id: "card",
    title: "Карточка",
    make: () => [
      b("page-header", 0, 0, 10),
      b("primary", 10, 0),
      b("tabs", 0, 2),
      b("details", 0, 3, 8, 5),
      b("list", 8, 3, 4, 5),
    ],
  },
  {
    id: "form",
    title: "Форма",
    make: () => [
      b("page-header", 0, 0, 12),
      b("form", 0, 2, 8, 6),
      b("alert", 8, 2, 4, 2),
      b("actions-bar", 0, 8),
    ],
  },
  {
    id: "dashboard",
    title: "Дашборд",
    make: () => [
      b("page-header", 0, 0, 12),
      b("kpi", 0, 2),
      b("kpi", 3, 2),
      b("kpi", 6, 2),
      b("kpi", 9, 2),
      b("chart", 0, 4, 8, 5),
      b("list", 8, 4, 4, 5),
    ],
  },
]

/* ── Хранение ── */

const STORAGE_KEY = "mgc-screen-builder"

function load(): Block[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const arr = JSON.parse(raw) as Block[]
      if (Array.isArray(arr) && arr.every((x) => x && x.kind in KINDS))
        return compact(arr.map(clampRect))
    }
  } catch {
    /* нет хранилища — начинаем с шаблона */
  }
  return TEMPLATES[0].make()
}

function save(blocks: Block[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blocks))
  } catch {
    /* хранилище недоступно — раскладка живёт до перезагрузки */
  }
}

/* ── Превью компонентов (условные, в духе схем страницы) ── */

const Line = ({
  w = "w-full",
  className,
}: {
  w?: string
  className?: string
}) => (
  <span
    aria-hidden
    className={cn(
      "block h-1.5 shrink-0 rounded-full bg-foreground/12",
      w,
      className
    )}
  />
)

function Preview({ kind }: { kind: BlockKind }) {
  switch (kind) {
    case "page-header":
      return (
        <span className="flex h-full flex-col justify-center gap-1.5 px-1">
          <span className="text-[14px] leading-none font-semibold">
            Заголовок страницы
          </span>
          <span className="text-[11px] text-muted-foreground">
            Площадка · смена · обновлено в 08:40
          </span>
        </span>
      )
    case "tabs":
      return (
        <span className="flex h-full items-end gap-3 border-b px-1 text-[12px]">
          <span className="border-b-2 border-module-strong pb-1 font-medium">
            Общее
          </span>
          <span className="pb-1 text-muted-foreground">История</span>
          <span className="pb-1 text-muted-foreground">Файлы</span>
        </span>
      )
    case "primary":
      return (
        <span className="flex h-full items-center justify-center rounded-md bg-primary text-[12px] font-medium text-primary-foreground">
          <PlusIcon className="mr-1 size-3.5" />
          Создать
        </span>
      )
    case "button":
      return (
        <span className="flex h-full items-center justify-center rounded-md border bg-background text-[12px] font-medium">
          Экспорт
        </span>
      )
    case "actions-bar":
      return (
        <span className="flex h-full items-center justify-end gap-1.5 border-t px-1">
          <span className="rounded-md border bg-background px-2 py-1 text-[11px]">
            Отмена
          </span>
          <span className="rounded-md bg-primary px-2 py-1 text-[11px] text-primary-foreground">
            Сохранить
          </span>
        </span>
      )
    case "toolbar":
      return (
        <span className="flex h-full items-center gap-1.5 px-1 text-[11px] text-muted-foreground">
          <span className="inline-flex h-6 w-32 items-center gap-1 rounded-md border bg-background px-1.5">
            <SearchIcon className="size-3" />
            Найти
          </span>
          <span className="rounded-md border bg-background px-1.5 py-1">
            Статус
          </span>
          <span className="ml-auto rounded-md border bg-background px-1.5 py-1">
            Вид
          </span>
        </span>
      )
    case "table":
      return (
        <span className="flex h-full flex-col gap-0 overflow-hidden px-1 text-[11px]">
          <span className="flex gap-3 border-b py-1.5 font-medium text-muted-foreground">
            <span className="w-1/4">Номер</span>
            <span className="w-1/3">Название</span>
            <span>Статус</span>
          </span>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="flex items-center gap-3 border-b py-2">
              <Line w="w-1/4" />
              <Line w="w-1/3" />
              <Line w="w-1/6" />
            </span>
          ))}
        </span>
      )
    case "kpi":
      return (
        <span className="flex h-full flex-col justify-center gap-1 px-1">
          <span className="text-[11px] text-muted-foreground">OEE смены</span>
          <span className="text-[18px] leading-none font-semibold tabular-nums">
            {(78.4).toLocaleString("ru-RU")} %
          </span>
        </span>
      )
    case "chart":
      return (
        <span className="flex h-full flex-col gap-1.5 px-1">
          <span className="text-[12px] font-medium">Выпуск по часам</span>
          <span className="flex min-h-0 flex-1 items-end gap-1">
            {[40, 65, 50, 80, 72, 90, 60, 85, 70, 95].map((v, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm bg-chart-1"
                style={{ height: `${v}%` }}
              />
            ))}
          </span>
        </span>
      )
    case "list":
      return (
        <span className="flex h-full flex-col gap-2 overflow-hidden px-1 pt-1">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="size-5 shrink-0 rounded-md bg-foreground/8" />
              <Line w={i % 2 ? "w-2/3" : "w-4/5"} />
            </span>
          ))}
        </span>
      )
    case "card":
      return (
        <span className="flex h-full flex-col gap-1.5 px-1 pt-1">
          <span className="text-[12px] font-medium">Карточка</span>
          <Line w="w-4/5" />
          <Line w="w-3/5" />
          <Line w="w-2/3" />
        </span>
      )
    case "details":
      return (
        <span className="grid h-full grid-cols-[auto_1fr] content-start gap-x-3 gap-y-2.5 overflow-hidden px-1 pt-1 text-[11px]">
          {["Участок", "Станок", "Мастер", "Срок", "Статус", "Причина"].map(
            (t, i) => (
              <React.Fragment key={t}>
                <span className="text-muted-foreground">{t}</span>
                <Line w={i % 2 ? "w-1/2" : "w-2/3"} className="self-center" />
              </React.Fragment>
            )
          )}
        </span>
      )
    case "form":
      return (
        <span className="flex h-full flex-col gap-2 overflow-hidden px-1 pt-1">
          {["Название", "Участок", "Описание"].map((t) => (
            <span key={t} className="flex flex-col gap-1">
              <span className="text-[11px] font-medium">{t}</span>
              <span className="h-6 rounded-md border bg-background" />
            </span>
          ))}
        </span>
      )
    case "field":
      return (
        <span className="flex h-full flex-col justify-center gap-1 px-1">
          <span className="text-[11px] font-medium">Поле</span>
          <span className="h-6 rounded-md border bg-background" />
        </span>
      )
    case "alert":
      return (
        <span className="flex h-full items-center gap-1.5 rounded-md bg-warning-soft px-2 text-[11px] text-warning">
          <AlertTriangleIcon className="size-3.5 shrink-0" />
          <span className="truncate">Плановый простой станка с 14:00</span>
        </span>
      )
    case "empty":
      return (
        <span className="flex h-full flex-col items-center justify-center gap-1 text-center text-[11px] text-muted-foreground">
          <InboxIcon className="size-5" />
          Нет записей
        </span>
      )
  }
}

/* ── Палитра ── */

function PaletteItem({
  kind,
  onAdd,
}: {
  kind: BlockKind
  onAdd: (k: BlockKind) => void
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `new:${kind}`,
    data: { kind },
  })
  const def = KINDS[kind]
  return (
    <button
      ref={setNodeRef}
      type="button"
      data-dnd-src
      {...attributes}
      {...listeners}
      onClick={() => onAdd(kind)}
      aria-label={`Добавить на экран: ${def.title}`}
      className={cn(
        "flex w-full cursor-grab touch-none items-center gap-2 rounded-lg border bg-card px-2.5 py-2 text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing",
        isDragging && "opacity-50"
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[13px] font-medium">{def.title}</span>
        <span className="truncate text-[11px] text-muted-foreground">
          {def.hint}
        </span>
      </span>
      <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
        {def.w}×{def.h}
      </span>
    </button>
  )
}

/* ── Блок на холсте ── */

function CanvasBlock({
  block,
  selected,
  ghost,
  onSelect,
  onKey,
  onResizeStart,
}: {
  block: Block
  selected: boolean
  ghost: boolean
  onSelect: () => void
  onKey: (e: React.KeyboardEvent) => void
  onResizeStart: (e: React.PointerEvent) => void
}) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: block.id,
    data: { blockId: block.id },
  })
  const def = KINDS[block.kind]
  const style: React.CSSProperties = {
    gridColumn: `${block.x + 1} / span ${block.w}`,
    gridRow: `${block.y + 1} / span ${block.h}`,
  }
  if (ghost) {
    return (
      <div
        aria-hidden
        style={style}
        className="rounded-lg border-2 border-dashed border-foreground/30 bg-foreground/5"
      />
    )
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      role="button"
      data-dnd-src
      tabIndex={0}
      aria-pressed={selected}
      aria-roledescription="блок экрана"
      aria-label={`${def.title}: колонки ${block.x + 1}–${block.x + block.w}, ряд ${block.y + 1}, высота ${block.h}`}
      onClick={onSelect}
      onKeyDown={onKey}
      className={cn(
        "group/block relative min-w-0 cursor-grab touch-none overflow-hidden rounded-lg border bg-card p-1.5 shadow-2xs transition-[box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing",
        selected && "border-foreground/50 bg-selected ring-2 ring-ring/40"
      )}
    >
      <Preview kind={block.kind} />
      <span className="pointer-events-none absolute top-1 right-1 rounded bg-foreground px-1 py-0.5 text-[10px] leading-none text-background opacity-0 group-hover/block:opacity-90 group-focus-visible/block:opacity-90">
        {def.title}
      </span>
      {selected && (
        <span
          aria-hidden
          onPointerDown={onResizeStart}
          className="absolute right-0 bottom-0 size-4 cursor-se-resize rounded-tl-md border-t border-l bg-background"
        />
      )}
    </div>
  )
}

/* ── Холст ── */

function Canvas({
  children,
  rows,
  gridRef,
}: {
  children: React.ReactNode
  rows: number
  gridRef: React.RefObject<HTMLDivElement | null>
}) {
  const { setNodeRef, isOver } = useDroppable({ id: "canvas" })
  return (
    <div
      ref={(el) => {
        setNodeRef(el)
        gridRef.current = el
      }}
      className={cn(
        "relative grid min-w-0 rounded-lg transition-colors",
        isOver && "bg-foreground/[0.03]"
      )}
      style={{
        gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
        gridAutoRows: `${ROW}px`,
        gap: GAP,
        minHeight: rows * (ROW + GAP) - GAP,
        backgroundImage:
          "repeating-linear-gradient(to right, transparent 0, transparent calc((100% + 8px) / 12 - 8px), color-mix(in oklch, var(--foreground) 4%, transparent) calc((100% + 8px) / 12 - 8px), color-mix(in oklch, var(--foreground) 4%, transparent) calc((100% + 8px) / 12))",
      }}
    >
      {children}
    </div>
  )
}

/* ── Конструктор ── */

export function ScreenBuilder() {
  const [blocks, setBlocksState] = React.useState<Block[]>(load)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const [drag, setDrag] = React.useState<{
    id: string
    kind: BlockKind
    w: number
    h: number
    px: number
  } | null>(null)
  const [ghost, setGhost] = React.useState<Block | null>(null)
  const [shell, setShell] = React.useState(true)
  const [showCode, setShowCode] = React.useState(false)
  const [full, setFull] = React.useState(false)

  // на весь экран: прокрутка страницы под конструктором выключена, Esc — выход (если не идёт перетаскивание)
  React.useEffect(() => {
    if (!full) return
    const prev = document.body.style.overflow
    // страницу под слоем прокручиваем наверх: dnd-kit учитывает прокрутку окна, и координаты блоков иначе съезжают
    const scrollY = window.scrollY
    window.scrollTo(0, 0)
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        !e.defaultPrevented &&
        !(e.target as HTMLElement)?.closest?.(
          '[aria-roledescription="блок экрана"]'
        )
      )
        setFull(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.scrollTo(0, scrollY)
      window.removeEventListener("keydown", onKey)
    }
  }, [full])
  const [announce, setAnnounce] = React.useState("")
  const gridRef = React.useRef<HTMLDivElement | null>(null)

  const setBlocks = (next: Block[]) => {
    setBlocksState(next)
    save(next)
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    })
  )

  const step = () => {
    const el = gridRef.current
    const width = el?.getBoundingClientRect().width ?? 600
    return {
      col: (width + GAP) / COLS,
      row: ROW + GAP,
      rect: el?.getBoundingClientRect(),
    }
  }

  /*
   * Координаты считаем от указателя (точка нажатия + смещение), а не от прямоугольников dnd-kit:
   * в полноэкранном слое (position: fixed) dnd-kit прибавляет прокрутку страницы и промахивается.
   */
  const grabRef = React.useRef({ sx: 0, sy: 0, gx: 0, gy: 0 })
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null)

  /** Ячейка под левым верхним углом перетаскиваемого элемента. */
  const cellOf = (e: DragMoveEvent) => {
    const { col, row, rect } = step()
    if (!rect) return null
    const { sx, sy, gx, gy } = grabRef.current
    const px = sx + e.delta.x
    const py = sy + e.delta.y
    if (!isInside(px, py, rect)) return null
    return {
      x: Math.round((px - gx - rect.left) / col),
      y: Math.max(0, Math.round((py - gy - rect.top) / row)),
    }
  }

  const onDragStart = (e: DragStartEvent) => {
    const kind = e.active.data.current?.kind as BlockKind | undefined
    const blockId = e.active.data.current?.blockId as string | undefined
    const px = step().col
    const ev = e.activatorEvent as PointerEvent | TouchEvent
    const pt = "touches" in ev ? ev.touches[0] : ev
    const src = (ev.target as Element | null)
      ?.closest("[data-dnd-src]")
      ?.getBoundingClientRect()
    const gx = src ? pt.clientX - src.left : 0
    const gy = src ? pt.clientY - src.top : 0
    // из палитры берём блок «за левый верхний угол», с холста — там, где схватили
    grabRef.current = {
      sx: pt.clientX,
      sy: pt.clientY,
      gx: kind ? Math.min(gx, 24) : gx,
      gy: kind ? Math.min(gy, 18) : gy,
    }
    setPos({
      x: pt.clientX - grabRef.current.gx,
      y: pt.clientY - grabRef.current.gy,
    })
    if (kind)
      setDrag({
        id: `new:${kind}:${newId()}`,
        kind,
        w: KINDS[kind].w,
        h: KINDS[kind].h,
        px,
      })
    else if (blockId) {
      const bl = blocks.find((x) => x.id === blockId)
      if (bl) {
        setDrag({ id: bl.id, kind: bl.kind, w: bl.w, h: bl.h, px })
        setSelectedId(bl.id)
      }
    }
  }

  const onDragMove = (e: DragMoveEvent) => {
    if (!drag) return
    const g = grabRef.current
    setPos({ x: g.sx + e.delta.x - g.gx, y: g.sy + e.delta.y - g.gy })
    const c = cellOf(e)
    if (!c) return setGhost(null)
    const next = clampRect({
      id: drag.id,
      kind: drag.kind,
      x: c.x,
      y: c.y,
      w: drag.w,
      h: drag.h,
    })
    if (!ghost || ghost.x !== next.x || ghost.y !== next.y) setGhost(next)
  }

  const onDragEnd = () => {
    const g = ghost
    setPos(null)
    setGhost(null)
    setDrag(null)
    if (!g) return
    const isNew = !blocks.some((x) => x.id === g.id)
    const moved = isNew ? { ...g, id: newId() } : g
    const next = place(blocks, moved)
    setBlocks(next)
    setSelectedId(moved.id)
    setAnnounce(
      `${KINDS[moved.kind].title} ${isNew ? "добавлен" : "перемещён"}: колонка ${moved.x + 1}, ряд ${next.find((x) => x.id === moved.id)!.y + 1}.`
    )
  }

  const addBlock = (kind: BlockKind) => {
    const def = KINDS[kind]
    const pos = firstFree(blocks, def.w, def.h)
    const nb: Block = { id: newId(), kind, ...pos, w: def.w, h: def.h }
    setBlocks(compact([...blocks, nb]))
    setSelectedId(nb.id)
    setAnnounce(`${def.title} добавлен на экран.`)
  }

  const update = (id: string, patch: Partial<Block>) => {
    const cur = blocks.find((x) => x.id === id)
    if (!cur) return
    setBlocks(place(blocks, clampRect({ ...cur, ...patch })))
  }

  const remove = (id: string) => {
    const cur = blocks.find((x) => x.id === id)
    setBlocks(compact(blocks.filter((x) => x.id !== id)))
    setSelectedId(null)
    if (cur) setAnnounce(`${KINDS[cur.kind].title} убран с экрана.`)
  }

  const duplicate = (id: string) => {
    const cur = blocks.find((x) => x.id === id)
    if (!cur) return
    const copy = { ...cur, id: newId(), y: cur.y + cur.h }
    setBlocks(place(blocks, copy))
    setSelectedId(copy.id)
  }

  const onBlockKey = (bl: Block) => (e: React.KeyboardEvent) => {
    const d = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[e.key]
    if (d) {
      e.preventDefault()
      setSelectedId(bl.id)
      if (e.shiftKey) update(bl.id, { w: bl.w + d[0], h: bl.h + d[1] })
      else update(bl.id, { x: bl.x + d[0], y: bl.y + d[1] })
      return
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault()
      remove(bl.id)
    } else if (e.key === "Escape") setSelectedId(null)
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      setSelectedId(bl.id)
    }
  }

  /* Изменение размера — уголком выбранного блока */
  const resizeStart = (bl: Block) => (e: React.PointerEvent) => {
    e.stopPropagation()
    e.preventDefault()
    const { col, row } = step()
    const sx = e.clientX
    const sy = e.clientY
    let last = { w: bl.w, h: bl.h }
    const move = (ev: PointerEvent) => {
      const w = Math.max(
        1,
        Math.min(COLS - bl.x, bl.w + Math.round((ev.clientX - sx) / col))
      )
      const h = Math.max(
        1,
        Math.min(16, bl.h + Math.round((ev.clientY - sy) / row))
      )
      if (w !== last.w || h !== last.h) {
        last = { w, h }
        setGhost({ ...bl, w, h })
      }
    }
    const up = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      setGhost(null)
      setBlocksState((prev) => {
        const next = place(prev, { ...bl, ...last })
        save(next)
        return next
      })
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
  }

  // во время перетаскивания показываем, как раздвинутся соседи
  const shown = React.useMemo(
    () => (ghost ? place(blocks, ghost) : blocks),
    [blocks, ghost]
  )
  const rows = Math.max(12, bottom(shown) + 3)
  const findings = React.useMemo(() => checkLayout(blocks), [blocks])
  const selected = blocks.find((x) => x.id === selectedId) ?? null
  const code = React.useMemo(() => toCode(blocks), [blocks])

  const copy = async (text: string, what: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success(`${what} скопирован`)
    } catch {
      toast.error("Не удалось скопировать — выделите текст вручную")
    }
  }

  const view = (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-4",
        full && "fixed inset-0 z-50 overflow-y-auto bg-background p-4 sm:p-6"
      )}
      data-testid="screen-builder"
      data-full={full || undefined}
      role={full ? "dialog" : undefined}
      aria-modal={full || undefined}
      aria-label={full ? "Конструктор экрана" : undefined}
    >
      {/* Панель конструктора */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">Начать с шаблона:</span>
        {TEMPLATES.map((t) => (
          <Button
            key={t.id}
            variant="outline"
            size="sm"
            onClick={() => {
              setBlocks(t.make())
              setSelectedId(null)
              setAnnounce(`Загружен шаблон «${t.title}».`)
            }}
          >
            {t.title}
          </Button>
        ))}
        <Button variant="ghost" size="sm" onClick={() => setBlocks([])}>
          <RotateCcwIcon />
          Очистить
        </Button>
        <span className="ml-auto flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            aria-pressed={shell}
            onClick={() => setShell((v) => !v)}
          >
            {shell ? "Скрыть каркас" : "Показать каркас"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? "Скрыть код" : "Код раскладки"}
          </Button>
          <Button
            size="sm"
            variant={full ? "default" : "outline"}
            aria-pressed={full}
            onClick={() => setFull((v) => !v)}
          >
            {full ? <Minimize2Icon /> : <Maximize2Icon />}
            {full ? "Свернуть (Esc)" : "На весь экран"}
          </Button>
        </span>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[13.5rem_minmax(0,1fr)]">
        {/* Палитра */}
        <aside aria-label="Компоненты" className="flex min-w-0 flex-col gap-3">
          <p className="text-[13px] text-muted-foreground">
            Перетащите на экран или нажмите, чтобы добавить.
          </p>
          <div
            className={cn(
              "grid grid-cols-2 gap-x-2 gap-y-3 sm:grid-cols-3 lg:grid-cols-1 lg:overflow-y-auto lg:pr-1",
              full ? "lg:max-h-[calc(100svh-8rem)]" : "lg:max-h-[38rem]"
            )}
          >
            {GROUPS.map((g) => (
              <div
                key={g}
                className="col-span-full flex flex-col gap-1.5 sm:col-span-1 lg:col-span-full"
              >
                <span className="text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                  {g}
                </span>
                {(Object.keys(KINDS) as BlockKind[])
                  .filter((k) => KINDS[k].group === g)
                  .map((k) => (
                    <PaletteItem key={k} kind={k} onAdd={addBlock} />
                  ))}
              </div>
            ))}
          </div>
        </aside>

        {/* Экран */}
        <div className="@container min-w-0">
          <div
            className={cn(
              "grid min-w-0 gap-2 rounded-xl border bg-muted/40 p-2",
              shell &&
                "grid-cols-[3rem_minmax(0,1fr)] @2xl:grid-cols-[10rem_minmax(0,1fr)]"
            )}
          >
            {shell && (
              <div
                aria-label="Боковое меню — место фиксировано"
                className="dark flex flex-col gap-2 rounded-lg bg-sidebar p-2 text-[11px] text-sidebar-foreground"
              >
                <span className="hidden font-semibold @2xl:block">Меню</span>
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    <span className="size-4 shrink-0 rounded bg-sidebar-foreground/20" />
                    <Line
                      w={i % 2 ? "w-3/5" : "w-4/5"}
                      className="hidden bg-sidebar-foreground/20 @2xl:block"
                    />
                  </span>
                ))}
                <span className="mt-auto flex items-center gap-1.5 rounded-md bg-sidebar-foreground/8 p-1.5">
                  <span className="size-4 shrink-0 rounded-full bg-muted" />
                  <span className="hidden truncate @2xl:inline">
                    ФИО · роль
                  </span>
                </span>
              </div>
            )}
            <div className="flex min-w-0 flex-col gap-2">
              {shell && (
                <div className="flex h-9 items-center gap-2 rounded-lg border bg-background px-2 text-[11px] text-muted-foreground">
                  <span className="truncate">Модуль › Раздел</span>
                  <span className="ml-auto hidden items-center gap-1 rounded-md border px-1.5 py-0.5 @md:inline-flex">
                    <SearchIcon className="size-3" />
                    Поиск
                  </span>
                  <span className="text-[10px]">шапка фиксирована</span>
                </div>
              )}
              <div
                className="min-w-0 rounded-lg bg-background p-2"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setSelectedId(null)
                }}
              >
                <Canvas rows={rows} gridRef={gridRef}>
                  {shown.map((bl) => (
                    <CanvasBlock
                      key={bl.id}
                      block={bl}
                      selected={bl.id === selectedId}
                      ghost={!!ghost && bl.id === ghost.id}
                      onSelect={() => setSelectedId(bl.id)}
                      onKey={onBlockKey(bl)}
                      onResizeStart={resizeStart(bl)}
                    />
                  ))}
                  {blocks.length === 0 && !ghost && (
                    <div className="pointer-events-none col-span-full row-span-4 row-start-4 flex flex-col items-center justify-center gap-1 text-center text-sm text-muted-foreground">
                      <ArrowDownIcon className="size-5" />
                      Перетащите сюда компонент из палитры
                    </div>
                  )}
                </Canvas>
              </div>
            </div>
          </div>
          <p className="mt-2 text-[12px] text-muted-foreground">
            Клавиатура: Tab — к блоку, стрелки — сдвинуть, Shift + стрелки —
            размер, Delete — убрать. Мышью: тяните блок, уголок справа внизу —
            размер.
          </p>
        </div>

        {/* Свойства и проверка */}
        <div className="grid min-w-0 gap-4 md:grid-cols-2 lg:col-start-2">
          <section
            aria-label="Свойства блока"
            className="flex flex-col gap-3 rounded-xl border p-3"
          >
            <h3 className="text-sm font-semibold">
              {selected ? KINDS[selected.kind].title : "Блок не выбран"}
            </h3>
            {selected ? (
              <>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[12px] text-muted-foreground">
                    Ширина, колонок из 12
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {[2, 3, 4, 6, 8, 12].map((w) => (
                      <Button
                        key={w}
                        size="xs"
                        variant={selected.w === w ? "default" : "outline"}
                        aria-pressed={selected.w === w}
                        onClick={() => update(selected.id, { w })}
                      >
                        {w === 12 ? "Вся" : w}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-muted-foreground">
                    Высота, рядов
                  </span>
                  <Button
                    size="icon-xs"
                    variant="outline"
                    aria-label="Уменьшить высоту"
                    onClick={() => update(selected.id, { h: selected.h - 1 })}
                  >
                    <MinusIcon />
                  </Button>
                  <span className="w-5 text-center text-sm tabular-nums">
                    {selected.h}
                  </span>
                  <Button
                    size="icon-xs"
                    variant="outline"
                    aria-label="Увеличить высоту"
                    onClick={() => update(selected.id, { h: selected.h + 1 })}
                  >
                    <PlusIcon />
                  </Button>
                </div>
                <p className="text-[12px] text-muted-foreground tabular-nums">
                  Колонки {selected.x + 1}–{selected.x + selected.w}, ряд{" "}
                  {selected.y + 1}
                </p>
                <div className="flex gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => duplicate(selected.id)}
                  >
                    <CopyPlusIcon />
                    Дублировать
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => remove(selected.id)}
                  >
                    <Trash2Icon />
                    Убрать
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-[13px] text-muted-foreground">
                Нажмите на блок на экране, чтобы изменить ширину, высоту или
                убрать его.
              </p>
            )}
          </section>

          <section
            aria-label="Проверка по правилам"
            className="flex flex-col gap-2 rounded-xl border p-3"
          >
            <h3 className="text-sm font-semibold">Проверка по правилам</h3>
            <ul className="flex flex-col gap-2" aria-live="polite">
              {findings.map((f) => (
                <li key={f.text} className="flex gap-2 text-[13px]">
                  {f.tone === "ok" ? (
                    <CheckCircle2Icon
                      className="mt-0.5 size-4 shrink-0 text-success"
                      aria-label="Готово"
                    />
                  ) : (
                    <AlertTriangleIcon
                      className="mt-0.5 size-4 shrink-0 text-warning"
                      aria-label="Замечание"
                    />
                  )}
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {showCode && (
        <div className="flex min-w-0 flex-col gap-2 rounded-xl border bg-muted/40 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium">
              Раскладка для разработчика
            </span>
            <span className="ml-auto flex gap-1.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => copy(code, "Код")}
              >
                <CopyIcon />
                Скопировать JSX
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  copy(
                    JSON.stringify(
                      blocks.map(({ kind, x, y, w, h }) => ({
                        kind,
                        x,
                        y,
                        w,
                        h,
                      })),
                      null,
                      2
                    ),
                    "JSON"
                  )
                }
              >
                <CopyIcon />
                Скопировать JSON
              </Button>
            </span>
          </div>
          <pre className="max-h-80 overflow-auto rounded-lg bg-background p-3 font-mono text-[12px] leading-relaxed">
            {code}
          </pre>
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {announce}
      </span>
    </div>
  )

  return (
    <DndContext
      // при переходе в полноэкранный режим узлы перемонтируются в портал — контекст тоже заводим заново, иначе dnd-kit помнит старые координаты
      key={full ? "full" : "page"}
      sensors={sensors}
      onDragStart={onDragStart}
      onDragMove={onDragMove}
      onDragEnd={onDragEnd}
      onDragCancel={() => {
        setGhost(null)
        setDrag(null)
        setPos(null)
      }}
    >
      {full ? createPortal(view, document.body) : view}

      {drag &&
        pos &&
        createPortal(
          <div
            aria-hidden
            className="pointer-events-none fixed z-[100] overflow-hidden rounded-lg border bg-card p-1.5 opacity-90 shadow-lg"
            style={{
              left: pos.x,
              top: pos.y,
              width: drag.w * drag.px - GAP,
              height: drag.h * (ROW + GAP) - GAP,
            }}
          >
            <Preview kind={drag.kind} />
          </div>,
          document.body
        )}
    </DndContext>
  )
}

function isInside(x: number, y: number, r: DOMRect) {
  return (
    x >= r.left - 40 && x <= r.right && y >= r.top - 40 && y <= r.bottom + 80
  )
}
