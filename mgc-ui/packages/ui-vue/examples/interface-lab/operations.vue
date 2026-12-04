<script setup lang="ts">
import { computed, ref } from "vue"
import { AgendaList, AvailabilityGrid, CompareRecords, DataQualityPanel, LoadMoreList, ReviewQueue,
  type AvailabilityRow, type AvailabilitySlot, type ReviewItem } from "@mgc/ui-vue"

const columns = [{ id: "08", label: "08:00" }, { id: "09", label: "09:00" }, { id: "10", label: "10:00" }]
const rows: AvailabilityRow[] = [{ id: "team-a", label: "Бригада А", slots: { "08": "free", "09": "busy" } }, { id: "team-b", label: "Бригада Б", slots: { "08": "busy", "09": "free", "10": "free" } }]
const slot = ref<AvailabilitySlot | null>(null)
const days = computed(() => [{ id: "today", label: "Текущая смена", events: [
  { id: "maintenance", start: "07:30", title: "Подготовка к осмотру" },
  ...(slot.value ? [{ id: "reserved", start: slot.value.columnId + ":00", title: "Осмотр: " + rows.find((row) => row.id === slot.value?.rowId)?.label }] : []),
] }])
const queue = ref<ReviewItem[]>([{ id: "1", title: "Акт осмотра", priority: "attention" }, { id: "2", title: "Показания шлюза" }])
const selected = ref<string | null>(null)
const decision = ref("")
const checks = computed(() => [{ id: "check", label: "Все записи обработаны", passed: !queue.value.length, detail: "Осталось: " + queue.value.length }])
function decide(id: string, result: "approve" | "return") {
  decision.value = (result === "approve" ? "Принято: " : "Возвращено: ") + (queue.value.find((item) => item.id === id)?.title ?? "")
  queue.value = queue.value.filter((item) => item.id !== id)
  selected.value = null
}
const fields = [{ id: "limit", label: "Порог" }, { id: "unit", label: "Единица" }]
const records = [{ id: "old", title: "До", values: { limit: "150", unit: "мс" } }, { id: "next", title: "После", values: { limit: "130", unit: "мс" } }]
const size = ref(2)
</script>

<template>
  <div class="grid w-full min-w-0 items-start gap-4 lg:grid-cols-2">
    <div class="grid min-w-0 gap-3">
      <AvailabilityGrid v-model="slot" :columns="columns" :rows="rows" />
      <AgendaList :days="days" />
      <CompareRecords :fields="fields" :records="records" differences-only />
    </div>
    <div class="grid min-w-0 gap-3">
      <ReviewQueue v-model="selected" :items="queue" :on-decision="decide" />
      <p v-if="decision" role="status" class="text-sm">{{ decision }}</p>
      <DataQualityPanel :checks="checks" />
      <LoadMoreList :count="size" :total="6" :has-more="size < 6" @load="size = Math.min(6, size + 2)">
        <ul aria-label="История осмотров" class="grid gap-1 text-sm"><li v-for="i in size" :key="i">Осмотр № {{ i }}</li></ul>
      </LoadMoreList>
    </div>
  </div>
</template>
