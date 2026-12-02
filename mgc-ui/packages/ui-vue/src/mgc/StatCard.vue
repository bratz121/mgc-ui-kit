<script setup lang="ts">
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import MiniChart from "./stat-card/MiniChart.vue"
import { fmt, type StatCardChart, type StatCardTone } from "./stat-card/types"

/*
 * KPI-карточка: подпись → крупное значение → изменение к прошлому периоду → мини-график справа.
 * Как StatCard в React-ките (docs/03-components.md → StatCard).
 *   chart    — bars (по периодам), area (тренд), meter (доля к цели);
 *   tone     — метка категории цветом серии графика, график и доля — тем же цветом;
 *   emphasis — одна главная цифра экрана, сплошной графит.
 * Изменение окрашено по смыслу: рост хорошо/плохо задаёт higher-is-better. Иконка — слот #icon.
 */
const props = withDefaults(
  defineProps<{
    label: string
    value: string | number
    unit?: string
    /** Изменение в процентах к прошлому периоду, со знаком. */
    delta?: number
    deltaLabel?: string
    /** true — рост это хорошо (выпуск), false — рост это плохо (простои, брак). */
    higherIsBetter?: boolean
    tone?: StatCardTone
    chart?: StatCardChart
    emphasis?: boolean
    /** Доля от целого: полоса внизу карточки — «6% · 12 из 187 заявок». */
    share?: { value: number; total: number; of?: string }
    class?: HTMLAttributes["class"]
  }>(),
  { deltaLabel: "к прошлому периоду", higherIsBetter: true, tone: "none", delta: undefined, unit: undefined, chart: undefined, share: undefined }
)

const ACCENT: Record<StatCardTone, string> = {
  none: "",
  steel: "[--stat-accent:var(--chart-1)]",
  rose: "[--stat-accent:var(--chart-2)]",
  olive: "[--stat-accent:var(--chart-3)]",
  slate: "[--stat-accent:var(--chart-4)]",
  ochre: "[--stat-accent:var(--chart-5)]",
  brand: "[--stat-accent:var(--primary)]",
}
const MARK: Record<StatCardTone, string> = {
  none: "",
  steel: "bg-chart-1",
  rose: "bg-chart-2",
  olive: "bg-chart-3",
  slate: "bg-chart-4",
  ochre: "bg-chart-5",
  brand: "bg-primary",
}

const shown = computed(() => (typeof props.value === "number" ? fmt(props.value) : props.value))
const up = computed(() => (props.delta ?? 0) > 0)
const good = computed(() => (props.delta === 0 ? null : up.value === props.higherIsBetter))
const deltaIcon = computed(() => (props.delta === 0 ? MinusIcon : up.value ? ArrowUpRightIcon : ArrowDownRightIcon))
const deltaText = computed(() => {
  const d = props.delta ?? 0
  return `${d > 0 ? "+" : d < 0 ? "−" : ""}${fmt(Math.abs(d))}%`
})
const pct = computed(() => (props.share && props.share.total > 0 ? Math.min(100, Math.max(0, (props.share.value / props.share.total) * 100)) : null))
const pctText = computed(() => (pct.value! < 1 && pct.value! > 0 ? "<1" : Math.round(pct.value!).toLocaleString("ru-RU")))
</script>

