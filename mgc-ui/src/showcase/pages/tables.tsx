import * as React from "react"
import type { ColumnDef } from "@tanstack/react-table"
import {
  ArchiveIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  PencilIcon,
  SignalHighIcon,
  SignalLowIcon,
  SignalMediumIcon,
  SirenIcon,
  Trash2Icon,
  UserIcon,
} from "lucide-react"
import { toast } from "sonner"

import { DataTable, DataTableColumnHeader, runQuery, selectColumn, type FacetFilter, type TableQuery } from "@/components/mgc/data-table"
import { StatusBadge, STATUS_LIST } from "@/components/mgc/status-badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Table, TableCaption, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DocPage, DocSection, Example, PropsTable, Rules } from "../doc"
import { AREAS, PRIORITY_LABEL, REQUESTS, type Priority, type Request } from "../data"

/* ── Ячейки ── */

const PRIORITY_ICON: Record<Priority, React.ReactNode> = {
  critical: <SirenIcon className="size-4 text-destructive" />,
  high: <SignalHighIcon className="size-4 text-foreground" />,
  normal: <SignalMediumIcon className="size-4 text-muted-foreground" />,
  low: <SignalLowIcon className="size-4 text-muted-foreground" />,
}

export function PriorityCell({ p }: { p: Priority }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {PRIORITY_ICON[p]}
      <span className={p === "critical" ? "font-medium text-destructive" : undefined}>{PRIORITY_LABEL[p]}</span>
    </span>
  )
}

