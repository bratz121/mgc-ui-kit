<script setup lang="ts">
import { kpiHero } from "@kit/recipes/mobile"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { KpiHeroMetric } from "./types"

/*
 * Главный показатель экрана на графитовой карточке: значение, столбики по часам, составляющие.
 * bars — 0–100, null — час ещё не наступил; ниже bars-low — янтарные. Пояснение — проп note или слот #note.
 */
const props = defineProps<{
  label: string
  value: string | number
  unit?: string
  note?: string
  aside?: { label: string; value: string }
  bars?: (number | null)[]
  barsLow?: number
  current?: number
  metrics?: KpiHeroMetric[]
  class?: HTMLAttributes["class"]
}>()
const clamp = (v: number) => Math.min(100, Math.max(0, v))
const barClass = (b: number | null, i: number) =>
  cn(kpiHero.bar, b === null ? kpiHero.barEmpty : props.barsLow !== undefined && b < props.barsLow ? kpiHero.barLow : i === props.current && kpiHero.barCurrent)
</script>

<template>
  <section data-slot="kpi-hero" :class="cn(kpiHero.root, props.class)">
    <div :class="kpiHero.top">
      <div>
        <p :class="kpiHero.label">{{ props.label }}</p>
        <p :class="kpiHero.valueRow">
          <span :class="kpiHero.value">{{ props.value }}</span>
          <span v-if="props.unit" :class="kpiHero.unit">{{ props.unit }}</span>
        </p>
        <p v-if="props.note || $slots.note" :class="kpiHero.note"><slot name="note">{{ props.note }}</slot></p>
      </div>
      <div v-if="props.aside" :class="kpiHero.aside">
        <p :class="kpiHero.asideLabel">{{ props.aside.label }}</p>
        <p :class="kpiHero.asideValue">{{ props.aside.value }}</p>
      </div>
    </div>
    <div v-if="props.bars?.length" :class="kpiHero.bars" aria-hidden="true">
      <span v-for="(b, i) in props.bars" :key="i" :class="barClass(b, i)" :style="{ height: `${b === null ? 0 : clamp(b)}%` }" />
    </div>
    <dl v-if="props.metrics?.length" :class="kpiHero.metrics" :style="{ gridTemplateColumns: `repeat(${props.metrics.length}, minmax(0, 1fr))` }">
      <div v-for="m in props.metrics" :key="m.label">
        <dt :class="kpiHero.metricLabel">{{ m.label }}</dt>
        <dd :class="kpiHero.metricValue">{{ m.value.toLocaleString("ru-RU") }} %</dd>
        <div :class="kpiHero.track" aria-hidden="true"><div :class="kpiHero.fill" :style="{ width: `${clamp(m.value)}%` }" /></div>
      </div>
    </dl>
  </section>
</template>
