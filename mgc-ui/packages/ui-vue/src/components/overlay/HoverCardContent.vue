<script setup lang="ts">
import { HoverCardContent, HoverCardPortal } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ class?: HTMLAttributes["class"]; side?: "top" | "right" | "bottom" | "left"; sideOffset?: number; align?: "start" | "center" | "end" }>(),
  { side: "bottom", sideOffset: 4, align: "center" }
)
</script>

<template>
  <HoverCardPortal>
    <HoverCardContent
      v-bind="$attrs"
      data-slot="hover-card-content"
      :side="props.side"
      :side-offset="props.sideOffset"
      :align="props.align"
      :class="
        cn(
          'z-50 w-64 origin-(--reka-hover-card-content-transform-origin) rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-lg border border-border outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          props.class
        )
      "
    >
      <slot />
    </HoverCardContent>
  </HoverCardPortal>
</template>
