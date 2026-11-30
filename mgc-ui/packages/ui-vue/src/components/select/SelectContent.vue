<script setup lang="ts">
import { ChevronDownIcon, ChevronUpIcon } from "@lucide/vue"
import { SelectContent, SelectPortal, SelectScrollDownButton, SelectScrollUpButton, SelectViewport } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    position?: "popper" | "item-aligned"
    side?: "top" | "right" | "bottom" | "left"
    sideOffset?: number
    align?: "start" | "center" | "end"
  }>(),
  { position: "popper", side: "bottom", sideOffset: 4, align: "start" }
)
</script>

<template>
  <SelectPortal>
    <SelectContent
      v-bind="$attrs"
      data-slot="select-content"
      :position="props.position"
      :side="props.side"
      :side-offset="props.sideOffset"
      :align="props.align"
      :class="
        cn(
          'relative isolate z-50 max-h-(--reka-select-content-available-height) min-w-36 origin-(--reka-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-lg border border-border duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          props.position === 'popper' && 'w-full min-w-(--reka-select-trigger-width)',
          props.class
        )
      "
    >
      <SelectScrollUpButton class="top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4">
        <ChevronUpIcon />
      </SelectScrollUpButton>
      <SelectViewport :class="cn(props.position === 'popper' && 'w-full min-w-(--reka-select-trigger-width)')">
        <slot />
      </SelectViewport>
      <SelectScrollDownButton class="bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4">
        <ChevronDownIcon />
      </SelectScrollDownButton>
    </SelectContent>
  </SelectPortal>
</template>
