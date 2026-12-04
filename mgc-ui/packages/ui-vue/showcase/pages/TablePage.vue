<script setup lang="ts">
import { PlusIcon } from "@lucide/vue"
import type { ColumnDef } from "@tanstack/vue-table"
import { h, ref } from "vue"

import { Button, DataTable, selectColumn, sortableHeader, StatusBadge, STATUS_LIST, type Status } from "@mgc/ui-vue"
import Section from "./Section.vue"

const WORKSHOPS = ["Прессовый цех", "Сварочный цех", "Окрасочный цех"]
type Order = { id: string; title: string; workshop: string; status: Status; hours: number; date: number }
const STATUSES = STATUS_LIST.map((s) => s.key)
const orders: Order[] = Array.from({ length: 23 }, (_, i) => ({
  id: `ЗН-2026-${String(481 + i).padStart(5, "0")}`,
  title: ["Замена гидроцилиндра", "Течь масла", "Калибровка датчика", "ППР линии", "Сбой ЧПУ"][i % 5]!,
  workshop: WORKSHOPS[i % 3]!,
  status: STATUSES[i % STATUSES.length]!,
  hours: ((i * 7) % 19) + 0.5,
  date: new Date(2026, 10, (i % 27) + 1, 8).getTime(),
}))

const columns: ColumnDef<Order, unknown>[] = [
  selectColumn<Order>(),
  { accessorKey: "id", header: sortableHeader("Номер"), meta: { label: "Номер", mobile: "subtitle" }, cell: ({ getValue }) => h("span", { class: "font-mono text-xs" }, String(getValue())) },
  {
    accessorKey: "title",
    header: sortableHeader("Работа"),
    meta: { label: "Работа", mobile: "title", grow: true, filter: "text" },
    cell: ({ getValue }) => h("span", { class: "block truncate", title: String(getValue()) }, String(getValue())),
  },
  { accessorKey: "workshop", id: "workshop", header: sortableHeader("Цех"), meta: { label: "Цех", priority: 2, filter: "select" } },
  {
    accessorKey: "status",
    id: "status",
    header: sortableHeader("Статус"),
    meta: { label: "Статус", mobile: "badge" },
    cell: ({ getValue }) => h(StatusBadge, { status: getValue() as Status }),
  },
  {
    accessorKey: "hours",
    header: sortableHeader("Часы"),
    meta: { label: "Часы", align: "right", priority: 1, filter: "range", unit: "ч" },
    cell: ({ getValue }) => (getValue() as number).toLocaleString("ru-RU"),
  },
  {
    accessorKey: "date",
    header: sortableHeader("Дата"),
    meta: { label: "Дата", priority: 3, filter: "date" },
    cell: ({ getValue }) => new Date(getValue() as number).toLocaleDateString("ru-RU"),
  },
]
const facets = [{ columnId: "status", title: "Статус", options: STATUS_LIST.map((s) => ({ value: s.key, label: s.label })) }]
const today = new Date(2026, 10, 24)
const opened = ref("")
</script>

<template>
  <Section id="table" title="Таблица данных" description="Поиск, фильтры со счётчиками, колонки и плотность, выделение, страницы; на узком экране — карточки.">
    <DataTable :columns="columns" :data="orders" :get-row-id="(o: Order) => o.id" :facets="facets" :today="today" :sticky-header="64" caption="Заявки на ремонт" search-placeholder="Поиск по заявкам" @row-click="(o: Order) => (opened = o.id)">
      <template #toolbar-actions><Button><PlusIcon data-icon="inline-start" /><span class="max-sm:sr-only">Новая заявка</span></Button></template>
      <template #bulk-actions="{ clear }"><Button variant="outline" size="sm" @click="clear">Закрыть выбранные</Button></template>
    </DataTable>
    <p role="status" class="text-sm text-muted-foreground">Открыта заявка: {{ opened || "—" }}</p>
  </Section>
</template>
