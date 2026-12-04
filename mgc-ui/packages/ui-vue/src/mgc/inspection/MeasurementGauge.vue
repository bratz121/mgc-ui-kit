<script setup lang="ts">
import { computed } from "vue"

import { cn } from "@/lib/utils"

/* Шкала замера с целевым коридором — как MeasurementGauge в React-ките. Вне коридора — «Отклонение» (warning). */
const props = withDefaults(defineProps<{ value: number; min: number; max: number; targetMin: number; targetMax: number; label: string; unit?: string }>(), { unit: "" })
const valid = computed(() => [props.value, props.min, props.max, props.targetMin, props.targetMax].every(Number.isFinite) && props.max > props.min && props.targetMax >= props.targetMin)
const position = (n: number) => Math.max(0, Math.min(100, ((n - props.min) / (props.max - props.min)) * 100))
const ok = computed(() => props.value >= props.targetMin && props.value <= props.targetMax)
const format = (n: number) => n.toLocaleString("ru-RU", { maximumFractionDigits: 2 })
</script>

<template>
  <p v-if="!valid" class="text-sm text-muted-foreground">Шкала не настроена.</p>
  <section v-else :aria-label="props.label" data-slot="measurement-gauge" class="grid min-w-0 gap-2 rounded-xl border bg-card p-3">
    <div class="flex flex-wrap items-baseline justify-between gap-1">
      <span class="text-sm font-medium">{{ props.label }}</span><span class="text-xl font-semibold tabular-nums">{{ format(props.value) }} {{ props.unit }}</span>
    </div>
    <div
      role="meter"
      :aria-label="props.label"
      :aria-valuemin="props.min"
      :aria-valuemax="props.max"
      :aria-valuenow="Math.max(props.min, Math.min(props.max, props.value))"
      :aria-valuetext="`${format(props.value)} ${props.unit}, ${ok ? 'в целевом диапазоне' : 'вне целевого диапазона'}`"
      class="relative my-1 h-3 rounded-full bg-muted"
    >
      <span class="absolute inset-y-0 rounded-full bg-success/35" :style="{ left: `${position(props.targetMin)}%`, width: `${position(props.targetMax) - position(props.targetMin)}%` }" />
      <span :class="cn('absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card ring-1 ring-border', ok ? 'bg-success' : 'bg-warning')" :style="{ left: `${position(props.value)}%` }" />
    </div>
    <div class="flex flex-wrap items-center justify-between gap-x-3 text-xs tabular-nums text-muted-foreground">
      <span>Шкала: {{ format(props.min) }}–{{ format(props.max) }} {{ props.unit }}</span>
      <span :class="cn(!ok && 'text-warning')">Цель: {{ format(props.targetMin) }}–{{ format(props.targetMax) }} {{ props.unit }} · {{ ok ? "Норма" : "Отклонение" }}</span>
    </div>
  </section>
</template>
