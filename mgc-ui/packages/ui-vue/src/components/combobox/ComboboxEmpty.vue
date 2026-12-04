<script setup lang="ts">
import { ComboboxEmpty } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <ComboboxEmpty data-slot="combobox-empty" :class="cn('flex w-full justify-center py-2 text-center text-sm text-muted-foreground', props.class)">
    <slot>Ничего не найдено</slot>
  </ComboboxEmpty>
</template>