export function RowActions({ id }: { id: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon-sm" onClick={(e) => e.stopPropagation()} />}
      >
        <MoreHorizontalIcon />
        <span className="sr-only">Действия с {id}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuGroup>
          <DropdownMenuItem><PencilIcon />Редактировать</DropdownMenuItem>
          <DropdownMenuItem><UserIcon />Назначить исполнителя</DropdownMenuItem>
          <DropdownMenuItem><ArchiveIcon />В архив</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onClick={() => toast(`Заявка ${id} удалена`)}><Trash2Icon />Удалить</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ── Колонки реестра заявок ── */

export const requestColumns: ColumnDef<Request, unknown>[] = [
  selectColumn<Request>(),
  {
    accessorKey: "id",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Номер" />,
    cell: ({ row }) => <span className="font-mono text-[13px]">{row.original.id}</span>,
    enableHiding: false,
    meta: { label: "Номер", mobile: "subtitle" },
  },
  {
    accessorKey: "equipment",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Оборудование" />,
    cell: ({ row }) => (
      <div className="flex min-w-0 flex-col" title={row.original.equipment}>
        <span className="truncate font-medium">{row.original.equipment}</span>
        <span className="font-mono text-[13px] text-muted-foreground">{row.original.code}</span>
      </div>
    ),
    meta: { label: "Оборудование", mobile: "title", grow: true },
  },
  {
    id: "area",
    accessorKey: "area",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Участок" />,
    cell: ({ row }) => <span className="text-muted-foreground">{row.original.area}</span>,
    meta: { label: "Участок", priority: 3 },
  },
  {
    id: "priority",
    accessorKey: "priority",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Приоритет" />,
    cell: ({ row }) => <PriorityCell p={row.original.priority} />,
    sortingFn: (a, b) => {
      const o: Priority[] = ["critical", "high", "normal", "low"]
      return o.indexOf(a.original.priority) - o.indexOf(b.original.priority)
    },
    meta: { label: "Приоритет", priority: 1 },
  },
  {
    accessorKey: "downtime",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Простой, мин" />,
    cell: ({ row }) => row.original.downtime.toLocaleString("ru-RU"),
    meta: { label: "Простой, мин", align: "right" },
  },
  {
    accessorKey: "assignee",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Исполнитель" />,
    cell: ({ row }) => <span className={row.original.assignee === "—" ? "text-muted-foreground" : undefined}>{row.original.assignee}</span>,
    meta: { label: "Исполнитель", priority: 2 },
  },
  {
    accessorKey: "createdTs",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Создана" />,
    cell: ({ row }) => <span className="text-muted-foreground tabular-nums">{row.original.created}</span>,
    meta: { label: "Создана", priority: 4 },
  },
  {
    id: "status",
    accessorKey: "status",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Статус" />,
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
    meta: { label: "Статус", mobile: "badge" },
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions id={row.original.id} />,
    enableSorting: false,
    enableHiding: false,
    meta: { mobile: "hidden" },
  },
]

export const requestFacets: FacetFilter[] = [
  { columnId: "status", title: "Статус", options: STATUS_LIST.map((s) => ({ value: s.key, label: s.label })) },
  { columnId: "priority", title: "Приоритет", options: (Object.keys(PRIORITY_LABEL) as Priority[]).map((p) => ({ value: p, label: PRIORITY_LABEL[p], icon: PRIORITY_ICON[p] })) },
  { columnId: "area", title: "Участок", options: AREAS.map((a) => ({ value: a, label: a })) },
]

/* ── Колонки с фильтрами в шапке ── */

const HEADER_FILTERS: Record<string, NonNullable<ColumnDef<Request, unknown>["meta"]>> = {
  equipment: { filter: "text" },
  area: { filter: "select" },
  priority: {
    filter: "select",
    filterOptions: (Object.keys(PRIORITY_LABEL) as Priority[]).map((p) => ({ value: p, label: PRIORITY_LABEL[p], icon: PRIORITY_ICON[p] })),
  },
  downtime: { filter: "range", unit: "мин" },
  createdTs: { filter: "date" },
  assignee: { filter: "select" },
  status: { filter: "select", filterOptions: STATUS_LIST.map((s) => ({ value: s.key, label: s.label })) },
}

/** Те же колонки реестра, но с фильтром в шапке: meta.filter задаёт его тип. */
export const requestColumnsWithHeaderFilters: ColumnDef<Request, unknown>[] = requestColumns.map((c) => {
  const key = c.id ?? ("accessorKey" in c ? String(c.accessorKey) : "")
  const extra = HEADER_FILTERS[key]
  return extra ? { ...c, meta: { ...c.meta, ...extra } } : c
})

/* ── Серверный режим: «сервер» — runQuery над 2 400 заявками с задержкой ответа ── */

const SERVER_ROWS: Request[] = Array.from({ length: 20 }, (_, k) =>
  REQUESTS.map((r, i) => ({ ...r, id: `ЗН-2026-${String(2400 - (k * 120 + i)).padStart(5, "0")}` }))
).flat()

/** Колонки для сервера: у фильтров-списков — варианты, иначе таблица возьмёт их из загруженной страницы. */
const serverColumns: ColumnDef<Request, unknown>[] = requestColumnsWithHeaderFilters.map((c) => {
  const key = c.id ?? ("accessorKey" in c ? String(c.accessorKey) : "")
  if (key === "area") return { ...c, meta: { ...c.meta, filterOptions: AREAS.map((a) => ({ value: a, label: a })) } }
  if (key === "assignee") return { ...c, meta: { ...c.meta, filter: undefined } }
  return c
})
const FILTER_KINDS = Object.fromEntries(
  serverColumns.flatMap((c) => {
    const key = c.id ?? ("accessorKey" in c ? String(c.accessorKey) : "")
    return c.meta?.filter ? [[key, c.meta.filter]] : []
  })
)

/** «Сервер»: ответ через 0,45 с, отмена — как у fetch (AbortError). */
function fakeApi(query: TableQuery, signal: AbortSignal) {
  return new Promise<{ rows: Request[]; rowCount: number }>((resolve, reject) => {
    const timer = setTimeout(
      () => resolve(runQuery(SERVER_ROWS, query, { value: (r, id) => r[id as keyof Request], filterKinds: FILTER_KINDS, searchIn: ["id", "equipment", "code"] })),
      450
    )
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(new DOMException("Запрос отменён", "AbortError"))
    })
  })
}

