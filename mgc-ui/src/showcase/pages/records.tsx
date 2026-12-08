import * as React from "react"
import { ClockAlertIcon } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, DataTableColumnHeader } from "@/components/mgc/data-table"
import { DescriptionItem, DescriptionList } from "@/components/mgc/description-list"
import { SectionAccordion, SectionPanel, type SectionState } from "@/components/mgc/section-panel"
import { StageDistribution, StageMeter } from "@/components/mgc/stage-meter"
import { StatCard } from "@/components/mgc/stat-card"
import { OverdueBadge } from "@/components/mgc/status-badge"
import { Stepper, type StepperStep } from "@/components/mgc/stepper"
import { DocPage, DocSection, Example, PropsTable, Rules } from "@/showcase/doc"

/* Этапы QRCI — одни и те же в ячейке, над реестром и в записи. */
const STAGES = [
  "Описание проблемы",
  "Сдерживание",
  "Анализ причин",
  "Проверка причин",
  "Корневая причина",
  "Идеи решений",
  "Приоритизация",
  "План действий",
  "Внедрение",
  "Проверка эффекта",
  "Стандартизация",
].map((label, i) => ({ id: `s${i + 1}`, label }))

type Improvement = {
  id: string
  title: string
  kind: "QRCI" | "Кайдзен"
  stage: number
  status: "Создана" | "Открыта" | "В работе" | "Закрыта"
  overdue: number
  leader: string
  sponsor: string
  next: string
}

const ROWS: Improvement[] = [
  { id: "12", title: "Сократить ожидание на линии сборки", kind: "QRCI", stage: 7, status: "В работе", overdue: 1, leader: "Петрова А. С.", sponsor: "Орлов В. Н.", next: "12.12.2026 — пробная партия" },
  { id: "14", title: "Повторные дефекты сварного шва", kind: "QRCI", stage: 3, status: "В работе", overdue: 2, leader: "Сидоров П. К.", sponsor: "Орлов В. Н.", next: "10.12.2026 — проверка причин" },
  { id: "15", title: "Переналадка пресса за 20 минут", kind: "Кайдзен", stage: 8, status: "В работе", overdue: 0, leader: "Иванов И. И.", sponsor: "Кузнецова Е. А.", next: "15.12.2026 — внедрение" },
  { id: "17", title: "Маркировка тары на складе", kind: "Кайдзен", stage: 0, status: "Создана", overdue: 0, leader: "Белова М. Р.", sponsor: "Кузнецова Е. А.", next: "11.12.2026 — описание проблемы" },
  { id: "18", title: "Течь гидравлики на ПР-114", kind: "QRCI", stage: 1, status: "Открыта", overdue: 0, leader: "Сидоров П. К.", sponsor: "Орлов В. Н.", next: "09.12.2026 — сдерживание" },
  { id: "9", title: "Стандарт уборки участка окраски", kind: "Кайдзен", stage: 10, status: "Закрыта", overdue: 0, leader: "Петрова А. С.", sponsor: "Кузнецова Е. А.", next: "—" },
  { id: "7", title: "Брак по геометрии корпуса", kind: "QRCI", stage: 10, status: "Закрыта", overdue: 0, leader: "Иванов И. И.", sponsor: "Орлов В. Н.", next: "—" },
  { id: "20", title: "Потери времени на поиск оснастки", kind: "Кайдзен", stage: 7, status: "В работе", overdue: 0, leader: "Белова М. Р.", sponsor: "Кузнецова Е. А.", next: "18.12.2026 — внедрение" },
]

const STATUS_OPTIONS = (["Создана", "Открыта", "В работе", "Закрыта"] as const).map((s) => ({ value: s, label: s }))

const COLUMNS: ColumnDef<Improvement, unknown>[] = [
  { accessorKey: "id", header: ({ column }) => <DataTableColumnHeader column={column} title="№" />, meta: { label: "№", mobile: "subtitle" }, cell: ({ row }) => <span className="font-mono tabular-nums">{row.original.id}</span> },
  {
    accessorKey: "title",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Тема" />,
    meta: { label: "Тема", mobile: "title", grow: true },
    cell: ({ row }) => (
      <span className="flex min-w-0 items-center gap-2">
        <span className="truncate">{row.original.title}</span>
        <OverdueBadge count={row.original.overdue} hint={`Просрочено мероприятий: ${row.original.overdue}`} />
      </span>
    ),
  },
  {
    id: "stage",
    accessorFn: (r) => r.stage,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Этап" />,
    meta: { label: "Этап", priority: 1 },
    cell: ({ row }) => <StageMeter steps={STAGES} value={row.original.stage} completed={row.original.status === "Закрыта"} className="w-44" />,
  },
  { accessorKey: "status", header: ({ column }) => <DataTableColumnHeader column={column} title="Статус" />, meta: { label: "Статус", mobile: "badge" }, cell: ({ row }) => <Badge variant="outline">{row.original.status}</Badge> },
]

