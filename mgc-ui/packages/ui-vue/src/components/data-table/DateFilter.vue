<script setup lang="ts">
import type { Column } from "@tanstack/vue-table"
import { computed, inject, ref } from "vue"

import Button from "@/components/button/Button.vue"
import Calendar from "@/mgc/Calendar.vue"
import { formatRange, rangePresets, startOfDay, type DateRange } from "@/mgc/date"
import { TODAY_KEY } from "./filters"

/* Фильтр «период»: готовые периоды и календарь. Значение колонки — время в мс. */
const props = defineProps<{ column: Column<never, unknown> }>()
const today = inject(TODAY_KEY, ref(undefined))

const value = computed(() => props.column.getFilterValue() as [number, number] | undefined)
// первый клик по календарю — начало периода: конца ещё нет, хотя фильтр уже стоит на один день
const picking = ref<DateRange>()
const range = computed<DateRange | undefined>({
  get: () => picking.value ?? (value.value ? { from: new Date(value.value[0]), to: startOfDay(new Date(value.value[1])) } : undefined),
  set: apply,
})
const month = ref(startOfDay(range.value?.from ?? today.value ?? new Date()))

function apply(r: DateRange | undefined) {
  picking.value = r?.from && !r.to ? r : undefined
  if (!r?.from) return props.column.setFilterValue(undefined)
  const to = r.to ?? r.from
  props.column.setFilterValue([startOfDay(r.from).getTime(), new Date(to.getFullYear(), to.getMonth(), to.getDate(), 23, 59, 59, 999).getTime()])
}
function applyPreset(r: DateRange) {
  apply(r)
  if (r.from) month.value = startOfDay(r.from)
}
</script>

<template>
  <div class="flex max-sm:flex-col">
    <div class="flex gap-1 overflow-x-auto border-b p-2 sm:w-36 sm:flex-col sm:border-r sm:border-b-0">
      <Button v-for="p in rangePresets(today)" :key="p.label" variant="ghost" size="sm" class="shrink-0 justify-start" @click="applyPreset(p.range)">
        {{ p.label }}
      </Button>
    </div>
    <div class="flex flex-col">
      <Calendar v-model:range="range" v-model:month="month" mode="range" />
      <span v-if="value" class="px-3 pb-3 text-sm text-muted-foreground tabular-nums">{{ formatRange(range) }}</span>
    </div>
  </div>
</template>
