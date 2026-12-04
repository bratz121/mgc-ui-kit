import * as React from "react"

import { CopyButton } from "@/components/mgc/copy-button"
import { DescriptionItem, DescriptionList } from "@/components/mgc/description-list"
import { EditInPlace } from "@/components/mgc/edit-in-place"
import { FileUpload } from "@/components/mgc/file-upload"
import { ImageGallery, type GalleryImage } from "@/components/mgc/image-viewer"
import { MeterGroup, type MeterSegment } from "@/components/mgc/meter-group"
import { NumberInput } from "@/components/mgc/number-input"
import { StatusBadge } from "@/components/mgc/status-badge"
import { TimeInput } from "@/components/mgc/time-input"
import { TreeView, type TreeNode } from "@/components/mgc/tree-view"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { DocSection, Example } from "@/showcase/doc"

/* Разделы, которые стоят на страницах «Специальный ввод», «Раскладка и списки» и «Карточки и KPI». */

export function NumberSections() {
  const [qty, setQty] = React.useState<number | null>(1284)
  const [pressure, setPressure] = React.useState<number | null>(6.5)
  const [scrap, setScrap] = React.useState<number | null>(3)
  const [start, setStart] = React.useState("08:00")
  const [files, setFiles] = React.useState<File[]>([])
  return (
    <>
      <DocSection
        title="Числа и время"
        description="NumberInput: кнопки, стрелки, запятая или точка, единица измерения. Значение вне пределов не подменяется — поле показывает ошибку. TimeInput: «805» превращается в «08:05»."
      >
        <Example
          className="grid items-start gap-6 md:grid-cols-2"
          code={`import { NumberInput } from "@/components/mgc/number-input"
import { TimeInput } from "@/components/mgc/time-input"

<NumberInput id="qty" value={qty} onChange={setQty} min={0} unit="шт" />
<NumberInput id="pressure" value={pressure} onChange={setPressure} min={0} max={10} step={0.1} precision={1} unit="бар" />
<NumberInput id="scrap" value={scrap} onChange={setScrap} min={0} size="lg" unit="шт" /> {/* терминал */}
<TimeInput id="start" value={start} onChange={setStart} />`}
        >
          <Field>
            <FieldLabel htmlFor="x-qty">Выпуск</FieldLabel>
            <NumberInput id="x-qty" value={qty} onChange={setQty} min={0} unit="шт" />
            <FieldDescription>Значение: {qty ?? "пусто"}</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="x-pressure">Давление</FieldLabel>
            <NumberInput id="x-pressure" value={pressure} onChange={setPressure} min={0} max={10} step={0.1} precision={1} unit="бар" />
            <FieldDescription>От 0 до 10 бар, шаг 0,1</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="x-scrap">Брак на терминале</FieldLabel>
            <NumberInput id="x-scrap" value={scrap} onChange={setScrap} min={0} size="lg" unit="шт" />
          </Field>
          <Field>
            <FieldLabel htmlFor="x-start">Начало простоя</FieldLabel>
            <TimeInput id="x-start" value={start} onChange={setStart} />
            <FieldDescription>Время: {start || "пусто"}</FieldDescription>
          </Field>
        </Example>
      </DocSection>

      <DocSection
        title="Загрузка файлов"
        description="FileUpload: кнопка, перетаскивание, камера телефона. Проверяет тип, размер, число и повторы. Отправляет файлы ваше приложение."
      >
        <Example
          className="block"
          code={`import { FileUpload } from "@/components/mgc/file-upload"

<FieldLabel htmlFor="files">Фото дефекта</FieldLabel>
<FileUpload id="files" value={files} onChange={setFiles} accept="image/*,.pdf" multiple
  maxSize={10 * 1024 * 1024} maxFiles={3} hint="Фото или PDF до 10 МБ, не больше 3" />`}
        >
          <Field className="max-w-xl">
            <FieldLabel htmlFor="x-files">Фото дефекта</FieldLabel>
            <FileUpload
              id="x-files"
              value={files}
              onChange={setFiles}
              accept="image/*,.pdf"
              multiple
              maxSize={10 * 1024 * 1024}
              maxFiles={3}
              hint="Фото или PDF до 10 МБ, не больше 3"
            />
          </Field>
        </Example>
      </DocSection>
    </>
  )
}

