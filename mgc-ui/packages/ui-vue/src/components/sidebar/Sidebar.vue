<script setup lang="ts">
import { DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from "reka-ui"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useSidebar } from "./context"

/*
 * Боковая панель — как Sidebar в React-ките: sidebar / floating / inset, сворачивается
 * целиком (offcanvas), в рельс (icon) или не сворачивается (none).
 * Уже 1024px — выезжающая панель поверх страницы.
 * MGC: class применяется и в мобильной панели — чтобы тема меню (графит) совпадала.
 * MGC: спрятанное меню (offcanvas) недоступно с клавиатуры (inert) — фокус не уходит за край экрана.
 * MGC: отступ под меню — без transition: иначе каждый кадр анимации заново раскладывает всю страницу.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    /** Название выезжающей панели для скринридера. */
    label?: string
    side?: "left" | "right"
    variant?: "sidebar" | "floating" | "inset"
    collapsible?: "offcanvas" | "icon" | "none"
  }>(),
  { label: "Боковое меню", side: "left", variant: "sidebar", collapsible: "offcanvas" }
)
const { isMobile, state, openMobile, setOpenMobile } = useSidebar()
const padded = computed(() => props.variant === "floating" || props.variant === "inset")
</script>

<template>
  <div
    v-if="props.collapsible === 'none'"
    v-bind="$attrs"
    data-slot="sidebar"
    :class="cn('flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground', props.class)"
  >
    <slot />
  </div>

  <DialogRoot v-else-if="isMobile" :open="openMobile" @update:open="setOpenMobile">
    <DialogPortal>
      <DialogOverlay
        class="fixed inset-0 z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
      />
      <DialogContent
        v-bind="$attrs"
        data-sidebar="sidebar"
        data-slot="sidebar"
        data-mobile="true"
        :data-side="props.side"
        :style="{ '--sidebar-width': '18rem' }"
        :class="
          cn(
            'fixed inset-y-0 z-50 flex h-full w-(--sidebar-width) flex-col bg-sidebar p-0 text-sidebar-foreground shadow-lg outline-none duration-200 data-[side=left]:left-0 data-[side=right]:right-0 data-[state=open]:animate-in data-[state=closed]:animate-out data-[side=left]:slide-in-from-left data-[side=left]:slide-out-to-left data-[side=right]:slide-in-from-right data-[side=right]:slide-out-to-right',
            props.class
          )
        "
      >
        <DialogTitle class="sr-only">{{ props.label }}</DialogTitle>
        <DialogDescription class="sr-only">Модули площадки и разделы приложения</DialogDescription>
        <slot />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>

  <div
    v-else
    class="group peer hidden text-sidebar-foreground lg:block"
    :data-state="state"
    :data-collapsible="state === 'collapsed' ? props.collapsible : ''"
    :data-variant="props.variant"
    :data-side="props.side"
    data-slot="sidebar"
  >
    <div
      data-slot="sidebar-gap"
      :class="
        cn(
          'relative w-(--sidebar-width) bg-transparent group-data-[collapsible=offcanvas]:w-0 group-data-[side=right]:rotate-180',
          padded ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]' : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)'
        )
      "
    />
    <div
      v-bind="$attrs"
      data-slot="sidebar-container"
      :data-side="props.side"
      :inert="(state === 'collapsed' && props.collapsible === 'offcanvas') || undefined"
      :class="
        cn(
          'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-out data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] lg:flex',
          padded
            ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l',
          props.class
        )
      "
    >
      <div
        data-sidebar="sidebar"
        data-slot="sidebar-inner"
        class="flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-xl group-data-[variant=floating]:shadow-lg group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
