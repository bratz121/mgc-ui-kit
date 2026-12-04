<script setup lang="ts">
import { computed, ref } from "vue"
import { BoxPlot, Button, CalendarHeatmap, ControlChart, HistogramChart, Input, ParetoChart, WaterfallChart } from "@mgc/ui-vue"

const shifts = {
  morning: { label: "Утренняя смена", samples: [42,43,43,45,46,47,45,44,46,48,43,52,44,45,47,44,46,45,48,56], causes: [2,9,4,1,5], changes: [18,-6,-3,12,-7] },
  evening: { label: "Вечерняя смена", samples: [41,39,42,40,44,43,42,39,42,40,47,44,43,41,39,42,43,44,43,31], causes: [7,3,11,6,3], changes: [12,-8,-9,8,-4] },
}
const causeNames = ["Сырьё", "Оснастка", "Маркировка", "Упаковка", "Другое"]
const stepNames = ["Доп. выпуск", "Наладка", "Брак", "Вторая партия", "Перенос"]
const calendar = Array.from({ length: 28 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 10, i + 1)).toISOString().slice(0, 10), count: i * 13 % 17,
})).filter((_, i) => i % 8 !== 6)
const shift = ref<keyof typeof shifts>("morning")
const bins = ref(6)
const upper = ref<number | string>(51)
const data = computed(() => shifts[shift.value])
const readings = computed(() => data.value.samples.map((value, i) => ({ id: String(i), label: "Замер " + (i + 1), value })))
const categories = computed(() => causeNames.map((label, i) => ({ id: String(i), label, count: data.value.causes[i] })))
const steps = computed(() => stepNames.map((label, i) => ({ id: String(i), label, delta: data.value.changes[i] })))
const days = computed(() => calendar.map((day) => ({ ...day, count: shift.value === "morning" ? day.count : day.count * 3 % 11 })))
function setBins(event: Event) { bins.value = (event.currentTarget as HTMLInputElement).valueAsNumber }
</script>

<template>
  <div class="grid w-full min-w-0 gap-4">
    <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/30 p-4">
      <div role="group" aria-label="Набор измерений" class="flex flex-wrap items-center gap-1.5">
        <Button v-for="(item, key) in shifts" :key="key" type="button" size="sm" :variant="shift === key ? 'secondary' : 'outline'" :aria-pressed="shift === key" @click="shift = key">{{ item.label }}</Button>
      </div>
      <p class="text-sm text-muted-foreground" role="status">{{ data.label }} · {{ data.samples.length }} замеров</p>
    </div>
    <div class="grid min-w-0 items-start gap-4 xl:grid-cols-2">
      <div class="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <HistogramChart label="Распределение размеров, мм" :samples="data.samples" :bins="bins" />
        <label class="grid gap-1.5 text-sm">Интервалы: {{ bins }}<input type="range" min="3" max="12" :value="bins" class="w-full accent-primary" @input="setBins" /></label>
      </div>
      <div class="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <ControlChart label="Стабильность процесса, мм" :samples="readings" :lower="37" :upper="upper === '' ? NaN : Number(upper)" :target="45" />
        <label class="flex flex-wrap items-center gap-2 text-sm">Верхняя граница, мм<Input v-model="upper" type="number" min="45" max="65" class="w-24" /></label>
      </div>
      <div class="min-w-0 rounded-xl border bg-card p-4"><ParetoChart label="Причины брака" :categories="categories" /></div>
      <div class="min-w-0 rounded-xl border bg-card p-4"><WaterfallChart label="Изменение выпуска, шт." :steps="steps" :start="100" /></div>
      <div class="min-w-0 rounded-xl border bg-card p-4"><BoxPlot label="Разброс размеров, мм" :samples="data.samples" /></div>
      <div class="min-w-0 rounded-xl border bg-card p-4"><CalendarHeatmap label="Замечания по дням" :days="days" from="2026-11-01" to="2026-11-28" /></div>
    </div>
  </div>
</template>
