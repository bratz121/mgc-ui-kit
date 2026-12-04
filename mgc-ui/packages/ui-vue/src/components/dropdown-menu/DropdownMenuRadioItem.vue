<script setup lang="ts">
import { dropdownMenu } from "@kit/recipes/dropdown-menu"
import { CheckIcon } from "@lucide/vue"
import { DropdownMenuItemIndicator, DropdownMenuRadioItem } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ value: string; disabled?: boolean; class?: HTMLAttributes["class"]; inset?: boolean }>()
</script>

<template>
  <DropdownMenuRadioItem
    data-slot="dropdown-menu-radio-item"
    :value="props.value"
    :disabled="props.disabled"
    :data-inset="props.inset ? '' : undefined"
    :class="
      cn(
        'relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4',
        props.class
      )
    "
  >
    <span :class="dropdownMenu.itemIndicator" data-slot="dropdown-menu-radio-item-indicator">
      <DropdownMenuItemIndicator>
        <CheckIcon />
      </DropdownMenuItemIndicator>
    </span>
    <slot />
  </DropdownMenuRadioItem>
</template>
