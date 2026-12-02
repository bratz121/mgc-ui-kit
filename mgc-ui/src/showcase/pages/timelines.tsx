import * as React from "react"
import { CheckIcon, MessageSquareIcon, OctagonXIcon, WrenchIcon } from "lucide-react"

import { Gantt, type GanttScale, type GanttTask } from "@/components/mgc/gantt"
import { StateTimeline, type StateRow, type TimelineState } from "@/components/mgc/state-timeline"
import { StatusBadge } from "@/components/mgc/status-badge"
import { Stepper, type StepperStep } from "@/components/mgc/stepper"
import { Timeline, TimelineGroup, TimelineItem } from "@/components/mgc/timeline"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DocPage, DocSection, Example, Rules } from "@/showcase/doc"

const STEPS: StepperStep[] = [
  { id: "request", title: "Запрос", description: "Петрова А. С., 24.11" },
  { id: "estimate", title: "Оценка", description: "Нужно уточнить расчёт", status: "problem" },
  { id: "trial", title: "Пробная партия", description: "Не требуется", status: "skipped" },
  { id: "approve", title: "Согласование", description: "Срок 02.12" },
  { id: "launch", title: "Внедрение" },
]

const at = (time: string) => `2026-11-30T${time}:00`
const STATES: Record<string, TimelineState> = {
  work: { label: "Работа", tone: "success" },
  stop: { label: "Авария", tone: "critical" },
  setup: { label: "Наладка", color: "var(--chart-1)" },
  parts: { label: "Нет комплектующих", color: "var(--chart-3)" },
  model: { label: "Модель" },
}
const ROWS: StateRow[] = [
  {
    id: "line",
    label: "Линия сборки №1",
    segments: [
      { id: "1", state: "work", start: at("08:00"), end: at("09:40") },
      { id: "2", state: "setup", start: at("09:40"), end: at("10:05"), description: "Переналадка на ГМ-41" },
      { id: "3", state: "work", start: at("10:05"), end: at("12:10") },
      { id: "4", state: "stop", start: at("12:10"), end: at("12:24"), description: "Течь гидравлики, пресс ПР-114" },
      { id: "5", state: "work", start: at("12:24"), end: at("14:18") },
      { id: "6", state: "parts", start: at("14:18"), description: "Ждём корпуса со склада" },
    ],
  },
  {
    id: "models",
    label: "Модели",
    showLabels: true,
    segments: [
      { id: "1", state: "model", label: "ПР-114", start: at("08:00"), end: at("09:40") },
      { id: "2", state: "model", label: "ГМ-41", start: at("10:05") },
    ],
  },
]

const TASKS: GanttTask[] = [
  { id: "1", group: "Подготовка", title: "Чертежи оснастки", description: "Петрова А. С.", start: "2026-11-02", end: "2026-11-13", progress: 100 },
  { id: "2", group: "Подготовка", title: "Закупка комплектующих", description: "Сидоров П. К.", start: "2026-11-09", end: "2026-11-27", progress: 70 },
  { id: "3", group: "Монтаж", title: "Монтаж оснастки", description: "Иванов И. И.", start: "2026-11-23", end: "2026-12-11", progress: 35 },
  { id: "4", group: "Монтаж", title: "Пробная партия", description: "Участок сборки", start: "2026-12-14", end: "2026-12-18" },
  { id: "5", group: "Монтаж", title: "Запуск линии", start: "2026-12-21" },
]

