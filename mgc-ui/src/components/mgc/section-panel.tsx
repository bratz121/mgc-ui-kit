import * as React from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { ChevronDownIcon, PlusIcon, TriangleAlertIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Toggle } from "@/components/ui/toggle"
import { allExpanded, expandIds, sectionStats, type SectionState } from "./logic"

import { sectionPanel as classes } from "@/recipes/section-panel"

export type { SectionState } from "./logic"

/*
 * Панель раздела записи поверх Accordion: в свёрнутом виде говорит, что внутри, — раскрывать всё подряд не нужно.
 * Шапка: маркер номера с состоянием → заголовок h3 с кнопкой внутри → сводка одной строкой → действие справа
 * (вне триггера) → шеврон. Пустой раздел — Empty variant="inline" с кнопкой «Добавить».
 * SectionAccordion — несколько панелей сразу, «Развернуть все» и «Скрыть пустые».
 * Спецификация: docs/03-components.md → Разделы записи.
 */

const HideEmptyContext = React.createContext(false)

const STATE_TEXT: Record<SectionState, string> = { filled: "заполнено", empty: "пусто", problem: "есть проблема" }
const MARKER: Record<SectionState, string> = { filled: classes.markerFilled, empty: classes.markerEmpty, problem: classes.markerProblem }

export type SectionPanelEmpty = {
  title: string
  description?: string
  /** По умолчанию «Добавить». */
  actionLabel?: string
  onAdd?: () => void
}

export function SectionPanel({
  value,
  index,
  title,
  summary,
  state = "filled",
  actions,
  onAction,
  actionLabel,
  empty,
  children,
  id,
  className,
}: {
  /** id элемента — для перехода к разделу (Stepper variant="nav"). */
  id?: string
  /** Ключ панели в SectionAccordion. */
  value: string
  /** Номер раздела в маркере. */
  index?: number
  title: string
  /** Сводка в свёрнутом виде, одной строкой. У пустого раздела — «Пусто». */
  summary?: React.ReactNode
  /** filled — заполнено, empty — пусто (пунктир), problem — есть проблема (destructive). */
  state?: SectionState
  /** Своё действие справа, вне триггера. По умолчанию — кнопка onAction. */
  actions?: React.ReactNode
  /** Кнопка справа: «Редактировать», у пустого — «Заполнить». */
  onAction?: () => void
  actionLabel?: string
  /** Пустое состояние: подсказка и «Добавить». Показывается, когда state="empty". */
  empty?: SectionPanelEmpty
  children?: React.ReactNode
  className?: string
}) {
  const hideEmpty = React.useContext(HideEmptyContext)
  if (hideEmpty && state === "empty") return null
  const action =
    actions ??
    (onAction && (
      <Button variant="ghost" size="sm" onClick={onAction} aria-label={`${actionLabel ?? (state === "empty" ? "Заполнить" : "Редактировать")}: ${title}`}>
        {actionLabel ?? (state === "empty" ? "Заполнить" : "Редактировать")}
      </Button>
    ))
  return (
    <AccordionPrimitive.Item id={id} value={value} data-slot="section-panel" data-state-kind={state} className={cn(classes.item, className)}>
      <div className={classes.row}>
        <AccordionPrimitive.Header className={classes.heading}>
          <AccordionPrimitive.Trigger className={classes.trigger}>
            <span aria-hidden className={cn(classes.marker, MARKER[state])}>
              {state === "problem" && index === undefined ? <TriangleAlertIcon /> : index}
            </span>
            <span className={classes.text}>
              <span className={classes.title}>
                {title}
                <span className="sr-only">, {STATE_TEXT[state]}</span>
              </span>
              <span className={classes.summary}>{summary ?? (state === "empty" ? "Пусто" : null)}</span>
            </span>
          </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
        {action && <div className={classes.actions}>{action}</div>}
        <ChevronDownIcon aria-hidden className={classes.chevron} />
      </div>
      <AccordionPrimitive.Panel className={classes.panel}>
        <div className={classes.body}>
          {state === "empty" && empty ? (
            <Empty variant="inline">
              <EmptyHeader>
                <EmptyTitle>{empty.title}</EmptyTitle>
                {empty.description && <EmptyDescription>{empty.description}</EmptyDescription>}
              </EmptyHeader>
              {empty.onAdd && (
                <EmptyContent>
                  <Button variant="outline" size="sm" onClick={empty.onAdd}>
                    <PlusIcon data-icon="inline-start" />
                    {empty.actionLabel ?? "Добавить"}
                  </Button>
                </EmptyContent>
              )}
            </Empty>
          ) : (
            children
          )}
        </div>
      </AccordionPrimitive.Panel>
    </AccordionPrimitive.Item>
  )
}

/** value и state панелей-детей: для «N из M заполнено», «Развернуть все» и «Скрыть пустые». */
function panelsOf(children: React.ReactNode) {
  const out: { value: string; state?: SectionState }[] = []
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    const props = child.props as { value?: unknown; state?: SectionState; children?: React.ReactNode }
    if (typeof props.value === "string") out.push({ value: props.value, state: props.state })
    else if (child.type === React.Fragment) out.push(...panelsOf(props.children))
  })
  return out
}

/** Несколько панелей раздела сразу: «Развернуть все / Свернуть все» и «Скрыть пустые» в шапке. */
export function SectionAccordion({
  children,
  value,
  defaultValue,
  onValueChange,
  defaultHideEmpty = false,
  toolbar = true,
  className,
}: {
  children: React.ReactNode
  /** Раскрытые панели (контролируемо). */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Скрыть пустые разделы при первом показе. */
  defaultHideEmpty?: boolean
  /** Шапка со счётчиком и кнопками. */
  toolbar?: boolean
  className?: string
}) {
  const [own, setOwn] = React.useState<string[]>(defaultValue ?? [])
  const open = value ?? own
  const setOpen = (next: string[]) => {
    if (value === undefined) setOwn(next)
    onValueChange?.(next)
  }
  const [hideEmpty, setHideEmpty] = React.useState(defaultHideEmpty)
  const stats = sectionStats(panelsOf(children), hideEmpty)
  const all = allExpanded(open, stats.visible)
  return (
    <div data-slot="section-accordion" className={cn(classes.list, className)}>
      {toolbar && (
        <div className={classes.toolbar}>
          <span className={classes.toolbarStat}>{stats.text}</span>
          {stats.empty > 0 && (
            <Toggle variant="outline" size="sm" pressed={hideEmpty} onPressedChange={setHideEmpty}>
              Скрыть пустые
            </Toggle>
          )}
          <Button variant="ghost" size="sm" onClick={() => setOpen(expandIds(open, stats.visible, !all))} disabled={stats.visible.length === 0}>
            {all ? "Свернуть все" : "Развернуть все"}
          </Button>
        </div>
      )}
      <HideEmptyContext.Provider value={hideEmpty}>
        <AccordionPrimitive.Root multiple value={open} onValueChange={(v) => setOpen(v as string[])} className={classes.list}>
          {children}
        </AccordionPrimitive.Root>
      </HideEmptyContext.Provider>
    </div>
  )
}
