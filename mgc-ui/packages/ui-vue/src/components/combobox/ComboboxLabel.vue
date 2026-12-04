<script setup lang="ts">
import { combobox as comboboxClasses } from "@kit/recipes/combobox"
import { ComboboxLabel } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <ComboboxLabel data-slot="combobox-label" :class="cn(comboboxClasses.label, props.class)"><slot /></ComboboxLabel>
</template>
