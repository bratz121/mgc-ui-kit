import type { InjectionKey, Ref } from "vue"

import type { ToggleVariants } from "./variants"

export const TOGGLE_GROUP_KEY: InjectionKey<{
  variant: Ref<ToggleVariants["variant"]>
  size: Ref<ToggleVariants["size"]>
  spacing: Ref<number>
}> = Symbol("mgc-toggle-group")
