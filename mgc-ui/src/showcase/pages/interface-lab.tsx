import { useId, useRef, useState } from "react"

import { ColumnChooser, CompareRecords, EditableGrid, QueryBuilder, SavedViews, SortBuilder, type ColumnChoice, type EditableRow, type QueryCondition, type SavedView, type SortCriterion } from "@/components/mgc/lab-data"
import { DurationInput, FormErrorSummary, KeyboardShortcutInput, KeyValueEditor, MentionInput, RangeFields, type FormIssue, type KeyValueEntry, type NumericRange } from "@/components/mgc/lab-fields"
import { AgendaList, AvailabilityGrid, DataQualityPanel, LoadMoreList, ReviewQueue, ViewModeSwitcher, type AgendaDay, type AvailabilityRow, type QualityCheck, type ReviewItem, type ViewMode } from "@/components/mgc/lab-operations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DocPage, DocSection, Example, slug } from "@/showcase/doc"

const FIELDS: ColumnChoice[] = [
  { id: "area", label: "Участок", locked: true },
  { id: "state", label: "Статус" },
  { id: "minutes", label: "Простой, мин" },
  { id: "owner", label: "Ответственный" },
]
const ITEMS: EditableRow[] = [
  { id: "1", label: "ЗН-482 · Пресс ПР-114", cells: { area: "Сборка", state: "В работе", minutes: "47", owner: "Иванов И. И." } },
  { id: "2", label: "ЗН-483 · Робот РС-07", cells: { area: "Сварка", state: "Новая", minutes: "18", owner: "Петрова А. В." } },
  { id: "3", label: "ЗН-484 · Камера КО-03", cells: { area: "Окраска", state: "На проверке", minutes: "8", owner: "" } },
  { id: "4", label: "ЗН-485 · Конвейер КЛ-22", cells: { area: "Сборка", state: "В работе", minutes: "12", owner: "Сидоров К. М." } },
]
type RegistrySnapshot = { columns: string[]; sort: SortCriterion[]; rules: QueryCondition[]; mode: "all" | "any" }
const INITIAL: RegistrySnapshot = { columns: FIELDS.map((field) => field.id), sort: [], rules: [], mode: "all" }
const PRESETS: (SavedView & { state: RegistrySnapshot })[] = [
  { id: "all", label: "Все заявки", protected: true, state: INITIAL },
  { id: "assembly", label: "Сборка", protected: true, state: { ...INITIAL, columns: ["area", "state", "owner"], rules: [{ id: "preset", field: "area", operator: "equals", value: "Сборка" }] } },
]
const collator = new Intl.Collator("ru", { numeric: true, sensitivity: "base" })
const clean = (text: string) => text.trim().toLocaleLowerCase("ru-RU")

function RegistryBench() {
  const [config, setConfig] = useState<RegistrySnapshot>(INITIAL)
  const [views, setViews] = useState(PRESETS)
  const [view, setView] = useState("all")
  const [items, setItems] = useState(ITEMS)
  const sequence = useRef(1)
  const rules = config.rules.filter((rule) => clean(rule.value))
  const rows = items.filter((row) => {
    const tests = rules.map((rule) => {
      const field = clean(row.cells[rule.field] ?? "")
      const value = clean(rule.value)
      return rule.operator === "equals" ? field === value : rule.operator === "not-equals" ? field !== value : field.includes(value)
    })
    return !tests.length || (config.mode === "all" ? tests.every(Boolean) : tests.some(Boolean))
  }).sort((a, b) => {
    for (const sort of config.sort) {
      const order = collator.compare(a.cells[sort.field] ?? "", b.cells[sort.field] ?? "")
      if (order) return sort.direction === "asc" ? order : -order
    }
    return 0
  })
  const set = (patch: Partial<RegistrySnapshot>) => setConfig((old) => ({ ...old, ...patch }))
  return (
    <div className="grid w-full min-w-0 gap-4">
      <SavedViews views={views} value={view} onValueChange={(id) => {
        const record = views.find((item) => item.id === id)
        if (record) { setView(id); setConfig(record.state) }
      }} onSave={(label) => {
        const id = `view-${sequence.current++}`
        setViews((old) => [...old, { id, label, state: config }])
        setView(id)
      }} onRemove={(id) => {
        setViews((old) => old.filter((item) => item.id !== id))
        if (view === id) { setView("all"); setConfig(INITIAL) }
      }} />
      {views.find((item) => item.id === view)?.state !== config && <p className="text-xs text-muted-foreground">Изменения текущего вида не сохранены.</p>}
      <div className="grid min-w-0 items-start gap-3 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ColumnChooser columns={FIELDS} value={config.columns} onValueChange={(columns) => set({ columns })} />
        <SortBuilder fields={FIELDS} value={config.sort} onValueChange={(sort) => set({ sort })} />
      </div>
      <QueryBuilder fields={FIELDS} conditions={config.rules} mode={config.mode} onModeChange={(mode) => set({ mode })}
        onChange={(rules) => set({ rules })}
        onAdd={() => { const id = `rule-${sequence.current++}`; set({ rules: [...config.rules, { id, field: "area", operator: "contains", value: "" }] }) }} />
      <p role="status" className="text-sm tabular-nums text-muted-foreground">Найдено заявок: {rows.length} из {items.length}</p>
      <EditableGrid columns={FIELDS.filter((field) => config.columns.includes(field.id)).map((field) => ({ ...field, editable: field.id === "owner" || field.id === "state" }))}
        rows={rows} onCellChange={(rowId, colId, text) => setItems((old) => old.map((row) => row.id === rowId ? { ...row, cells: { ...row.cells, [colId]: text.trim() } } : row))} />
    </div>
  )
}

