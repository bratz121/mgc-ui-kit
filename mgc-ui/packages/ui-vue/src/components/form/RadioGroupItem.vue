<script setup lang="ts">
import { radioGroup } from "@kit/recipes/radio-group"
import { RadioGroupIndicator, RadioGroupItem } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ value: string; disabled?: boolean; class?: HTMLAttributes["class"] }>()
</script>

<template>
  <RadioGroupItem
    data-slot="radio-group-item"
    :value="props.value"
    :disabled="props.disabled"
    :class="
      cn(
        radioGroup.item,
        props.class
      )
    "
  >
    <RadioGroupIndicator data-slot="radio-group-indicator" :class="radioGroup.indicator">
      <span :class="radioGroup.dot" />
    </RadioGroupIndicator>
  </RadioGroupItem>
</template>
