import { useState } from "react"

import { BulkActionBar, FilterBar, PasswordInput, Rating, SearchField, TransferList, type ActiveFilter, type TransferOption } from "@/components/mgc/workflow-controls"
import { AttachmentList, ChangeList, CharacterCountField, Checklist, ChoiceCardGroup, NotificationInbox, type AttachmentItem, type InboxNotice } from "@/components/mgc/workflow-records"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DocPage, DocSection, Example, Mono, Rules } from "@/showcase/doc"

const EQUIPMENT: (TransferOption & { shift: string; status: string })[] = [
  { id: "press", label: "Пресс ПР-114", description: "Линия сборки №1", shift: "Первая", status: "В работе" },
  { id: "tool", label: "Гайковёрт ГМ-41", description: "Линия сборки №1", shift: "Первая", status: "В работе" },
  { id: "robot", label: "Робот РС-07", description: "Сварочный участок", shift: "Вторая", status: "В работе" },
  { id: "archive", label: "Камера КО-03", description: "Списана", disabled: true, shift: "Вторая", status: "Архив" },
]
const FILTERS: ActiveFilter[] = [
  { id: "shift", label: "Смена", value: "Первая" },
  { id: "status", label: "Статус", value: "В работе" },
]
const TASKS = [
  { id: "pressure", label: "Проверить давление", description: "Норма: от 5 до 7 бар" },
  { id: "guards", label: "Осмотреть защитные кожухи" },
  { id: "record", label: "Зафиксировать показания" },
  { id: "sign", label: "Подтверждение мастером", disabled: true },
]

export function SelectionWorkflowPage() {
  const [query, setQuery] = useState("")
  const [filters, setFilters] = useState(FILTERS)
  const [equipment, setEquipment] = useState(["robot"])
  const [marked, setMarked] = useState<string[]>([])
  const [complete, setComplete] = useState(["pressure"])
  const [result, setResult] = useState("")
  const needle = query.trim().toLocaleLowerCase("ru-RU")
  const results = EQUIPMENT.filter((item) =>
    item.label.toLocaleLowerCase("ru-RU").includes(needle)
    && filters.every((filter) => (filter.id === "shift" ? item.shift : item.status) === filter.value)
  )
  return (
    <DocPage title="Отбор и массовые действия" lead={<>Готовые блоки для реестров, назначения оборудования и проверок на смене.</>}>
      <DocSection title="Поиск и активные фильтры" description={<>Поле <Mono>SearchField</Mono> очищается крестиком или Escape. <Mono>FilterBar</Mono> показывает, какие ограничения действуют.</>}>
        <Example className="grid w-full gap-3" code={`import { SearchField, FilterBar } from "@mgc/ui"

<SearchField label="Поиск оборудования" value={query} onValueChange={setQuery} />
<FilterBar filters={filters} onRemove={(id) => setFilters(filters.filter((f) => f.id !== id))}
  onClear={() => setFilters([])} />`}>
          <SearchField label="Поиск оборудования" placeholder="Код или название" value={query} onValueChange={setQuery} className="max-w-sm" />
          <FilterBar filters={filters} onRemove={(id) => setFilters((old) => old.filter((filter) => filter.id !== id))} onClear={() => setFilters([])} />
          <ul aria-label="Результаты поиска" className="flex flex-wrap gap-2">
            {results.map((item) => <li key={item.id}><Badge variant="secondary">{item.label}</Badge></li>)}
            {!results.length && <li className="text-sm text-muted-foreground">Ничего не найдено</li>}
          </ul>
          <Button className="justify-self-start" variant="outline" size="sm" onClick={() => setFilters(FILTERS)}>Вернуть фильтры</Button>
        </Example>
      </DocSection>
      <DocSection title="Перенос между списками" description="У каждой стороны свой поиск. Массовая кнопка переносит только видимые доступные позиции.">
        <Example code={`import { TransferList } from "@mgc/ui"

<TransferList label="Оборудование для обхода" items={equipment} value={assigned} onValueChange={setAssigned} />`}>
          <TransferList label="Оборудование для обхода" items={EQUIPMENT} value={equipment} onValueChange={setEquipment} />
        </Example>
      </DocSection>
      <DocSection title="Панель массовых действий" description="Выберите строки. Панель показывает счётчик, действия и кнопку снятия выделения, но не меняет данные сама.">
        <Example className="grid w-full gap-3" code={`import { BulkActionBar, Button } from "@mgc/ui"

<BulkActionBar count={selected.length} onClear={() => setSelected([])}>
  <Button onClick={() => confirmInspection(selected)}>Подтвердить осмотр</Button>
</BulkActionBar>`}>
          <BulkActionBar count={marked.length} onClear={() => setMarked([])}>
            <Button size="sm" onClick={() => { setResult(`Осмотр подтверждён: ${marked.length}`); setMarked([]) }}>Подтвердить осмотр</Button>
          </BulkActionBar>
          <ul className="grid gap-2 text-sm">
            {EQUIPMENT.slice(0, 3).map((item) => (
              <li key={item.id}><label className="flex min-h-8 items-center gap-2">
                <Checkbox checked={marked.includes(item.id)} aria-label={`Отметить ${item.label}`} onCheckedChange={(checked) => setMarked((old) => checked ? [...old, item.id] : old.filter((id) => id !== item.id))} />{item.label}
              </label></li>
            ))}
          </ul>
          <p role="status" className="text-sm text-muted-foreground">{result || "Выберите оборудование для осмотра."}</p>
        </Example>
      </DocSection>
      <DocSection title="Чек-лист смены" description="Состояние и прогресс обновляются из выбранных пунктов. Закрытые для редактирования пункты остаются в списке.">
        <Example code={`import { Checklist } from "@mgc/ui"

<Checklist label="Чек-лист приёмки смены" items={steps} value={done} onValueChange={setDone} />`}>
          <Checklist label="Чек-лист приёмки смены" items={TASKS} value={complete} onValueChange={setComplete} />
        </Example>
      </DocSection>
      <Rules do={["Показывайте, сколько записей затронет массовое действие.", "После фильтрации переносите только видимые позиции."]} dont={["Не пересчитывайте выбранные записи из текста на экране — используйте стабильные идентификаторы."]} />
    </DocPage>
  )
}

