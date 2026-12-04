<script setup lang="ts">
import { DataTable, sortableHeader } from "@mgc/ui-vue"

/* Журнал событий линии: 5 000 строк одним списком, в DOM — только видимые. */
const LINES = ["Линия сборки №1", "Линия сборки №2", "Линия окраски", "Прессовый участок"]
const EVENTS = ["Пуск", "Остановка", "Переналадка", "Нет комплектующих", "Авария", "Работа"]
const pad = (v: number) => String(v).padStart(2, "0")
const events = Array.from({ length: 5000 }, (_, i) => {
  const t = new Date(Date.UTC(2026, 10, 27, 8) - i * 97_000)
  return {
    n: 5000 - i,
    time: `${pad(t.getUTCDate())}.${pad(t.getUTCMonth() + 1)} ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:${pad(t.getUTCSeconds())}`,
    line: LINES[(i * 7) % LINES.length]!,
    event: EVENTS[(i * 5) % EVENTS.length]!,
    minutes: (i * 13) % 47,
  }
})

const rowId = (r: { n: number }) => String(r.n)
const columns = [
  { accessorKey: "n", header: sortableHeader("№"), meta: { label: "№", align: "right", mobile: "subtitle" } },
  { accessorKey: "time", header: "Время", meta: { label: "Время" } },
  { accessorKey: "line", header: sortableHeader("Линия"), meta: { label: "Линия", filter: "select", priority: 1 } },
  { accessorKey: "event", header: sortableHeader("Событие"), meta: { label: "Событие", mobile: "title", grow: true, filter: "select" } },
  {
    accessorKey: "minutes",
    header: sortableHeader("Длительность"),
    meta: { label: "Длительность", align: "right", filter: "range", unit: "мин" },
    cell: (c: any) => `${c.getValue()} мин`,
  },
] as any
</script>

<template>
  <DataTable
    class="w-full"
    :columns="columns"
    :data="events"
    :get-row-id="rowId"
    virtual
    max-height="28rem"
    initial-density="compact"
    caption="Журнал событий линии"
    search-placeholder="Поиск по журналу"
  />
</template>
