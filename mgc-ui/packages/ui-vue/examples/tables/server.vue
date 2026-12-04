<script setup lang="ts">
import { h, ref } from "vue"
import { DataTable, runQuery, sortableHeader, STATUS_LIST, StatusBadge, type TableQuery } from "@mgc/ui-vue"

/* «Сервер» — runQuery над 2 400 заявками с задержкой ответа; в приложении здесь fetch("/api/…", { signal }). */
const WORKSHOPS = ["Прессовый цех", "Сварочный цех", "Окрасочный цех"]
const WORKS = ["Замена гидроцилиндра", "Течь масла", "Калибровка датчика", "Сбой ЧПУ"]
const SERVER = Array.from({ length: 2400 }, (_, i) => ({
  id: `ЗН-2026-${String(2400 - i).padStart(5, "0")}`,
  title: WORKS[i % 4]!,
  workshop: WORKSHOPS[i % 3]!,
  status: STATUS_LIST[i % STATUS_LIST.length]!.key,
  hours: ((i * 7) % 19) + 0.5,
}))
type Order = (typeof SERVER)[number]

const rowId = (r: Order) => r.id
const page = ref<{ rows: Order[]; rowCount: number }>({ rows: [], rowCount: 0 })
const loading = ref(true)
const last = ref("…")
const aborted = ref(0)

function load(query: TableQuery, { signal }: { signal: AbortSignal }) {
  last.value = JSON.stringify(query)
  loading.value = true
  const timer = setTimeout(() => {
    page.value = runQuery(SERVER, query, {
      value: (r, id) => r[id as keyof Order],
      filterKinds: { workshop: "select", hours: "range" },
      searchIn: ["id", "title"],
    })
    loading.value = false
  }, 450)
  // устаревший запрос таблица отменяет сама
  signal.addEventListener("abort", () => {
    clearTimeout(timer)
    aborted.value++
  })
}

const columns = [
  { accessorKey: "id", header: sortableHeader("Номер"), meta: { label: "Номер", mobile: "subtitle" } },
  { accessorKey: "title", header: sortableHeader("Работа"), meta: { label: "Работа", mobile: "title", grow: true } },
  {
    accessorKey: "workshop",
    header: sortableHeader("Цех"),
    // по одной странице таблица варианты не знает — их даёт сервер
    meta: { label: "Цех", priority: 2, filter: "select", filterOptions: WORKSHOPS.map((w) => ({ value: w, label: w, count: 800 })) },
  },
  {
    accessorKey: "status",
    header: sortableHeader("Статус"),
    meta: { label: "Статус", mobile: "badge" },
    cell: (c: any) => h(StatusBadge, { status: c.getValue() }),
  },
  {
    accessorKey: "hours",
    header: sortableHeader("Часы"),
    meta: { label: "Часы", align: "right", priority: 1, filter: "range", unit: "ч" },
    cell: (c: any) => c.getValue().toLocaleString("ru-RU"),
  },
] as any
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <DataTable
      :columns="columns"
      :data="page.rows"
      :row-count="page.rowCount"
      :loading="loading"
      :get-row-id="rowId"
      caption="Заявки с сервера"
      search-placeholder="Номер или работа"
      @query-change="load"
    />
    <pre aria-label="Последний запрос к серверу" :data-aborted="aborted" class="rounded-lg bg-muted/40 break-all whitespace-pre-wrap px-3 py-2 font-mono text-xs text-muted-foreground">{{ last }}</pre>
  </div>
</template>
