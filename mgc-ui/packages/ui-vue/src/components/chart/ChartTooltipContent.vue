<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { configOf, useChart, type ChartPayloadItem } from "./context"

/*
 * Содержимое подсказки. ChartTooltip ставит его сам; отдельно — в своём слоте:
 *   <ChartTooltip><template #content="{ active, payload, label }"><ChartTooltipContent … /></template></ChartTooltip>
 * Слот #item="{ item, name, value }" — своя строка значения.
 */
const props = withDefaults(
  defineProps<{
    active?: boolean
    payload?: ChartPayloadItem[]
    label?: string | number
    indicator?: "line" | "dot" | "dashed"
    hideLabel?: boolean
    hideIndicator?: boolean
    labelFormatter?: (label: string | number | undefined, payload: ChartPayloadItem[]) => string
    valueFormatter?: (value: unknown, item: ChartPayloadItem) => string
    nameKey?: string
    labelKey?: string
    color?: string
    class?: HTMLAttributes["class"]
    labelClass?: HTMLAttributes["class"]
  }>(),
  { indicator: "dot", payload: () => [], label: undefined, labelFormatter: undefined, valueFormatter: undefined, nameKey: undefined, labelKey: undefined, color: undefined }
)
const config = useChart()

const rows = computed(() =>
  props.payload
    .filter((item) => item.type !== "none")
    .map((item) => {
      const c = configOf(config.value, item, `${props.nameKey ?? item.name ?? item.dataKey ?? "value"}`)
      const value = item.value
      return {
        item,
        icon: c?.icon,
        name: String(c?.label ?? item.name ?? ""),
        value:
          value == null ? null : props.valueFormatter ? props.valueFormatter(value, item) : typeof value === "number" ? value.toLocaleString("ru-RU") : String(value),
        color: props.color ?? (item.payload?.fill as string | undefined) ?? (item.color as string | undefined),
      }
    })
)
const title = computed(() => {
  const first = props.payload[0]
  if (props.hideLabel || !first) return ""
  const byKey = configOf(config.value, first, `${props.labelKey ?? first.dataKey ?? first.name ?? "value"}`)?.label
  const value = !props.labelKey && props.label !== undefined ? (config.value[String(props.label)]?.label ?? props.label) : byKey
  return props.labelFormatter ? props.labelFormatter(value, props.payload) : (value ?? "")
})
const nested = computed(() => rows.value.length === 1 && props.indicator !== "dot")
</script>

<template>
  <div
    v-if="props.active && rows.length"
    data-slot="chart-tooltip-content"
    :class="cn('grid min-w-32 items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl', props.class)"
  >
    <div v-if="title !== '' && !nested" :class="cn('font-medium', props.labelClass)">{{ title }}</div>
    <div class="grid gap-1.5">
      <div
        v-for="(row, i) in rows"
        :key="i"
        :class="
          cn(
            'flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground',
            props.indicator === 'dot' && 'items-center'
          )
        "
      >
        <slot name="item" :item="row.item" :name="row.name" :value="row.value">
          <component :is="row.icon" v-if="row.icon" />
          <div
            v-else-if="!props.hideIndicator"
            :class="
              cn('shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)', {
                'h-2.5 w-2.5': props.indicator === 'dot',
                'w-1': props.indicator === 'line',
                'w-0 border-[1.5px] border-dashed bg-transparent': props.indicator === 'dashed',
                'my-0.5': nested && props.indicator === 'dashed',
              })
            "
            :style="{ '--color-bg': row.color, '--color-border': row.color }"
          />
          <div :class="cn('flex flex-1 justify-between gap-3 leading-none', nested ? 'items-end' : 'items-center')">
            <div class="grid gap-1.5">
              <div v-if="title !== '' && nested" :class="cn('font-medium', props.labelClass)">{{ title }}</div>
              <span class="text-muted-foreground">{{ row.name }}</span>
            </div>
            <span v-if="row.value !== null" class="font-mono font-medium text-foreground tabular-nums">{{ row.value }}</span>
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>
