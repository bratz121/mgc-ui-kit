<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCombobox } from "./context"

/* Выбранное значение. MGC: кнопка удаления называет его — «Удалить: Цех 1». */
const props = withDefaults(defineProps<{ value: string; showRemove?: boolean; class?: HTMLAttributes["class"] }>(), { showRemove: true })
const { labelOf, remove, disabled } = useCombobox()
</script>

<template>
  <span
    data-slot="combobox-chip"
    :class="
      cn(
        'flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground has-data-[slot=combobox-chip-remove]:pr-0',
        props.class
      )
    "
  >
    <slot>{{ labelOf(props.value) }}</slot>
    <button
      v-if="props.showRemove"
      type="button"
      data-slot="combobox-chip-remove"
      :aria-label="`Удалить: ${labelOf(props.value)}`"
      :disabled="disabled"
      class="-ml-0.5 flex size-5 items-center justify-center rounded-sm opacity-50 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50"
      @click.stop="remove(props.value)"
    >
      <XIcon class="pointer-events-none size-3" />
    </button>
  </span>
</template>
