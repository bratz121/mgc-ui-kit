<script setup lang="ts">
import { computed } from "vue"
import StatsFigure from "./StatsFigure.vue"
import { format, box } from "./model"

const props = withDefaults(defineProps<{ samples: readonly number[]; label?: string }>(), { label: "Ящик с усами" })
const model = computed(() => box(props.samples))
</script>

<template>
  <StatsFigure :label="props.label" :note="'Измерений: ' + model.measurements + ' · выбросов: ' + model.outliers.length + '. Усы — крайние наблюдения внутри 1,5 IQR.'"
    :columns="['Показатель', 'Значение']" :rows="model.rows">
    <svg viewBox="0 0 660 104" class="block w-full text-muted-foreground" font-size="16" fill="currentColor" focusable="false">
      <line :x1="model.x(model.min)" :x2="model.x(model.max)" y1="40" y2="40" stroke="currentColor" stroke-width="2" />
      <rect :x="model.x(model.q1)" y="24" :width="Math.max(1, model.x(model.q3) - model.x(model.q1))" height="32" fill="var(--chart-1)" />
      <line v-for="(value, index) in [model.min, model.median, model.max]" :key="index" :x1="model.x(value)" :x2="model.x(value)"
        :y1="index === 1 ? 24 : 32" :y2="index === 1 ? 56 : 48" :stroke="index === 1 ? 'var(--foreground)' : 'currentColor'" :stroke-width="index === 1 ? 3 : 2" />
      <circle v-for="(value, index) in model.outliers" :key="index" :cx="model.x(value)" cy="40" r="4" fill="var(--destructive)" />
      <text :x="model.x(model.median)" y="84" :text-anchor="model.x(model.median) > 545 ? 'end' : model.x(model.median) < 115 ? 'start' : 'middle'">Медиана: {{ format(model.median) }}</text>
    </svg>
  </StatsFigure>
</template>
