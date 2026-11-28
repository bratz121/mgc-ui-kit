<script setup lang="ts">
import { ArrowDownRightIcon, ArrowUpRightIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"

import Badge from "@/components/badge/Badge.vue"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/card"
import { cn } from "@/lib/utils"

/*
 * KPI-карточка: подпись, крупное значение, изменение к прошлому периоду.
 * Как StatCard в React-ките (docs/03-components.md → StatCard).
 * tone — цветная полоса сверху (цвета серий графиков --chart-1…5 или бренд). Иконка — слот #icon.
 */
const props = withDefaults(
  defineProps<{
    label: string
    value: string | number
    unit?: string
    delta?: number
    deltaLabel?: string
    /** true — рост это хорошо (выпуск), false — рост это плохо (простои, брак). */
    higherIsBetter?: boolean
    tone?: "none" | "steel" | "rose" | "olive" | "slate" | "ochre" | "brand"
    class?: HTMLAttributes["class"]
  }>(),
  { deltaLabel: "к прошлому периоду", higherIsBetter: true, tone: "none", delta: undefined, unit: undefined }
)
const TONE = {
  none: "",
  steel: "before:bg-chart-1",
  rose: "before:bg-chart-2",
  olive: "before:bg-chart-3",
  slate: "before:bg-chart-4",
  ochre: "before:bg-chart-5",
  brand: "before:bg-brand",
} as const
const up = computed(() => (props.delta ?? 0) >= 0)
const good = computed(() => up.value === props.higherIsBetter)
const shown = computed(() => (typeof props.value === "number" ? props.value.toLocaleString("ru-RU") : props.value))
</script>

<template>
  <Card :class="cn('relative gap-3', props.tone !== 'none' && 'before:absolute before:inset-x-0 before:top-0 before:h-1 ' + TONE[props.tone], props.class)">
    <CardHeader>
      <CardTitle class="text-sm font-normal text-muted-foreground">{{ props.label }}</CardTitle>
      <CardAction v-if="$slots.icon" class="text-muted-foreground"><slot name="icon" /></CardAction>
    </CardHeader>
    <CardContent class="flex flex-col gap-2">
      <div class="flex items-baseline gap-1.5">
        <span class="text-3xl font-semibold tracking-tight tabular-nums">{{ shown }}</span>
        <span v-if="props.unit" class="text-sm text-muted-foreground">{{ props.unit }}</span>
      </div>
      <div v-if="props.delta !== undefined" class="flex items-center gap-2 text-xs text-muted-foreground">
        <Badge :variant="good ? 'success' : 'destructive'">
          <ArrowUpRightIcon v-if="up" data-icon="inline-start" />
          <ArrowDownRightIcon v-else data-icon="inline-start" />
          {{ Math.abs(props.delta).toLocaleString("ru-RU") }}%
        </Badge>
        {{ props.deltaLabel }}
      </div>
    </CardContent>
  </Card>
</template>
