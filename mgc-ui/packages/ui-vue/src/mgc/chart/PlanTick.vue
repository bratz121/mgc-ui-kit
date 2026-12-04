<script setup lang="ts">
import { computed } from "vue"

/*
 * Засечка плана поверх столбика факта (слот #shape у Scatter): горизонтальная у обычных столбцов,
 * vertical — у layout="vertical". Кольцо цветом фона — засечка читается и на столбике, и рядом с ним.
 */
const props = withDefaults(defineProps<{ cx?: number; cy?: number; vertical?: boolean; size?: number; color?: string }>(), {
  cx: undefined,
  cy: undefined,
  size: 28,
  color: "var(--foreground)",
})
const line = computed(() => {
  const { cx, cy } = props
  if (cx === undefined || cy === undefined || Number.isNaN(cx) || Number.isNaN(cy)) return null
  const half = props.size / 2
  return props.vertical ? { x1: cx, y1: cy - half, x2: cx, y2: cy + half } : { x1: cx - half, y1: cy, x2: cx + half, y2: cy }
})
</script>

<template>
  <g aria-hidden="true">
    <template v-if="line">
      <line v-bind="line" stroke="var(--card)" stroke-width="6" stroke-linecap="round" />
      <line v-bind="line" :stroke="props.color" stroke-width="3" stroke-linecap="round" />
    </template>
  </g>
</template>
