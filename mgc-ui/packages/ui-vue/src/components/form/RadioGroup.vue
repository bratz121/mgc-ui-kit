<script setup lang="ts">
import { RadioGroupRoot } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Группа радиокнопок (v-model). Подпись группы — aria-label или aria-labelledby. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const model = defineModel<string>()
</script>

<template>
  <RadioGroupRoot v-model="model" data-slot="radio-group" :class="cn('grid w-full gap-2', props.class)">
    <slot />
  </RadioGroupRoot>
</template>