const CHOICES = [
  { id: "check", label: "Плановый осмотр", description: "Обход по чек-листу без остановки линии." },
  { id: "repair", label: "Ремонт", description: "Работы требуют допуска мастера." },
  { id: "closed", label: "Закрытие заявки", description: "Доступно после приёмки.", disabled: true },
]
const CHANGES = [
  { id: "state", label: "Статус", before: "Новая", after: "В работе" },
  { id: "owner", label: "Ответственный", before: null, after: "Иванов И. И." },
  { id: "deadline", label: "Срок", before: "30.11.2026", after: "01.12.2026" },
]
const INBOX: InboxNotice[] = [
  { id: "assignment", title: "Назначена заявка", description: "ЗН-2026-482 · Пресс ПР-114", timeLabel: "Сегодня, 08:30", unread: true },
  { id: "inspection", title: "Готов отчёт проверки", description: "Сварочный участок · Смена 1", timeLabel: "Вчера, 16:35", unread: true },
  { id: "plan", title: "План на неделю подтверждён", unread: false },
]
const ATTACHMENTS: (AttachmentItem & { content: string })[] = [
  { id: "report", name: "Отчёт осмотра.txt", detail: "Текстовый файл", content: "Линия сборки №1\nПресс ПР-114: 6,1 бар. Осмотр пройден.\n" },
  { id: "log", name: "Показания.csv", detail: "Таблица показаний", content: "Код;Давление, бар\nПР-114;6,1\n" },
]

