import { inject, type ComputedRef, type InjectionKey, type Ref } from "vue"

export type ProgressContext = { pct: ComputedRef<number>; labelId: Ref<string | undefined> }
export const PROGRESS_KEY: InjectionKey<ProgressContext> = Symbol("mgc-progress")

export function useProgress() {
  const ctx = inject(PROGRESS_KEY, null)
  if (!ctx) throw new Error("Части Progress должны быть внутри Progress")
  return ctx
}
