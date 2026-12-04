<script setup lang="ts">
import { inputOtp } from "@kit/recipes/input-otp"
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
        inputOtp.slot,
        props.class
      )
    "
  >
    {{ slot?.char }}
    <div v-if="slot?.caret" :class="inputOtp.caretBox">
      <div :class="inputOtp.caret" />
    </div>
  </div>
</template>
