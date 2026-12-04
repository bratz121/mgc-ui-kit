<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed } from "vue"
import Button from "@/components/button/Button.vue"
import NativeSelect from "@/components/form/NativeSelect.vue"
import { clock } from "./labels"
import type { MonitorRange } from "./types"

const props = withDefaults(defineProps<{ now: number; presets?: readonly number[] }>(), { presets: () => [15, 60, 240] })
const model = defineModel<MonitorRange>({ required: true })
const end = computed(() => model.value.frozenAt ?? props.now)
const periods = computed(() => [...new Set([...props.presets, model.value.minutes])]
  .filter((minutes) => Number.isFinite(minutes) && minutes > 0).sort((a, b) => a - b))
</script>

<template>
  <div :class="layout.toolbar">
    <NativeSelect aria-label="Диапазон мониторинга" :model-value="String(model.minutes)" @update:model-value="model = { ...model, minutes: Number($event) }">
      <option v-for="minutes in periods" :key="minutes" :value="String(minutes)">Последние {{ minutes }} мин</option>
    </NativeSelect>
    <Button type="button" size="sm" variant="outline" @click="model = { ...model, frozenAt: model.frozenAt === null ? props.now : null }">
      {{ model.frozenAt === null ? "Зафиксировать время" : "Вернуться к текущему" }}
    </Button>
    <span role="status" class="text-xs tabular-nums text-muted-foreground">{{ clock(end - model.minutes * 60000) }}–{{ clock(end) }} UTC{{ model.frozenAt !== null ? " · зафиксировано" : "" }}</span>
  </div>
</template>