function ServerDataTable() {
  const [page, setPage] = React.useState<{ rows: Request[]; rowCount: number }>({ rows: [], rowCount: 0 })
  const [loading, setLoading] = React.useState(true)
  const [query, setQuery] = React.useState<TableQuery | null>(null)
  const [aborted, setAborted] = React.useState(0)
  // в приложении здесь fetch("/api/requests?…", { signal }); устаревший запрос таблица отменяет сама
  const load = async (q: TableQuery, { signal }: { signal: AbortSignal }) => {
    setQuery(q)
    setLoading(true)
    try {
      setPage(await fakeApi(q, signal))
    } catch (e) {
      if (!signal.aborted) throw e
      setAborted((n) => n + 1) // отменён — уже ушёл следующий запрос
    } finally {
      // отменён — загрузка продолжается: ответа ждёт следующий запрос
      if (!signal.aborted) setLoading(false)
    }
  }
  return (
    <div className="flex flex-col">
      <DataTable
        columns={serverColumns}
        data={page.rows}
        rowCount={page.rowCount}
        onQueryChange={load}
        loading={loading}
        getRowId={(r) => r.id}
        searchPlaceholder="Номер, оборудование, код"
        caption="Реестр заявок с сервера"
        today={new Date(2026, 10, 27)}
        className="rounded-none ring-0"
      />
      <pre aria-label="Последний запрос к серверу" data-aborted={aborted} className="border-t bg-muted/40 break-all whitespace-pre-wrap px-4 py-3 font-mono text-xs text-muted-foreground">
        {query ? JSON.stringify(query) : "…"}
      </pre>
    </div>
  )
}

/* ── Виртуальная прокрутка: журнал событий линии, 5 000 строк ── */

type LineEvent = { n: number; time: string; line: string; event: string; minutes: number }
const LINES = ["Линия сборки №1", "Линия сборки №2", "Линия окраски", "Прессовый участок"]
const EVENTS = ["Пуск", "Остановка", "Переналадка", "Нет комплектующих", "Авария", "Работа"]
const JOURNAL: LineEvent[] = Array.from({ length: 5000 }, (_, i) => {
  const t = new Date(Date.UTC(2026, 10, 27, 8) - i * 97_000)
  const pad = (v: number) => String(v).padStart(2, "0")
  return {
    n: 5000 - i,
    time: `${pad(t.getUTCDate())}.${pad(t.getUTCMonth() + 1)} ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:${pad(t.getUTCSeconds())}`,
    line: LINES[(i * 7) % LINES.length],
    event: EVENTS[(i * 5) % EVENTS.length],
    minutes: (i * 13) % 47,
  }
})
const journalColumns: ColumnDef<LineEvent, unknown>[] = [
  { accessorKey: "n", header: ({ column }) => <DataTableColumnHeader column={column} title="№" />, meta: { label: "№", align: "right", mobile: "subtitle" } },
  { accessorKey: "time", header: "Время", meta: { label: "Время" }, cell: ({ getValue }) => <span className="font-mono text-[13px]">{getValue() as string}</span> },
  { accessorKey: "line", header: ({ column }) => <DataTableColumnHeader column={column} title="Линия" />, meta: { label: "Линия", filter: "select", priority: 1 } },
  { accessorKey: "event", header: ({ column }) => <DataTableColumnHeader column={column} title="Событие" />, meta: { label: "Событие", mobile: "title", grow: true, filter: "select" } },
  { accessorKey: "minutes", header: ({ column }) => <DataTableColumnHeader column={column} title="Длительность" />, meta: { label: "Длительность", align: "right", filter: "range", unit: "мин" }, cell: ({ getValue }) => `${getValue() as number} мин` },
]

/* ── Карточка заявки в боковой панели ── */

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3 py-2.5 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="min-w-0">{children}</span>
    </div>
  )
}

