<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { meterGroup } from "@kit/recipes/meter-group"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { formatNumber, meterParts, type MeterSegment } from "./logic"

/* Из чего складывается целое: потери времени, причины брака. Полоса и список с числами и долями. */
const props = defineProps<{
  /** До 5 частей; остальное соберите в «Прочее». */
  segments: MeterSegment[]
  /** Целое, если части его не заполняют: 480 минут смены. Без него — сумма частей. */
  total?: number
  unit?: string
  /** Доступное имя: «Потери смены». */
  label: string
  class?: HTMLAttributes["class"]
}>()
const parts = computed(() => meterParts(props.segments, props.total))
const filled = computed(() => parts.value.filter((p) => p.share > 0))
</script>

<template>
  <div data-slot="meter-group" role="group" :aria-label="props.label" :class="cn(layout.stack, props.class)">
    <div aria-hidden="true" :class="meterGroup.bar">
      <span v-for="p in filled" :key="p.id" class="h-full min-w-1" :style="{ width: `${p.share}%`, background: p.color }" />
    </div>
    <ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <li v-for="p in parts" :key="p.id" class="flex min-w-0 items-center gap-2">
        <span aria-hidden="true" class="size-2.5 shrink-0 rounded-sm" :style="{ background: p.color }" />
        <span class="min-w-0 break-words">{{ p.label }}</span>
        <span class="font-medium whitespace-nowrap tabular-nums">{{ formatNumber(p.value) }}{{ props.unit ? ` ${props.unit}` : "" }}</span>
        <span class="text-muted-foreground whitespace-nowrap tabular-nums">{{ p.percent }}</span>
      </li>
    </ul>
  </div>
</template>
