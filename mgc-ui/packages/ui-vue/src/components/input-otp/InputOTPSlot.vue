<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useOtpSlots } from "./context"

/* Ячейка кода. Декоративная: значение читает скринридер у самого поля. */
const props = defineProps<{ index: number; class?: HTMLAttributes["class"] }>()
const slots = useOtpSlots()
const slot = computed(() => slots.value[props.index])
</script>

<template>
  <div
    data-slot="input-otp-slot"
    aria-hidden="true"
    :data-active="slot?.active"
    :class="
      cn(
        'relative flex size-8 items-center justify-center border-y border-r border-input text-sm transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-warning data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-warning data-[active=true]:aria-invalid:ring-warning/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-warning/40',
        props.class
      )
    "
  >
    {{ slot?.char }}
    <div v-if="slot?.caret" class="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div class="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
    </div>
  </div>
</template>