export function RequestSheet({ request, onClose }: { request: Request | null; onClose: () => void }) {
  return (
    <Sheet open={!!request} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="sm:max-w-md">
        {request && (
          <>
            <SheetHeader>
              <SheetTitle className="font-mono">{request.id}</SheetTitle>
              <SheetDescription>{request.equipment} {request.code}</SheetDescription>
            </SheetHeader>
            <div className="divide-y px-4">
              <Detail label="Статус"><StatusBadge status={request.status} /></Detail>
              <Detail label="Приоритет"><PriorityCell p={request.priority} /></Detail>
              <Detail label="Участок">{request.area}</Detail>
              <Detail label="Простой"><span className="tabular-nums">{request.downtime} мин</span></Detail>
              <Detail label="Исполнитель">{request.assignee}</Detail>
              <Detail label="Создана"><span className="tabular-nums">{request.created}</span></Detail>
            </div>
            <SheetFooter className="flex-row justify-end">
              <Button variant="outline"><PencilIcon data-icon="inline-start" />Изменить</Button>
              <Button>Закрыть заявку</Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

/* ── Реестр целиком (используется на странице и в шаблоне) ── */

export function RequestsDataTable({ maxHeight, stickyHeader = 64 }: { maxHeight?: string; stickyHeader?: number | false }) {
  const [open, setOpen] = React.useState<Request | null>(null)
  return (
    <>
      <DataTable
        columns={requestColumns}
        data={REQUESTS}
        getRowId={(r) => r.id}
        searchPlaceholder="Номер, оборудование, код"
        facets={requestFacets}
        onRowClick={setOpen}
        maxHeight={maxHeight}
        stickyHeader={maxHeight || stickyHeader === false ? undefined : stickyHeader}
        caption="Реестр заявок на ремонт"
        toolbarActions={
          <Button variant="outline" onClick={() => toast("Формируем Excel…")}>
            <DownloadIcon data-icon="inline-start" /><span className="max-sm:sr-only">Экспорт</span>
          </Button>
        }
        bulkActions={(rows, clear) => (
          <>
            <Button size="sm" variant="outline" onClick={() => { toast.success(`Назначено: ${rows.length}`); clear() }}><UserIcon data-icon="inline-start" />Назначить</Button>
            <Button size="sm" variant="outline" onClick={() => { toast(`В архив: ${rows.length}`); clear() }}><ArchiveIcon data-icon="inline-start" />В архив</Button>
            <Button size="sm" variant="destructive" onClick={() => { toast(`Удалено: ${rows.length}`); clear() }}><Trash2Icon data-icon="inline-start" />Удалить</Button>
          </>
        )}
      />
      <RequestSheet request={open} onClose={() => setOpen(null)} />
    </>
  )
}

/* ── Компактная таблица для блоков дашборда ── */

export function RecentRequests({ rows }: { rows: Request[] }) {
  return (
    <Table data-density="compact">
      <TableCaption className="sr-only">Последние заявки на ремонт</TableCaption>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Номер</TableHead>
          <TableHead>Оборудование</TableHead>
          <TableHead className="text-right max-md:hidden">Простой, мин</TableHead>
          <TableHead>Статус</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-mono text-[13px]">{r.id}</TableCell>
            <TableCell className="max-w-48">
              <div className="truncate">{r.equipment}</div>
              <div className="font-mono text-[13px] text-muted-foreground">{r.code}</div>
            </TableCell>
            <TableCell className="text-right tabular-nums max-md:hidden">{r.downtime}</TableCell>
            <TableCell><StatusBadge status={r.status} /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/* ── Страница ── */

export function TablesPage() {
  const [loading, setLoading] = React.useState(false)
  return (
    <DocPage
      title="Таблицы"
      lead="DataTable — основной способ работы со списком сущностей: поиск, фильтры по значениям, сортировка, выбор колонок и плотности, массовые действия, пагинация. Горизонтальной прокрутки нет: не помещается — таблица сама скрывает второстепенные колонки, а совсем узко — показывает карточки. Строка открывает карточку записи — мышью, Enter или пробелом."
    >
      <DocSection title="DataTable: реестр заявок" description="120 заявок. Попробуйте: фильтр «Статус», сортировку по «Простой», выбор строк, Tab до строки и Enter. Переключите ширину превью: сначала уйдут «Создана», «Участок», «Исполнитель» (они остаются в меню «Вид» и в карточке записи), на телефоне — карточки.">
        <Example viewports className="block p-0">
          <RequestsDataTable />
        </Example>
      </DocSection>

      <DocSection
        title="Фильтры в шапке колонок"
        description="Воронка рядом с названием колонки — фильтр под тип данных: список значений с поиском и счётчиками (Статус, Приоритет, Участок, Исполнитель), «содержит» (Оборудование), число от–до (Простой), период (Создана). Включённые фильтры — плашками над таблицей, у каждой ✕ и «Сбросить все». Как в Excel: фильтруют там же, где смотрят."
      >
        <Example
          className="block p-0"
          code={`const columns: ColumnDef<Request, unknown>[] = [
  { accessorKey: "status",   header: ({ column }) => <DataTableColumnHeader column={column} title="Статус" />,
    meta: { label: "Статус", filter: "select", filterOptions: statuses } },     // список значений
  { accessorKey: "equipment", meta: { label: "Оборудование", filter: "text" } }, // «содержит»
  { accessorKey: "downtime",  meta: { label: "Простой", filter: "range", unit: "мин" } }, // от–до
  { accessorKey: "createdTs", meta: { label: "Создана", filter: "date" } },     // период, значение — мс
]

<DataTable columns={columns} data={rows} caption="Реестр заявок" />`}
        >
          <DataTable
            columns={requestColumnsWithHeaderFilters}
            data={REQUESTS}
            getRowId={(r) => r.id}
            searchPlaceholder="Номер, оборудование, код"
            caption="Реестр заявок, фильтры в шапке колонок"
            today={new Date(2026, 10, 27)}
            initialPageSize={10}
            className="rounded-none ring-0"
          />
        </Example>
        <Rules
          do={[
            "Фильтр в шапке — для таблиц, где фильтруют по многим колонкам (реестры, журналы); тип фильтра — по данным колонки.",
            "Числа — диапазон с единицей; даты — период с готовыми вариантами («Сегодня», «30 дней»).",
            "Включённые фильтры всегда видны плашками над таблицей — с ✕ и «Сбросить все».",
          ]}
          dont={[
            "Не дублируйте один и тот же фильтр и в шапке, и в панели над таблицей.",
            "Не ставьте фильтр на колонку с уникальными значениями (номер) — для неё есть поиск.",
          ]}
        />
      </DocSection>

      <DocSection
        title="Серверный режим"
        description="Реестр на тысячи записей не грузят в браузер целиком: страницы, сортировку, поиск и фильтры считает сервер. rowCount — сколько строк всего, data — текущая страница, onQueryChange — запрос (при первом показе и при каждом изменении, поиск — через 300 мс после ввода). Пока сервер отвечает — loading: строки остаются на месте, приглушённые. Здесь «сервер» — 2 400 заявок с задержкой 0,45 с; под таблицей — последний запрос."
      >
        <Example
          className="block p-0"
          code={`const [page, setPage] = useState({ rows: [], rowCount: 0 })
const [loading, setLoading] = useState(true)

async function load(query: TableQuery, { signal }: { signal: AbortSignal }) {
  // { pageIndex, pageSize, sorting: [{ id, desc }], search, filters: [{ id, value }] }
  setLoading(true)
  try {
    setPage(await api.requests(query, { signal })) // → { rows, rowCount }; fetch(url, { signal })
  } catch (e) {
    if (!signal.aborted) throw e // отменён — уже ушёл следующий запрос
  } finally {
    if (!signal.aborted) setLoading(false)
  }
}

<DataTable columns={columns} data={page.rows} rowCount={page.rowCount}
  onQueryChange={load} loading={loading} getRowId={(r) => r.id} caption="Реестр заявок" />`}
        >
          <ServerDataTable />
        </Example>
        <Rules
          do={[
            "Фильтрам-спискам задайте filterOptions (и count, если сервер их считает): по одной странице таблица варианты и счётчики не знает.",
            "Сервер отвечает { rows, rowCount }; значения фильтров — как у колонок: список значений, «содержит», [от, до], [начало, конец] в мс.",
            "Для прототипа и тестов — runQuery(rows, query, { value, filterKinds, searchIn }): выполняет запрос над массивом, как сервер.",
          ]}
          dont={[
            "Не подменяйте строки скелетом при листании — передайте loading, строки приглушатся, а таблица не прыгнет.",
            "Выбор строк — в пределах страницы: новая страница или выборка его снимает. Для «выбрать все 2 400» нужен свой запрос на сервер.",
          ]}
        />
      </DocSection>

      <DocSection
        title="Виртуальная прокрутка"
        description="virtual — все строки одним списком без страниц, в DOM только видимые: журнал на 5 000 событий прокручивается так же легко, как на 50. Поиск, фильтры и сортировка работают по всем строкам. Своя область прокрутки (maxHeight, по умолчанию 36rem) с закреплённой шапкой; на телефоне — карточки порциями по 50."
      >
        <Example
          className="block p-0"
          code={`<DataTable columns={columns} data={events} virtual maxHeight="28rem"
  initialDensity="compact" caption="Журнал событий линии" />`}
        >
          <DataTable
            columns={journalColumns}
            data={JOURNAL}
            getRowId={(r) => String(r.n)}
            virtual
            maxHeight="28rem"
            initialDensity="compact"
            searchPlaceholder="Поиск по журналу"
            caption="Журнал событий линии"
            className="rounded-none ring-0"
          />
        </Example>
      </DocSection>

      <DocSection title="Состояния: загрузка и пусто">
        <div className="flex items-center gap-3">
          <Switch id="dt-loading" checked={loading} onCheckedChange={setLoading} />
          <label htmlFor="dt-loading" className="text-sm">Показать загрузку</label>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          <DataTable columns={requestColumns.slice(0, 5)} data={REQUESTS.slice(0, 4)} loading={loading} searchPlaceholder="Поиск" initialPageSize={5} />
          <DataTable columns={requestColumns.slice(1, 5)} data={[]} emptyTitle="Заявок нет" emptyDescription="За выбранный период на участке не было заявок на ремонт." />
        </div>
      </DocSection>

      <DocSection title="Закреплённая шапка" description="stickyHeader — шапка прилипает к верху страницы под шапкой приложения (64px), прокручивается сама страница: одна прокрутка, колесо мыши не «застревает». Для длинных списков без пагинации.">
        <Example
          className="block p-0"
          code={`<DataTable columns={columns} data={rows} stickyHeader={64} initialPageSize={50} caption="Реестр заявок" />`}
        >
          <DataTable
            columns={requestColumns.filter((c) => c.id !== "select")}
            data={REQUESTS}
            initialPageSize={50}
            pageSizeOptions={[50, 100]}
            stickyHeader={64}
            initialDensity="compact"
            caption="Реестр заявок, закреплённая шапка"
            className="rounded-none ring-0"
          />
        </Example>
      </DocSection>

      <DocSection title="Простая таблица" description="Table без DataTable — для коротких фиксированных списков в карточках дашборда (до 10 строк, без фильтров). Шапка та же, что у DataTable. На узком экране второстепенные колонки скрываются (max-md:hidden). caption — название для скринридера.">
        <Example className="block p-0" code={`<Table data-density="compact">\n  <TableHeader>…</TableHeader>\n  <TableBody>…</TableBody>\n</Table>`}>
          <RecentRequests rows={REQUESTS.slice(0, 5)} />
        </Example>
      </DocSection>

      <DocSection title="Описание колонок" description="Колонки — ColumnDef из TanStack Table; мета колонки задаёт подпись, выравнивание, порядок автоскрытия и роль в карточке.">
        <Example
          className="block"
          code={`const columns: ColumnDef<Request, unknown>[] = [
  selectColumn<Request>(),
  {
    accessorKey: "id",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Номер" />,
    cell: ({ row }) => <span className="font-mono text-[13px]">{row.original.id}</span>,
    meta: { label: "Номер", mobile: "subtitle" },   // роль в карточке на телефоне
  },
  {
    accessorKey: "area",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Участок" />,
    meta: { label: "Участок", priority: 3 },        // не помещается — скрывается первой (больше — раньше)
  },
  {
    accessorKey: "downtime",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Простой, мин" />,
    meta: { label: "Простой, мин", align: "right" }, // числа — вправо, tabular-nums
  },
  { id: "status", accessorKey: "status", meta: { label: "Статус", mobile: "badge" }, … },
]

<DataTable
  columns={columns}
  data={rows}
  facets={[{ columnId: "status", title: "Статус", options }]}
  onRowClick={openSheet}          // мышь, Enter, пробел
  stickyHeader={64}               // шапка прилипает под шапкой приложения
  caption="Реестр заявок"         // название для скринридера
  bulkActions={(rows, clear) => <Button size="sm">Назначить</Button>}
  toolbarActions={<Button variant="outline">Экспорт</Button>}
/>`}
        />
        <PropsTable
          rows={[
            { name: "columns / data", values: "ColumnDef[] / T[]", note: "Колонки TanStack Table v8 и данные" },
            { name: "facets", values: "FacetFilter[]", note: "Фильтры по значениям с поиском и счётчиками" },
            { name: "onRowClick", values: "(row) => void", note: "Открыть карточку записи (Sheet справа)" },
            { name: "bulkActions", values: "(rows, clear) => ReactNode", note: "Панель действий при выделении строк" },
            { name: "toolbarActions", values: "ReactNode", note: "Кнопки справа в тулбаре" },
            { name: "initialDensity", values: "comfortable (по умолч.) | default | compact", note: "comfortable — 15px и строка 52px, для цеха; пользователь меняет в «Вид»" },
            { name: "stickyHeader", values: "boolean | число", note: "Шапка прилипает к странице; число — отступ сверху (высота шапки приложения)" },
            { name: "caption", values: "string", note: "Название таблицы для скринридера" },
            { name: "maxHeight", values: "CSS-длина", note: "Своя прокрутка — только для панелей фиксированной высоты" },
            { name: "loading", values: "boolean", note: "Скелетон вместо строк" },
            { name: "meta.align", values: "left | right", note: "right — числа" },
            { name: "meta.grow", values: "boolean", note: "Колонка забирает остаток ширины и сжимается первой (длинные названия — «…»)" },
            { name: "meta.priority", values: "число", note: "Не помещается — скрывается колонка с наибольшим priority; без priority не скрывается" },
            { name: "meta.mobile", values: "title | subtitle | badge | hidden", note: "Роль поля в карточке на узком экране" },
          ]}
        />
      </DocSection>

      <Rules
        do={[
          "Первая колонка — выбор строк (если есть массовые действия), за ней идентификатор моноширинным; числа — вправо, с единицей в шапке.",
          "Задайте meta.priority второстепенным колонкам — они уйдут первыми, когда не хватает ширины.",
          "Действия строки — в меню «⋯»; частые массовые — в панели выделения.",
          "Клик по строке — карточка в Sheet; таблица остаётся видна.",
          "Задайте meta.mobile — на телефоне строка станет понятной карточкой.",
          "Пустой результат фильтра — с кнопкой «Сбросить фильтры».",
        ]}
        dont={[
          "Не используйте горизонтальную прокрутку — ни на телефоне, ни на мониторе.",
          "Не делайте таблице свою вертикальную прокрутку внутри страницы — используйте stickyHeader. Исключение — virtual для журналов на тысячи строк.",
          "Не ставьте больше 2 кнопок прямо в строку.",
          "Не красьте строки целиком по статусу — статус несёт StatusBadge.",
          "Не используйте зебру и вертикальные линии.",
          "Не выводите сотни строк без пагинации, закреплённой шапки или virtual; тысячи записей с сервера — серверный режим (rowCount).",
        ]}
      />
    </DocPage>
  )
}

