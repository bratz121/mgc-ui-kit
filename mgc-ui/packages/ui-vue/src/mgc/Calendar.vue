<script setup lang="ts">
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "@lucide/vue"
import { computed, nextTick, ref, watch } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import { addDays, sameDay, startOfDay, startOfWeek, type DateRange } from "./date"

/*
 * Календарь кита: неделя с понедельника, русские названия, выбор месяца и года сеткой по клику на заголовок
 * (как MonthYearCalendar в React-ките — без системных <select>, которые закрывают поповер).
 * mode="single": v-model — Date; mode="range": v-model — { from, to }.
 * disabledDate — функция-запрет (например, выходные или прошлые даты).
 * Клавиатура: стрелки — по дням, PageUp/PageDown — по месяцам, Enter/Пробел — выбрать.
 */
const props = withDefaults(
  defineProps<{
    mode?: "single" | "range"
    disabledDate?: (d: Date) => boolean
    startYear?: number
    endYear?: number
    numberOfMonths?: 1 | 2
  }>(),
  { mode: "single", disabledDate: undefined, startYear: 2015, endYear: 2035, numberOfMonths: 1 }
)
const single = defineModel<Date | undefined>("date")
const range = defineModel<DateRange | undefined>("range")
const month = defineModel<Date>("month", { default: () => startOfDay(new Date()) })

const today = startOfDay(new Date())
const MONTH_NAMES = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat("ru-RU", { month: "long" }).format(new Date(2026, i, 1)))
const MONTH_SHORT = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat("ru-RU", { month: "short" }).format(new Date(2026, i, 1)).replace(".", ""))
const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
const longDate = (d: Date) => new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", weekday: "long" }).format(d)

const view = ref<"days" | "months" | "years">("days")
const year = ref(month.value.getFullYear())
const pageStart = ref(year.value - 4)
const focused = ref<Date>(single.value ?? range.value?.from ?? startOfDay(month.value))
const grid = ref<HTMLElement>()

const months = computed(() => Array.from({ length: props.numberOfMonths }, (_, i) => new Date(month.value.getFullYear(), month.value.getMonth() + i, 1)))
function weeks(m: Date) {
  const first = startOfWeek(m)
  return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(first, w * 7 + d)))
}

const minMonth = computed(() => new Date(props.startYear, 0, 1))
const maxMonth = computed(() => new Date(props.endYear, 11, 1))
const canPrev = computed(() => month.value > minMonth.value)
const canNext = computed(() => new Date(month.value.getFullYear(), month.value.getMonth() + props.numberOfMonths - 1, 1) < maxMonth.value)
const shift = (n: number) => (month.value = new Date(month.value.getFullYear(), month.value.getMonth() + n, 1))

const isDisabled = (d: Date) => d.getFullYear() < props.startYear || d.getFullYear() > props.endYear || !!props.disabledDate?.(d)
const isSelected = (d: Date) =>
  props.mode === "single" ? sameDay(single.value, d) : sameDay(range.value?.from, d) || sameDay(range.value?.to, d)
const inRange = (d: Date) => props.mode === "range" && !!range.value?.from && !!range.value?.to && d > range.value.from && d < range.value.to

function select(d: Date) {
  if (isDisabled(d)) return
  focused.value = d
  if (props.mode === "single") single.value = d
  else {
    const r = range.value
    if (!r?.from || r.to) range.value = { from: d, to: undefined }
    else range.value = d < r.from ? { from: d, to: r.from } : { from: r.from, to: d }
  }
}

function move(days: number, months = 0) {
  const f = focused.value
  const next = months ? new Date(f.getFullYear(), f.getMonth() + months, Math.min(f.getDate(), 28)) : addDays(f, days)
  focused.value = next
  const first = months ? next : next
  const last = new Date(month.value.getFullYear(), month.value.getMonth() + props.numberOfMonths, 0)
  if (first < month.value) month.value = new Date(next.getFullYear(), next.getMonth(), 1)
  else if (next > last) month.value = new Date(next.getFullYear(), next.getMonth() - props.numberOfMonths + 1, 1)
  nextTick(() => grid.value?.querySelector<HTMLElement>("[data-focused=true]")?.focus())
}
function onKey(e: KeyboardEvent) {
  const map: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [-7, 0],
    ArrowDown: [7, 0],
    PageUp: [0, -1],
    PageDown: [0, 1],
  }
  const m = map[e.key]
  if (m) {
    e.preventDefault()
    move(m[0], m[1])
  }
}
watch(month, (m) => {
  const last = new Date(m.getFullYear(), m.getMonth() + props.numberOfMonths, 0)
  if (focused.value < m || focused.value > last) focused.value = m
})

const clampPage = (p: number) => Math.min(Math.max(p, props.startYear), Math.max(props.startYear, props.endYear - 11))
function openMonths() {
  year.value = month.value.getFullYear()
  view.value = "months"
}
</script>

