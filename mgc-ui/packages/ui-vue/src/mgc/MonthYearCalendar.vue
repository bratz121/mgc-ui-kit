<script setup lang="ts">
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "@lucide/vue"
import { ref } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import { startOfDay } from "./date"

/*
 * Выбор месяца и года сеткой (без системных <select>, которые закрывают поповер).
 * Слот — дни месяца; он получает open(): показать выбор месяца. Calendar использует этот компонент сам.
 *   <MonthYearCalendar v-model:month="month" v-slot="{ open }">…</MonthYearCalendar>
 */
const props = withDefaults(defineProps<{ startYear?: number; endYear?: number }>(), { startYear: 2015, endYear: 2035 })
const month = defineModel<Date>("month", { default: () => startOfDay(new Date()) })

const today = startOfDay(new Date())
const MONTH_SHORT = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat("ru-RU", { month: "short" }).format(new Date(2026, i, 1)).replace(".", ""))
const view = ref<"days" | "months" | "years">("days")
const year = ref(month.value.getFullYear())
const pageStart = ref(year.value - 4)

const clampPage = (p: number) => Math.min(Math.max(p, props.startYear), Math.max(props.startYear, props.endYear - 11))
function open() {
  year.value = month.value.getFullYear()
  view.value = "months"
}
function openYears() {
  pageStart.value = clampPage(year.value - 4)
  view.value = "years"
}
function pickYear(y: number) {
  year.value = y
  view.value = "months"
}
function pickMonth(i: number) {
  month.value = new Date(year.value, i, 1)
  view.value = "days"
}
const isCurrent = (i: number) => month.value.getFullYear() === year.value && month.value.getMonth() === i
</script>

<template>
  <div v-if="view === 'months'" class="flex w-[17rem] flex-col gap-2">
    <div class="flex items-center justify-between gap-1">
      <Button variant="ghost" size="icon-sm" :disabled="year <= props.startYear" @click="year--"><ChevronLeftIcon /><span class="sr-only">Назад</span></Button>
      <Button variant="ghost" size="sm" class="tabular-nums" @click="openYears">{{ year }}<ChevronDownIcon data-icon="inline-end" /></Button>
      <Button variant="ghost" size="icon-sm" :disabled="year >= props.endYear" @click="year++"><ChevronRightIcon /><span class="sr-only">Вперёд</span></Button>
    </div>
    <div class="grid grid-cols-3 gap-1">
      <Button
        v-for="(m, i) in MONTH_SHORT"
        :key="m"
        :variant="isCurrent(i) ? 'default' : 'ghost'"
        :aria-pressed="isCurrent(i)"
        :class="cn('h-10 capitalize', today.getFullYear() === year && today.getMonth() === i && !isCurrent(i) && 'ring-1 ring-border')"
        @click="pickMonth(i)"
        >{{ m }}</Button
      >
    </div>
  </div>

  <div v-else-if="view === 'years'" class="flex w-[17rem] flex-col gap-2">
    <div class="flex items-center justify-between gap-1">
      <Button variant="ghost" size="icon-sm" :disabled="pageStart <= props.startYear" @click="pageStart = clampPage(pageStart - 12)"
        ><ChevronLeftIcon /><span class="sr-only">Назад</span></Button
      >
      <span class="text-sm font-medium tabular-nums">{{ pageStart }} — {{ pageStart + 11 }}</span>
      <Button variant="ghost" size="icon-sm" :disabled="pageStart + 11 >= props.endYear" @click="pageStart = clampPage(pageStart + 12)"
        ><ChevronRightIcon /><span class="sr-only">Вперёд</span></Button
      >
    </div>
    <div class="grid grid-cols-3 gap-1">
      <Button
        v-for="y in Array.from({ length: 12 }, (_, i) => pageStart + i)"
        :key="y"
        :variant="y === year ? 'default' : 'ghost'"
        :aria-pressed="y === year"
        :disabled="y < props.startYear || y > props.endYear"
        :class="cn('h-10 tabular-nums', y === today.getFullYear() && y !== year && 'ring-1 ring-border')"
        @click="pickYear(y)"
        >{{ y }}</Button
      >
    </div>
  </div>

  <slot v-else :open="open" />
</template>
