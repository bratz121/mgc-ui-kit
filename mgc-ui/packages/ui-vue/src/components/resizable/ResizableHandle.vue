<script setup lang="ts">
import { resizable as resizableClasses } from "@kit/recipes/resizable"
import { SplitterResizeHandle } from "reka-ui"
import { inject, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { RESIZABLE_KEY } from "./context"

/* Граница панелей: тянется мышью и пальцем, с клавиатуры — стрелками. with-handle — видимая ручка. */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ withHandle?: boolean; class?: HTMLAttributes["class"] }>()
const orientation = inject(RESIZABLE_KEY, ref("horizontal" as const))
</script>

<template>
  <SplitterResizeHandle
    aria-label="Изменить размер панелей"
    v-bind="$attrs"
    data-slot="resizable-handle"
    :class="
      cn(
        'relative flex items-center justify-center bg-border ring-offset-background after:absolute focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden',
        orientation === 'horizontal'
          ? 'w-px after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2'
          : 'h-px w-full after:inset-x-0 after:top-1/2 after:h-1 after:-translate-y-1/2',
        props.class
      )
    "
  >
    <div v-if="props.withHandle" :class="cn(resizableClasses.handle, orientation === 'vertical' && 'rotate-90')" />
  </SplitterResizeHandle>
</template>
