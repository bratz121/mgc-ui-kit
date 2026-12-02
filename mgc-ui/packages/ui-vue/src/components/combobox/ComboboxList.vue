<script setup lang="ts">
import { ComboboxViewport } from "reka-ui"
import { useSlots, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCombobox } from "./context"

/*
 * Список вариантов. С items у Combobox можно рисовать каждый: <ComboboxList v-slot="{ item }"> …
 * слот вызывается для каждого элемента items; без items — один раз.
 */
const props = defineProps<{ class?: HTMLAttributes["class"]; each?: boolean }>()
const slots = useSlots()
const { items } = useCombobox()
</script>

<template>
  <ComboboxViewport
    data-slot="combobox-list"
    :class="cn('no-scrollbar max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1', props.class)"
  >
    <template v-if="props.each">
      <component :is="() => slots.default?.({ item })" v-for="(item, i) in items" :key="i" />
    </template>
    <slot v-else />
  </ComboboxViewport>
</template>
