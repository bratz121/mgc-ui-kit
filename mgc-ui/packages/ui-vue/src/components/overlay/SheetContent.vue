<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import { DialogClose, DialogContent, DialogOverlay, DialogPortal } from "reka-ui"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"

/*
 * Выезжающая панель (фильтры, карточка записи). Классы — как у SheetContent в React-ките;
 * MGC (Reka): появление — animate-in/slide-in (в Base UI — data-starting-style / data-ending-style).
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; side?: "top" | "right" | "bottom" | "left"; showCloseButton?: boolean }>(), {
  side: "right",
  showCloseButton: true,
})
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      data-slot="sheet-overlay"
      class="fixed inset-0 z-50 bg-black/10 duration-150 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
    />
    <DialogContent
      v-bind="$attrs"
      data-slot="sheet-content"
      :data-side="props.side"
      :class="
        cn(
          'fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg outline-none duration-200 ease-in-out data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:slide-in-from-bottom-10 data-[side=bottom]:slide-out-to-bottom-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:slide-in-from-left-10 data-[side=left]:slide-out-to-left-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:slide-in-from-right-10 data-[side=right]:slide-out-to-right-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:slide-in-from-top-10 data-[side=top]:slide-out-to-top-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm',
          props.class
        )
      "
    >
      <slot />
      <DialogClose v-if="props.showCloseButton" as-child>
        <Button variant="ghost" size="icon-sm" class="absolute top-3 right-3" data-slot="sheet-close">
          <XIcon />
          <span class="sr-only">Закрыть</span>
        </Button>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
