<script setup lang="ts">
import { GripVerticalIcon } from "@lucide/vue"
import { computed, inject, type ComponentPublicInstance, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { DRAG_ITEM_KEY } from "./context"

/*
 * Ручка перетаскивания. Ставится в любом месте элемента списка, виджета или карточки —
 * сама находит его и берёт название. Если перетаскивание выключено (доска не в режиме настройки), ручки нет.
 */
const props = defineProps<{ label?: string; class?: HTMLAttributes["class"] }>()
const item = inject(DRAG_ITEM_KEY, null)
const name = computed(() => props.label ?? item?.label.value ?? "")
const setHandle = (el: Element | ComponentPublicInstance | null) => {
  if (item) item.handle.value = (el as HTMLElement | null) ?? undefined
}
</script>

<template>
  <button
    v-if="!item || item.enabled.value"
    :ref="setHandle"
    type="button"
    data-slot="drag-handle"
    aria-roledescription="перетаскиваемый элемент"
    :aria-label="`Переместить: ${name}`"
    :class="
      cn(
        'flex size-8 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing pointer-coarse:size-11',
        props.class
      )
    "
  >
    <GripVerticalIcon class="size-4" />
  </button>
</template>