const DAYS = [{ id: "am", label: "08:00" }, { id: "noon", label: "12:00" }, { id: "pm", label: "16:00" }]
const SLOTS: AvailabilityRow[] = [
  { id: "assembly", label: "Сборка", slots: { am: "busy", noon: "free", pm: "free" } },
  { id: "weld", label: "Сварка", slots: { am: "free", noon: "busy", pm: "closed" } },
]
const CALENDAR: AgendaDay[] = [
  { id: "today", label: "Понедельник, 30 ноября", events: [
    { id: "inspection", start: "08:00", title: "Осмотр пресса ПР-114", description: "Сборка", state: "Подтверждён" },
    { id: "audit", start: "12:30", title: "Аудит сварочных постов", description: "Сварка", state: "Черновик" },
  ] },
  { id: "tomorrow", label: "Вторник, 1 декабря", events: [] },
]
const REVIEW: ReviewItem[] = [
  { id: "r1", title: "ЗН-484 · Осмотр камеры", description: "Мастер проверяет замеры температуры перед закрытием.", priority: "attention" },
  { id: "r2", title: "ЗН-482 · Осмотр пресса", description: "К заявке приложен протокол проверки." },
]
const CHECKS: QualityCheck[] = [
  { id: "timestamp", label: "Время фиксации", passed: true },
  { id: "owner", label: "Ответственный назначен", detail: "Сверьте с журналом смены.", passed: false },
  { id: "report", label: "Есть протокол", passed: true },
]

function PlanningBench() {
  const [slot, setSlot] = useState<{ rowId: string; columnId: string } | null>(null)
  const [mode, setMode] = useState<ViewMode>("agenda")
  const [opened, setOpened] = useState("")
  const [items, setItems] = useState(REVIEW)
  const [active, setActive] = useState<string | null>("r1")
  const [decision, setDecision] = useState("")
  const [checks, setChecks] = useState(CHECKS)
  const events = CALENDAR.flatMap((day) => day.events)
  return (
    <div className="grid w-full min-w-0 gap-5">
      <div className="grid min-w-0 gap-2">
        <AvailabilityGrid columns={DAYS} rows={SLOTS} value={slot} onValueChange={setSlot} />
        <p role="status" className="text-sm text-muted-foreground">{slot ? `Выбран слот: ${SLOTS.find((row) => row.id === slot.rowId)?.label}, ${DAYS.find((day) => day.id === slot.columnId)?.label}` : "Выберите свободный слот для работ."}</p>
      </div>
      <div className="grid min-w-0 gap-2">
        <ViewModeSwitcher value={mode} onValueChange={setMode} label="Представление плана" />
        {mode === "agenda" ? <AgendaList days={CALENDAR} onOpen={(id) => setOpened(events.find((event) => event.id === id)?.title ?? "")} /> : (
          <ul aria-label="Работы по плану" className={mode === "cards" ? "grid gap-2 sm:grid-cols-2" : "grid divide-y rounded-lg border"}>
            {events.map((event) => <li key={event.id} className={mode === "cards" ? "rounded-lg border p-3 text-sm" : "p-2 text-sm"}>
              <span className="mr-2 font-mono text-muted-foreground">{event.start}</span><button type="button" className="font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setOpened(event.title)}>{event.title}</button>
            </li>)}
          </ul>
        )}
        {opened && <p role="status" className="text-sm text-muted-foreground">Открыта работа: {opened}</p>}
      </div>
      <div className="grid min-w-0 items-start gap-3 xl:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <ReviewQueue items={items} value={active} onValueChange={setActive} onDecision={(id, result) => {
            const remaining = items.filter((item) => item.id !== id)
            setItems(remaining)
            setActive(remaining[0]?.id ?? null)
            setDecision(result === "approve" ? "Принято в работу." : "Отправлено на доработку.")
          }} />
          {decision && <p role="status" className="text-sm text-muted-foreground">{decision}</p>}
        </div>
        <DataQualityPanel checks={checks} onReview={(id) => setChecks((old) => old.map((item) => item.id === id ? { ...item, passed: true } : item))} />
      </div>
    </div>
  )
}

