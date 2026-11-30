<script setup lang="ts">
import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon } from "@lucide/vue"
import { onBeforeUnmount, onMounted, ref } from "vue"
import { Toaster as Sonner } from "vue-sonner"
import "vue-sonner/style.css"

/*
 * Уведомления (vue-sonner). Поставьте <Toaster /> один раз в корне, вызывайте toast("…"), toast.success("…").
 * MGC: тема берётся с класса .dark на <html> — ThemeProvider не нужен.
 * MGC: статусные тосты окрашены токенами кита (мягкая подложка + цветной текст и рамка).
 */
const theme = ref<"light" | "dark">("light")
let mo: MutationObserver | undefined
onMounted(() => {
  const sync = () => (theme.value = document.documentElement.classList.contains("dark") ? "dark" : "light")
  sync()
  mo = new MutationObserver(sync)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
})
onBeforeUnmount(() => mo?.disconnect())

const style = {
  "--normal-bg": "var(--popover)",
  "--normal-text": "var(--popover-foreground)",
  "--normal-border": "var(--border)",
  "--success-bg": "var(--success-soft)",
  "--success-text": "var(--success)",
  "--success-border": "color-mix(in oklch, var(--success) 30%, transparent)",
  "--error-bg": "var(--destructive-soft)",
  "--error-text": "var(--destructive)",
  "--error-border": "color-mix(in oklch, var(--destructive) 30%, transparent)",
  "--warning-bg": "var(--warning-soft)",
  "--warning-text": "var(--warning)",
  "--warning-border": "color-mix(in oklch, var(--warning) 30%, transparent)",
  "--info-bg": "var(--info-soft)",
  "--info-text": "var(--info)",
  "--info-border": "color-mix(in oklch, var(--info) 30%, transparent)",
  "--border-radius": "var(--radius)",
}
</script>

<template>
  <Sonner class="toaster group" :theme="theme" rich-colors :style="style" container-aria-label="Уведомления" close-button-aria-label="Закрыть уведомление">
    <template #success-icon><CircleCheckIcon class="size-4" /></template>
    <template #info-icon><InfoIcon class="size-4" /></template>
    <template #warning-icon><TriangleAlertIcon class="size-4" /></template>
    <template #error-icon><OctagonXIcon class="size-4" /></template>
    <template #loading-icon><Loader2Icon class="size-4 animate-spin" /></template>
  </Sonner>
</template>
