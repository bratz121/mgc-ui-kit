import { useEffect, useRef, useState } from "react"

import { BarcodeInput, ColorPicker, MaskedInput, SignaturePad, type SignatureValue } from "@/components/mgc/studio-capture"
import { DocumentPager, FileTransferQueue, ImageAnnotations, RepeatableFieldGroup, type FileTransfer, type FileTransferAction, type SceneAnnotation } from "@/components/mgc/studio-documents"
import { OccurrencePicker, TimeBandEditor, UndoToolbar, WizardShell, occurrenceToRule, timeBandErrors, useUndoHistory, type OccurrenceRule, type TimeBand } from "@/components/mgc/studio-flow"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DocPage, DocSection, Example, slug } from "@/showcase/doc"

const EMPTY_SIGNATURE: SignatureValue = { strokes: [], typed: "" }

function Acceptance() {
  const [step, setStep] = useState("identify")
  const [number, setNumber] = useState("")
  const [barcode, setBarcode] = useState("")
  const [signature, setSignature] = useState(EMPTY_SIGNATURE)
  const [done, setDone] = useState(false)
  return done ? (
    <div className="grid gap-2 rounded-xl border bg-success-soft p-3">
      <p role="status" className="text-sm font-medium text-success">Приёмка сохранена в демо.</p>
      <p className="text-sm">Заявка {number.slice(0, 2)}-{number.slice(2)} · Оборудование {barcode}</p>
      <Button type="button" className="justify-self-start" size="sm" variant="outline" onClick={() => {
        setStep("identify"); setNumber(""); setBarcode(""); setSignature(EMPTY_SIGNATURE); setDone(false)
      }}>Начать заново</Button>
    </div>
  ) : (
    <WizardShell label="Приёмка оборудования" value={step} onStepChange={setStep} onFinish={() => setDone(true)}
      validate={(id) => {
        if (id === "identify") return number.length !== 6 ? "Заполните все шесть цифр номера заявки." : !barcode ? "Примите код оборудования." : null
        if (id === "sign" && !signature.strokes.length && !signature.typed.trim()) return "Поставьте подпись или введите имя."
        return null
      }}
      steps={[
        { id: "identify", label: "Идентификация", content: <div className="grid gap-3 xl:grid-cols-2">
          <MaskedInput label="Номер заявки" mask="##-####" value={number} onValueChange={setNumber} />
          <div className="grid gap-2"><BarcodeInput label="Код оборудования" onScan={setBarcode} />
            <p role="status" className="text-sm text-muted-foreground">{barcode ? `Принят: ${barcode}` : "Для примера используйте ПР-114."}</p>
          </div>
        </div> },
        { id: "sign", label: "Подпись сотрудника", content: <div className="grid gap-2">
          <p className="text-sm text-muted-foreground">Используйте вымышленное имя или сделайте пробный штрих. Данные не отправляются.</p>
          <SignaturePad value={signature} onValueChange={setSignature} />
        </div> },
        { id: "check", label: "Проверка данных", content: <dl className="grid gap-2 text-sm sm:grid-cols-3">
          <div><dt className="text-muted-foreground">Заявка</dt><dd className="font-medium">{number.slice(0, 2)}-{number.slice(2)}</dd></div>
          <div><dt className="text-muted-foreground">Оборудование</dt><dd className="font-medium">{barcode}</dd></div>
          <div><dt className="text-muted-foreground">Подпись</dt><dd className="font-medium">{signature.typed.trim() || "Рукописная"}</dd></div>
        </dl> },
      ]} />
  )
}

const PLAN: { rule: OccurrenceRule; bands: TimeBand[] } = {
  rule: { frequency: "weekly", interval: 1, days: [2, 4] },
  bands: [{ id: "am", label: "Обход", start: "08:00", end: "09:00" }, { id: "pm", label: "Замеры", start: "10:00", end: "10:40" }],
}

function Schedule() {
  const history = useUndoHistory(PLAN)
  const counter = useRef(1)
  const data = history.value
  const valid = !timeBandErrors(data.bands).size && (data.rule.frequency === "once" || !!occurrenceToRule(data.rule))
  const [saved, setSaved] = useState<typeof PLAN | null>(null)
  return (
    <div className="grid w-full min-w-0 gap-3">
      <UndoToolbar canUndo={history.canUndo} canRedo={history.canRedo} onUndo={history.undo} onRedo={history.redo}
        status={saved === data ? "План зафиксирован" : saved ? "Есть изменения после сохранения" : undefined} />
      <OccurrencePicker value={data.rule} onValueChange={(rule) => history.push((old) => ({ ...old, rule }))} />
      <TimeBandEditor items={data.bands} onChange={(bands) => history.push((old) => ({ ...old, bands }))} onAdd={() => {
        const id = `window-${counter.current++}`
        history.push((old) => ({ ...old, bands: [...old.bands, { id, label: "", start: "11:00", end: "11:30" }] }))
      }} />
      <Button type="button" size="sm" className="justify-self-start" disabled={!valid || saved === data} onClick={() => setSaved(data)}>Зафиксировать план</Button>
    </div>
  )
}

