import * as React from "react"
import { cn } from "cn"

import { descriptionList } from "@/recipes/description-list"
import { layout } from "@/recipes/layout"

/*
 * Пары «подпись — значение» в карточке заявки или оборудования. Число колонок зависит от ширины блока, а не экрана.
 * Пустое значение показывается прочерком. Спецификация: docs/03-components.md → DescriptionList.
 */
export function DescriptionList({
  columns = 2,
  className,
  ...props
}: React.ComponentProps<"dl"> & {
  /** Наибольшее число колонок; в узком блоке — одна. */
  columns?: 1 | 2 | 3
}) {
  return (
    <div data-slot="description-list" className="@container w-full min-w-0">
      <dl
        className={cn("grid gap-x-6 gap-y-4", columns >= 2 && "@md:grid-cols-2", columns === 3 && "@3xl:grid-cols-3", className)}
        {...props}
      />
    </div>
  )
}

export function DescriptionItem({
  label,
  wide = false,
  className,
  children,
}: {
  label: string
  /** Во всю ширину: комментарий, причина. */
  wide?: boolean
  className?: string
  children?: React.ReactNode
}) {
  const empty = children === undefined || children === null || children === "" || typeof children === "boolean"
  return (
    <div data-slot="description-item" className={cn(layout.stackTight, wide && "col-span-full", className)}>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className={descriptionList.value}>
        {empty ? <span className="text-muted-foreground"><span aria-hidden>—</span><span className="sr-only">не указано</span></span> : children}
      </dd>
    </div>
  )
}