<template>
  <div data-slot="calendar" class="p-3 select-none">
    <!-- Выбор месяца -->
    <div v-if="view === 'months'" class="flex w-[17rem] flex-col gap-2">
      <div class="flex items-center justify-between gap-1">
        <Button variant="ghost" size="icon-sm" :disabled="year <= props.startYear" @click="year--"><ChevronLeftIcon /><span class="sr-only">Назад</span></Button>
        <Button variant="ghost" size="sm" class="tabular-nums" @click="(pageStart = clampPage(year - 4)), (view = 'years')">
          {{ year }}<ChevronDownIcon data-icon="inline-end" />
        </Button>
        <Button variant="ghost" size="icon-sm" :disabled="year >= props.endYear" @click="year++"><ChevronRightIcon /><span class="sr-only">Вперёд</span></Button>
      </div>
      <div class="grid grid-cols-3 gap-1">
        <Button
          v-for="(m, i) in MONTH_SHORT"
          :key="m"
          :variant="month.getFullYear() === year && month.getMonth() === i ? 'default' : 'ghost'"
          :aria-pressed="month.getFullYear() === year && month.getMonth() === i"
          :class="cn('h-10 capitalize', today.getFullYear() === year && today.getMonth() === i && !(month.getFullYear() === year && month.getMonth() === i) && 'ring-1 ring-border')"
          @click="(month = new Date(year, i, 1)), (view = 'days')"
        >
          {{ m }}
        </Button>
      </div>
    </div>

    <!-- Выбор года -->
    <div v-else-if="view === 'years'" class="flex w-[17rem] flex-col gap-2">
      <div class="flex items-center justify-between gap-1">
        <Button variant="ghost" size="icon-sm" :disabled="pageStart <= props.startYear" @click="pageStart = clampPage(pageStart - 12)"><ChevronLeftIcon /><span class="sr-only">Назад</span></Button>
        <span class="text-sm font-medium tabular-nums">{{ pageStart }} — {{ pageStart + 11 }}</span>
        <Button variant="ghost" size="icon-sm" :disabled="pageStart + 11 >= props.endYear" @click="pageStart = clampPage(pageStart + 12)"><ChevronRightIcon /><span class="sr-only">Вперёд</span></Button>
      </div>
      <div class="grid grid-cols-3 gap-1">
        <Button
          v-for="y in Array.from({ length: 12 }, (_, i) => pageStart + i)"
          :key="y"
          :variant="y === year ? 'default' : 'ghost'"
          :aria-pressed="y === year"
          :disabled="y < props.startYear || y > props.endYear"
          :class="cn('h-10 tabular-nums', y === today.getFullYear() && y !== year && 'ring-1 ring-border')"
          @click="(year = y), (view = 'months')"
        >
          {{ y }}
        </Button>
      </div>
    </div>

    <!-- Дни -->
    <div v-else ref="grid" class="relative flex flex-col gap-4 sm:flex-row">
      <div class="absolute inset-x-0 top-0 flex items-center justify-between">
        <Button variant="ghost" size="icon-sm" :disabled="!canPrev" @click="shift(-1)"><ChevronLeftIcon /><span class="sr-only">Предыдущий месяц</span></Button>
        <Button variant="ghost" size="icon-sm" :disabled="!canNext" @click="shift(1)"><ChevronRightIcon /><span class="sr-only">Следующий месяц</span></Button>
      </div>
      <div v-for="(m, mi) in months" :key="mi" class="flex w-full flex-col gap-2">
        <div class="flex h-7 items-center justify-center">
          <button
            type="button"
            class="relative z-10 inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium capitalize outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            @click="openMonths"
          >
            {{ MONTH_NAMES[m.getMonth()] }} {{ m.getFullYear() }}
            <ChevronDownIcon class="size-3.5 text-muted-foreground" />
            <span class="sr-only">— выбрать месяц и год</span>
          </button>
        </div>
        <table role="grid" :aria-label="`${MONTH_NAMES[m.getMonth()]} ${m.getFullYear()}`" class="w-full border-collapse" @keydown="onKey">
          <thead>
            <tr>
              <th v-for="w in WEEKDAYS" :key="w" scope="col" class="w-8 pb-1 text-[0.8rem] font-normal text-muted-foreground">{{ w }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(week, wi) in weeks(m)" :key="wi">
              <td v-for="d in week" :key="d.getTime()" class="p-0 text-center" :aria-selected="d.getMonth() === m.getMonth() && isSelected(d) ? 'true' : undefined">
                <button
                  v-if="d.getMonth() === m.getMonth()"
                  type="button"
                  :tabindex="sameDay(d, focused) ? 0 : -1"
                  :data-focused="sameDay(d, focused)"
                  :data-selected="isSelected(d) || undefined"
                  :data-range-middle="inRange(d) || undefined"
                  :data-today="sameDay(d, today) || undefined"
                  :aria-label="longDate(d)"
                  :aria-current="sameDay(d, today) ? 'date' : undefined"
                  :disabled="isDisabled(d)"
                  class="inline-flex size-8 items-center justify-center rounded-md text-sm tabular-nums outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 data-today:font-semibold [&[data-today]:not([data-selected])]:text-module-strong data-range-middle:rounded-none data-range-middle:bg-muted data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:bg-primary/90"
                  @click="select(d)"
                >
                  {{ d.getDate() }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
