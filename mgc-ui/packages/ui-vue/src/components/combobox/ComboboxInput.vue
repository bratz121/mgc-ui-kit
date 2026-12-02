<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import { ComboboxAnchor, ComboboxInput } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import ComboboxTrigger from "./ComboboxTrigger.vue"
import { useCombobox } from "./context"

/* Поле одиночного выбора: ввод, «Очистить» (show-clear) и кнопка списка (show-trigger). */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; showTrigger?: boolean; showClear?: boolean }>(), {
  showTrigger: true,
  showClear: false,
})
const { term, open, selected, labelOf, clear } = useCombobox()
</script>

<template>
  <ComboboxAnchor
    data-slot="input-group"
    :class="
      cn(
        'group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input shadow-2xs transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-disabled:opacity-50 has-aria-invalid:border-warning has-aria-invalid:ring-3 has-aria-invalid:ring-warning/20 dark:bg-input/30',
        props.class
      )
    "
  >
    <ComboboxInput
      v-bind="$attrs"
      v-model="term"
      data-slot="input-group-control"
      :display-value="(v: unknown) => (v ? labelOf(String(v)) : '')"
      class="h-full min-w-0 flex-1 bg-transparent px-2.5 text-base outline-none placeholder:text-muted-foreground md:text-sm"
      @focus="open = true"
    />
    <button
      v-if="props.showClear && selected.length"
      type="button"
      data-slot="combobox-clear"
      aria-label="Очистить"
      class="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
      @click="(clear(), (term = ''))"
    >
      <XIcon class="pointer-events-none size-3.5" />
    </button>
    <ComboboxTrigger v-if="props.showTrigger" class="mr-1" />
    <slot />
  </ComboboxAnchor>
</template>
