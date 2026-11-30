<script setup lang="ts">
import { ProgressIndicator, ProgressRoot } from "reka-ui"
import { computed, useAttrs, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * Прогресс. value — 0…max. label — подпись над полосой, showValue — процент справа.
 * MGC: у индикатора всегда есть доступное имя — без подписи берётся «Прогресс».
 * MGC: индикатор — акцент текущего модуля.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ value?: number | null; max?: number; label?: string; showValue?: boolean; class?: HTMLAttributes["class"] }>(), {
  value: 0,
  max: 100,
  label: undefined,
})
const attrs = useAttrs()
const pct = computed(() => Math.round(((props.value ?? 0) / props.max) * 100))
const name = computed(() => (attrs["aria-label"] as string | undefined) ?? props.label ?? "Прогресс")
</script>

<template>
  <div data-slot="progress" :class="cn('flex flex-wrap gap-3', props.class)">
    <span v-if="props.label" data-slot="progress-label" class="text-sm font-medium" aria-hidden="true">{{ props.label }}</span>
    <span v-if="props.showValue" data-slot="progress-value" class="ml-auto text-sm text-muted-foreground tabular-nums" aria-hidden="true">{{ pct }}%</span>
    <ProgressRoot
      v-bind="$attrs"
      :model-value="props.value"
      :max="props.max"
      :aria-label="name"
      data-slot="progress-track"
      class="relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted"
    >
      <ProgressIndicator data-slot="progress-indicator" class="h-full bg-module-strong transition-all" :style="{ width: `${pct}%` }" />
    </ProgressRoot>
  </div>
</template>
