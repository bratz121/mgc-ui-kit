import { CheckIcon, ChevronRightIcon } from "@lucide/vue"
import { defineComponent, h, type Component, type PropType } from "vue"

import type { ClassProp } from "./simple"
import { cn } from "./utils"

/* Общие заготовки частей меню (ContextMenu, Menubar). Классы передаёт сам компонент — как в React-ките. */

const classProp = { type: [String, Array, Object] as PropType<ClassProp>, default: undefined }

/** Окно меню: портал + содержимое. */
export function menuContent(name: string, portal: Component, content: Component, slot: string, base: string, defaults: Record<string, unknown> = {}) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { class: classProp },
    setup(props, { slots, attrs }) {
      return () => h(portal as never, null, { default: () => h(content as never, { ...defaults, ...attrs, "data-slot": slot, class: cn(base, props.class) }, slots) })
    },
  })
}

/** Пункт с отметкой (флажок или вариант): v-model у флажка, value у варианта. */
export function menuCheckItem(name: string, item: Component, indicator: Component, slot: string, base: string, indicatorClass: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { class: classProp },
    setup(props, { slots, attrs }) {
      return () =>
        h(
          item as never,
          { ...attrs, "data-slot": slot, class: cn(base, props.class) },
          {
            default: () => [h("span", { class: indicatorClass }, [h(indicator as never, null, { default: () => h(CheckIcon) })]), slots.default?.()],
          }
        )
    },
  })
}

/** Пункт, открывающий подменю: стрелка справа. */
export function menuSubTrigger(name: string, trigger: Component, slot: string, base: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { class: classProp },
    setup(props, { slots, attrs }) {
      return () =>
        h(
          trigger as never,
          { ...attrs, "data-slot": slot, class: cn(base, props.class) },
          { default: () => [slots.default?.(), h(ChevronRightIcon, { class: "ml-auto" })] }
        )
    },
  })
}
