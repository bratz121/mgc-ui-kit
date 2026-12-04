<script setup lang="ts">
import { PlusIcon } from "@lucide/vue"
import { h, ref } from "vue"
import { Button, DataTable, selectColumn, sortableHeader, STATUS_LIST, StatusBadge } from "@mgc/ui-vue"

const WORKSHOPS = ["Прессовый цех", "Сварочный цех", "Окрасочный цех"]
const WORKS = ["Замена гидроцилиндра", "Течь масла", "Калибровка датчика", "Сбой ЧПУ"]
const orders = ref(
  Array.from({ length: 23 }, (_, i) => ({
    id: `ЗН-2026-${481 + i}`,
    title: WORKS[i % 4],
    workshop: WORKSHOPS[i % 3],
    status: STATUS_LIST[i % STATUS_LIST.length]!.key,
    hours: ((i * 7) % 19) + 0.5,
  }))
)
const opened = ref("—")
const columns = [
  selectColumn(),
  { accessorKey: "id", header: sortableHeader("Номер"), meta: { label: "Номер", mobile: "subtitle" } },
  {
    accessorKey: "title",
    header: sortableHeader("Работа"),
    meta: { label: "Работа", mobile: "title", grow: true, filter: "text" },
    cell: (c: any) => h("span", { class: "block truncate" }, c.getValue()),
  },
  { accessorKey: "workshop", header: sortableHeader("Цех"), meta: { label: "Цех", priority: 2, filter: "select" } },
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
    <DataTable :columns="columns" :data="orders" caption="Заявки на ремонт" search-placeholder="Поиск по заявкам" @row-click="opened = $event.id">
      <template #toolbar-actions>
        <Button><PlusIcon data-icon="inline-start" />Новая</Button>
      </template>
      <template #bulk-actions="{ rows, clear }">
        <Button variant="outline" size="sm" @click="clear">Закрыть заявки: {{ rows.length }}</Button>
      </template>
    </DataTable>
    <p class="text-sm text-muted-foreground">Открыта заявка: {{ opened }}</p>
  </div>
</template>
