import { defineComponent, inject, provide, ref, watchEffect, type InjectionKey, type PropType, type Ref } from "vue"

import type { PlatformModuleKey } from "./modules"

/*
 * Активный модуль = акцент логотипа и маркера модуля. Ставит data-module на <html>, поэтому
 * акцент получают и порталы (меню, диалоги, выезжающие панели).
 * В продукте модуль фиксирован (каждое приложение знает, кто оно): <ModuleProvider module="maintenance">.
 * Цвета акцентов — в @mgc/ui (modules.css внутри theme.css / tokens.css), здесь их нет.
 */

type ModuleCtx = { module: Ref<PlatformModuleKey>; setModule: (m: PlatformModuleKey) => void }
const KEY: InjectionKey<ModuleCtx> = Symbol("mgc-module")

export const ModuleProvider = defineComponent({
  name: "ModuleProvider",
  props: {
    /** Фиксированный модуль приложения. */
    module: { type: String as PropType<PlatformModuleKey>, default: undefined },
    /** Запоминать выбор в localStorage (только для витрины). */
    storageKey: { type: String, default: undefined },
  },
  setup(props, { slots }) {
    const read = (): PlatformModuleKey => {
      if (props.module) return props.module
      try {
        const v = props.storageKey ? localStorage.getItem(props.storageKey) : null
        return (v as PlatformModuleKey) || "platform"
      } catch {
        return "platform"
      }
    }
    const module = ref<PlatformModuleKey>(read())
    watchEffect(() => {
      if (props.module) module.value = props.module
    })
    watchEffect(() => {
      if (typeof document !== "undefined") document.documentElement.dataset.module = module.value === "uiKit" ? "platform" : module.value
    })
    const setModule = (m: PlatformModuleKey) => {
      module.value = m
      try {
        if (props.storageKey) localStorage.setItem(props.storageKey, m)
      } catch {
        /* хранилище недоступно */
      }
    }
    provide(KEY, { module, setModule })
    return () => slots.default?.()
  },
})

/** Текущий модуль и смена модуля (внутри ModuleProvider). */
export function useModule(): ModuleCtx {
  return inject(KEY, { module: ref<PlatformModuleKey>("platform"), setModule: () => {} })
}
