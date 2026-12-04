<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed } from "vue"

import NumberInput from "@/mgc/extra/NumberInput.vue"

/* Длительность «часы + минуты» — как DurationInput в React-ките. v-model — минуты или null. */
const props = defineProps<{ label: string; disabled?: boolean }>()
const model = defineModel<number | null>({ default: null })
const hours = computed(() => (model.value === null ? null : Math.floor(Math.max(0, model.value) / 60)))
const minutes = computed(() => (model.value === null ? null : Math.max(0, model.value) % 60))
function update(h: number | null, m: number | null) {
  model.value = h === null && m === null ? null : Math.max(0, h ?? 0) * 60 + Math.max(0, m ?? 0)
}
</script>

<template>
  <fieldset data-slot="duration-input" :class="layout.twoColumns">
    <legend class="mb-2 text-sm font-medium">{{ props.label }}</legend>
    <NumberInput :aria-label="`${props.label}, часы`" :model-value="hours" :min="0" unit="ч" :disabled="props.disabled" @update:model-value="update($event ?? null, minutes)" />
    <NumberInput :aria-label="`${props.label}, минуты`" :model-value="minutes" :min="0" unit="мин" :disabled="props.disabled" @update:model-value="update(hours, $event ?? null)" />
  </fieldset>
</template>
