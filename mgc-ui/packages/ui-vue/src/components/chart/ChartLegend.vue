<script setup lang="ts">
import { Legend } from "vccs"

import ChartLegendContent from "./ChartLegendContent.vue"
import type { ChartPayloadItem } from "./context"

/* Легенда графика. Без слота — в стиле кита; свой вид — слот #content="{ payload }". */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ verticalAlign?: "top" | "middle" | "bottom"; hideIcon?: boolean; nameKey?: string }>(), {
  verticalAlign: "bottom",
  nameKey: undefined,
})
</script>

<template>
  <Legend v-bind="$attrs" :vertical-align="props.verticalAlign">
    <template #content="{ payload }">
      <slot name="content" :payload="payload">
        <ChartLegendContent
          :payload="payload as unknown as ChartPayloadItem[]"
          :vertical-align="props.verticalAlign"
          :hide-icon="props.hideIcon"
          :name-key="props.nameKey"
        />
      </slot>
    </template>
  </Legend>
</template>
