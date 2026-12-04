<script setup lang="ts">
import { CollisionPriority } from "@dnd-kit/abstract"
import { useDroppable } from "@dnd-kit/vue"
import { ref } from "vue"

import { cn } from "@/lib/utils"
import type { KanbanColumn } from "./types"

/* Колонка канбана: принимает карточки, даже когда пустая. */
const props = defineProps<{ column: KanbanColumn; count: number }>()
const element = ref<HTMLElement>()
const { isDropTarget } = useDroppable({
  id: () => props.column.id,
  type: "column",
  accept: "card",
  collisionPriority: CollisionPriority.Low,
  element,
})
</script>

<template>
  <section
    :aria-label="props.column.title"
    :class="cn('flex w-[85vw] max-w-80 shrink-0 snap-start flex-col rounded-xl bg-muted/60 transition-colors sm:w-72', isDropTarget && 'bg-muted')"
  >
    <header class="flex items-center gap-2 px-3 pt-3 pb-2">
      <span v-if="props.column.accent" class="size-2 rounded-full" :style="{ background: props.column.accent }" />
      <h3 class="flex-1 text-sm font-medium">{{ props.column.title }}</h3>
      <span class="text-xs text-muted-foreground tabular-nums">{{ props.count }}</span>
    </header>
    <div ref="element" class="flex min-h-24 flex-1 flex-col gap-2 px-2 pb-2">
      <slot />
      <div
        v-if="props.count === 0"
        class="flex flex-1 items-center justify-center rounded-lg border border-dashed p-4 text-center text-xs text-muted-foreground"
      >
        Перетащите сюда
      </div>
    </div>
  </section>
</template>
