<script setup lang="ts">
import { select as selectClasses } from "@kit/recipes/select"
import { combobox } from "@kit/recipes/combobox"
import { CheckIcon } from "@lucide/vue"
import { SelectItem, SelectItemIndicator, SelectItemText } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Подсветка пункта у Reka — data-highlighted (в Base UI — :focus). */
const props = defineProps<{ value: string | number; disabled?: boolean; textValue?: string; class?: HTMLAttributes["class"] }>()
</script>

<template>
  <SelectItem
    data-slot="select-item"
    :value="props.value"
    :disabled="props.disabled"
    :text-value="props.textValue"
    :class="
      cn(
        'relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4',
        props.class
      )
    "
  >
    <SelectItemText :class="selectClasses.item">
      <slot />
    </SelectItemText>
    <span :class="combobox.item">
      <SelectItemIndicator>
        <CheckIcon class="pointer-events-none" />
      </SelectItemIndicator>
    </span>
  </SelectItem>
</template>
