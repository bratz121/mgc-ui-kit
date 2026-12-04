<script setup lang="ts">
import { computed } from "vue"
import StatsFigure from "./StatsFigure.vue"
import { calendar, type CalendarSample } from "./model"

const props = withDefaults(defineProps<{ days: readonly CalendarSample[]; from: string; to: string; label?: string }>(), { label: "Календарная тепловая карта" })
const model = computed(() => calendar(props.days, props.from, props.to))
const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
function tone(count: number | undefined) {
  if (count === undefined) return { borderStyle: "dashed", background: "transparent" }
  if (count) return { background: "color-mix(in oklch, var(--chart-1) " + (25 + 75 * count / model.value.highest) + "%, var(--muted))" }
}
</script>

<template>
  <StatsFigure :label="props.label" :note="model.valid ? 'Дни с данными: ' + model.coverage + ' из ' + model.length + '. Пробел означает отсутствие данных, а не ноль.' : 'Задайте даты ГГГГ-ММ-ДД: от одного до 366 дней.'"
    :columns="['Дата', 'Количество']" :rows="model.rows">
    <div class="grid max-w-72 grid-cols-7 gap-1.5 rounded-lg border p-3">
      <span v-for="day in days" :key="day" class="text-center text-xs text-muted-foreground">{{ day }}</span>
      <span v-for="i in model.offset" :key="i" />
      <span v-for="day in model.data" :key="day.id" :title="day.label + ': ' + (day.count ?? 'нет данных')"
        class="aspect-square rounded-sm border bg-muted" :style="tone(day.count)" />
    </div>
  </StatsFigure>
</template>
