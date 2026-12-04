<script setup lang="ts">
import { ComboboxInput } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCombobox } from "./context"

/* Ввод внутри поля с чипами. Backspace в пустом поле удаляет последнее значение. */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { term, open, selected, remove } = useCombobox()
function onBackspace() {
  const last = selected.value[selected.value.length - 1]
  if (!term.value && last !== undefined) remove(last)
}
</script>

<template>
  <ComboboxInput
    v-bind="$attrs"
    v-model="term"
    data-slot="combobox-chip-input"
    :class="cn('min-w-16 flex-1 bg-transparent outline-none placeholder:text-muted-foreground', props.class)"
    @focus="open = true"
    @keydown.backspace="onBackspace"
  />
</template>
