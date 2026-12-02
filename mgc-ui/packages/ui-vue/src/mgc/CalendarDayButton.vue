<script setup lang="ts">
import { computed } from "vue"

import { sameDay, startOfDay } from "./date"

/* День календаря. Имя кнопки — дата словами: «понедельник, 2 ноября 2026 г.». */
const props = defineProps<{ date: Date; selected?: boolean; rangeMiddle?: boolean; focused?: boolean }>()
const today = startOfDay(new Date())
const label = computed(() =>
  new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", weekday: "long" }).format(props.date)
)
</script>

<template>
  <button
    type="button"
    data-slot="calendar-day-button"
    :tabindex="props.focused ? 0 : -1"
    :data-focused="props.focused"
    :data-selected="props.selected || undefined"
    :data-range-middle="props.rangeMiddle || undefined"
    :data-today="sameDay(props.date, today) || undefined"
    :aria-label="label"
    :aria-current="sameDay(props.date, today) ? 'date' : undefined"
    class="inline-flex size-8 items-center justify-center rounded-md text-sm tabular-nums outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 data-range-middle:rounded-none data-range-middle:bg-muted data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:bg-primary/90 data-today:font-semibold [&[data-today]:not([data-selected])]:text-foreground"
  >
    <slot>{{ props.date.getDate() }}</slot>
  </button>
</template>