/** Сводка под строкой: три блока, только чтение. Полная запись — страницей. */
function ImprovementSummary({ row, onOpen }: { row: Improvement; onOpen: () => void }) {
  const passed = row.status === "Закрыта" ? STAGES.length : row.stage
  return (
    <div className="grid gap-4 py-1 sm:grid-cols-3">
      <DescriptionList columns={1}>
        <DescriptionItem label="Лидер">{row.leader}</DescriptionItem>
        <DescriptionItem label="Спонсор">{row.sponsor}</DescriptionItem>
      </DescriptionList>
      <DescriptionList columns={1}>
        <DescriptionItem label="Пройдено">{passed} из {STAGES.length} этапов</DescriptionItem>
        <DescriptionItem label="Тип">{row.kind}</DescriptionItem>
      </DescriptionList>
      <div className="flex flex-col items-start gap-3">
        <DescriptionList columns={1}>
          <DescriptionItem label="Ближайший срок">{row.next}</DescriptionItem>
        </DescriptionList>
        <Button variant="outline" size="sm" onClick={onOpen}>Открыть запись</Button>
      </div>
    </div>
  )
}

function ImprovementRegistry() {
  const [stage, setStage] = React.useState<string | null>(null)
  const [overdueOnly, setOverdueOnly] = React.useState(false)
  const [expanded, setExpanded] = React.useState<string[]>(["12"])
  const [opened, setOpened] = React.useState("")
  const stageIndex = stage ? STAGES.findIndex((s) => s.id === stage) : -1
  const data = ROWS.filter((r) => (stageIndex < 0 || r.stage === stageIndex) && (!overdueOnly || r.overdue > 0))
  const counts = STAGES.map((s, i) => ({ ...s, count: ROWS.filter((r) => r.status !== "Закрыта" && r.stage === i).length }))
  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <StageDistribution stages={counts} value={stage} onValueChange={setStage} label="Открытые улучшения по этапам" />
      <DataTable
        caption="Реестр улучшений"
        columns={COLUMNS}
        data={data}
        getRowId={(r) => r.id}
        getRowLabel={(r) => `улучшение ${r.id}`}
        facets={[{ columnId: "status", title: "Статус", variant: "tabs", options: STATUS_OPTIONS }]}
        quickFilters={[{ id: "overdue", label: "Только с просрочкой", tone: "destructive", icon: <ClockAlertIcon data-icon="inline-start" />, pressed: overdueOnly, onPressedChange: setOverdueOnly }]}
        activeFilters={stageIndex >= 0 ? [{ id: "stage", label: "Этап", value: `${stageIndex + 1}. ${STAGES[stageIndex].label}`, onRemove: () => setStage(null) }] : []}
        renderExpanded={(r) => <ImprovementSummary row={r} onOpen={() => setOpened(r.title)} />}
        getRowCanExpand={(r) => r.status !== "Создана"}
        expanded={expanded}
        onExpandedChange={setExpanded}
        onRowClick={(r) => setOpened(r.title)}
        initialPageSize={10}
      />
      <p className="text-sm text-muted-foreground">Открыта запись: {opened || "нет"} · раскрыто строк: {expanded.length}</p>
    </div>
  )
}

/* Разделы записи: Stepper в режиме навигации + SectionAccordion. */
const SECTIONS: { value: string; title: string; state: SectionState; summary?: string; body?: React.ReactNode; empty?: { title: string; description: string } }[] = [
  { value: "problem", title: "Описание проблемы", state: "filled", summary: "Ожидание комплекта на линии сборки — до 40 минут за смену", body: <DescriptionList columns={1}><DescriptionItem label="Где">Линия сборки №1</DescriptionItem><DescriptionItem label="Когда замечено">02.12.2026</DescriptionItem></DescriptionList> },
  { value: "team", title: "Команда", state: "filled", summary: "Петрова А. С. — лидер, ещё 4 участника", body: <DescriptionList columns={1}><DescriptionItem label="Лидер">Петрова А. С.</DescriptionItem><DescriptionItem label="Спонсор">Орлов В. Н.</DescriptionItem></DescriptionList> },
  { value: "causes", title: "Анализ причин", state: "problem", summary: "Корневая причина не подтверждена проверкой", body: <p>Гипотеза «A — комплект собирают по старой спецификации» ждёт проверки на пробной партии.</p> },
  { value: "actions", title: "План действий", state: "empty", empty: { title: "Мероприятий пока нет", description: "Добавьте первое мероприятие: что сделать, кто отвечает и срок." } },
]

