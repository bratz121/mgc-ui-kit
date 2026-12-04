<script setup lang="ts">
import { ComboboxAnchor } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Поле множественного выбора: внутри — ComboboxChip и ComboboxChipsInput. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <ComboboxAnchor
    data-slot="combobox-chips"
    :class="
      cn(
        'flex min-h-8 w-full flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent bg-clip-padding px-2.5 py-1 text-sm shadow-2xs transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-warning has-aria-invalid:ring-3 has-aria-invalid:ring-warning/20 has-data-[slot=combobox-chip]:px-1 dark:bg-input/30 dark:has-aria-invalid:border-warning/50 dark:has-aria-invalid:ring-warning/40',
        props.class
      )
    "
  >
    <slot />
  </ComboboxAnchor>
</template>