export function TimelinesPage() {
  const [step, setStep] = React.useState("")
  const [segment, setSegment] = React.useState("")
  const [task, setTask] = React.useState("")
  const [scale, setScale] = React.useState<GanttScale>("week")
  return (
    <DocPage
      title="Таймлайны"
      lead="Четыре вида: история событий, этапы процесса, лента состояний линии и график работ. Выбирайте по вопросу, на который отвечает экран."
    >
      <DocSection title="История событий" description="Timeline: что произошло, когда и кто это сделал. Новые события сверху, группы — по дням или этапам.">
        <Example
          className="block"
          code={`import { Timeline, TimelineGroup, TimelineItem } from "@/components/mgc/timeline"

<Timeline>
  <TimelineGroup title="Сегодня">
    <TimelineItem title="Ремонт начат" time="14:32" author="Иванов И. И., слесарь" current
      icon={<WrenchIcon />} status={<StatusBadge status="in_progress" />}>
      Меняем уплотнение гидроцилиндра, запчасть на месте.
    </TimelineItem>
    <TimelineItem title="Линия остановлена" time="14:18" tone="critical" icon={<OctagonXIcon />} />
  </TimelineGroup>
</Timeline>`}
        >
          <Timeline className="max-w-xl">
            <TimelineGroup title="Сегодня">
              <TimelineItem title="Ремонт начат" time="14:32" author="Иванов И. И., слесарь" current icon={<WrenchIcon />} status={<StatusBadge status="in_progress" />}>
                Меняем уплотнение гидроцилиндра, запчасть на месте.
              </TimelineItem>
              <TimelineItem title="Добавлен комментарий" time="14:24" author="Петрова А. С., мастер" icon={<MessageSquareIcon />}>
                Течь усиливается под нагрузкой.
              </TimelineItem>
              <TimelineItem title="Линия остановлена" time="14:18" author="Автоматически, датчик давления" tone="critical" icon={<OctagonXIcon />} />
            </TimelineGroup>
            <TimelineGroup title="29.11.2026">
              <TimelineItem title="Плановое ТО выполнено" time="09:40" author="Сидоров П. К., наладчик" tone="success" icon={<CheckIcon />} />
              <TimelineItem title="Заявка создана" time="08:05" author="Петрова А. С., мастер" />
            </TimelineGroup>
          </Timeline>
        </Example>
      </DocSection>

      <DocSection title="Этапы процесса" description="Stepper: на каком этапе заявка и что дальше. В широком блоке этапы в ряд, в узком — столбцом. Пройденный этап можно открыть.">
        <Example
          className="flex-col items-stretch gap-4"
          code={`import { Stepper } from "@/components/mgc/stepper"

const steps = [
  { id: "request", title: "Запрос", description: "Петрова А. С., 24.11" },
  { id: "estimate", title: "Оценка", description: "Нужно уточнить расчёт", status: "problem" },
  { id: "trial", title: "Пробная партия", description: "Не требуется", status: "skipped" },
  { id: "approve", title: "Согласование", description: "Срок 02.12" },
  { id: "launch", title: "Внедрение" },
]

<Stepper steps={steps} value="approve" label="Этапы запроса" onStepClick={open} />`}
        >
          <Stepper steps={STEPS} value="approve" label="Этапы запроса" onStepClick={(id) => setStep(STEPS.find((s) => s.id === id)?.title ?? "")} />
          <p className="text-sm text-muted-foreground">Открыт этап: {step || "не выбран"}</p>
        </Example>
      </DocSection>

      <DocSection title="Лента состояний" description="StateTimeline: работа и простои линии за смену, рядом — модели. Наведите на отрезок, нажмите его или выберите стрелками: время и причина появятся под лентой.">
        <Example
          className="flex-col items-stretch gap-4"
          code={`import { StateTimeline } from "@/components/mgc/state-timeline"

const states = {
  work: { label: "Работа", tone: "success" },
  stop: { label: "Авария", tone: "critical" },
  setup: { label: "Наладка", color: "var(--chart-1)" },
}
const rows = [{ id: "line", label: "Линия сборки №1", segments: [
  { id: "1", state: "work", start: "2026-11-30T08:00:00", end: "2026-11-30T09:40:00" },
  { id: "2", state: "setup", start: "2026-11-30T09:40:00" }, // ещё идёт
] }]

<StateTimeline rows={rows} states={states} start={shiftStart} end={shiftEnd} now={now}
  label="Смена 30.11.2026" onSegmentClick={openDowntime} />`}
        >
          <StateTimeline
            rows={ROWS}
            states={STATES}
            start={at("08:00")}
            end={at("20:00")}
            now={at("14:42")}
            label="Смена 30.11.2026"
            onSegmentClick={(s) => setSegment(s.description ?? "без комментария")}
          />
          <p className="text-sm text-muted-foreground">Открыт отрезок: {segment || "не выбран"}</p>
        </Example>
      </DocSection>

      <DocSection title="График работ" description="Gantt: сроки, выполнение, просрочка и вехи. Последний день входит в срок; задача без end — веха.">
        <Example
          className="flex-col items-stretch gap-4"
          code={`import { Gantt } from "@/components/mgc/gantt"

const tasks = [
  { id: "1", group: "Подготовка", title: "Закупка комплектующих", description: "Сидоров П. К.",
    start: "2026-11-09", end: "2026-11-27", progress: 70 },
  { id: "2", group: "Монтаж", title: "Запуск линии", start: "2026-12-21" }, // веха
]

<Gantt tasks={tasks} scale="week" today="2026-11-30" label="План запуска линии" onTaskClick={openTask} />`}
        >
          <ToggleGroup variant="outline" value={[scale]} onValueChange={(v) => v[0] && setScale(v[0] as GanttScale)} aria-label="Масштаб графика">
            <ToggleGroupItem value="day">Дни</ToggleGroupItem>
            <ToggleGroupItem value="week">Недели</ToggleGroupItem>
            <ToggleGroupItem value="month">Месяцы</ToggleGroupItem>
          </ToggleGroup>
          <Gantt tasks={TASKS} scale={scale} today="2026-11-30" label="План запуска линии" onTaskClick={(t) => setTask(t.title)} />
          <p className="text-sm text-muted-foreground">Открыта задача: {task || "не выбрана"}</p>
        </Example>
      </DocSection>

      <Rules
        do={[
          "Историю показывайте в Timeline, порядок этапов — в Stepper, минуты смены — в StateTimeline, дни и недели — в Gantt.",
          "В ленте состояний красным отмечайте только аварию. Причинам простоя давайте цвета серий chart-1…5.",
          "Передавайте now и today из приложения и обновляйте их: компоненты сами время не отсчитывают.",
        ]}
        dont={[
          "Не показывайте в Stepper больше 7 этапов в ряд — поставьте orientation=\"vertical\".",
          "Не прячьте причину простоя только во всплывающую подсказку: на терминале наведения нет.",
          "Не ставьте иконку каждому событию, если по ней нельзя отличить одно событие от другого.",
        ]}
      />
    </DocPage>
  )
}
