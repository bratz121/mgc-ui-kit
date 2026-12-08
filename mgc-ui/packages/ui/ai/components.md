# Компоненты: что на что менять

Имена компонентов одинаковы в React, Vue 3 и Vue 2. Примеры ниже — для React: `import { Button, DataTable } from "@mgc/ui"`.
Во Vue-проекте импорт и запись возьми из `ai/vue.md`, правила и значения свойств те же. Пропсы смотри в `node_modules/@mgc/ui/dist/**/*.d.ts`,
вид и код примеров — на витрине https://bratz121.github.io/mgc-ui-kit/ (страница указана в скобках).

## Замены

| В проекте | В ките |
|---|---|
| Заголовок страницы; заголовок раздела или графика | `PageTitle` (один на страницу); `SectionTitle` (#layout) |
| Кнопка; кнопка с загрузкой; опасное действие с удержанием | `Button`; `AsyncButton`; `HoldButton` (#buttons) |
| Поле с подписью и ошибкой | `Field` + `FieldLabel` + `Input` / `Textarea` + `FieldError` (#forms) |
| Выпадающий список: короткий; с поиском или мультивыбором | `Select`; `Combobox` (#dropdowns) |
| Дата; период; несколько значений; PIN | `DatePicker`; `DateRangePicker`; `TagInput`; `InputOTP` (#inputs) |
| Флажок, переключатель, «ОК / НОК» | `Checkbox`, `RadioGroup`, `Switch`, `OkNok` (#selection) |
| Реестр, журнал, любой список с фильтрами | `DataTable` (#tables) |
| Сводка записи под строкой реестра; этап в ячейке; этапы над реестром | `DataTable` с `renderExpanded`; `StageMeter`; `StageDistribution` (#records, пока только React) |
| Разделы карточки записи (свой `QrciCardSection` и т. п.) | `SectionAccordion` + `SectionPanel` (#records, пока только React) |
| Значок просрочки у названия (`mdi-alert-circle` и т. п.) | `OverdueBadge` (#records, пока только React) |
| Короткий список без фильтров, до 10 строк | `Table` + `TableCaption` (#tables) |
| Статус | `StatusBadge` (#statuses) |
| Показатель, KPI | `StatCard` с `chart` (#cards) |
| График | `ChartCard` + `ChartContainer` + Recharts (#charts) |
| Окно; подтверждение опасного действия; запись сбоку | `Dialog`; `AlertDialog`; `Sheet` (#overlays) |
| Меню действий строки | `DropdownMenu` на кнопке «⋯» (#dropdowns) |
| Уведомление о результате | `toast` (#feedback) |
| Загрузка; пусто; прогресс | `Skeleton`; `Empty`; `Progress` (#feedback) |
| Переход в другой модуль | `ModuleLink`, `ModuleSwitcher` (#navigation) |
| Телефон: шапка, нижнее меню, панель действий, клавиатура | `MobileHeader`, `BottomNav`, `ActionBar`, `Numpad` (#mobile-components) |
| Телефон: главный показатель смены; строка оборудования; действия свайпом | `KpiHero`; `MobileListItem`; `SwipeRow` (#mobile-components) |
| Телефон: выбор причины плитками; ввод количества; таймер простоя | `ChoiceTiles`; `QuantityPad`; `ElapsedTimer` (#mobile-components) |
| Канбан, сортировка, сетка виджетов | `KanbanBoard`, `SortableList`, `WidgetBoard` (#widgets) |

Если подходящего компонента нет, собери свой из примитивов кита на его токенах и внеси его в журнал.

## Отличия от привычного shadcn/ui (React)

Кит построен на Base UI, а не на Radix:

- Триггер получает элемент через `render`: `<DialogTrigger render={<Button />}>Открыть</DialogTrigger>`.
  Ссылке в виде кнопки добавь `nativeButton={false}`.
- `Select` требует `items={[{ value, label }]}`. «Не выбрано» — это элемент с `value: null`.
- В `ToggleGroup` значение всегда массив: `defaultValue={["shift"]}`.
- Подпись связывай с полем: `FieldLabel htmlFor` + `id` на поле, `SelectTrigger` или `ComboboxInput`.
  Для ошибки нужны `data-invalid` на `Field`, `aria-invalid` на поле и текст в `FieldError`.

## DataTable

```tsx
"use client"

import { DataTable, DataTableColumnHeader, StatusBadge, toast, type ColumnDef, type Status } from "@mgc/ui"

type Order = { id: string; equipment: string; downtime: number; createdTs: number; status: Status }

const columns: ColumnDef<Order, unknown>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Номер" />,
    meta: { label: "Номер", mobile: "subtitle" },
  },
  {
    accessorKey: "equipment",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Оборудование" />,
    meta: { label: "Оборудование", mobile: "title", grow: true, filter: "text" },
  },
  {
    accessorKey: "downtime",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Простой, мин" />,
    meta: { label: "Простой", align: "right", filter: "range", unit: "мин", priority: 1 },
  },
  {
    accessorKey: "createdTs",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Создана" />,
    cell: ({ row }) => new Date(row.original.createdTs).toLocaleDateString("ru-RU"),
    meta: { label: "Создана", filter: "date", priority: 2 },
  },
  {
    accessorKey: "status",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Статус" />,
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
    meta: { label: "Статус", mobile: "badge", filter: "select" },
  },
]

export function OrdersTable({ rows, loading }: { rows: Order[]; loading: boolean }) {
  return (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.id}
      loading={loading}
      caption="Реестр заявок"
      stickyHeader={64}
      onRowClick={(row) => toast(`Открыта заявка ${row.id}`)}
    />
  )
}
```

- Таблица сама подстраивается под ширину: первой скрывается колонка с наибольшим `priority`. Колонки без него
  остаются всегда. Название отметь `grow`, роли в карточке для телефона задай через `mobile`.
- Значение колонки с `filter: "date"` — время в миллисекундах. Преобразуй его при подготовке данных.
- Фильтры, сортировка и страницы работают **в браузере**, по загруженным строкам. Если сервер отдаёт данные
  постранично, оставь серверную загрузку проекта, выводи строки через `Table`, а управление собери из `Input`,
  `Select` и `Pagination`. Иначе поиск будет видеть только текущую страницу.
- Одно поле фильтруется в одном месте: либо `meta.filter` в шапке колонки, либо `facets` над таблицей.

## Статусы

Создай в проекте одну функцию «статус из API → статус кита»: `new`, `in_progress`, `waiting`, `done`, `stopped`,
`cancelled`. Название из проекта передавай в `label`: `<StatusBadge status="stopped" label="Авария" />`.
Для неизвестного значения показывай `<Badge variant="outline">` с исходным текстом, чтобы новый статус было видно.

## Ввод и карточка записи

- Число — `NumberInput` (#inputs). Значение вне `min`/`max` он не подменяет: проверяй его перед отправкой. Если прежнее поле само
  ограничивало значение, сохрани это правило в проверке формы. Дробное — `precision`; терминал — `size="lg"`.
- Время — `TimeInput` («ЧЧ:ММ» или `""`). Формат, который уходит на сервер, оставь прежним.
- Файлы — `FileUpload`: собирает `File[]`, запрос на отправку оставь из проекта. Фото — `ImageGallery` (#layout).
- Пары «подпись — значение» — `DescriptionList` с `DescriptionItem`. Одно поле с правкой на месте — `EditInPlace`:
  `onSave` должен вернуть промис запроса, иначе ошибка сервера не появится.
- Иерархия — `TreeView`: `id` уникальны во всём дереве. Если ветки подгружаются по одной или выбирают несколько узлов, сохрани прежний компонент.
- Состав целого (потери, причины) — `MeterGroup` (#cards), до 5 частей. Копирование — `CopyButton`.
- Состав показателя из 2–3 частей («QRCI 5 · Кайдзен 3») — `StatCard` с `composition` (пока только React).
- Разделы записи — `SectionAccordion` из `SectionPanel`: `state` (`filled · empty · problem`), `summary` одной строкой,
  `onAction` справа («Редактировать» / «Заполнить»), пустому — `empty={{ title, description, onAdd }}`. Свой аккордеон раздела не собирай.

## Реестр со сводкой и этапами (пока только React)

- Сводка под строкой — `renderExpanded(row)`: 2–3 блока, только чтение. Полную запись открывай как раньше (`onRowClick` → страница или `Sheet`).
  Раскрывает только шеврон; несколько строк сразу — `expanded` / `onExpandedChange`; без сводки — `getRowCanExpand`; подпись шеврона — `getRowLabel`.
- Этап в ячейке — `StageMeter steps value completed`; над реестром — `StageDistribution stages value onValueChange`;
  выбранный этап — чип в `activeFilters`. Выбранный этап — `selected` (графит), не акцент модуля.
- Вкладки статусов со счётчиками — `facets` с `variant: "tabs"`. «Только с просрочкой» — `quickFilters` с `tone: "destructive"`.
- Матрица 2×2 и компактная Исикава — шаблоны (#tpl-improvement): нейтральные подложки, акцент модуля только у «Внедрить»
  и у вероятной причины, без янтарного.

## Таймлайны

- История событий — `Timeline` с `TimelineItem`, группы по дням или этапам — `TimelineGroup` (#timelines).
- Этапы процесса — `Stepper`: `steps` и `value`. Пропущенному этапу задай `status: "skipped"`, этапу с замечаниями — `"problem"`,
  незаполненному — `"empty"`. Оглавление разделов записи — `variant="nav"` + `active` + `onStepClick` (пока только React).
- Работа и простои линии за смену — `StateTimeline`. `tone: "critical"` — только авария, причинам простоя задай `color: "var(--chart-1)"` … `var(--chart-5)`.
- План по дням, неделям или месяцам — `Gantt`. `end` — последний день включительно, задача без `end` — веха. Если экран даёт
  двигать задачи, связывать их или менять ячейки плана, сохрани прежнюю таблицу: в `Gantt` этого нет.
- `now` и `today` передавай из приложения и обновляй.

## Графики

- `ChartCard` получает `data` и `columns` и сам добавляет табличный вид.
- Линии рисуй с `type="linear"`. План показывай засечкой: `<Scatter dataKey="plan" shape={<PlanTick />} />`
  внутри `ComposedChart`.
- Деления оси бери из `niceTicks(max)`, а верх `domain` приравняй к последнему делению.
- Цвета серий задавай через `--chart-1` … `--chart-5` в `ChartConfig` и обращайся к ним как `var(--color-<ключ>)`.

## Оформление

- Цвета — только токены кита. У каждого цвета одна роль:
  - `destructive` (красный) — «Критично» (остановка, авария), опасные действия и счётчик просроченного. `brand` — логотип;
  - `warning` (янтарный) — ошибки полей, НОК, отклонение от нормы, неудачный запрос;
  - акцент модуля (`module-*`) — логотип и маркер модуля: значок и `<Badge variant="module">`; «где я» (`module-accent`) — слеш активного раздела, активная вкладка, прогресс, нижнее меню — уже встроен в компоненты, вручную не красьте;
  - графит (`primary`, `selected`, `muted`) — главная кнопка, чекбоксы, выделение строк, прогресс, вкладки, активное меню.
- Счётчики нейтральные. Просроченное — `badgeTone="overdue"` у `pages` и `modules` в `PlatformSidebar` и у пунктов `BottomNav`.
- Весь текст, включая `sr-only` и `aria-label`, — на языке проекта. Числа форматируй через `toLocaleString("ru-RU")`,
  даты — как `ДД.ММ.ГГГГ`.
- Кнопке-иконке задай `aria-label`. Если у кнопки есть видимый текст, доступное имя должно содержать его дословно.
