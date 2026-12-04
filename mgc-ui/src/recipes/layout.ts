import { parts } from "./parts"

/* Общая раскладка компонентов mgc/ — одна и та же в React и Vue. Классы конкретного компонента сюда не класть. */
export const layout = parts({
  stackTight: "flex min-w-0 flex-col gap-1",
  wrapRow: "flex flex-wrap items-center gap-2",
  twoColumns: "grid min-w-0 gap-2 sm:grid-cols-2",
  field: "flex w-full min-w-0 flex-col gap-1.5",
  stack: "flex w-full min-w-0 flex-col gap-3",
  panel: "min-w-0 rounded-xl border p-3",
  tableRegion: "w-full min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring",
  table: "w-full min-w-80 text-left text-sm",
  empty: "rounded-lg border border-dashed p-3 text-sm text-muted-foreground",
  chips: "flex min-w-0 flex-wrap gap-2",
  iconBox: "flex size-8 shrink-0 items-center justify-center",
  toolbar: "flex min-w-0 flex-wrap items-center gap-2",
})
