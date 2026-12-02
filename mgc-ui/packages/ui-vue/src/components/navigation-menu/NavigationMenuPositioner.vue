<script setup lang="ts">
import { NavigationMenuViewport } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Место для раскрытой панели. NavigationMenu ставит его сам; отдельно нужен редко. */
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; align?: "start" | "center" | "end" }>(), { align: "start" })
</script>

<template>
  <div
    :class="
      cn(
        'absolute top-full isolate z-50 flex pt-2',
        props.align === 'start' && 'left-0',
        props.align === 'center' && 'left-1/2 -translate-x-1/2',
        props.align === 'end' && 'right-0',
        props.class
      )
    "
  >
    <NavigationMenuViewport
      data-slot="navigation-menu-viewport"
      class="relative h-(--reka-navigation-menu-viewport-height) w-(--reka-navigation-menu-viewport-width) max-w-[calc(100vw-2rem)] origin-top overflow-hidden rounded-lg bg-popover text-popover-foreground shadow border border-border transition-[width,height] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-open:animate-in data-open:zoom-in-90 data-open:fade-in-0 data-closed:animate-out data-closed:zoom-out-90 data-closed:fade-out-0"
    />
  </div>
</template>
