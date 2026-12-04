import { parts } from "./parts"

/* Рецепт inspectionExchange — общие классы React (src/components) и Vue (packages/ui-vue). */
export const inspectionExchange = parts({
  tableRegion: "min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring",
  table: "w-full min-w-64 text-left text-sm",
  cell: "max-w-60 break-words whitespace-pre-wrap p-2.5",
  importRow: "grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]",
  mappingRow: "grid items-center gap-1 sm:grid-cols-2",
})
