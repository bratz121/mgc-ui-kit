<script setup lang="ts">
import { Toggle } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { toggleVariants, type ToggleVariants } from "./variants"

/* Кнопка-переключатель (v-model: boolean). Иконка без текста — aria-label. */
const props = defineProps<{ class?: HTMLAttributes["class"]; variant?: ToggleVariants["variant"]; size?: ToggleVariants["size"]; disabled?: boolean }>()
const model = defineModel<boolean>()
</script>

<template>
  <Toggle v-model="model" data-slot="toggle" :disabled="props.disabled" :class="cn(toggleVariants({ variant: props.variant, size: props.size }), props.class)">
    <slot />
  </Toggle>
</template>
