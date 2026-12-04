import { parts } from "./parts"

/* Рецепт studioFlow — общие классы React (src/components) и Vue (packages/ui-vue). */
export const studioFlow = parts({
  wizard: "grid min-w-0 gap-4 rounded-xl border bg-card p-3 md:p-4",
  wizardStep: "flex min-w-0 items-center gap-1.5 rounded-md border px-2 py-1 text-xs",
  wizardError: "rounded-lg bg-warning-soft p-2 text-sm text-warning",
  wizardFooter: "flex min-w-0 flex-wrap items-center justify-between gap-2 border-t pt-3",
  occurrencePicker: "grid min-w-0 gap-3 rounded-xl border p-3",
  occurrenceFields: "grid min-w-0 items-start gap-2 sm:grid-cols-2",
  timeBandEditor: "grid min-w-0 gap-2 rounded-xl border p-3",
})
