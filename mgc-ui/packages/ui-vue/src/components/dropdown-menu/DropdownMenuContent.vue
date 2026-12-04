<script setup lang="ts">
import { DropdownMenuContent, DropdownMenuPortal } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    side?: "top" | "right" | "bottom" | "left"
    sideOffset?: number
    align?: "start" | "center" | "end"
    alignOffset?: number
  }>(),
  { side: "bottom", sideOffset: 4, align: "start", alignOffset: 0 }
)
</script>

<template>
  <DropdownMenuPortal>
    <!-- MGC: ширина по содержимому, а не по кнопке-якорю — иначе меню у «⋯» сжимается и режет текст -->
    <DropdownMenuContent
      v-bind="$attrs"
      data-slot="dropdown-menu-content"
      :side="props.side"
      :side-offset="props.sideOffset"
      :align="props.align"
      :align-offset="props.alignOffset"
      :class="
        cn(
          'z-50 max-h-(--reka-dropdown-menu-content-available-height) w-max max-w-(--reka-dropdown-menu-content-available-width) min-w-(--reka-dropdown-menu-trigger-width) origin-(--reka-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-lg border border-border duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:overflow-hidden data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          props.class
        )
      "
    >
      <slot />
    </DropdownMenuContent>
  </DropdownMenuPortal>
</template>
