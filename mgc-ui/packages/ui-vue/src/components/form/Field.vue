<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { fieldVariants, type FieldVariants } from "./variants"

/*
 * Поле формы: подпись + контрол + описание/ошибка.
 * Ошибка: <Field :data-invalid="true"> + aria-invalid на контроле + <FieldError>.
 */
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; orientation?: FieldVariants["orientation"] }>(), {
  orientation: "vertical",
})
</script>

<template>
  <div role="group" data-slot="field" :data-orientation="props.orientation" :class="cn(fieldVariants({ orientation: props.orientation }), props.class)">
    <slot />
  </div>
</template>
