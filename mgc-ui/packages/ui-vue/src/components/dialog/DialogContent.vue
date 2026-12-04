<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import { DialogClose, DialogContent, DialogOverlay, DialogPortal } from "reka-ui"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"

/* Классы — как у DialogContent в React-ките. Крестик закрытия подписан по-русски. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; showCloseButton?: boolean }>(), { showCloseButton: true })
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      data-slot="dialog-overlay"
      class="fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
    />
    <DialogContent
      v-bind="$attrs"
      data-slot="dialog-content"
      :class="
        cn(
          'fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground border border-border shadow-2xl duration-100 outline-none sm:max-w-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          props.class
        )
      "
    >
      <slot />
      <DialogClose v-if="props.showCloseButton" as-child>
        <Button variant="ghost" size="icon-sm" class="absolute top-2 right-2" data-slot="dialog-close">
          <XIcon />
          <span class="sr-only">Закрыть</span>
        </Button>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
