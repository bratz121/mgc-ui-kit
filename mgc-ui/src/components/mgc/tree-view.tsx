import * as React from "react"
import { ChevronRightIcon } from "lucide-react"
import { cn } from "cn"

import { treeKey, treeRows, type TreeNode } from "./logic"

export type { TreeNode } from "./logic"

/*
 * Дерево: площадка → участок → линия → оборудование. Выбирается один узел.
 * Клавиши: ↑ ↓ Home End — по строкам, → ← — раскрыть, свернуть, перейти к родителю, Enter и пробел — выбрать.
 * Поиск (query) оставляет совпадения и путь к ним. Спецификация: docs/03-components.md → TreeView.
 */
export function TreeView({
  nodes,
  value,
  onChange,
  defaultExpanded = [],
  query = "",
  label,
  emptyText = "Ничего не найдено",
  className,
}: {
  nodes: TreeNode[]
  /** id выбранного узла. */
  value?: string
  onChange?: (id: string) => void
  /** Узлы, раскрытые сначала. */
  defaultExpanded?: string[]
  query?: string
  /** Доступное имя: «Оборудование». */
  label: string
  emptyText?: string
  className?: string
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = React.useState(() => new Set(defaultExpanded))
  const [active, setActive] = React.useState<string>()
  const rows = treeRows(nodes, expanded, query)
  const has = (id?: string) => rows.some((r) => r.node.id === id)
  const stop = has(active) ? active : has(value) ? value : rows[0]?.node.id

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  if (!rows.length) return <p data-slot="tree-view" className={cn("px-2 py-3 text-sm text-muted-foreground", className)}>{emptyText}</p>
  return (
    <div
      ref={root}
      data-slot="tree-view"
      role="tree"
      aria-label={label}
      className={cn("flex w-full min-w-0 flex-col gap-0.5", className)}
      onKeyDown={(e) => {
        const id = (e.target as HTMLElement).dataset.id
        if (!id || e.ctrlKey || e.metaKey || e.altKey) return
        const action = treeKey(rows, id, e.key)
        if (!action) return
        e.preventDefault()
        if (action.toggle) toggle(action.toggle)
        if (action.select) onChange?.(action.select)
        if (action.focus) [...root.current!.querySelectorAll<HTMLElement>("[data-id]")].find((el) => el.dataset.id === action.focus)?.focus()
      }}
    >
      {rows.map(({ node, level, position, size, branch, open }) => (
        <div
          key={node.id}
          role="treeitem"
          data-id={node.id}
          tabIndex={node.id === stop ? 0 : -1}
          aria-level={level}
          aria-posinset={position}
          aria-setsize={size}
          aria-expanded={branch ? open : undefined}
          aria-selected={node.id === value}
          aria-disabled={node.disabled || undefined}
          onFocus={() => setActive(node.id)}
          onClick={() => !node.disabled && onChange?.(node.id)}
          style={{ paddingLeft: `${(level - 1) * 1.25}rem` }}
          className={cn(
            "flex min-h-8 min-w-0 cursor-default items-center gap-1 rounded-md pr-2 text-sm outline-none select-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-disabled:text-muted-foreground aria-selected:bg-selected aria-selected:font-medium pointer-coarse:min-h-11"
          )}
        >
          <span
            aria-hidden
            onClick={(e) => {
              if (!branch) return
              e.stopPropagation()
              toggle(node.id)
            }}
            className="flex size-8 shrink-0 items-center justify-center text-muted-foreground pointer-coarse:size-11"
          >
            {branch && <ChevronRightIcon className={cn("size-4 transition-transform motion-reduce:transition-none", open && "rotate-90")} />}
          </span>
          <span className="min-w-0 flex-1 break-words">{node.label}</span>
          {node.meta && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{node.meta}</span>}
        </div>
      ))}
    </div>
  )
}
