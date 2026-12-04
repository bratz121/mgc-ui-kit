<script setup lang="ts">
import { inspectionOperations } from "@kit/recipes/inspection-operations"
import { computed } from "vue"

/* Сравнение «до / после» с разделителем — как ComparisonSlider в React-ките. Картинки — слоты #before и #after, v-model — положение 0–100. */
const props = withDefaults(defineProps<{ beforeLabel?: string; afterLabel?: string; label?: string }>(), { beforeLabel: "До", afterLabel: "После", label: "Положение разделителя" })
const model = defineModel<number>({ default: 50 })
const ratio = computed(() => Math.max(0, Math.min(100, Number.isFinite(model.value) ? model.value : 50)))
</script>

<template>
  <div data-slot="comparison-slider" class="grid min-w-0 gap-2">
    <div :class="inspectionOperations.comparisonSlider">
      <div inert aria-hidden="true" class="absolute inset-0"><slot name="before" /></div>
      <div inert aria-hidden="true" class="absolute inset-0" :style="{ clipPath: `inset(0 0 0 ${ratio}%)` }"><slot name="after" /></div>
      <span aria-hidden="true" class="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-foreground" :style="{ left: `${ratio}%` }" />
    </div>
    <div class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
      <span class="text-sm text-muted-foreground">{{ props.beforeLabel }}</span>
      <input
        type="range"
        :min="0"
        :max="100"
        :value="ratio"
        :aria-label="props.label"
        :aria-valuetext="`${props.beforeLabel} ${ratio}%, ${props.afterLabel} ${100 - ratio}%`"
        class="h-8 w-full accent-primary"
        @input="model = ($event.currentTarget as HTMLInputElement).valueAsNumber"
      />
      <span class="text-sm text-muted-foreground">{{ props.afterLabel }}</span>
    </div>
  </div>
</template>