<template>
  <div
    data-slot="stat-card"
    :data-emphasis="props.emphasis ? '' : undefined"
    :class="
      cn(
        '@container/stat relative flex min-w-0 flex-col gap-4 rounded-xl border p-5',
        'border-border bg-card text-card-foreground shadow-xs',
        '[--stat-accent:var(--primary)] [--stat-muted:color-mix(in_oklch,var(--foreground)_11%,transparent)] [--stat-muted-hover:color-mix(in_oklch,var(--foreground)_22%,transparent)]',
        '[--stat-track:var(--muted)] [--stat-target:var(--foreground)] [--stat-surface:var(--card)] [--stat-label:var(--muted-foreground)]',
        ACCENT[props.tone],
        'data-emphasis:border-transparent data-emphasis:bg-primary data-emphasis:text-primary-foreground data-emphasis:shadow-md',
        'data-emphasis:[--stat-accent:var(--primary-foreground)] data-emphasis:[--stat-muted:color-mix(in_oklch,var(--primary-foreground)_28%,transparent)] data-emphasis:[--stat-muted-hover:color-mix(in_oklch,var(--primary-foreground)_45%,transparent)]',
        'data-emphasis:[--stat-track:color-mix(in_oklch,var(--primary-foreground)_25%,transparent)] data-emphasis:[--stat-target:var(--primary-foreground)] data-emphasis:[--stat-surface:var(--primary)] data-emphasis:[--stat-label:var(--primary-foreground)]',
        props.class
      )
    "
  >
    <div class="flex items-start gap-2">
      <span v-if="props.tone !== 'none'" aria-hidden="true" :class="cn('mt-1.5 size-2.5 shrink-0 rounded-[3px]', MARK[props.tone])" />
      <span class="line-clamp-2 min-w-0 flex-1 text-[15px] leading-snug font-medium text-balance">{{ props.label }}</span>
      <span v-if="$slots.icon" class="shrink-0 text-(--stat-label) [&_svg]:size-4"><slot name="icon" /></span>
    </div>

    <div class="flex flex-1 flex-col gap-3 @min-[16rem]/stat:flex-row @min-[16rem]/stat:items-end @min-[16rem]/stat:justify-between">
      <div class="flex min-w-0 flex-col gap-1.5">
        <div class="flex items-baseline gap-1.5">
          <span class="text-[2rem] leading-none font-semibold tracking-tight">{{ shown }}</span>
          <span v-if="props.unit" class="text-sm text-(--stat-label)">{{ props.unit }}</span>
        </div>
        <div v-if="props.delta !== undefined" class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] leading-snug">
          <!-- на сплошном графите — без цвета: смысл несёт стрелка -->
          <span
            :class="
              cn(
                'inline-flex items-center gap-0.5 font-semibold',
                props.emphasis ? 'text-primary-foreground' : good === null ? 'text-muted-foreground' : good ? 'text-success' : 'text-warning'
              )
            "
          >
            <component :is="deltaIcon" class="size-3.5" aria-hidden="true" />
            {{ deltaText }}
            <span class="sr-only">{{ good === null ? "без изменений" : good ? "— улучшение" : "— ухудшение" }}</span>
          </span>
          <span class="text-(--stat-label)">{{ props.deltaLabel }}</span>
        </div>
      </div>
      <MiniChart v-if="props.chart" :chart="props.chart" :unit="props.unit" />
    </div>

    <!-- Доля от целого: тонкая полоса и подпись -->
    <div v-if="props.share && pct !== null" class="flex flex-col gap-1.5">
      <div
        role="meter"
        aria-valuemin="0"
        :aria-valuemax="props.share.total"
        :aria-valuenow="props.share.value"
        :aria-label="`Доля: ${pctText}%, ${fmt(props.share.value)} из ${fmt(props.share.total)}${props.share.of ? ` ${props.share.of}` : ''}`"
        class="h-1.5 overflow-hidden rounded-full bg-[color-mix(in_oklch,var(--stat-accent)_16%,transparent)]"
      >
        <div class="h-full rounded-full bg-(--stat-accent)" :style="{ width: `${Math.max(pct, 2)}%` }" />
      </div>
      <div class="flex items-baseline justify-between gap-2 text-xs text-(--stat-label)">
        <span><span class="font-semibold text-card-foreground in-data-emphasis:text-primary-foreground">{{ pctText }}%</span> от всех</span>
        <span class="truncate tabular-nums">{{ fmt(props.share.value) }} из {{ fmt(props.share.total) }}{{ props.share.of ? ` ${props.share.of}` : "" }}</span>
      </div>
    </div>
  </div>
</template>
