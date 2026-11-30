import { computed, inject, reactive, ref, type InjectionKey, type Ref } from "vue"

/*
 * Поиск в Command: пункты сами решают, видны ли они (подстрока без учёта регистра),
 * и отмечаются в общем списке — по нему CommandEmpty и CommandGroup понимают, пусто ли.
 */
export type CommandCtx = {
  search: Ref<string>
  visible: Set<string>
  matches: (text: string) => boolean
}
export const COMMAND_KEY: InjectionKey<CommandCtx> = Symbol("mgc-command")
export const COMMAND_GROUP_KEY: InjectionKey<Set<string>> = Symbol("mgc-command-group")

export function createCommandCtx(): CommandCtx {
  const search = ref("")
  const visible = reactive(new Set<string>())
  const q = computed(() => search.value.trim().toLowerCase())
  return { search, visible, matches: (text) => !q.value || text.toLowerCase().includes(q.value) }
}

export function useCommand() {
  const ctx = inject(COMMAND_KEY, null)
  if (!ctx) throw new Error("CommandItem/CommandInput должны быть внутри Command")
  return ctx
}