const OPTIONS = [{ handle: "ivanov", label: "Иванов И. И." }, { handle: "petrova", label: "Петрова А. В." }, { handle: "sidorov", label: "Сидоров К. М." }]

function FieldBench() {
  const prefix = useId()
  const next = useRef(2)
  const [duration, setDuration] = useState<number | null>(95)
  const [range, setRange] = useState<NumericRange>({ min: 5, max: 7 })
  const [pairs, setPairs] = useState<KeyValueEntry[]>([{ id: "p1", key: "Линия", value: "Сборка №1" }])
  const [shortcut, setShortcut] = useState<string[]>([])
  const [mention, setMention] = useState("")
  const [subject, setSubject] = useState("")
  const [issues, setIssues] = useState<FormIssue[]>([])
  const [saved, setSaved] = useState(false)
  const subjectId = `${prefix}-subject`
  return (
    <div className="grid w-full min-w-0 gap-4">
      <div className="grid min-w-0 gap-3 xl:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2"><DurationInput label="Плановый простой" value={duration} onValueChange={setDuration} /><p role="status" className="text-sm text-muted-foreground">Итого: {duration ?? 0} мин</p></div>
        <RangeFields label="Допустимое давление" value={range} onValueChange={setRange} unit="бар" precision={1} />
      </div>
      <KeyValueEditor items={pairs} onChange={setPairs} onAdd={() => { const id = `p${next.current++}`; setPairs((old) => [...old, { id, key: "", value: "" }]) }} />
      <KeyboardShortcutInput label="Быстрая команда" value={shortcut} onValueChange={setShortcut} />
      <MentionInput label="Сообщение смене" value={mention} onValueChange={setMention} items={OPTIONS} placeholder="Начните ввод с @, чтобы выбрать коллегу" />
      <form className="grid gap-2 rounded-xl border p-3" onSubmit={(event) => {
        event.preventDefault()
        const nextIssues = subject.trim() ? [] : [{ fieldId: subjectId, message: "Укажите тему заявки." }]
        setIssues(nextIssues)
        setSaved(!nextIssues.length)
      }}>
        <FormErrorSummary issues={issues} />
        <label htmlFor={subjectId} className="text-sm font-medium">Тема заявки</label>
        <Input id={subjectId} value={subject} aria-invalid={issues.length > 0 || undefined} onChange={(event) => { setSubject(event.currentTarget.value); setIssues([]); setSaved(false) }} placeholder="Коротко о проблеме" />
        <Button type="submit" size="sm" className="justify-self-start">Проверить заявку</Button>
        {saved && <p role="status" className="text-sm text-success">Поля заполнены.</p>}
      </form>
    </div>
  )
}

const LOG = [
  "Робот РС-07 принят в работу", "Зафиксировано давление 6,1 бар", "Сохранён вид «Сборка»", "Заявку ЗН-484 отправили на проверку", "Протокол приложен", "Смена завершена",
]

function ReadBench() {
  const [differences, setDifferences] = useState(false)
  const [count, setCount] = useState(2)
  const [loading, setLoading] = useState(false)
  const [fail, setFail] = useState(false)
  const [error, setError] = useState("")
  return (
    <div className="grid w-full min-w-0 gap-4">
      <Button variant="outline" size="sm" aria-pressed={differences} className="justify-self-start" onClick={() => setDifferences((old) => !old)}>Только различия</Button>
      <CompareRecords fields={FIELDS} differencesOnly={differences} records={[
        { id: "old", title: "До смены", values: { area: "Сборка", state: "Новая", minutes: "47", owner: null } },
        { id: "new", title: "После смены", values: { area: "Сборка", state: "В работе", minutes: "47", owner: "Иванов И. И." } },
      ]} />
      <LoadMoreList count={count} total={LOG.length} hasMore={count < LOG.length} loading={loading} error={error} onLoad={() => {
        setLoading(true)
        setError("")
        window.setTimeout(() => {
          if (fail) { setError("Записи не загрузились. Повторите попытку."); setFail(false) }
          else setCount((old) => Math.min(LOG.length, old + 2))
          setLoading(false)
        }, 350)
      }}>
        <ol aria-label="Журнал смены" className="grid divide-y rounded-lg border bg-card">
          {LOG.slice(0, count).map((item, index) => <li key={item} className="flex gap-2 p-2.5 text-sm"><span className="tabular-nums text-muted-foreground">{index + 1}.</span>{item}</li>)}
        </ol>
      </LoadMoreList>
      <Button variant="outline" size="sm" className="justify-self-start" disabled={count >= LOG.length || loading} aria-pressed={fail} onClick={() => setFail((old) => !old)}>Сбой следующей загрузки</Button>
    </div>
  )
}

