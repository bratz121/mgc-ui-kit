import { parts } from "./parts"

/* Рецепт accordion — общие классы React (src/components) и Vue (packages/ui-vue). */
export const accordion = parts({
  trigger: "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
  triggerIcon: "pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline",
  content: "overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up",
})
