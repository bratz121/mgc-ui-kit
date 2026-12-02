import { useState } from "react"

import { CsvExportPanel, CsvImportPreview, FieldMapping, type DelimitedSeparator, type DelimitedTable } from "@/components/mgc/inspection-exchange"
import { ComparisonSlider, DependencyBoard, MeasurementGauge, ShiftHandoff, SlaTimer } from "@/components/mgc/inspection-operations"
import { JsonInspector, TextDiff, TreeGrid, VirtualResults, type TreeGridRow } from "@/components/mgc/inspection-views"
import { SearchField } from "@/components/mgc/workflow-controls"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DocPage, DocSection, Example } from "@/showcase/doc"

const BATCH = `Код;Описание;Давление
ПР-114;"Пресс; линия №1";6,1
КО-03;"Камера ""Окраска""";7,4`
const TARGETS = [{ id: "code", label: "Код", required: true }, { id: "label", label: "Наименование", required: true }, { id: "pressure", label: "Давление" }]

function Exchange() {
  const [raw, setRaw] = useState(BATCH)
  const [separator, setSeparator] = useState<DelimitedSeparator>(";")
  const [table, setTable] = useState<DelimitedTable | null>(null)
  const [mapping, setMapping] = useState<Record<string, string | undefined>>({})
  const ready = table && TARGETS.every((target) => !target.required || table.headers.includes(mapping[target.id] ?? ""))
  const chosen = table ? TARGETS.filter((target) => table.headers.includes(mapping[target.id] ?? "")) : []
  return (
    <div className="grid w-full min-w-0 gap-4">
      <CsvImportPreview value={raw} onValueChange={setRaw} separator={separator} onSeparatorChange={setSeparator} onImport={(data) => {
        setTable(data)
        setMapping({})
      }} />
      {table && (
        <>
          <FieldMapping targets={TARGETS} columns={table.headers} value={mapping} onValueChange={setMapping} />
          {ready ? <CsvExportPanel headers={chosen.map((field) => field.label)} rows={table.rows.map((row) => chosen.map((field) => row[table.headers.indexOf(mapping[field.id] ?? "")]))} fileName="осмотр-смены.csv" />
            : <p className="text-sm text-muted-foreground">Сопоставьте обязательные поля, чтобы выгрузить пакет.</p>}
        </>
      )}
    </div>
  )
}

const RAW_PACKET = { shift: 1, equipment: { code: "ПР-114", pressure: 6.1, tags: ["сборка", "проверен"] }, approval: { user: null, critical: false } }
const BEFORE = "state: draft\npressure: 7.4\ntarget-min: 5\ntarget-max: 7\nworker: null"
const AFTER = "state: reviewed\npressure: 6.1\ntarget-min: 5\ntarget-max: 7\nworker: ivanov"
const TREE: TreeGridRow[] = [
  { id: "floor", label: "Площадка Липецк", cells: ["2 участка", "Действует"], children: [
    { id: "assemble", label: "Участок сборки", cells: ["1 агрегат", "Норма"], children: [{ id: "press", label: "Пресс ПР-114", cells: ["6,1 бар", <Badge variant="success">Норма</Badge>] }] },
    { id: "paint", label: "Окраска", cells: ["1 агрегат", "Отклонение"], children: [{ id: "camera", label: "Камера КО-03", cells: ["7,4 бар", <Badge variant="warning">Проверить</Badge>] }] },
  ] },
]
const ARCHIVE = Array.from({ length: 8_000 }, (_, index) => ({ id: String(4_001 + index), code: `ЗН-${4_001 + index}`, title: ["Осмотр пресса", "Проверка привода", "Замер давления", "Регламентный обход"][index % 4] }))

function Inspection() {
  const [diff, setDiff] = useState(false)
  const [open, setOpen] = useState(["floor"])
  const [query, setQuery] = useState("")
  const matches = ARCHIVE.filter((item) => `${item.code} ${item.title}`.toLocaleLowerCase("ru-RU").includes(query.trim().toLocaleLowerCase("ru-RU")))
  return (
    <div className="grid w-full min-w-0 gap-4">
      <div className="grid min-w-0 items-start gap-3 xl:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <Button variant="outline" size="sm" aria-pressed={diff} className="justify-self-start" onClick={() => setDiff((old) => !old)}>Только изменения строк</Button>
          <TextDiff before={BEFORE} after={AFTER} changesOnly={diff} />
        </div>
        <JsonInspector value={RAW_PACKET} />
      </div>
      <TreeGrid columns={["Показание", "Статус"]} rows={TREE} expanded={open} onExpandedChange={setOpen} />
      <div className="grid gap-2">
        <SearchField label="Поиск в архиве осмотров" value={query} onValueChange={setQuery} placeholder="Номер или название осмотра" />
        <VirtualResults label="Архив осмотров" items={matches} getKey={(item) => item.id} renderRow={(item) => (
          <span className="flex min-w-0 items-center gap-2"><code className="shrink-0 text-xs text-muted-foreground">{item.code}</code><span className="truncate">{item.title}</span></span>
        )} />
      </div>
    </div>
  )
}

