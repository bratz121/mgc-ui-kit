<script setup lang="ts">
import { TooltipProvider } from "reka-ui"
import { computed, onBeforeUnmount, onMounted, provide, ref, type HTMLAttributes } from "vue"

import { useIsMobile } from "@/lib/use-mobile"
import { cn } from "@/lib/utils"
import { SIDEBAR_KEY } from "./context"

/*
 * Корень каркаса: состояние меню, Ctrl+B, подсказки.
 * MGC: постоянное меню — только с 1024px; уже — выезжающая панель.
 * MGC: ширина меню платформы — 22.5rem (360px), как в SideBar.vue.
 * MGC: рельс 5rem — плитка и подпись модуля под ней (на сенсорных экранах подсказок нет).
 */
const props = withDefaults(defineProps<{ defaultOpen?: boolean; width?: string; class?: HTMLAttributes["class"] }>(), {
  defaultOpen: true,
  width: "22.5rem",
})
const openModel = defineModel<boolean | undefined>("open", { default: undefined })

const isMobile = useIsMobile(1024)
const inner = ref(props.defaultOpen)
const open = computed(() => openModel.value ?? inner.value)
const openMobile = ref(false)

const setOpen = (v: boolean) => {
  inner.value = v
  openModel.value = v
  document.cookie = `sidebar_state=${v}; path=/; max-age=${60 * 60 * 24 * 7}`
}
const setOpenMobile = (v: boolean) => (openMobile.value = v)
const toggleSidebar = () => (isMobile.value ? setOpenMobile(!openMobile.value) : setOpen(!open.value))
const state = computed(() => (open.value ? "expanded" : "collapsed"))

const onKey = (e: KeyboardEvent) => {
  if (e.key === "b" && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    toggleSidebar()
  }
}
onMounted(() => window.addEventListener("keydown", onKey))
onBeforeUnmount(() => window.removeEventListener("keydown", onKey))

provide(SIDEBAR_KEY, { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar })
</script>

<template>
  <TooltipProvider :delay-duration="300">
    <div
      data-slot="sidebar-wrapper"
      :style="{ '--sidebar-width': props.width, '--sidebar-width-icon': '5rem' }"
      :class="cn('group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar', props.class)"
    >
      <slot />
    </div>
  </TooltipProvider>
</template>
