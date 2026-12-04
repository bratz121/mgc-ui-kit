<script setup lang="ts">
import { computed } from "vue"
import StatsFigure from "./StatsFigure.vue"
import { format, control, PLOT, type ControlReading } from "./model"

const props = withDefaults(defineProps<{ samples: readonly ControlReading[]; lower: number; upper: number; target: number; label?: string }>(), { label: "Контрольная карта" })
const model = computed(() => control(props.samples, props.lower, props.upper, props.target))
const note = computed(() => model.value.valid
  ? "Границы: " + format(props.lower) + " и " + format(props.upper) + " · центр: " + format(props.target) + " · вне границ: " + model.value.outside + " из " + model.value.points.length + "."
  : "Проверьте, что центральная линия лежит между конечными упорядоченными границами.")
</script>

<template>
  <StatsFigure :label="props.label" :note="note" :columns="['Замер', 'Значение', 'Статус']" :rows="model.rows">
    <svg viewBox="0 0 660 230" class="block w-full overflow-visible text-muted-foreground" font-size="15" font-family="inherit" fill="currentColor" focusable="false">
      <g v-for="limit in model.limits" :key="limit.tag" :transform="'translate(0 ' + model.project(limit.at) + ')'">
        <line :x1="PLOT.left" :x2="PLOT.right" :stroke="limit.tag === 'CL' ? 'var(--chart-4)' : 'var(--muted-foreground)'" stroke-dasharray="6 4" />
        <text :x="PLOT.right + 9" dominant-baseline="central">{{ limit.tag }}</text>
      </g>
      <polyline :points="model.line" stroke="var(--chart-1)" stroke-width="2" fill="none" />
      <g v-for="point in model.points" :key="point.id">
        <rect v-if="point.exceeds" :x="point.x - 5" :y="point.y - 5" width="10" height="10" :transform="'rotate(45 ' + point.x + ' ' + point.y + ')'" fill="var(--destructive)" />
        <circle v-else :cx="point.x" :cy="point.y" r="4" fill="var(--chart-1)" />
      </g>
      <text :x="PLOT.left" y="218">Первый замер</text>
      <text v-if="model.points.length > 1" :x="PLOT.right" y="218" text-anchor="end">Последний замер</text>
    </svg>
  </StatsFigure>
</template>