function Reading() {
  const [position, setPosition] = useState(50)
  const [value, setValue] = useState(6.1)
  return (
    <div className="grid w-full min-w-0 gap-4">
      <ComparisonSlider value={position} onValueChange={setPosition}
        beforeLabel="До настройки" afterLabel="После"
        before={<div className="grid h-full content-center gap-1 bg-warning-soft p-6 text-warning">
          <p className="text-sm font-medium">До настройки</p><p className="text-3xl font-semibold tabular-nums">7,4 бар</p><p className="text-sm">Выше нормы</p>
        </div>}
        after={<div className="grid h-full content-center justify-items-end gap-1 bg-success-soft p-6 text-success">
          <p className="text-sm font-medium">После настройки</p><p className="text-3xl font-semibold tabular-nums">6,1 бар</p><p className="text-sm">В норме</p>
        </div>} />
      <MeasurementGauge label="Давление гидросистемы" value={value} min={0} max={10} targetMin={5} targetMax={7} unit="бар" />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue(6.1)}>Подставить 6,1 бар</Button>
        <Button size="sm" variant="outline" onClick={() => setValue(7.4)}>Подставить 7,4 бар</Button>
      </div>
    </div>
  )
}

const START = Date.UTC(2026, 10, 30, 12, 0)
const STEPS = [
  { id: "measure", label: "Снять показания", description: "Сверьте давление с журналом" },
  { id: "review", label: "Проверить протокол", requires: ["measure"] },
  { id: "close", label: "Закрыть заявку", requires: ["review"] },
]
const HANDOFF = [{ id: "log", label: "Журнал смены просмотрен", required: true }, { id: "files", label: "Протокол передан", required: true }, { id: "brief", label: "Уточнить план обхода" }]

function Handoff() {
  const [completed, setCompleted] = useState<string[]>([])
  const [clock, setClock] = useState(START)
  const [checked, setChecked] = useState<string[]>([])
  const [accepted, setAccepted] = useState(false)
  return (
    <div className="grid w-full min-w-0 gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <SlaTimer deadlineMs={START + 90_000} nowMs={clock} />
        <Button variant="outline" size="sm" onClick={() => setClock((now) => now + 60_000)}>Перемотать минуту</Button>
      </div>
      <div className="grid min-w-0 items-start gap-3 xl:grid-cols-2">
        <DependencyBoard steps={STEPS} completed={completed} onComplete={(id) => setCompleted((old) => [...old, id])} />
        <ShiftHandoff outgoing="Иванов И. И." incoming="Петрова А. В." note="Пресс ПР-114 снова в норме. По КО-03 проверьте протокол перед закрытием." tasks={HANDOFF} checked={checked}
          onCheckedChange={setChecked} accepted={accepted} onAccept={() => setAccepted(true)} />
      </div>
    </div>
  )
}

export function InspectionBenchPage() {
  return (
    <DocPage title="Стенд диагностики" lead="От сырого файла до передачи смены: импортируйте пакет, разберите структуру, сравните показания и завершите проверки в нужном порядке. Все данные демонстрационные.">
      <DocSection title="Примите и выгрузите пакет" description="Поддерживаются вставка и локальный файл, кавычки и разделители. Сопоставьте колонки с полями приложения и скачайте результат.">
        <Example code={`import { CsvImportPreview, FieldMapping, CsvExportPanel } from "@mgc/ui"

<CsvImportPreview value={raw} onValueChange={setRaw} separator={separator}
  onSeparatorChange={setSeparator} onImport={acceptTable} />
<FieldMapping targets={targets} columns={headers} value={mapping} onValueChange={setMapping} />
<CsvExportPanel headers={mappedHeaders} rows={mappedRows} />`}><Exchange /></Example>
      </DocSection>
      <DocSection title="Разберите сырые данные" description="Построчный diff, дерево JSON с копированием пути, вложенные строки и архив из 8 000 записей с виртуализацией.">
        <Example code={`import { TextDiff, JsonInspector, TreeGrid, VirtualResults } from "@mgc/ui"

<TextDiff before={beforeText} after={afterText} changesOnly={hideUnchanged} />
<JsonInspector value={payload} />
<TreeGrid columns={columns} rows={tree} expanded={expanded} onExpandedChange={setExpanded} />
<VirtualResults label="Архив" items={rows} getKey={(row) => row.id} renderRow={renderRow} />`}><Inspection /></Example>
      </DocSection>
      <DocSection title="Сверьте показания до и после" description="Двигайте разделитель мышью или стрелками. На шкале видно, попадает ли текущее показание в рабочий диапазон.">
        <Example code={`import { ComparisonSlider, MeasurementGauge } from "@mgc/ui"

<ComparisonSlider before={before} after={after} value={position} onValueChange={setPosition} />
<MeasurementGauge label="Давление" value={pressure} min={0} max={10} targetMin={5} targetMax={7} unit="бар" />`}><Reading /></Example>
      </DocSection>
      <DocSection title="Закройте работы и передайте смену" description="Зависимые этапы закрываются по порядку. Пропустите минуту, чтобы проверить просрочку, и отметьте обязательные пункты приёмки смены.">
        <Example code={`import { DependencyBoard, SlaTimer, ShiftHandoff } from "@mgc/ui"

<DependencyBoard steps={steps} completed={completed} onComplete={finish} />
<SlaTimer deadlineMs={deadline} />
<ShiftHandoff outgoing={from} incoming={to} note={note} tasks={tasks} checked={checked}
  onCheckedChange={setChecked} accepted={accepted} onAccept={accept} />`}><Handoff /></Example>
      </DocSection>
    </DocPage>
  )
}
