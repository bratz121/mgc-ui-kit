<script setup lang="ts">
import { PlusIcon } from "@lucide/vue"
import type { ColumnDef } from "@tanstack/vue-table"
import { h } from "vue"

import { Button, DataTable, selectColumn, sortableHeader, StatusBadge, STATUS_LIST, type Status } from "@mgc/ui-vue"
import Section from "./Section.vue"

const WORKSHOPS = ["Прессовый цех", "Сварочный цех", "Окрасочный цех"]
type Order = { id: string; title: string; workshop: string; status: Status; hours: number; date: string }
const STATUSES = STATUS_LIST.map((s) => s.key)
const orders: Order[] = Array.from({ length: 23 }, (_, i) => ({
  id: `ЗН-2026-${String(481 + i).padStart(5, "0")}`,
  title: ["Замена гидроцилиндра", "Течь масла", "Калибровка датчика", "ППР линии", "Сбой ЧПУ"][i % 5],
  workshop: WORKSHOPS[i % 3],
  status: STATUSES[i % STATUSES.length],
  hours: ((i * 7) % 19) + 0.5,
  date: `${String((i % 27) + 1).padStart(2, "0")}.11.2026`,
}))

const columns: ColumnDef<Order, unknown>[] = [
  selectColumn<Order>(),
  { accessorKey: "id", header: sortableHeader("Номер"), meta: { label: "Номер", mobile: "subtitle" }, cell: ({ getValue }) => h("span", { class: "font-mono text-xs" }, String(getValue())) },
  { accessorKey: "title", header: sortableHeader("Работа"), meta: { label: "Работа", mobile: "title" } },
  { accessorKey: "workshop", id: "workshop", header: "Цех", meta: { label: "Цех", hideBelow: "lg" } },
  { accessorKey: "status", id: "status", header: "Статус", meta: { label: "Статус", mobile: "badge" }, cell: ({ getValue }) => h(StatusBadge, { status: getValue() as Status }) },
  { accessorKey: "hours", header: sortableHeader("Часы"), meta: { label: "Часы", align: "right" }, cell: ({ getValue }) => (getValue() as number).toLocaleString("ru-RU") },
  { accessorKey: "date", header: "Дата", meta: { label: "Дата" } },
]
const facets = [
  { columnId: "status", title: "Статус", options: STATUS_LIST.map((s) => ({ value: s.key, label: s.label })) },
  { columnId: "workshop", title: "Цех", options: WORKSHOPS.map((w) => ({ value: w, label: w })) },
]
</script>

<template>
  <Section id="table" title="Таблица данных" description="Поиск, фильтры со счётчиками, колонки и плотность, выделение, страницы; на узком экране — карточки.">
    <DataTable :columns="columns" :data="orders" :get-row-id="(o: Order) => o.id" :facets="facets" search-placeholder="Поиск по заявкам">
      <template #toolbar-actions><Button><PlusIcon data-icon="inline-start" /><span class="max-sm:sr-only">Новая заявка</span></Button></template>
      <template #bulk-actions="{ clear }"><Button variant="outline" size="sm" @click="clear">Закрыть выбранные</Button></template>
    </DataTable>
  </Section>
</template>
