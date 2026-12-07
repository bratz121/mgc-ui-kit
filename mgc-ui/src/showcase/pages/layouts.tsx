import * as React from "react"
import {
  BellIcon,
  ChevronLeftIcon,
  DownloadIcon,
  FilterIcon,
  LayoutGridIcon,
  LogOutIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  PanelLeftIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react"
import { cn } from "cn"

import { DocPage, DocSection, Rules } from "../doc"
import { ScreenBuilder } from "../screen-builder/screen-builder"

/*
 * «Макеты и расположение» — где что стоит на экране. Одинаково во всех модулях платформы:
 * у каждого элемента (пользователь, выход, меню, поиск, кнопки) одно место.
 * Схемы — условные (wireframe): показывают зоны и порядок, а не точный вид.
 */

/* ── Примитивы схем ── */

/** Номер зоны — совпадает с пунктом легенды. */
function N({ n, dark }: { n: number; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums",
        dark
          ? "bg-sidebar-foreground text-sidebar"
          : "bg-foreground text-background"
      )}
    >
      {n}
    </span>
  )
}

/** Серая «болванка» вместо текста. */
function Bar({ w = "w-full", className }: { w?: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block h-2 rounded-full bg-foreground/12", w, className)}
    />
  )
}

/** Схематичная кнопка. */
function Btn({
  children,
  primary,
  danger,
  icon,
}: {
  children?: React.ReactNode
  primary?: boolean
  danger?: boolean
  icon?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center justify-center gap-1 rounded-md px-2.5 text-[12px] font-medium whitespace-nowrap [&_svg]:size-3.5",
        icon && "w-7 px-0",
        primary
          ? "bg-primary text-primary-foreground"
          : danger
            ? "bg-destructive-soft text-destructive"
            : "border bg-background"
      )}
    >
      {children}
    </span>
  )
}

