<script setup lang="ts">
import { select as selectClasses } from "@kit/recipes/select"
import { ChevronDownIcon } from "@lucide/vue"
import { SelectIcon, SelectTrigger } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Классы — как у SelectTrigger в React-ките. Плейсхолдер у Reka — data-placeholder. */
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; size?: "sm" | "default" }>(), { size: "default" })
</script>

<template>
  <SelectTrigger
    data-slot="select-trigger"
    :data-size="props.size"
    :class="
      cn(
        selectClasses.trigger,
        props.class
      )
    "
  >
    <slot />
    <SelectIcon as-child>
      <ChevronDownIcon class="pointer-events-none size-4 text-muted-foreground" />
    </SelectIcon>
  </SelectTrigger>
</template>