const NAV_STEPS: StepperStep[] = SECTIONS.map((s) => ({ id: s.value, title: s.title, status: s.state === "empty" ? "empty" : s.state === "problem" ? "problem" : "done" }))

function RecordSections() {
  const [open, setOpen] = React.useState<string[]>(["team"])
  const [active, setActive] = React.useState("team")
  const [note, setNote] = React.useState("")
  const go = (id: string) => {
    setActive(id)
    setOpen((o) => (o.includes(id) ? o : [...o, id]))
    requestAnimationFrame(() => document.getElementById(`section-${id}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }))
  }
  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      <Stepper steps={NAV_STEPS} variant="nav" active={active} completed onStepClick={go} label="Разделы записи" />
      <SectionAccordion value={open} onValueChange={setOpen}>
        {SECTIONS.map((s, i) => (
          <SectionPanel
            key={s.value}
            value={s.value}
            index={i + 1}
            title={s.title}
            state={s.state}
            summary={s.summary}
            empty={s.empty && { ...s.empty, onAdd: () => setNote(`Добавить: ${s.title}`) }}
            onAction={() => setNote(`${s.state === "empty" ? "Заполнить" : "Редактировать"}: ${s.title}`)}
            id={`section-${s.value}`}
            className="scroll-mt-24"
          >
            {s.body}
          </SectionPanel>
        ))}
      </SectionAccordion>
      <p className="text-sm text-muted-foreground">Действие: {note || "нет"}</p>
    </div>
  )
}

export function RecordsPage() {
  return (
    <DocPage
      title="Записи и этапы"
      lead="Реестр улучшений и карточка записи: раскрываемая строка, этапы процесса в ячейке и над таблицей, счётчик просрочки, разделы записи. Пока только React."
    >
      <DocSection
        title="Реестр с раскрытием строк"
        description="DataTable + renderExpanded: сводка записи прямо в реестре. Раскрывает только шеврон, клик по строке открывает запись. Над таблицей — StageDistribution, в панели — вкладки статусов, быстрый фильтр просрочки и чип выбранного этапа. На телефоне сводка открывается снизу."
      >
        <Example
          viewports
          className="block"
          code={`import { DataTable, StageDistribution, StageMeter, OverdueBadge } from "@mgc/ui"

<StageDistribution stages={counts} value={stage} onValueChange={setStage} />
<DataTable
  columns={columns}            // в ячейке «Этап» — <StageMeter steps={stages} value={row.stage} />
  data={rows}
  getRowId={(r) => r.id}
  getRowLabel={(r) => \`улучшение \${r.id}\`}  // «Развернуть улучшение 12»
  facets={[{ columnId: "status", title: "Статус", variant: "tabs", options }]}
  quickFilters={[{ id: "overdue", label: "Только с просрочкой", tone: "destructive",
    pressed: overdueOnly, onPressedChange: setOverdueOnly }]}
  activeFilters={stage ? [{ id: "stage", label: "Этап", value: "8. План действий", onRemove: () => setStage(null) }] : []}
  renderExpanded={(r) => <Summary row={r} />}   // 2–3 блока, только чтение
  getRowCanExpand={(r) => r.status !== "Создана"}
  expanded={expanded}
  onExpandedChange={setExpanded}
  onRowClick={openRecord}
/>`}
        >
          <ImprovementRegistry />
        </Example>
        <PropsTable
          rows={[
            { name: "renderExpanded", values: "(row) => ReactNode", note: "Сводка под строкой. Есть — появляется первая колонка с шевроном" },
            { name: "expanded / onExpandedChange", values: "string[]", note: "Раскрытые id, контролируемо, несколько сразу. Без них таблица помнит сама" },
            { name: "getRowCanExpand", values: "(row) => boolean", note: "Строка без сводки — без шеврона" },
            { name: "getRowLabel", values: "(row) => string", note: "Подпись шеврона «Развернуть улучшение 12» и заголовок окна на телефоне" },
            { name: "facets[].variant", values: '"popover" | "tabs"', note: "tabs — сегментированные вкладки со счётчиками, одно значение" },
            { name: "quickFilters", values: "{ id, label, pressed, onPressedChange, tone }[]", note: "Кнопки-переключатели; tone=\"destructive\" — только просрочка" },
            { name: "activeFilters", values: "{ id, label, value, onRemove }[]", note: "Внешние фильтры — чипами рядом с фильтрами колонок" },
          ]}
        />
      </DocSection>

      <DocSection title="Шкала этапов в ячейке" description="StageMeter: деления и подпись «8/11 План действий». Пройдено — приглушённый акцент модуля, текущий — акцент, впереди — muted, замечания — красное деление. Имя этапа — в подсказке над делением.">
        <Example
          className="grid gap-6 sm:grid-cols-3"
          code={`import { StageMeter } from "@mgc/ui"

<StageMeter steps={stages} value={7} />
<StageMeter steps={stages} value={3} problem={[2]} />
<StageMeter steps={stages} value={10} completed />`}
        >
          <StageMeter steps={STAGES} value={7} />
          <StageMeter steps={STAGES} value={3} problem={[2]} />
          <StageMeter steps={STAGES} value={10} completed />
        </Example>
      </DocSection>

      <DocSection title="Счётчик просрочки" description="OverdueBadge рядом с названием записи: значок часов и число. При нуле не показывается; если проверка не удалась — нейтральный прочерк, а не красный.">
        <Example
          className="flex-col items-start gap-3"
          code={`import { OverdueBadge } from "@mgc/ui"

<OverdueBadge count={2} hint="Просрочено мероприятий: 2" />
<OverdueBadge count={0} />          // ничего
<OverdueBadge count={0} unknown />  // данные не загрузились`}
        >
          <span className="flex items-center gap-2">Сократить ожидание на линии сборки <OverdueBadge count={1} hint="Просрочено мероприятий: 1" /></span>
          <span className="flex items-center gap-2">Повторные дефекты сварного шва <OverdueBadge count={2} hint="Просрочено мероприятий: 2" /></span>
          <span className="flex items-center gap-2">Сбой проверки просрочек <OverdueBadge count={0} unknown /></span>
        </Example>
      </DocSection>

      <DocSection title="Показатель с составом" description="StatCard composition: тонкая полоса из 2–3 частей цветами серий и подпись. Больше частей — MeterGroup.">
        <Example
          className="grid gap-4 sm:grid-cols-2"
          code={`import { StatCard } from "@mgc/ui"

<StatCard label="Всего улучшений" value={8}
  composition={[{ label: "QRCI", value: 5 }, { label: "Кайдзен", value: 3 }]} />`}
        >
          <StatCard label="Всего улучшений" value={8} composition={[{ label: "QRCI", value: 5 }, { label: "Кайдзен", value: 3 }]} />
          <StatCard label="Заявки по сменам" value={42} composition={[{ label: "1-я", value: 20 }, { label: "2-я", value: 14 }, { label: "3-я", value: 8 }]} />
        </Example>
      </DocSection>

      <DocSection title="Разделы записи" description="SectionAccordion из SectionPanel: в свёрнутом виде — номер с состоянием, заголовок и сводка одной строкой; действие справа. Stepper variant=&quot;nav&quot; над ним — оглавление: шаг открывает раздел, незаполненный — пунктирный круг.">
        <Example
          className="block"
          code={`import { SectionAccordion, SectionPanel, Stepper } from "@mgc/ui"

<Stepper steps={steps} variant="nav" active={active} onStepClick={openSection} completed />
<SectionAccordion value={open} onValueChange={setOpen}>
  <SectionPanel value="team" index={2} title="Команда" summary="Петрова А. С. — лидер, ещё 4 участника"
    onAction={edit}>
    <DescriptionList columns={1}>…</DescriptionList>
  </SectionPanel>
  <SectionPanel value="actions" index={4} title="План действий" state="empty" onAction={fill}
    empty={{ title: "Мероприятий пока нет", description: "…", onAdd: add }} />
</SectionAccordion>`}
        >
          <RecordSections />
        </Example>
      </DocSection>

      <Rules
        do={[
          "В раскрытии строки — сводка: 2–3 блока, только чтение. Полную запись открывайте страницей или Sheet.",
          "Выбранный этап и включённые фильтры показывайте снимаемыми чипами в панели таблицы.",
          "Красным (destructive) отмечайте только просрочку — счётчик и быстрый фильтр.",
        ]}
        dont={[
          "Не кладите в раскрытие формы и редактирование — для этого запись.",
          "Не красьте выбранный этап акцентом модуля: выделение — selected и графит.",
          "Не раскрывайте строку кликом по самой строке — он открывает запись.",
        ]}
      />
    </DocPage>
  )
}
