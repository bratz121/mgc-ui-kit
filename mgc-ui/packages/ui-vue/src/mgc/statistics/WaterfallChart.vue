<script setup lang="ts">
import { computed } from "vue"
import StatsFigure from "./StatsFigure.vue"
import PlotGrid from "./PlotGrid.vue"
import { format, waterfall, type WaterfallStep } from "./model"

const props = withDefaults(defineProps<{ steps: readonly WaterfallStep[]; start?: number; label?: string }>(), { start: 0, label: "Диаграмма изменений" })
const model = computed(() => waterfall(props.steps, props.start))
</script>

<template>
  <StatsFigure :label="props.label" :note="'Старт: ' + format(model.initial) + ' · итог: ' + format(model.current) + '. Нумерация шагов раскрывается в таблице.'"
    :columns="['Шаг', 'Изменение', 'Накоплено']" :rows="model.rows">
    <svg viewBox="0 0 660 230" class="block w-full overflow-visible text-muted-foreground" font-size="15" font-family="inherit" fill="currentColor" focusable="false">
      <PlotGrid :lo="model.min" :hi="model.hi" :project="model.project" />
      <g v-for="(bar, i) in model.bars" :key="i + ':' + bar.id">
        <line v-if="i < model.bars.length - 1" :x1="model.x(i)" :x2="model.x(i + 1)" :y1="model.project(bar.to)" :y2="model.project(bar.to)" stroke="currentColor" stroke-dasharray="4 3" />
        <rect :x="model.x(i) - model.slot * .28" :y="model.project(Math.max(bar.from, bar.to))" :width="model.slot * .56"
          :height="Math.max(2, Math.abs(model.project(bar.from) - model.project(bar.to)))"
          :fill="bar.endpoint ? 'var(--chart-1)' : bar.delta < 0 ? 'var(--destructive)' : 'var(--success)'" />
        <text v-if="model.bars.length < 13 || bar.endpoint" :x="model.x(i)" y="218" text-anchor="middle">{{ bar.endpoint ? bar.label : i }}</text>
      </g>
    </svg>
  </StatsFigure>
</template>