const SECTIONS = [
  { label: "Реестр", title: "Соберите вид реестра" },
  { label: "Планирование", title: "Спланируйте смену" },
  { label: "Специальные поля", title: "Заполните рабочую заявку" },
  { label: "Сравнение и журнал", title: "Сравните записи и откройте журнал" },
]

export function InterfaceLabPage() {
  return (
    <DocPage showToc={false} title="Лаборатория интерфейсов" lead={<>Четыре рабочих сценария. Настройте реестр, выберите время для работ, заполните заявку или проверьте журнал смены. Данные демонстрационные.</>}>
      <nav aria-label="Сценарии лаборатории" className="-mt-6 flex flex-wrap gap-2">
        {SECTIONS.map(({ label, title }) => (
          <Button key={title} variant="outline" size="sm" onClick={() => document.getElementById(slug(title))?.scrollIntoView({ block: "start" })}>{label}</Button>
        ))}
      </nav>
      <DocSection title={SECTIONS[0].title} description="Сортировка и конструктор условий меняют реальные строки. Сохранённый вид восстанавливает условия, сортировку и колонки.">
        <Example code={`import { SavedViews, ColumnChooser, SortBuilder, QueryBuilder, EditableGrid } from "@mgc/ui"

<SavedViews views={views} value={activeId} onValueChange={restore} onSave={save} onRemove={remove} />
<ColumnChooser columns={columns} value={config.columns} onValueChange={setColumns} />
<SortBuilder fields={columns} value={config.sort} onValueChange={setSort} />
<QueryBuilder fields={columns} conditions={config.rules} mode={config.mode}
  onChange={setRules} onModeChange={setMode} onAdd={addRule} />
<EditableGrid columns={visibleColumns} rows={matchedRows} onCellChange={saveCell} />`}><RegistryBench /></Example>
      </DocSection>
      <DocSection title={SECTIONS[1].title} description="Выберите свободное время, переключите представление, обработайте запись и проверьте данные.">
        <Example code={`import { AvailabilityGrid, AgendaList, ViewModeSwitcher, ReviewQueue, DataQualityPanel } from "@mgc/ui"

<AvailabilityGrid columns={times} rows={resources} value={slot} onValueChange={pickSlot} />
<ViewModeSwitcher value={mode} onValueChange={setMode} />
<AgendaList days={days} onOpen={openTask} />
<ReviewQueue items={queue} value={selected} onValueChange={setSelected} onDecision={decide} />
<DataQualityPanel checks={checks} onReview={review} />`}><PlanningBench /></Example>
      </DocSection>
      <DocSection title={SECTIONS[2].title} description="Проверьте диапазон и длительность, добавьте параметры, упомяните сотрудника через @ или запишите сочетание клавиш.">
        <Example code={`import { DurationInput, RangeFields, KeyValueEditor, KeyboardShortcutInput, MentionInput, FormErrorSummary } from "@mgc/ui"

<DurationInput label="Простой" value={minutes} onValueChange={setMinutes} />
<RangeFields label="Давление" unit="бар" value={range} onValueChange={setRange} />
<KeyValueEditor items={parameters} onChange={setParameters} onAdd={addParameter} />
<KeyboardShortcutInput value={shortcut} onValueChange={setShortcut} />
<MentionInput label="Сообщение" value={message} onValueChange={setMessage} items={people} />
<FormErrorSummary issues={errors} />`}><FieldBench /></Example>
      </DocSection>
      <DocSection title={SECTIONS[3].title} description="Оставьте только изменённые поля. У списка можно проверить обычную подгрузку, сбой и повтор.">
        <Example code={`import { CompareRecords, LoadMoreList } from "@mgc/ui"

<CompareRecords fields={fields} records={records} differencesOnly={onlyChanged} />
<LoadMoreList count={items.length} total={total} hasMore={hasMore} loading={loading}
  error={error} onLoad={loadNext}>{renderRows(items)}</LoadMoreList>`}><ReadBench /></Example>
      </DocSection>
    </DocPage>
  )
}
