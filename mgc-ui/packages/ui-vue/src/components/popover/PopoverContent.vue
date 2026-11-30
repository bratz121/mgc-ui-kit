<script setup lang="ts">
import { PopoverContent, PopoverPortal } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ class?: HTMLAttributes["class"]; side?: "top" | "right" | "bottom" | "left"; sideOffset?: number; align?: "start" | "center" | "end" }>(),
  { side: "bottom", sideOffset: 4, align: "center" }
)
</script>

<template>
  <PopoverPortal>
    <PopoverContent
      v-bind="$attrs"
      data-slot="popover-content"
      :side="props.side"
      :side-offset="props.sideOffset"
      :align="props.align"
      :class="
        cn(
          'z-50 flex w-72 origin-(--reka-popover-content-transform-origin) flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-lg border border-border outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          props.class
        )
      "
    >
      <slot />
    </PopoverContent>
  </PopoverPortal>
</template>
