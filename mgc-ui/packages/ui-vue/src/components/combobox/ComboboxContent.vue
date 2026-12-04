<script setup lang="ts">
import { ComboboxContent, ComboboxPortal } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ class?: HTMLAttributes["class"]; side?: "top" | "right" | "bottom" | "left"; sideOffset?: number; align?: "start" | "center" | "end" }>(),
  { side: "bottom", sideOffset: 6, align: "start" }
)
</script>

<template>
  <ComboboxPortal>
    <ComboboxContent
      v-bind="$attrs"
      data-slot="combobox-content"
      position="popper"
      :side="props.side"
      :side-offset="props.sideOffset"
      :align="props.align"
      :class="
        cn(
          'group/combobox-content relative z-50 max-h-(--reka-combobox-content-available-height) w-(--reka-combobox-trigger-width) min-w-48 origin-(--reka-combobox-content-transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-lg border border-border duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          props.class
        )
      "
    >
      <slot />
    </ComboboxContent>
  </ComboboxPortal>
</template>
