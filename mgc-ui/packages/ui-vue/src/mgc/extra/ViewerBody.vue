<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon, ZoomInIcon, ZoomOutIcon } from "@lucide/vue"
import { computed, ref } from "vue"

import Button from "@/components/button/Button.vue"
import { DialogDescription, DialogTitle } from "@/components/dialog"
import BrokenImage from "./BrokenImage.vue"
import { ZOOM, zoomTo, type GalleryImage } from "./logic"

/* Содержимое ImageViewer: живёт, пока окно открыто, поэтому масштаб сбрасывается сам. */
const props = defineProps<{ images: GalleryImage[]; index: number }>()
const emit = defineEmits<{ "update:index": [index: number] }>()
const zoom = ref(1)
const failed = ref<string | null>(null)
const image = computed(() => props.images[props.index])

function go(delta: number) {
  if (!props.images[props.index + delta]) return
  zoom.value = 1
  emit("update:index", props.index + delta)
}
function onKeydown(e: KeyboardEvent) {
  // при увеличении стрелки прокручивают фото
  if (e.key === "ArrowLeft" && zoom.value === 1) go(-1)
  else if (e.key === "ArrowRight" && zoom.value === 1) go(1)
  else if (e.key === "+" || e.key === "=") zoom.value = zoomTo(zoom.value, ZOOM.step)
  else if (e.key === "-") zoom.value = zoomTo(zoom.value, -ZOOM.step)
  else if (e.key === "0") zoom.value = 1
  else return
  e.preventDefault()
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col" @keydown="onKeydown">
    <div class="flex flex-col gap-0.5 border-b border-sidebar-border px-4 py-3 pr-12">
      <DialogTitle class="leading-5 break-words">{{ image.alt }}</DialogTitle>
      <DialogDescription>{{ image.caption ?? `Фото ${props.index + 1} из ${props.images.length}` }}</DialogDescription>
    </div>
    <div
      tabindex="0"
      role="group"
      aria-label="Фото"
      class="min-h-0 flex-1 overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset"
    >
      <BrokenImage v-if="failed === image.src" />
      <div v-else :style="{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }">
        <img :src="image.src" :alt="image.alt" class="size-full object-contain" @dblclick="zoom = zoom === 1 ? 2 : 1" @error="failed = image.src" />
      </div>
    </div>
    <div class="flex flex-wrap items-center justify-center gap-1 border-t border-sidebar-border p-2">
      <template v-if="props.images.length > 1">
        <Button variant="ghost" size="icon-lg" aria-label="Предыдущее фото" :disabled="props.index === 0" @click="go(-1)"><ChevronLeftIcon /></Button>
        <span aria-live="polite" class="min-w-14 text-center text-sm tabular-nums">{{ props.index + 1 }} из {{ props.images.length }}</span>
        <Button variant="ghost" size="icon-lg" aria-label="Следующее фото" :disabled="props.index === props.images.length - 1" @click="go(1)">
          <ChevronRightIcon />
        </Button>
        <span aria-hidden="true" class="mx-1 h-5 w-px bg-sidebar-border" />
      </template>
      <Button variant="ghost" size="icon-lg" aria-label="Уменьшить" :disabled="zoom <= ZOOM.min" @click="zoom = zoomTo(zoom, -ZOOM.step)"><ZoomOutIcon /></Button>
      <span class="min-w-12 text-center text-sm tabular-nums">{{ Math.round(zoom * 100) }}%</span>
      <Button variant="ghost" size="icon-lg" aria-label="Увеличить" :disabled="zoom >= ZOOM.max" @click="zoom = zoomTo(zoom, ZOOM.step)"><ZoomInIcon /></Button>
    </div>
  </div>
</template>
