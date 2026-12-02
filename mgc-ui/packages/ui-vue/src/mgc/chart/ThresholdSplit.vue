<script setup lang="ts">
import { computed } from "vue"

/*
 * Градиенты «выше / ниже порога» для линии и заливки одной серии:
 *   <ThresholdSplit id="out" :values="data.map((d) => d.out)" :threshold="150" />
 *   затем stroke="url(#out-line)" fill="url(#out-fill)".
 */
const props = withDefaults(defineProps<{ id: string; values: number[]; threshold: number; above?: string; below?: string; fillOpacity?: number }>(), {
  above: "var(--chart-1)",
  below: "var(--warning)",
  fillOpacity: 0.12,
})
const clamp = (n: number) => Math.min(1, Math.max(0, n))
const max = computed(() => Math.max(...props.values))
const min = computed(() => Math.min(...props.values))
// доля высоты рамки (сверху), где проходит порог; рамка заливки уходит до оси — у неё min = 0
const lineOffset = computed(() =>
  max.value === min.value ? (max.value >= props.threshold ? 1 : 0) : clamp((max.value - props.threshold) / (max.value - min.value))
)
const fillOffset = computed(() => (max.value <= 0 ? 0 : clamp((max.value - props.threshold) / max.value)))
</script>

<template>
  <defs>
    <linearGradient :id="`${props.id}-line`" x1="0" y1="0" x2="0" y2="1">
      <stop :offset="lineOffset" :stop-color="props.above" />
      <stop :offset="lineOffset" :stop-color="props.below" />
    </linearGradient>
    <linearGradient :id="`${props.id}-fill`" x1="0" y1="0" x2="0" y2="1">
      <stop :offset="fillOffset" :stop-color="props.above" :stop-opacity="props.fillOpacity" />
      <stop :offset="fillOffset" :stop-color="props.below" :stop-opacity="props.fillOpacity * 1.6" />
    </linearGradient>
  </defs>
</template>
