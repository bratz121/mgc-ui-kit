<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Пары «подпись — значение». Число колонок зависит от ширины блока, а не экрана. Внутри — DescriptionItem. */
const props = withDefaults(defineProps<{ /** Наибольшее число колонок; в узком блоке — одна. */ columns?: 1 | 2 | 3; class?: HTMLAttributes["class"] }>(), {
  columns: 2,
})
</script>

<template>
  <div data-slot="description-list" class="@container w-full min-w-0">
    <dl :class="cn('grid gap-x-6 gap-y-4', props.columns >= 2 && '@md:grid-cols-2', props.columns === 3 && '@3xl:grid-cols-3', props.class)"><slot /></dl>
  </div>
</template>
