import { inject, type ComputedRef, type InjectionKey, type Ref } from "vue"

import type { ComboboxItems, ComboboxOption } from "./types"

export type ComboboxContext = {
  items: ComputedRef<ComboboxItems>
  multiple: ComputedRef<boolean>
  disabled: ComputedRef<boolean>
  selected: ComputedRef<string[]>
  term: Ref<string>
  open: Ref<boolean>
  labelOf: (value: string) => string
  matches: (text: string) => boolean
  remove: (value: string) => void
  clear: () => void
}
export const COMBOBOX_KEY: InjectionKey<ComboboxContext> = Symbol("mgc-combobox")
/** Варианты ближайшей группы — их перебирает ComboboxCollection. */
export const COMBOBOX_GROUP_KEY: InjectionKey<ComputedRef<ComboboxOption[] | undefined>> = Symbol("mgc-combobox-group")

export function useCombobox() {
  const ctx = inject(COMBOBOX_KEY, null)
  if (!ctx) throw new Error("Части Combobox должны быть внутри Combobox")
  return ctx
}
