import { computed, defineComponent, inject, onBeforeUnmount, onMounted, provide, ref, watch, type InjectionKey, type PropType, type Ref } from "vue"

/*
 * Тема интерфейса: light / dark / system. Ставит класс на <html>, помнит выбор, клавиша D переключает
 * (не в полях ввода) — как ThemeProvider в React-ките.
 * На сервере (SSR, Nuxt) хранилище и document не трогает.
 */
export type Theme = "light" | "dark" | "system"
export type ResolvedTheme = "light" | "dark"
export type ThemeContext = { theme: Readonly<Ref<Theme>>; setTheme: (theme: Theme) => void }

const KEY: InjectionKey<ThemeContext> = Symbol("mgc-theme")
const QUERY = "(prefers-color-scheme: dark)"
const isTheme = (v: unknown): v is Theme => v === "light" || v === "dark" || v === "system"
const systemTheme = (): ResolvedTheme => (window.matchMedia(QUERY).matches ? "dark" : "light")

function withoutTransitions(change: () => void) {
  const style = document.createElement("style")
  style.textContent = "*,*::before,*::after{transition:none!important}"
  document.head.append(style)
  change()
  void getComputedStyle(document.body).opacity // применить стили до снятия запрета
  requestAnimationFrame(() => requestAnimationFrame(() => style.remove()))
}

export const ThemeProvider = defineComponent({
  name: "ThemeProvider",
  props: {
    defaultTheme: { type: String as PropType<Theme>, default: "system" },
    /** Ключ в localStorage. */
    storageKey: { type: String, default: "theme" },
    /** Отключать анимации на время смены темы. */
    disableTransitionOnChange: { type: Boolean, default: true },
  },
  setup(props, { slots }) {
    // До монтирования — defaultTheme, как на сервере: иначе разметка при гидратации разойдётся
    const theme = ref<Theme>(props.defaultTheme)

    const apply = () => {
      const resolved = theme.value === "system" ? systemTheme() : theme.value
      const change = () => {
        document.documentElement.classList.remove("light", "dark")
        document.documentElement.classList.add(resolved)
      }
      if (props.disableTransitionOnChange) withoutTransitions(change)
      else change()
    }
    const setTheme = (next: Theme) => {
      theme.value = next
      try {
        localStorage.setItem(props.storageKey, next)
      } catch {
        /* хранилище недоступно */
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.key.toLowerCase() !== "d") return
      const target = e.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select, [contenteditable='true']"))) return
      const current = theme.value === "system" ? systemTheme() : theme.value
      setTheme(current === "dark" ? "light" : "dark")
    }
    const onStorage = (e: StorageEvent) => {
      if (e.storageArea === localStorage && e.key === props.storageKey) theme.value = isTheme(e.newValue) ? e.newValue : props.defaultTheme
    }
    const onSystem = () => theme.value === "system" && apply()
    let media: MediaQueryList | undefined

    onMounted(() => {
      try {
        const stored = localStorage.getItem(props.storageKey)
        if (isTheme(stored)) theme.value = stored
      } catch {
        /* хранилище недоступно */
      }
      apply()
      watch(theme, apply)
      media = window.matchMedia(QUERY)
      media.addEventListener("change", onSystem)
      window.addEventListener("keydown", onKey)
      window.addEventListener("storage", onStorage)
    })
    onBeforeUnmount(() => {
      media?.removeEventListener("change", onSystem)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("storage", onStorage)
    })

    provide(KEY, { theme, setTheme })
    return () => slots.default?.()
  },
})

/** Тема и её смена (внутри ThemeProvider). */
export function useTheme(): ThemeContext {
  const ctx = inject(KEY, null)
  if (!ctx) throw new Error("useTheme: компонент должен быть внутри ThemeProvider")
  return ctx
}

/** Тема на экране: «light» или «dark». Работает и без ThemeProvider — следит за классом .dark на <html>. */
export function useResolvedTheme(): Readonly<Ref<ResolvedTheme>> {
  const ctx = inject(KEY, null)
  const fromClass = ref<ResolvedTheme>("light")
  let observer: MutationObserver | undefined
  onMounted(() => {
    const sync = () => (fromClass.value = document.documentElement.classList.contains("dark") ? "dark" : "light")
    sync()
    observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  })
  onBeforeUnmount(() => observer?.disconnect())
  return computed(() => (ctx && ctx.theme.value !== "system" ? ctx.theme.value : fromClass.value))
}
