<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue"
import { ComboboxTrigger } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Кнопка открытия списка. MGC: подпись «Показать варианты». */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <ComboboxTrigger
    :aria-label="$slots.default ? undefined : 'Показать варианты'"
    v-bind="$attrs"
    data-slot="combobox-trigger"
    :class="
      cn(
        'flex shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50',
        $slots.default ? 'gap-1.5 px-2 py-1 text-sm text-foreground' : 'size-6',
        props.class
      )
    "
  >
    <slot />
    <ChevronDownIcon class="pointer-events-none size-4 text-muted-foreground" />
  </ComboboxTrigger>
</template>
