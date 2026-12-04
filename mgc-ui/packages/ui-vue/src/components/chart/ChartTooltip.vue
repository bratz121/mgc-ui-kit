<script setup lang="ts">
import { Tooltip } from "vccs"

import ChartTooltipContent from "./ChartTooltipContent.vue"
import type { ChartPayloadItem } from "./context"

/*
 * Подсказка графика. Без слота — в стиле кита; настройки вида передаются сюда же:
 *   <ChartTooltip indicator="line" :value-formatter="(v) => `${v} шт`" />
 * Свой вид — слот #content="{ active, payload, label }". Остальные атрибуты уходят в Tooltip из vccs.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    cursor?: boolean
    indicator?: "line" | "dot" | "dashed"
    hideLabel?: boolean
    hideIndicator?: boolean
    labelFormatter?: (label: string | number | undefined, payload: ChartPayloadItem[]) => string
    valueFormatter?: (value: unknown, item: ChartPayloadItem) => string
    nameKey?: string
    labelKey?: string
  }>(),
  { cursor: true, indicator: "dot", labelFormatter: undefined, valueFormatter: undefined, nameKey: undefined, labelKey: undefined }
)
</script>

<template>
  <Tooltip v-bind="$attrs" :cursor="props.cursor">
    <template #content="{ active, payload, label }">
      <slot name="content" :active="active" :payload="payload" :label="label">
        <ChartTooltipContent
          :active="active"
          :payload="payload as ChartPayloadItem[]"
          :label="label as string"
          :indicator="props.indicator"
          :hide-label="props.hideLabel"
          :hide-indicator="props.hideIndicator"
          :label-formatter="props.labelFormatter"
          :value-formatter="props.valueFormatter"
          :name-key="props.nameKey"
          :label-key="props.labelKey"
        />
      </slot>
    </template>
  </Tooltip>
</template>
