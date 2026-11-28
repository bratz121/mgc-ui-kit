import { defineComponent, h, type Component, type PropType } from "vue"

import { cn } from "./utils"

export type ClassProp = string | Record<string, boolean> | (string | Record<string, boolean> | undefined)[]

/**
 * Обёртка «тег или Reka-компонент + data-slot + классы» — для частей Card, Table, Dialog и т. п.,
 * у которых нет своей логики (в React-ките это функции-однострочники).
 * Остальные атрибуты, пропсы и слоты передаются как есть.
 */
export function slotComponent(name: string, tag: string | Component, slot: string, base: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
    setup(props, { slots, attrs }) {
      return () =>
        typeof tag === "string"
          ? h(tag, { ...attrs, "data-slot": slot, class: cn(base, props.class) }, slots.default?.())
          : h(tag as never, { ...attrs, "data-slot": slot, class: cn(base, props.class) }, slots)
    },
  })
}
