<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed, useId } from "vue"

import NumberInput from "@/mgc/extra/NumberInput.vue"
import type { NumericRange } from "./types"

/* Диапазон «от — до» — как RangeFields в React-ките. v-model — { min, max }; начало больше конца — предупреждение. */
const props = defineProps<{ label: string; unit?: string; precision?: number; disabled?: boolean }>()
const model = defineModel<NumericRange>({ default: () => ({ min: null, max: null }) })
const id = useId()
const reversed = computed(() => model.value.min !== null && model.value.max !== null && model.value.min > model.value.max)
</script>

<template>
  <fieldset data-slot="range-fields" :class="layout.twoColumns">
    <legend class="mb-2 text-sm font-medium">{{ props.label }}</legend>
    <div v-for="edge in (['min', 'max'] as const)" :key="edge" class="grid min-w-0 gap-1">
      <label :for="`${id}-${edge}`" class="text-xs text-muted-foreground">{{ edge === "min" ? "От" : "До" }}</label>
      <NumberInput
        :id="`${id}-${edge}`"
        :aria-label="`${props.label}, ${edge === 'min' ? 'от' : 'до'}`"
        :aria-invalid="reversed || undefined"
        :aria-describedby="reversed ? id : undefined"
        :disabled="props.disabled"
        :model-value="model[edge]"
        :unit="props.unit"
        :precision="props.precision"
        @update:model-value="model = { ...model, [edge]: $event ?? null }"
      />
    </div>
    <p v-if="reversed" :id="id" role="status" class="text-sm text-warning sm:col-span-2">Начало диапазона больше конца.</p>
  </fieldset>
</template>
