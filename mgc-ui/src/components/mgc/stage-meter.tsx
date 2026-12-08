import { cn } from "cn"

import { nextStage, stageBars, stageMeter, type StageCount } from "./logic"

import { stageDistribution as distributionClasses, stageMeter as meterClasses } from "@/recipes/stage-meter"

export type { StageCount } from "./logic"

/*
 * Этапы процесса в двух масштабах: StageMeter — шкала в ячейке таблицы (160–200 px),
 * StageDistribution — сколько записей на каждом этапе, над реестром; клик фильтрует.
 * Полная лента этапов в записи — Stepper. Спецификация: docs/03-components.md → Этапы процесса.
 */

/** Сегментная шкала этапов: деления и подпись «8/11 План действий». Имя этапа — в подсказке над делением. */
export function StageMeter({
  steps,
  value,
  completed = false,
  problem,
  label,
  className,
}: {
  /** Этапы по порядку. Имя показывается в подписи (текущий) и в подсказке над делением. */
  steps: { label: string }[]
  /** Текущий этап, с 0. */
  value: number
  /** Все этапы пройдены: подпись «Завершено». */
  completed?: boolean
  /** Номера этапов (с 0) с замечаниями — красное деление. */
  problem?: number[]
  /** Подпись вместо имени текущего этапа. */
  label?: string
  className?: string
}) {
  const m = stageMeter(steps, value, completed, problem)
  return (
    <div data-slot="stage-meter" role="img" aria-label={label ? `${m.summary.split(":")[0]}: ${label}` : m.summary} className={cn(meterClasses.root, className)}>
      <span aria-hidden className={meterClasses.track}>
        {m.segments.map((s) => (
          <span key={s.number} data-state={s.state} title={`${s.number}. ${s.label}`} className={cn(meterClasses.segment, meterClasses[s.state])} />
        ))}
      </span>
      <span aria-hidden className={meterClasses.caption}>
        <span className={meterClasses.count}>{m.count}</span>
        <span className={meterClasses.name}>{label ?? m.name}</span>
      </span>
    </div>
  )
}

/** Распределение записей по этапам: столбик и число на этап. Нажатие выбирает этап как фильтр, повторное — снимает. */
export function StageDistribution({
  stages,
  value,
  onValueChange,
  label = "Распределение по этапам",
  className,
}: {
  /** Этапы по порядку и число записей на каждом. Считает приложение (закрытые записи обычно не входят). */
  stages: StageCount[]
  /** id выбранного этапа или null. */
  value?: string | null
  onValueChange?: (id: string | null) => void
  /** Доступное имя группы. */
  label?: string
  className?: string
}) {
  return (
    <div data-slot="stage-distribution" role="group" aria-label={label} className={cn(distributionClasses.root, className)}>
      {stageBars(stages, value).map((s) => (
        <button
          key={s.id}
          type="button"
          aria-pressed={s.selected}
          title={`${s.number}. ${s.label}`}
          onClick={() => onValueChange?.(nextStage(value, s.id))}
          className={distributionClasses.item}
        >
          <span className={distributionClasses.count}>{s.count.toLocaleString("ru-RU")}</span>
          <span aria-hidden className={distributionClasses.plot}>
            <span className={distributionClasses.bar} style={{ height: `${s.height}%` }} />
          </span>
          <span className={distributionClasses.label}>
            {s.number}. {s.label}
          </span>
        </button>
      ))}
    </div>
  )
}
