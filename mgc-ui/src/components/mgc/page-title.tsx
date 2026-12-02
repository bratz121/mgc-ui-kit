import * as React from "react"
import { ArrowLeftIcon } from "lucide-react"
import { cn } from "cn"

import { BrandSlash } from "@/components/brand/slash"
import { Button } from "@/components/ui/button"

/*
 * Заголовки страницы и раздела — графитовая плашка, как в «Управлении изменениями»
 * (BasePageHeader, SectionTitle) и «Производственном отчёте» (GraphTitle).
 *
 * PageTitle    — h1 страницы: «Вернуться» слева, статус в плашке, действия справа, пояснение под плашкой.
 * SectionTitle — h2 раздела или графика: показатель рядом с названием, действия в плашке справа.
 *
 * Плашка графитовая в обеих темах (цвет бокового меню); класс dark — чтобы слеш, бейджи и кнопки
 * внутри взяли тёмные варианты. Заглавные буквы — только вид: скринридер читает обычный текст.
 * Спецификация: docs/03-components.md → PageTitle / SectionTitle.
 */

const PLATE = "dark flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5 bg-sidebar text-sidebar-foreground"

export function PageTitle({
  title,
  description,
  onBack,
  backLabel = "Вернуться",
  status,
  actions,
  variant = "solid",
  uppercase = variant === "solid",
  level = 1,
  className,
}: {
  title: React.ReactNode
  /** Контекст под заголовком: площадка, смена, «обновлено 10:42». */
  description?: React.ReactNode
  onBack?: () => void
  backLabel?: string
  /** Статус записи — внутри плашки: <StatusBadge />. */
  status?: React.ReactNode
  /** Действия страницы; главное — крайнее справа. */
  actions?: React.ReactNode
  /** solid — графитовая плашка, plain — без плашки. */
  variant?: "solid" | "plain"
  uppercase?: boolean
  /** На странице один h1. Другой уровень — для панели или карточки внутри страницы. */
  level?: 1 | 2 | 3
  className?: string
}) {
  const Heading = `h${level}` as "h1" | "h2" | "h3"
  return (
    <div data-slot="page-title" className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {onBack && (
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeftIcon data-icon="inline-start" />
            {backLabel}
          </Button>
        )}
        {/* на телефоне плашка занимает всю строку: «Вернуться» — над ней, действия — под ней */}
        <div
          data-slot="page-title-plate"
          data-variant={variant}
          className={cn(
            "min-w-0 flex-1 max-md:basis-full",
            variant === "solid" ? cn(PLATE, "rounded-xl px-4 py-3 shadow-xs") : "flex flex-wrap items-center gap-x-3 gap-y-1.5"
          )}
        >
          <Heading
            className={cn(
              "flex min-w-0 items-baseline gap-2.5 leading-snug font-semibold tracking-tight text-balance break-words",
              variant === "solid" ? "text-lg" : "text-2xl",
              uppercase && "tracking-wide uppercase"
            )}
          >
            <BrandSlash />
            <span className="min-w-0">{title}</span>
          </Heading>
          {status && <div className="ml-auto flex shrink-0 items-center gap-2">{status}</div>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2 max-md:w-full max-md:justify-end">{actions}</div>}
      </div>
      {description && <p className="text-sm text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}

export function SectionTitle({
  title,
  value,
  children,
  level = 2,
  uppercase = true,
  className,
}: {
  title: React.ReactNode
  /** Показатель рядом с названием: «+4,2%», «1 284 шт». */
  value?: React.ReactNode
  /** Действия в плашке справа: кнопки ghost, StatusBadge. */
  children?: React.ReactNode
  /** Уровень заголовка: 2 — раздел страницы, 3 — график внутри раздела. */
  level?: 2 | 3 | 4
  uppercase?: boolean
  className?: string
}) {
  const Heading = `h${level}` as "h2" | "h3" | "h4"
  return (
    <div data-slot="section-title" className={cn(PLATE, "min-h-10 w-full rounded-lg px-3 py-1.5", className)}>
      <Heading
        className={cn(
          "flex min-w-0 items-baseline gap-2 text-[15px] leading-snug font-semibold break-words",
          uppercase && "tracking-wide uppercase"
        )}
      >
        <BrandSlash />
        <span className="min-w-0">{title}</span>
      </Heading>
      {value !== undefined && <span className="text-sm text-sidebar-foreground/80 tabular-nums">{value}</span>}
      {children && <div className="ml-auto flex shrink-0 items-center gap-1">{children}</div>}
    </div>
  )
}
