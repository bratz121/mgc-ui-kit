import { parts } from "./parts"

/* Рецепт inputOtp — общие классы React (src/components) и Vue (packages/ui-vue). */
export const inputOtp = parts({
  group: "flex items-center rounded-lg has-aria-invalid:border-warning has-aria-invalid:ring-3 has-aria-invalid:ring-warning/20 dark:has-aria-invalid:ring-warning/40",
  slot: "relative flex size-8 items-center justify-center border-y border-r border-input text-sm transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-warning data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-warning data-[active=true]:aria-invalid:ring-warning/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-warning/40",
  caretBox: "pointer-events-none absolute inset-0 flex items-center justify-center",
  caret: "h-4 w-px animate-caret-blink bg-foreground duration-1000",
})