function Legend({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <ol className="flex flex-col gap-3 text-sm">
      {items.map(([t, d], i) => (
        <li key={t} className="flex gap-3">
          <N n={i + 1} />
          <span>
            <span className="font-medium">{t}.</span>{" "}
            <span className="text-muted-foreground">{d}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

/* ── Каркас приложения ── */

function ShellWire() {
  return (
    // контейнер снаружи: сетка схемы подстраивается под свою ширину, а не под окно
    <div className="@container min-w-0">
      <div
        role="img"
        aria-label="Схема экрана: меню слева, пользователь внизу меню, шапка сверху, под ней заголовок страницы с действиями, панель инструментов и контент; карточка записи открывается справа, уведомления — в правом нижнем углу"
        className="grid min-w-0 grid-cols-[6.5rem_1fr] gap-2 rounded-xl border bg-muted/40 p-2 text-[12px] @xl:grid-cols-[minmax(9.5rem,26%)_1fr]"
      >
        {/* 1–2: меню и пользователь */}
        <div className="dark flex min-h-[26rem] flex-col gap-2 rounded-lg bg-sidebar p-2.5 text-sidebar-foreground">
          <div className="flex items-center gap-1.5">
            <N n={1} dark />
            <span className="truncate font-semibold">Меню</span>
          </div>
          <span className="text-[10px] tracking-[0.08em] text-sidebar-foreground/55 uppercase">
            Площадка
          </span>
          {["w-4/5", "w-3/5", "w-2/3"].map((w) => (
            <span key={w} className="flex items-center gap-1.5">
              <span className="size-4 shrink-0 rounded bg-sidebar-foreground/20" />
              <Bar w={w} className="bg-sidebar-foreground/20" />
            </span>
          ))}
          <div className="flex flex-col gap-1.5 rounded-md bg-sidebar-foreground/8 p-1.5">
            <span className="flex items-center gap-1.5">
              <span className="size-4 shrink-0 rounded bg-module-strong" />
              <span className="truncate font-medium">Модуль</span>
            </span>
            {["w-3/4", "w-1/2", "w-2/3"].map((w, i) => (
              <span
                key={w}
                className={cn(
                  "ml-3 flex items-center rounded px-1 py-0.5",
                  i === 0 && "bg-sidebar-foreground/10"
                )}
              >
                {i === 0 && (
                  <span className="mr-1 h-2.5 w-[3px] -skew-x-[14deg] bg-sidebar-primary" />
                )}
                <Bar w={w} className="bg-sidebar-foreground/25" />
              </span>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-1 rounded-md bg-sidebar-foreground/8 p-1.5">
            <span className="flex items-center gap-1.5">
              <N n={2} dark />
              <span className="size-5 shrink-0 rounded-full bg-muted" />
              <span className="min-w-0 flex-1 truncate font-medium">ФИО</span>
              <LogOutIcon
                className="size-3.5 shrink-0 text-sidebar-foreground/70"
                aria-hidden
              />
            </span>
            <span className="truncate pl-[3.25rem] text-[10px] text-sidebar-foreground/60">
              роль · сессия
            </span>
          </div>
          <span className="text-center text-[10px] text-sidebar-foreground/60 tabular-nums">
            v2.4.1 · версия
          </span>
        </div>

        {/* 3–7: рабочая область */}
        <div className="relative flex min-w-0 flex-col gap-2">
          <div className="flex h-11 items-center gap-1.5 rounded-lg border bg-background px-2">
            <N n={3} />
            <Btn icon>
              <PanelLeftIcon />
            </Btn>
            <Btn icon>
              <ChevronLeftIcon />
            </Btn>
            <span className="min-w-0 truncate text-muted-foreground">
              Модуль › Раздел › <span className="text-foreground">Запись</span>
            </span>
            <span className="ml-auto flex items-center gap-1">
              <span className="hidden h-7 w-24 items-center gap-1 rounded-md border bg-background px-2 text-muted-foreground @md:inline-flex">
                <SearchIcon className="size-3.5" />
                Поиск
              </span>
              <Btn icon>
                <BellIcon />
              </Btn>
              <Btn icon>
                <LayoutGridIcon />
              </Btn>
            </span>
          </div>

          <div className="flex flex-wrap items-end gap-2 rounded-lg border border-dashed bg-background p-2.5">
            <N n={4} />
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-[15px] leading-none font-semibold">
                Заголовок страницы
              </span>
              <span className="text-muted-foreground">
                Контекст: площадка · смена · обновлено
              </span>
            </span>
            <span className="ml-auto flex flex-wrap items-center justify-end gap-1">
              <Btn icon>
                <MoreHorizontalIcon />
              </Btn>
              <Btn>
                <DownloadIcon />
                Экспорт
              </Btn>
              <Btn primary>
                <PlusIcon />
                Создать
              </Btn>
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-dashed bg-background p-2">
            <N n={5} />
            <span className="inline-flex h-7 w-16 items-center gap-1 rounded-md border px-2 text-muted-foreground @xl:w-28">
              <SearchIcon className="size-3.5" />
              Найти
            </span>
            <Btn>
              <FilterIcon />
              Статус
            </Btn>
            <span className="ml-auto">
              <Btn>Вид</Btn>
            </span>
          </div>

          <div className="relative flex flex-1 flex-col gap-2 rounded-lg border border-dashed bg-background p-2.5">
            <span className="flex items-center gap-1.5">
              <N n={6} />
              <span className="font-medium">Контент</span>
            </span>
            {["w-full", "w-11/12", "w-full", "w-10/12", "w-full", "w-9/12"].map(
              (w, i) => (
                <Bar key={i} w={w} />
              )
            )}

            {/* 7: карточка записи справа и уведомления */}
            <div className="absolute top-2 right-2 bottom-12 flex w-[38%] min-w-[7rem] flex-col gap-1.5 rounded-lg border bg-card p-2 shadow-lg">
              <span className="flex items-center gap-1.5">
                <N n={7} />
                <span className="truncate font-medium">Запись</span>
              </span>
              <Bar w="w-3/4" />
              <Bar w="w-1/2" />
              <span className="mt-auto flex justify-end gap-1">
                <Btn>Отмена</Btn>
                <Btn primary>Сохранить</Btn>
              </span>
            </div>
          </div>
          <div className="absolute right-3 bottom-2 flex items-center gap-1.5 rounded-md bg-foreground px-2 py-1.5 text-[11px] text-background shadow-lg">
            <N n={8} dark />
            Уведомление
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Типовые экраны ── */

function MiniScreen({
  title,
  children,
  note,
}: {
  title: string
  children: React.ReactNode
  note: React.ReactNode
}) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <div className="flex aspect-[4/3] min-w-0 flex-col gap-1.5 overflow-hidden rounded-lg border bg-muted/40 p-2 text-[11px]">
        {children}
      </div>
      <figcaption className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">{title}</span>
        <span className="text-[13px] text-muted-foreground">{note}</span>
      </figcaption>
    </figure>
  )
}

function PageHead({
  title,
  actions,
}: {
  title: string
  actions: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-1.5 rounded-md bg-background p-1.5">
      <span className="min-w-0 flex-1 truncate font-semibold">{title}</span>
      {actions}
    </div>
  )
}

function ScreenTypes() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <MiniScreen
        title="Реестр (список)"
        note="Заголовок + «Создать» справа → поиск и фильтры → таблица → пагинация. Строка открывает запись справа."
      >
        <PageHead
          title="Заявки"
          actions={
            <Btn primary>
              <PlusIcon />
              Создать
            </Btn>
          }
        />
        <div className="flex gap-1 rounded-md bg-background p-1.5">
          <Bar w="w-1/3" />
          <Bar w="w-1/5" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5 rounded-md bg-background p-1.5">
          {Array.from({ length: 5 }, (_, i) => (
            <Bar key={i} w={i % 2 ? "w-11/12" : "w-full"} />
          ))}
        </div>
      </MiniScreen>
      <MiniScreen
        title="Карточка записи"
        note="Назад к списку и листание соседних записей в шапке страницы; статус рядом с заголовком; вкладки — разделы записи."
      >
        <div className="flex items-center gap-1 rounded-md bg-background p-1.5">
          <Btn icon>
            <ChevronLeftIcon />
          </Btn>
          <span className="min-w-0 flex-1 truncate font-semibold">
            ЗН-00481
          </span>
          <span className="rounded bg-warning-soft px-1 text-warning">
            В работе
          </span>
          <Btn icon>
            <MoreHorizontalIcon />
          </Btn>
        </div>
        <div className="flex gap-2 border-b px-1 pb-1">
          <span className="border-b-2 border-foreground">Данные</span>
          <span className="text-muted-foreground">История</span>
        </div>
        <div className="grid flex-1 grid-cols-[2fr_1fr] gap-1.5">
          <div className="flex flex-col gap-1.5 rounded-md bg-background p-1.5">
            <Bar />
            <Bar w="w-3/4" />
            <Bar w="w-5/6" />
          </div>
          <div className="flex flex-col gap-1.5 rounded-md bg-background p-1.5">
            <Bar w="w-2/3" />
            <Bar w="w-1/2" />
          </div>
        </div>
      </MiniScreen>
      <MiniScreen
        title="Форма"
        note="Одна колонка полей; кнопки внизу: «Сохранить» справа, «Отмена» слева от неё, «Удалить» — отдельно слева."
      >
        <PageHead title="Новая заявка" actions={null} />
        <div className="flex flex-1 flex-col gap-2 rounded-md bg-background p-1.5">
          {["w-1/3", "w-1/4"].map((w) => (
            <span key={w} className="flex flex-col gap-1">
              <Bar w={w} className="h-1.5" />
              <span className="h-4 w-3/4 rounded border" />
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-md bg-background p-1.5">
          <Btn danger>Удалить</Btn>
          <span className="ml-auto flex gap-1">
            <Btn>Отмена</Btn>
            <Btn primary>Сохранить</Btn>
          </span>
        </div>
      </MiniScreen>
      <MiniScreen
        title="Дашборд"
        note="Период (смена · день · неделя) справа от заголовка; ряд KPI; ниже — графики и списки, главное — слева сверху."
      >
        <PageHead
          title="Сводка"
          actions={
            <span className="flex gap-0.5 rounded border p-0.5">
              <span className="rounded bg-muted px-1">Смена</span>
              <span className="px-1">День</span>
            </span>
          }
        />
        <div className="grid grid-cols-4 gap-1">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="h-6 rounded-md bg-background" />
          ))}
        </div>
        <div className="grid flex-1 grid-cols-[2fr_1fr] gap-1">
          <span className="rounded-md bg-background" />
          <span className="rounded-md bg-background" />
        </div>
      </MiniScreen>
    </div>
  )
}

/* ── Кнопки ── */

function ButtonOrder() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <figure className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 rounded-lg border bg-muted/40 p-3 text-[12px]">
          <span className="min-w-0 flex-1 truncate font-semibold">Заявки</span>
          <Btn icon>
            <MoreHorizontalIcon />
          </Btn>
          <Btn>
            <DownloadIcon />
            Экспорт
          </Btn>
          <Btn primary>
            <PlusIcon />
            Создать
          </Btn>
        </div>
        <figcaption className="text-[13px] text-muted-foreground">
          <span className="font-medium text-foreground">Шапка страницы.</span>{" "}
          Главное действие — крайнее справа, одно. Рядом не больше двух
          второстепенных, остальное — в «⋯».
        </figcaption>
      </figure>
      <figure className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 rounded-lg border bg-muted/40 p-3 text-[12px]">
          <Btn danger>Удалить</Btn>
          <span className="ml-auto flex gap-1.5">
            <Btn>Отмена</Btn>
            <Btn primary>Сохранить</Btn>
          </span>
        </div>
        <figcaption className="text-[13px] text-muted-foreground">
          <span className="font-medium text-foreground">
            Низ формы, окна, боковой панели.
          </span>{" "}
          «Сохранить» справа, «Отмена» слева от неё. Опасное — отдельно у левого
          края, с подтверждением.
        </figcaption>
      </figure>
      <figure className="flex flex-col gap-2">
        <div className="mx-auto flex w-44 flex-col gap-1.5 rounded-xl border bg-muted/40 p-2 text-[12px]">
          <span className="h-14 rounded-md bg-background" />
          <span className="flex gap-1">
            <span className="flex-1">
              <Btn>Отмена</Btn>
            </span>
            <span className="flex flex-[2]">
              <span className="inline-flex h-7 w-full items-center justify-center rounded-md bg-primary font-medium text-primary-foreground">
                Сохранить
              </span>
            </span>
          </span>
        </div>
        <figcaption className="text-[13px] text-muted-foreground">
          <span className="font-medium text-foreground">
            Телефон и терминал.
          </span>{" "}
          Кнопки — в панели внизу экрана (ActionBar), главная шире и справа, под
          большой палец.
        </figcaption>
      </figure>
    </div>
  )
}

/* ── Телефон и терминал ── */

function PhoneWire({ terminal }: { terminal?: boolean }) {
  return (
    <figure className="flex flex-col items-center gap-2">
      <div className="flex h-[22rem] w-[11.5rem] flex-col overflow-hidden rounded-[1.5rem] border-4 border-foreground/80 bg-muted/40 text-[11px]">
        <div className="flex h-10 shrink-0 items-center gap-1.5 bg-background px-2">
          <N n={1} />
          {terminal ? (
            <>
              <span className="min-w-0 flex-1 truncate font-semibold">
                Участок сварки
              </span>
              <span className="flex items-center gap-1 rounded-full border px-1.5 py-0.5">
                <span className="size-3.5 rounded-full bg-muted" />
                Иванов
              </span>
            </>
          ) : (
            <>
              <ChevronLeftIcon className="size-3.5" />
              <span className="min-w-0 flex-1 truncate font-semibold">
                Заявка
              </span>
              <MoreVerticalIcon className="size-3.5" />
              <span className="size-5 rounded-full bg-muted" />
            </>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1.5 p-2">
          <span className="flex items-center gap-1.5">
            <N n={2} />
            <span className="font-medium">Контент</span>
          </span>
          {Array.from({ length: 5 }, (_, i) => (
            <Bar key={i} w={i % 2 ? "w-4/5" : "w-full"} />
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-1 border-t bg-background p-1.5">
          <N n={3} />
          <span className="inline-flex h-7 flex-1 items-center justify-center rounded-md bg-primary font-medium text-primary-foreground">
            {terminal ? "Зафиксировать" : "Сохранить"}
          </span>
        </div>
        {!terminal && (
          <div className="flex shrink-0 items-center justify-around border-t bg-background py-1.5">
            <N n={4} />
            {["Заявки", "План", "Ещё"].map((t) => (
              <span key={t} className="text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
      <figcaption className="text-sm font-medium">
        {terminal ? "Общий терминал участка" : "Телефон"}
      </figcaption>
    </figure>
  )
}

/* ── Таблица «что где» ── */

const PLACES: { what: string; where: string; never: string }[] = [
  {
    what: "Пользователь: ФИО и роль",
    where: "Низ бокового меню — карточка: инициалы, ФИО, роль · сессия",
    never: "В шапке, в заголовке страницы, в нескольких местах сразу",
  },
  {
    what: "Выход",
    where:
      "В карточке пользователя (кнопка ⎋). В свёрнутом меню — меню по аватару",
    never: "В шапке справа, в «⋯» страницы, без подписи-подсказки",
  },
  {
    what: "Таймер сессии",
    where: "Под ФИО: «роль · сессия 07:42»",
    never: "Отдельным баннером, в шапке",
  },
  {
    what: "Разделы модуля",
    where: "Боковое меню, под плиткой текущего модуля",
    never: "Вкладками в шапке, ссылками в контенте",
  },
  {
    what: "Другой модуль платформы",
    where: "Плитки в боковом меню; лаунчер (⊞) в шапке справа",
    never: "Ссылками в тексте страниц без ModuleLink",
  },
  {
    what: "Назад / путь",
    where: "Шапка слева: «‹» и хлебные крошки",
    never: "Кнопкой «Назад» внизу страницы",
  },
  {
    what: "Заголовок страницы",
    where:
      "Под шапкой, слева, h1; ниже — контекст (площадка, смена, обновлено)",
    never: "Только в хлебных крошках; два h1",
  },
  {
    what: "Главное действие страницы",
    where: "Справа от заголовка, крайнее справа, одно (variant default)",
    never: "Внизу длинного списка; два главных рядом",
  },
  {
    what: "Второстепенные действия",
    where: "Слева от главного, не больше двух (outline); остальное — «⋯»",
    never: "Ряд из 4+ кнопок",
  },
  {
    what: "Опасные действия (удалить, архив)",
    where: "«⋯» или низ формы слева, с подтверждением",
    never: "Рядом с «Сохранить», красной главной кнопкой",
  },
  {
    what: "Поиск и фильтры списка",
    where:
      "Панель над таблицей: поиск слева, фильтры за ним, «Вид»/экспорт справа",
    never: "В шапке приложения, в боковом меню",
  },
  {
    what: "Поиск по системе",
    where: "Шапка справа (Ctrl + K)",
    never: "В контенте страницы",
  },
  {
    what: "Уведомления системы",
    where: "Колокол в шапке справа, перед лаунчером",
    never: "В боковом меню, всплывающим окном при входе",
  },
  {
    what: "Результат действия (тост)",
    where: "Правый нижний угол; на телефоне — над панелью действий",
    never: "По центру экрана, модальным окном",
  },
  {
    what: "Ошибка поля формы",
    where: "Под полем (FieldError), поле с янтарной рамкой",
    never: "Только тостом, только вверху формы",
  },
  {
    what: "Карточка записи из списка",
    where: "Боковая панель справа (Sheet); полная — отдельной страницей",
    never: "Модальным окном поверх таблицы",
  },
  {
    what: "Версия приложения",
    where:
      "Последняя строка бокового меню, под пользователем: «v2.4.1» и метка среды («Тест»). Экраны без меню (вход, терминал) — внизу по центру",
    never: "В шапке, в заголовке, в контенте; номер, вписанный руками",
  },
  {
    what: "Тема и помощь",
    where: "Тема — внизу меню над пользователем; помощь — шапка справа",
    never: "В заголовке страницы",
  },
]

function PlacesTable() {
  return (
    <div className="@container min-w-0 rounded-xl border bg-card">
      <table className="w-full text-left text-sm @max-2xl:hidden">
        <caption className="sr-only">
          Где располагается каждый элемент интерфейса
        </caption>
        <thead className="border-b bg-muted/40 text-[13px] text-muted-foreground">
          <tr>
            <th scope="col" className="w-[24%] px-4 py-2.5 font-medium">
              Элемент
            </th>
            <th scope="col" className="px-4 py-2.5 font-medium">
              Где
            </th>
            <th scope="col" className="w-[30%] px-4 py-2.5 font-medium">
              Нельзя
            </th>
          </tr>
        </thead>
        <tbody>
          {PLACES.map((p) => (
            <tr key={p.what} className="border-b align-top last:border-0">
              <th scope="row" className="px-4 py-3 font-medium">
                {p.what}
              </th>
              <td className="px-4 py-3">{p.where}</td>
              <td className="px-4 py-3 text-muted-foreground">{p.never}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="flex flex-col @2xl:hidden">
        {PLACES.map((p) => (
          <li
            key={p.what}
            className="flex flex-col gap-1 border-b px-4 py-3 text-sm last:border-0"
          >
            <span className="font-medium">{p.what}</span>
            <span>{p.where}</span>
            <span className="text-muted-foreground">Нельзя: {p.never}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Страница ── */

export function LayoutsPage() {
  return (
    <DocPage
      title="Макеты и расположение"
      lead="Где что стоит на экране — одинаково во всех модулях платформы. У каждого элемента одно место: пользователь и выход — внизу меню, переход между модулями — плитки и лаунчер, главное действие — справа от заголовка. Не придумывайте своё место: пользователь, переходя из Андона в ТОиР, должен находить всё там же."
    >
      <DocSection
        title="Каркас приложения"
        description="Восемь зон экрана. Порядок и места не меняются от модуля к модулю."
      >
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <ShellWire />
          <Legend
            items={[
              [
                "Боковое меню",
                "Слева, всегда. Знак «ПК», площадка, плитки модулей, разделы текущего модуля. Свёрнутое — рельс из плиток.",
              ],
              [
                "Пользователь",
                "Низ меню: инициалы, ФИО, роль, время сессии и выход. Под ними последней строкой — версия приложения и метка среды («Тест»). Только здесь — ни в шапке, ни в заголовке.",
              ],
              [
                "Шапка (64px)",
                "Слева — развернуть меню (если свёрнуто), «‹» назад, хлебные крошки. Справа — общее для системы: поиск (Ctrl + K), уведомления, лаунчер модулей.",
              ],
              [
                "Заголовок страницы",
                "h1 и контекст под ним (площадка, смена, «обновлено в…»). Действия страницы справа: главное — крайнее справа.",
              ],
              [
                "Панель инструментов",
                "Над списком: поиск слева, фильтры за ним, «Вид» и экспорт справа.",
              ],
              [
                "Контент",
                "Таблица, карточки, графики. Ширина — вся доступная; без горизонтальной прокрутки.",
              ],
              [
                "Запись",
                "Открывается справа боковой панелью (Sheet), список остаётся виден. Кнопки — внизу панели.",
              ],
              [
                "Уведомления",
                "Результат действия — тост в правом нижнем углу на 4–6 секунд.",
              ],
            ]}
          />
        </div>
      </DocSection>

      <DocSection
        title="Что где располагается"
        description="Справочник для разработчика: элемент → его место → чего не делать."
      >
        <PlacesTable />
      </DocSection>

      <DocSection
        title="Типовые экраны"
        description="Почти любой экран модуля — один из четырёх типов. Начинайте с подходящего шаблона, а не с чистого листа."
      >
        <ScreenTypes />
      </DocSection>

      <DocSection
        title="Конструктор экрана"
        description="Соберите свой экран: выберите компоненты и поставьте их в сетку 12 колонок. Меню и шапка платформы на своих местах — двигается только рабочая область. Под экраном — проверка по правилам этой страницы и код раскладки для разработчика."
      >
        <ScreenBuilder />
      </DocSection>

      <DocSection
        title="Порядок кнопок"
        description="Главная кнопка всегда в одном месте — рука и глаз находят её не глядя."
      >
        <ButtonOrder />
      </DocSection>

      <DocSection
        title="Телефон и терминал участка"
        description="На телефоне меню и пользователь уходят в шапку и нижнее меню. На общем терминале работник входит по PIN — его имя в шапке, смена пользователя — по нажатию на имя."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[auto_auto_1fr] lg:items-start">
          <PhoneWire />
          <PhoneWire terminal />
          <Legend
            items={[
              [
                "Шапка (56px)",
                "Телефон: «‹» назад, заголовок, «⋯» действия записи, аватар — меню пользователя с ролью и выходом. Терминал: участок и работник; нажатие на имя — смена пользователя.",
              ],
              ["Контент", "Одна колонка. Таблицы становятся карточками."],
              [
                "Панель действий",
                "Внизу экрана, над нижним меню. Главная кнопка — шире и справа. Высота кнопок 48px — в перчатках.",
              ],
              [
                "Нижнее меню",
                "3–5 разделов модуля. «Ещё» — остальные разделы, другие модули, тема, версия.",
              ],
            ]}
          />
        </div>
      </DocSection>

      <Rules
        do={[
          "Пользователь, роль и выход — только в карточке внизу бокового меню (на телефоне — меню по аватару в шапке).",
          "Одно главное действие на экран — справа от заголовка или в панели действий внизу формы.",
          "Глобальное (поиск по системе, уведомления, модули) — в шапке справа; действия страницы — у её заголовка.",
          "Запись из списка — боковой панелью справа, чтобы список оставался виден.",
          "Новый экран — с типового шаблона: реестр, карточка, форма, дашборд.",
        ]}
        dont={[
          "Не ставьте выход, имя пользователя или роль в шапку — у них одно место.",
          "Не добавляйте в шапку действия конкретной страницы («Создать», «Экспорт»).",
          "Не ставьте «Удалить» рядом с «Сохранить» и не делайте его главной кнопкой.",
          "Не открывайте запись модальным окном поверх таблицы.",
          "Не придумывайте модулю свою навигацию: разделы — в боковом меню, виды данных — вкладками.",
        ]}
      />
    </DocPage>
  )
}
