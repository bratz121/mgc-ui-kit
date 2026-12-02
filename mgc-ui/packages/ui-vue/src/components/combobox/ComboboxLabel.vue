<script setup lang="ts">
import { ComboboxLabel } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <ComboboxLabel data-slot="combobox-label" :class="cn('px-2 py-1.5 text-xs text-muted-foreground', props.class)"><slot /></ComboboxLabel>
</template>
