import { Accessibility, type Draggable } from "@dnd-kit/dom"
import type { InjectionKey, Ref } from "vue"

/*
 * Перетаскивание (dnd-kit): мышь, касание (долгое нажатие — чтобы не мешать прокрутке)
 * и клавиатура (Пробел — взять, стрелки — двигать, Пробел — положить, Esc — отмена).
 * Спецификация: docs/03-components.md → WidgetBoard / KanbanBoard / SortableList.
 */
export type DragItemContext = { handle: Ref<HTMLElement | undefined>; label: Readonly<Ref<string>>; enabled: Readonly<Ref<boolean>> }
/** Ближайший перетаскиваемый элемент — к нему подключается DragHandle. */
export const DRAG_ITEM_KEY: InjectionKey<DragItemContext> = Symbol("mgc-drag-item")

type DragEventLike = { operation: { source?: Pick<Draggable, "id"> | null; target?: { id: string | number } | null }; canceled?: boolean }

/** Русские подсказки и объявления для скринридера вместо английских по умолчанию. */
export function accessibilityPlugins(label: (id: string) => string) {
  const name = (x?: { id: string | number } | null) => (x ? label(String(x.id)) : "")
  const configured = Accessibility.configure({
    screenReaderInstructions: {
      draggable: "Чтобы взять элемент, нажмите Пробел или Enter. Перемещайте стрелками. Пробел или Enter — положить, Escape — отменить.",
    },
    announcements: {
      dragstart: ({ operation }: DragEventLike) => (operation.source ? `Взят элемент «${name(operation.source)}».` : undefined),
      dragover: ({ operation: { source, target } }: DragEventLike) => {
        if (!source || source.id === target?.id) return undefined
        return target ? `«${name(source)}» над «${name(target)}».` : `«${name(source)}» вне области.`
      },
      dragend: ({ operation: { source }, canceled }: DragEventLike) =>
        source ? (canceled ? `Перемещение «${name(source)}» отменено.` : `«${name(source)}» перемещён.`) : undefined,
    },
  } as never)
  return (defaults: unknown[]) => [...defaults.filter((p) => p !== Accessibility), configured]
}
