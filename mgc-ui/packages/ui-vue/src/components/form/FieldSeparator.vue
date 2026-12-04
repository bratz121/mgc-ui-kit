<script setup lang="ts">
import { field as fieldClasses } from "@kit/recipes/field"
import type { HTMLAttributes } from "vue"

import { Separator } from "@/components/misc"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div data-slot="field-separator" :data-content="!!$slots.default" :class="cn(fieldClasses.separator, props.class)">
    <Separator class="absolute inset-0 top-1/2" />
    <span v-if="$slots.default" :class="fieldClasses.separatorContent" data-slot="field-separator-content">
      <slot />
    </span>
  </div>
</template>
