<script setup lang="ts">
import { computed } from "vue"
import StatsFigure from "./StatsFigure.vue"
import PlotGrid from "./PlotGrid.vue"
import { format, histogram, PLOT } from "./model"

const props = withDefaults(defineProps<{ samples: readonly number[]; bins?: number; label?: string }>(), { bins: 8, label: "Гистограмма" })
const model = computed(() => histogram(props.samples, props.bins))
</script>

<template>
  <StatsFigure :label="props.label" :note="model.measurements + ' измерений. Правая граница входит только в последний интервал.'" :columns="['Интервал', 'Частота']" :rows="model.rows">
    <svg viewBox="0 0 660 230" class="block w-full overflow-visible text-muted-foreground" font-size="15" font-family="inherit" fill="currentColor" focusable="false">
      <PlotGrid :lo="0" :hi="model.max" :project="model.project" />
      <rect v-for="(count, i) in model.counts" :key="i" :x="PLOT.left + i * model.bar + 1" :y="model.project(count)" :width="model.bar - 2" :height="PLOT.bottom - model.project(count)" fill="var(--chart-1)" />
      <text :x="PLOT.left" y="216">{{ format(model.lo) }}</text>
      <text v-if="model.width > 0" :x="PLOT.right" y="216" text-anchor="end">{{ format(model.hi) }}</text>
    </svg>
  </StatsFigure>
</template>