function downloadExample(id: string) {
  const file = ATTACHMENTS.find((item) => item.id === id)
  if (!file) return
  const url = URL.createObjectURL(new Blob([file.content], { type: "text/plain;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = file.name
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function RecordsWorkflowPage() {
  const [reason, setReason] = useState("")
  const [kind, setKind] = useState<string | null>("check")
  const [rating, setRating] = useState(3)
  const [inbox, setInbox] = useState(INBOX)
  const [attachments, setAttachments] = useState(ATTACHMENTS)
  const [opened, setOpened] = useState("")
  return (
    <DocPage title="Формы и карточки записи" lead={<>Компоненты для заполнения заявки, просмотра её истории и обработки входящих уведомлений.</>}>
      <DocSection title="Пароль и поле с лимитом" description="Показ пароля не меняет ввод или автозаполнение. Счётчик отражает лимит браузера и доступен скринридеру.">
        <Example className="grid w-full items-start gap-4 md:grid-cols-2" code={`import { PasswordInput, CharacterCountField } from "@mgc/ui"

<PasswordInput label="Пароль" name="password" autoComplete="current-password" />
<CharacterCountField label="Причина" value={reason} onValueChange={setReason} maxLength={120} />`}>
          <div className="grid gap-1.5"><label htmlFor="wf-password" className="text-sm font-medium">Пароль</label><PasswordInput id="wf-password" label="Пароль" autoComplete="off" placeholder="Введите пример" /></div>
          <div className="grid gap-1.5"><label htmlFor="wf-reason" className="text-sm font-medium">Причина остановки</label><CharacterCountField id="wf-reason" label="Причина остановки" value={reason} onValueChange={setReason} maxLength={120} placeholder="Что произошло и когда" /></div>
        </Example>
      </DocSection>
      <DocSection title="Карточки выбора" description="Один вариант из группы. Стрелки меняют выбранную карточку, недоступные варианты пропускаются.">
        <Example code={`import { ChoiceCardGroup } from "@mgc/ui"

<ChoiceCardGroup label="Вид работ" options={options} value={kind} onValueChange={setKind} />`}>
          <ChoiceCardGroup label="Вид работ" options={CHOICES} value={kind} onValueChange={setKind} />
        </Example>
      </DocSection>
      <DocSection title="Оценка" description="Пять целых оценок. Такой же компонент без обработчика можно показать в карточке результата.">
        <Example className="grid w-full gap-3" code={`import { Rating } from "@mgc/ui"

<Rating label="Оценка ремонта" value={score} onValueChange={setScore} />
<Rating label="Оценка из отчёта" value={4} />`}>
          <div><p className="text-sm font-medium">Оценка ремонта</p><Rating label="Оценка ремонта" value={rating} onValueChange={setRating} /></div>
          <div><p className="text-sm font-medium">Оценка из отчёта</p><Rating label="Оценка из отчёта" value={4} /></div>
        </Example>
      </DocSection>
      <DocSection title="Что изменилось" description="Сравнение полей до и после изменения. Пустое значение явно обозначено, отличия не кодируются одним цветом.">
        <Example code={`import { ChangeList } from "@mgc/ui"

<ChangeList changes={[{ id: "status", label: "Статус", before: "Новая", after: "В работе" }]} />`}>
          <ChangeList changes={CHANGES} />
        </Example>
      </DocSection>
      <DocSection title="Входящие уведомления" description="Можно прочитать одну запись, вернуть её в непрочитанные или прочитать все.">
        <Example className="grid w-full gap-2" code={`import { NotificationInbox } from "@mgc/ui"

<NotificationInbox items={items} onOpen={openDetail} onReadChange={setRead} onReadAll={markAllRead} />`}>
          <NotificationInbox items={inbox} onOpen={(id) => setOpened(inbox.find((item) => item.id === id)?.title ?? "")}
            onReadChange={(id, read) => setInbox((old) => old.map((item) => item.id === id ? { ...item, unread: !read } : item))}
            onReadAll={() => setInbox((old) => old.map((item) => ({ ...item, unread: false })))} />
          <p role="status" className="text-sm text-muted-foreground">{opened && `Открыто: ${opened}`}</p>
        </Example>
      </DocSection>
      <DocSection title="Вложения" description="Список уже сохранённых файлов, независимый от формы загрузки. Скачивание и удаление подключает приложение.">
        <Example className="grid w-full gap-2" code={`import { AttachmentList } from "@mgc/ui"

<AttachmentList items={attachments} onDownload={download} onRemove={removeAttachment} />`}>
          <AttachmentList items={attachments} onDownload={downloadExample} onRemove={(id) => setAttachments((old) => old.filter((item) => item.id !== id))} />
          <Button className="justify-self-start" variant="outline" size="sm" onClick={() => setAttachments(ATTACHMENTS)}>Вернуть вложения</Button>
        </Example>
      </DocSection>
    </DocPage>
  )
}
