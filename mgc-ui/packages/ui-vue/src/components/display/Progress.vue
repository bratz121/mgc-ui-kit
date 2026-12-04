<script setup lang="ts">
import { ProgressRoot } from "reka-ui"
import { computed, provide, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { PROGRESS_KEY } from "./progress-context"
import ProgressIndicator from "./ProgressIndicator.vue"
import ProgressLabel from "./ProgressLabel.vue"
import ProgressTrack from "./ProgressTrack.vue"
import ProgressValue from "./ProgressValue.vue"

/*
 * Прогресс. value — 0…max. Подпись и процент: пропсы label и show-value
 * или части внутри — <ProgressLabel>, <ProgressValue> (как в React-ките). Полоса ставится сама.
 * MGC: у индикатора всегда есть доступное имя — без подписи берётся «Прогресс».
 */
const props = withDefaults(
  defineProps<{ value?: number | null; max?: number; label?: string; showValue?: boolean; ariaLabel?: string; class?: HTMLAttributes["class"] }>(),
  { value: 0, max: 100, label: undefined, ariaLabel: undefined }
)
const pct = computed(() => Math.round(((props.value ?? 0) / props.max) * 100))
const labelId = ref<string>()
provide(PROGRESS_KEY, { pct, labelId })
</script>

<template>
  <ProgressRoot
    :model-value="props.value"
    :max="props.max"
    :aria-label="props.ariaLabel ?? (labelId ? undefined : 'Прогресс')"
    :aria-labelledby="props.ariaLabel ? undefined : labelId"
    data-slot="progress"
    :class="cn('flex flex-wrap gap-3', props.class)"
  >
    <ProgressLabel v-if="props.label">{{ props.label }}</ProgressLabel>
    <ProgressValue v-if="props.showValue" />
    <slot />
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </ProgressRoot>
</template>
