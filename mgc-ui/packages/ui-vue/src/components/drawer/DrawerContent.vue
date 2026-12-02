<script setup lang="ts">
import { DrawerContent, DrawerPortal, DrawerViewport } from "reka-ui"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useDrawer } from "./context"
import { DrawerOverlay, DrawerSwipeHandle } from "./parts"

/*
 * Содержимое панели. Классы — как у DrawerContent в React-ките.
 * MGC (Reka): появление и закрытие — animate-in / animate-out (в Base UI — data-starting-style / data-ending-style);
 * слой DrawerViewport остаётся в странице и после закрытия, поэтому клики он ловит только при открытой панели;
 * закрытие идёт от текущего положения, поэтому после свайпа панель не прыгает.
 */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const ctx = useDrawer()
const axis = computed(() => (ctx.value.swipeDirection === "down" || ctx.value.swipeDirection === "up" ? "y" : "x"))
const snap = computed(() => (ctx.value.hasSnapPoints ? "" : undefined))
</script>

<template>
  <DrawerPortal>
    <DrawerOverlay v-if="ctx.modal === true" :data-snap-points="snap" />
    <DrawerViewport
      data-slot="drawer-viewport"
      :data-modal="ctx.modal"
      class="pointer-events-none fixed inset-0 z-50 select-none data-open:data-[modal=true]:pointer-events-auto"
    >
      <DrawerContent
        v-bind="$attrs"
        data-slot="drawer-popup"
        :data-swipe-axis="axis"
        :data-snap-points="snap"
        :class="
          cn(
            'group/drawer-popup pointer-events-auto fixed z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)_scale(var(--stack-scale))] flex-col bg-popover text-sm text-popover-foreground transition-[transform,height,filter] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform outline-none select-none data-swiping:duration-0 data-[swipe-direction=down]:rounded-t-xl data-[swipe-direction=down]:border-t data-[swipe-direction=left]:rounded-r-xl data-[swipe-direction=left]:border-r data-[swipe-direction=right]:rounded-l-xl data-[swipe-direction=right]:border-l data-[swipe-direction=up]:rounded-b-xl data-[swipe-direction=up]:border-b',
            'data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95',
            'after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--color-popover)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full',
            '[--drawer-content-height:auto] data-[swipe-axis=x]:[--drawer-content-width:75%] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100dvh-6rem)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] data-[swipe-axis=x]:sm:[--drawer-content-width:24rem]',
            '[--bleed:3rem] [--stack-scale:calc(1-var(--nested-drawers,0)*0.05)]',
            'data-open:animate-in data-closed:animate-out data-[swipe-direction=down]:slide-in-from-bottom data-[swipe-direction=down]:slide-out-to-bottom data-[swipe-direction=left]:slide-in-from-left data-[swipe-direction=left]:slide-out-to-left data-[swipe-direction=right]:slide-in-from-right data-[swipe-direction=right]:slide-out-to-right data-[swipe-direction=up]:slide-in-from-top data-[swipe-direction=up]:slide-out-to-top',
            'data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row',
            'data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-axis=y]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px))]',
            'data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-axis=x]:[--translate-x:var(--drawer-swipe-movement-x,0px)]',
            props.class
          )
        "
      >
        <DrawerSwipeHandle v-if="ctx.showSwipeHandle" />
        <div
          data-slot="drawer-content"
          class="flex min-h-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-300 select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-swiping/drawer-popup:select-none"
        >
          <slot />
        </div>
      </DrawerContent>
    </DrawerViewport>
  </DrawerPortal>
</template>