const SHEETS = [
  { id: "sheet-1", label: "Паспорт", content: <div className="grid gap-3 text-sm">
    <p className="text-lg font-semibold">Паспорт агрегата ПР-114</p>
    <dl className="grid gap-1"><div><dt className="text-muted-foreground">Участок</dt><dd>Линия сборки №1</dd></div>
      <div><dt className="text-muted-foreground">Рабочее давление</dt><dd className="tabular-nums">5–7 бар</dd></div></dl>
  </div> },
  { id: "sheet-2", label: "Осмотр", content: <div className="grid gap-3 text-sm">
    <p className="text-lg font-semibold">Лист осмотра</p>
    <ul className="grid gap-1"><li>Проверить крепления контура.</li><li>Сверить показания манометра.</li><li>Осмотреть защитный кожух.</li></ul>
  </div> },
  { id: "sheet-3", label: "Заключение", content: <div className="grid gap-3 text-sm">
    <p className="text-lg font-semibold">Заключение приёмки</p>
    <p>Допуск подтверждается после осмотра и подписи ответственного.</p>
  </div> },
]
const FILES: FileTransfer[] = [
  { id: "passport", label: "Паспорт агрегата.pdf", state: "queued", progress: 0 },
  { id: "report", label: "Протокол осмотра.pdf", state: "error", progress: 35, detail: "В демонстрации отправка была прервана." },
  { id: "schema", label: "Схема контура.svg", state: "done", progress: 100 },
]

function Documents() {
  const [sheet, setSheet] = useState("sheet-1")
  const [files, setFiles] = useState(FILES)
  const running = files.some((file) => file.state === "uploading")
  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setFiles((old) => old.map((file) => {
      if (file.state !== "uploading") return file
      const progress = Math.min(100, file.progress + 8)
      return { ...file, progress, state: progress === 100 ? "done" : "uploading" }
    })), 240)
    return () => window.clearInterval(timer)
  }, [running])
  function act(id: string, action: FileTransferAction) {
    setFiles((old) => action === "remove" ? old.filter((file) => file.id !== id) : old.map((file) => {
      if (file.id !== id) return file
      if (action === "pause") return { ...file, state: "paused" }
      return { ...file, state: "uploading", progress: action === "retry" ? 0 : file.progress, detail: undefined }
    }))
  }
  return (
    <div className="grid w-full min-w-0 items-start gap-3 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <DocumentPager sheets={SHEETS} value={sheet} onValueChange={setSheet} />
      <div className="grid min-w-0 gap-2">
        <FileTransferQueue items={files} onAction={act} />
        <p className="text-xs text-muted-foreground">Очередь демонстрирует состояния передачи без отправки файлов.</p>
      </div>
    </div>
  )
}

const COLORS = [
  { value: "#295B92", label: "Осмотр" },
  { value: "#92601C", label: "Замечание" },
  { value: "#367349", label: "Проверено" },
]
const MARKS: SceneAnnotation[] = [{ id: "p0", x: 24, y: 57, label: "Манометр", color: COLORS[0].value }]
type Task = { id: string; title: string }

