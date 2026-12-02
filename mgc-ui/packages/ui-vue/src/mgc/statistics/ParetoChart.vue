<script setup lang="ts">
import { computed } from "vue"
import StatsFigure from "./StatsFigure.vue"
import { format, pareto, type ParetoCategory } from "./model"

const props = withDefaults(defineProps<{ categories: readonly ParetoCategory[]; label?: string }>(), { label: "Диаграмма Парето" })
const model = computed(() => pareto(props.categories))
</script>

<template>
  <StatsFigure :label="props.label" note="Полоса — число случаев, процент справа — накопленная доля." :columns="['Причина', 'Случаи', 'Накоплено']" :rows="model.rows">
    <ol class="grid gap-2 rounded-lg border p-3">
      <li v-for="bar in model.bars" :key="bar.id" class="grid gap-1">
        <span class="flex flex-wrap justify-between gap-x-4 text-xs"><span>{{ bar.label }}</span><span class="tabular-nums">{{ format(bar.count) }} · {{ format(bar.cumulative) }} %</span></span>
        <span class="block h-2 overflow-hidden rounded-sm bg-muted"><span class="block h-full rounded-sm bg-chart-1" :style="{ width: bar.share + '%' }" /></span>
      </li>
    </ol>
  </StatsFigure>
</template>