const NODES: TreeNode[] = [
  {
    id: "lipetsk",
    label: "Липецк",
    children: [
      {
        id: "assembly",
        label: "Участок сборки",
        meta: "3 заявки",
        children: [
          { id: "line-1", label: "Линия сборки №1", children: [{ id: "pr-114", label: "Пресс ПР-114", meta: "2" }, { id: "gm-41", label: "Гайковёрт ГМ-41", meta: "1" }] },
          { id: "line-2", label: "Линия сборки №2" },
        ],
      },
      { id: "paint", label: "Окраска", children: [{ id: "ko-03", label: "Камера КО-03" }] },
      { id: "archive", label: "Списанное оборудование", disabled: true },
    ],
  },
]
const EXPANDED = ["lipetsk", "assembly", "line-1"]

// рисунки вместо фото: примеру не нужны файлы
const picture = (text: string, fill: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${fill}"/><text x="400" y="320" font-size="56" font-family="sans-serif" fill="white" text-anchor="middle">${text}</text></svg>`)}`
const IMAGES: GalleryImage[] = [
  { src: picture("Течь", "#46586f"), alt: "Течь гидроцилиндра", caption: "Иванов И. И., 30.11.2026, 14:21" },
  { src: picture("Уплотнение", "#5f5a4c"), alt: "Изношенное уплотнение", caption: "Иванов И. И., 30.11.2026, 14:40" },
  { src: "data:image/png;base64,00", alt: "Повреждённый файл" },
]

export function DetailSections() {
  const [owner, setOwner] = React.useState("Иванов И. И.")
  const [note, setNote] = React.useState("")
  const [selected, setSelected] = React.useState("pr-114")
  const [query, setQuery] = React.useState("")
  return (
    <>
      <DocSection
        title="Карточка записи: поля, правка на месте, копирование"
        description="DescriptionList — пары «подпись — значение», пустое значение показано прочерком. EditInPlace сохраняет кнопкой или Enter. Чтобы увидеть сбой сохранения, введите исполнителем слово «ошибка». CopyButton работает и без HTTPS."
      >
        <Example
          className="block"
          code={`import { CopyButton } from "@/components/mgc/copy-button"
import { DescriptionItem, DescriptionList } from "@/components/mgc/description-list"
import { EditInPlace } from "@/components/mgc/edit-in-place"

<DescriptionList columns={3}>
  <DescriptionItem label="Номер">
    <span className="font-mono">ЗН-2026-00481</span>
    <CopyButton text="ЗН-2026-00481" label="Копировать номер заявки" />
  </DescriptionItem>
  <DescriptionItem label="Исполнитель">
    <EditInPlace value={owner} label="Исполнитель" onSave={saveOwner}
      validate={(v) => (v.trim() ? null : "Укажите исполнителя")} />
  </DescriptionItem>
  <DescriptionItem label="Закрыта">{closedAt}</DescriptionItem>
  <DescriptionItem label="Комментарий" wide>
    <EditInPlace value={note} label="Комментарий" multiline emptyText="Добавить комментарий" onSave={saveNote} />
  </DescriptionItem>
</DescriptionList>`}
        >
          <DescriptionList columns={3}>
            <DescriptionItem label="Номер">
              <span className="font-mono">ЗН-2026-00481</span>
              <CopyButton text="ЗН-2026-00481" label="Копировать номер заявки" />
            </DescriptionItem>
            <DescriptionItem label="Статус"><StatusBadge status="in_progress" /></DescriptionItem>
            <DescriptionItem label="Оборудование">Пресс ПР-114</DescriptionItem>
            <DescriptionItem label="Исполнитель">
              <EditInPlace
                value={owner}
                label="Исполнитель"
                validate={(v) => (v.trim() ? null : "Укажите исполнителя")}
                onSave={async (v) => {
                  await new Promise((done) => setTimeout(done, 600))
                  if (v.includes("ошибка")) throw new Error("сервер недоступен")
                  setOwner(v)
                }}
              />
            </DescriptionItem>
            <DescriptionItem label="Простой, мин">{0}</DescriptionItem>
            <DescriptionItem label="Закрыта" />
            <DescriptionItem label="Комментарий" wide>
              <EditInPlace value={note} label="Комментарий" multiline emptyText="Добавить комментарий" onSave={setNote} />
            </DescriptionItem>
          </DescriptionList>
        </Example>
      </DocSection>

      <DocSection
        title="Дерево оборудования"
        description="TreeView: площадка → участок → линия → оборудование. Поиск оставляет совпадения и путь к ним. Стрелка раскрывает ветку, нажатие на строку выбирает узел."
      >
        <Example
          className="flex-col items-stretch gap-3"
          code={`import { TreeView } from "@/components/mgc/tree-view"

const nodes = [{ id: "lipetsk", label: "Липецк", children: [
  { id: "assembly", label: "Участок сборки", meta: "3 заявки", children: [{ id: "line-1", label: "Линия сборки №1" }] },
] }]

<Input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Поиск оборудования" />
<TreeView nodes={nodes} value={selected} onChange={setSelected} query={query}
  defaultExpanded={["lipetsk", "assembly"]} label="Оборудование" />`}
        >
          <div className="flex w-full max-w-md flex-col gap-3">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Поиск оборудования" placeholder="Поиск оборудования" />
            <TreeView nodes={NODES} value={selected} onChange={setSelected} query={query} defaultExpanded={EXPANDED} label="Оборудование" />
            <p className="text-sm text-muted-foreground">Выбрано: {selected}</p>
          </div>
        </Example>
      </DocSection>

      <DocSection
        title="Фото"
        description="ImageGallery показывает миниатюры, нажатие открывает ImageViewer: листание, масштаб до 400%, клавиши ← → + − 0. Последний файл в примере повреждён нарочно."
      >
        <Example
          className="block"
          code={`import { ImageGallery } from "@/components/mgc/image-viewer"

<ImageGallery label="Фото заявки" images={[
  { src: "/photo.jpg", thumb: "/photo-small.jpg", alt: "Течь гидроцилиндра", caption: "Иванов И. И., 30.11.2026, 14:21" },
]} />`}
        >
          <ImageGallery images={IMAGES} label="Фото заявки" className="max-w-md" />
        </Example>
      </DocSection>
    </>
  )
}

const LOSSES: MeterSegment[] = [
  { id: "breakdown", label: "Поломки", value: 47 },
  { id: "setup", label: "Наладка", value: 35 },
  { id: "parts", label: "Нет комплектующих", value: 18 },
  { id: "staff", label: "Нет людей", value: 3 },
]

export function MeterSection() {
  return (
    <DocSection title="Из чего складывается целое" description="MeterGroup: потери смены, причины брака. Незакрашенный остаток полосы — время без потерь. Больше пяти частей соберите в «Прочее».">
      <Example
        className="block"
        code={`import { MeterGroup } from "@/components/mgc/meter-group"

<MeterGroup label="Потери смены, 480 минут" total={480} unit="мин" segments={[
  { id: "breakdown", label: "Поломки", value: 47 },
  { id: "setup", label: "Наладка", value: 35 },
]} />`}
      >
        <MeterGroup segments={LOSSES} total={480} unit="мин" label="Потери смены, 480 минут" />
      </Example>
    </DocSection>
  )
}