function Drawing() {
  const [marks, setMarks] = useState(MARKS)
  const [selected, setSelected] = useState<string | null>("p0")
  const [color, setColor] = useState(COLORS[0].value)
  const [tasks, setTasks] = useState<Task[]>([{ id: "base", title: "Проверка давления" }])
  const count = useRef(1)
  const pick = (id: string) => {
    setSelected(id)
    const found = marks.find((mark) => mark.id === id)
    if (found?.color) setColor(found.color)
  }
  return (
    <div className="grid w-full min-w-0 items-start gap-3 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
      <div className="grid min-w-0 gap-3">
        <ImageAnnotations items={marks} selected={selected} onSelect={pick} onAdd={(position) => {
          const n = count.current++
          const id = `point-${n}`
          setMarks((old) => [...old, { ...position, id, label: `Точка осмотра ${n}`, color }])
          setSelected(id)
        }} onRemove={(id) => { setMarks((old) => old.filter((point) => point.id !== id)); setSelected(null) }}>
          <div className="grid size-full content-center grid-cols-3 items-center gap-3 px-4 text-center text-xs font-medium">
            <div className="rounded-lg border border-dashed border-foreground/40 bg-card px-2 py-3">Манометр</div>
            <div className="rounded-lg border border-foreground/40 bg-card px-2 py-4">Контур</div>
            <div className="rounded-lg border border-dashed border-foreground/40 bg-card px-2 py-3">Привод</div>
          </div>
        </ImageAnnotations>
        <ColorPicker label="Цвет отметки" value={color} swatches={COLORS} onValueChange={(value) => {
          setColor(value)
          setMarks((old) => old.map((mark) => mark.id === selected ? { ...mark, color: value } : mark))
        }} />
      </div>
      <RepeatableFieldGroup label="Работы по схеме" items={tasks} minimum={1} maximum={4} onChange={setTasks} onAdd={() => {
        const id = `task-${count.current++}`
        setTasks((old) => [...old, { id, title: "" }])
      }} renderItem={(item, index) => <Input value={item.title} aria-label={`Работа ${index + 1}`} placeholder="Название работы"
        onChange={(event) => { const title = event.currentTarget.value; setTasks((old) => old.map((task) => task.id === item.id ? { ...task, title } : task)) }} />} />
    </div>
  )
}

const PANELS = [
  { label: "Приёмка", title: "Пройдите приёмку оборудования" },
  { label: "Расписание", title: "Составьте график обхода" },
  { label: "Документы", title: "Откройте листы и очередь файлов" },
  { label: "Разметка", title: "Поставьте отметки на схеме" },
]

export function FormStudioPage() {
  return (
    <DocPage showToc={false} title="Студия рабочих форм" lead="Попробуйте полный маршрут приёмки: номер и сканер, подпись, расписание, документы и отметки. Действия работают на демонстрационных данных.">
      <nav aria-label="Сценарии студии" className="-mt-6 flex flex-wrap gap-2">
        {PANELS.map(({ label, title }) => <Button type="button" variant="outline" size="sm" key={title} onClick={() => document.getElementById(slug(title))?.scrollIntoView({ block: "start" })}>{label}</Button>)}
      </nav>
      <DocSection title={PANELS[0].title} description="Отфильтрованные цифры, штрихкод с Enter и рукописная или текстовая подпись. Проверка не даёт перейти с незаполненного шага.">
        <Example className="grid w-full" code={`import { WizardShell, MaskedInput, BarcodeInput, SignaturePad } from "@mgc/ui"

<MaskedInput label="Номер заявки" mask="##-####" value={number} onValueChange={setNumber} />
<BarcodeInput label="Код оборудования" onScan={setCode} />
<SignaturePad value={signature} onValueChange={setSignature} />
<WizardShell steps={steps} value={step} onStepChange={setStep} validate={validate} onFinish={submit} />`}><Acceptance /></Example>
      </DocSection>
      <DocSection title={PANELS[1].title} description="Дни недели и интервалы с проверкой пересечений. Отмена и повтор правок восстанавливают предыдущее расписание.">
        <Example className="grid w-full" code={`import { OccurrencePicker, TimeBandEditor, UndoToolbar, useUndoHistory } from "@mgc/ui"

<OccurrencePicker value={rule} onValueChange={setRule} />
<TimeBandEditor items={windows} onChange={setWindows} onAdd={addWindow} />
<UndoToolbar canUndo={history.canUndo} canRedo={history.canRedo} onUndo={history.undo} onRedo={history.redo} />`}><Schedule /></Example>
      </DocSection>
      <DocSection title={PANELS[2].title} description="Смените страницу и масштаб, поставьте загрузку на паузу или повторите ошибочную передачу.">
        <Example className="grid w-full" code={`import { DocumentPager, FileTransferQueue } from "@mgc/ui"

<DocumentPager sheets={sheets} value={page} onValueChange={setPage} />
<FileTransferQueue items={transfers} onAction={handleTransfer} />`}><Documents /></Example>
      </DocSection>
      <DocSection title={PANELS[3].title} description="Добавьте точку по координатам или с клавиатуры, выберите её цвет и расставьте работы в нужном порядке.">
        <Example className="grid w-full" code={`import { ImageAnnotations, ColorPicker, RepeatableFieldGroup } from "@mgc/ui"

<ImageAnnotations items={marks} selected={selected} onSelect={select} onAdd={addPoint}>{scheme}</ImageAnnotations>
<ColorPicker label="Цвет отметки" value={color} onValueChange={applyColor} swatches={colors} />
<RepeatableFieldGroup label="Работы" items={tasks} onChange={setTasks} onAdd={addTask} renderItem={renderTask} />`}><Drawing /></Example>
      </DocSection>
    </DocPage>
  )
}
