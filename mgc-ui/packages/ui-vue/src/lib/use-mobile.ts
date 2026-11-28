import { onBeforeUnmount, onMounted, ref } from "vue"

/** true, если окно уже breakpoint (по умолчанию 768px — телефон). Аналог useIsMobile из React-кита. */
export function useIsMobile(breakpoint = 768) {
  const query = `(max-width: ${breakpoint - 1}px)`
  const matches = ref(typeof window !== "undefined" && window.matchMedia(query).matches)
  let mql: MediaQueryList | undefined
  const onChange = () => (matches.value = !!mql?.matches)
  onMounted(() => {
    mql = window.matchMedia(query)
    matches.value = mql.matches
    mql.addEventListener("change", onChange)
  })
  onBeforeUnmount(() => mql?.removeEventListener("change", onChange))
  return matches
}
