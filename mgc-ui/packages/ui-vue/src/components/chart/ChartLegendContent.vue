<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { configOf, useChart, type ChartPayloadItem } from "./context"

/* Легенда: цвет (или значок) и подпись серии из config. ChartLegend ставит её сам. */
const props = withDefaults(
  defineProps<{
    payload?: ChartPayloadItem[]
    hideIcon?: boolean
    nameKey?: string
    verticalAlign?: "top" | "middle" | "bottom"
    class?: HTMLAttributes["class"]
  }>(),
  { payload: () => [], nameKey: undefined, verticalAlign: "bottom" }
)
const config = useChart()
const items = computed(() =>
  props.payload
    .filter((item) => item.type !== "none")
    .map((item) => {
      const c = configOf(config.value, item, `${props.nameKey ?? item.dataKey ?? "value"}`)
      return { icon: props.hideIcon ? undefined : c?.icon, label: String(c?.label ?? item.value ?? ""), color: item.color as string | undefined }
    })
)
</script>

<template>
  <div
    v-if="items.length"
    data-slot="chart-legend-content"
    :class="cn('flex flex-wrap items-center justify-center gap-x-4 gap-y-1', props.verticalAlign === 'top' ? 'pb-3' : 'pt-3', props.class)"
  >
    <div v-for="(item, i) in items" :key="i" class="flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground">
      <component :is="item.icon" v-if="item.icon" />
      <div v-else class="h-2 w-2 shrink-0 rounded-[2px]" :style="{ backgroundColor: item.color }" />
      {{ item.label }}
    </div>
  </div>
</template>
