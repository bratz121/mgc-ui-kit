<script setup lang="ts">
import { DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useSidebar } from "./context"

/*
 * Боковая панель (слева, сворачивается целиком — offcanvas), как Sidebar в React-ките.
 * Уже 1024px — выезжающая панель поверх страницы.
 * MGC: class применяется и в мобильной панели — чтобы тема меню (графит) совпадала.
 * MGC: свёрнутое меню недоступно с клавиатуры (inert) — фокус не уходит за край экрана.
 */
const props = defineProps<{ class?: HTMLAttributes["class"]; label?: string }>()
const { isMobile, state, openMobile, setOpenMobile } = useSidebar()
</script>

<template>
  <DialogRoot v-if="isMobile" :open="openMobile" @update:open="setOpenMobile">
    <DialogPortal>
      <DialogOverlay
        class="fixed inset-0 z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
      />
      <DialogContent
        data-sidebar="sidebar"
        data-slot="sidebar"
        data-mobile="true"
        :style="{ '--sidebar-width': '18rem' }"
        :class="
          cn(
            'fixed inset-y-0 left-0 z-50 flex h-full w-(--sidebar-width) flex-col bg-sidebar p-0 text-sidebar-foreground shadow-lg outline-none duration-200 data-[state=open]:animate-in data-[state=open]:slide-in-from-left data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left',
            props.class
          )
        "
      >
        <DialogTitle class="sr-only">{{ props.label ?? "Боковое меню" }}</DialogTitle>
        <DialogDescription class="sr-only">Модули площадки и разделы приложения</DialogDescription>
        <slot />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>

  <div
    v-else
    class="group peer hidden text-sidebar-foreground lg:block"
    :data-state="state"
    :data-collapsible="state === 'collapsed' ? 'offcanvas' : ''"
    data-variant="sidebar"
    data-side="left"
    data-slot="sidebar"
  >
    <div data-slot="sidebar-gap" class="relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear group-data-[collapsible=offcanvas]:w-0" />
    <div
      data-slot="sidebar-container"
      data-side="left"
      :inert="state === 'collapsed' || undefined"
      :class="
        cn(
          'fixed inset-y-0 left-0 z-10 hidden h-svh w-(--sidebar-width) border-r transition-[left,width] duration-200 ease-linear group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] lg:flex',
          props.class
        )
      "
    >
      <div data-sidebar="sidebar" data-slot="sidebar-inner" class="flex size-full flex-col bg-sidebar">
        <slot />
      </div>
    </div>
  </div>
</template>
