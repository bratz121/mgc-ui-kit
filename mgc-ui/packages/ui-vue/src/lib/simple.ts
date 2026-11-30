import { defineComponent, h, type Component, type PropType } from "vue"

import { cn } from "./utils"

export type ClassProp = string | Record<string, boolean> | (string | Record<string, boolean> | undefined)[]

/**
 * Обёртка «тег или Reka-компонент + data-slot + классы» — для частей Card, Table, Dialog и т. п.,
 * у которых нет своей логики (в React-ките это функции-однострочники).
 * Остальные атрибуты, пропсы и слоты передаются как есть.
 */
/**
 * То же с вариантами cva: пропсы variants (например variant, size) попадают в классы и в data-* атрибуты.
 *   const Alert = variantComponent("Alert", "div", "alert", alertVariants, ["variant"], { role: "alert" })
 */
export function variantComponent<K extends string>(
  name: string,
  tag: string | Component,
  slot: string,
  variants: (p: Record<K, unknown>) => string,
  keys: K[],
  defaults: Record<string, unknown> = {}
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined },
      ...(Object.fromEntries(keys.map((k) => [k, { type: String, default: undefined }])) as Record<K, { type: StringConstructor; default: undefined }>),
    },
    setup(props, { slots, attrs }) {
      return () => {
        const values = Object.fromEntries(keys.map((k) => [k, (props as Record<string, unknown>)[k]])) as Record<K, unknown>
        const data = Object.fromEntries(keys.map((k) => [`data-${k}`, values[k] ?? "default"]))
        const p = { ...defaults, ...data, ...attrs, "data-slot": slot, class: cn(variants(values), (props as Record<string, unknown>).class as ClassProp) }
        return typeof tag === "string" ? h(tag, p, slots.default?.()) : h(tag as never, p, slots)
      }
    },
  })
}

export function slotComponent(name: string, tag: string | Component, slot: string, base: string, defaults: Record<string, unknown> = {}) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
    setup(props, { slots, attrs }) {
      return () =>
        typeof tag === "string"
          ? h(tag, { ...defaults, ...attrs, "data-slot": slot, class: cn(base, props.class) }, slots.default?.())
          : h(tag as never, { ...defaults, ...attrs, "data-slot": slot, class: cn(base, props.class) }, slots)
    },
  })
}
