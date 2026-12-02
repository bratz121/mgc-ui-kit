/*
 * Функции кита (useSidebar, useTheme…) для setup() Vue 2.7.
 * Функция выполняется в невидимом компоненте Vue 3 с контекстом ближайшего компонента кита,
 * её refs отдаются как refs Vue 2 — их можно использовать в шаблоне и computed.
 */
import { createVNode, defineComponent, isRef, render, watch, type Ref } from "vue"
import { getCurrentInstance, inject, onBeforeUnmount, shallowRef } from "vue2"

import { BRIDGE, contextFor, nextIdPrefix } from "./bridge"

/* eslint-disable @typescript-eslint/no-explicit-any -- типы двух Vue несовместимы, снаружи их описывает index.d.ts */
export function composable(name: string, run: (...args: any[]) => any) {
  return (...args: any[]) => {
    if (!getCurrentInstance()) throw new Error(`${name}: вызывайте внутри setup()`)
    const parent = inject(BRIDGE as never, null) as any
    let result: any

    const toVue2 = (source: Ref<unknown>) => {
      const target = shallowRef(source.value)
      watch(source, (v) => (target.value = v), { flush: "sync" })
      return target
    }
    const Host = defineComponent({
      setup() {
        const value = run(...args)
        result = isRef(value)
          ? toVue2(value)
          : value && typeof value === "object"
            ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, isRef(v) ? toVue2(v) : v]))
            : value
        return () => null
      },
    })
    const box = document.createElement("div")
    const node = createVNode(Host)
    node.appContext = contextFor(parent, nextIdPrefix())
    render(node, box)
    onBeforeUnmount(() => render(null, box))
    return result
  }
}
