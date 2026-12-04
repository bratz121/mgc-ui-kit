<script setup lang="ts">
import { combobox as comboboxClasses } from "@kit/recipes/combobox"
import { CheckIcon } from "@lucide/vue"
import { ComboboxItem, ComboboxItemIndicator } from "reka-ui"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCombobox } from "./context"

/* Вариант. Поиск идёт по text-value (иначе — по подписи из items или по value); не подошёл — скрыт. */
const props = defineProps<{ value: string; textValue?: string; disabled?: boolean; class?: HTMLAttributes["class"] }>()
const { labelOf, matches } = useCombobox()
const text = computed(() => props.textValue ?? labelOf(props.value))
</script>

<template>
  <ComboboxItem
    v-if="matches(text)"
    :value="props.value"
    :text-value="text"
    :disabled="props.disabled"
    data-slot="combobox-item"
    :class="
      cn(
        'relative flex w-full cursor-default items-center gap-2 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4',
        props.class
      )
    "
  >
    <slot>{{ text }}</slot>
    <ComboboxItemIndicator :class="comboboxClasses.item">
      <CheckIcon class="pointer-events-none" />
    </ComboboxItemIndicator>
  </ComboboxItem>
</template>
