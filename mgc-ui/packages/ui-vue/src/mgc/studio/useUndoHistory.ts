import { computed, shallowRef } from "vue"

export function useUndoHistory<T>(initial: T, max = 50) {
  const history = shallowRef<{ past: T[]; value: T; future: T[] }>({ past: [], value: initial, future: [] })
  const cap = Math.max(1, Math.floor(Number.isFinite(max) ? max : 50))
  return {
    value: computed(() => history.value.value),
    canUndo: computed(() => history.value.past.length > 0),
    canRedo: computed(() => history.value.future.length > 0),
    push(update: (value: T) => T) {
      const { past, value: current } = history.value
      const value = update(current)
      if (!Object.is(value, current)) history.value = { past: [...past, current].slice(-cap), value, future: [] }
    },
    undo() {
      const { past, value, future } = history.value
      if (past.length) history.value = { past: past.slice(0, -1), value: past[past.length - 1], future: [value, ...future] }
    },
    redo() {
      const { past, value, future } = history.value
      if (future.length) history.value = { past: [...past, value], value: future[0], future: future.slice(1) }
    },
  }
}
