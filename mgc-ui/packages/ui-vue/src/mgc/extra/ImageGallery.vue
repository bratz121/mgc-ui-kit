<script setup lang="ts">
import { ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import BrokenImage from "./BrokenImage.vue"
import ImageViewer from "./ImageViewer.vue"
import type { GalleryImage } from "./logic"

/* Миниатюры фото; нажатие открывает просмотр. */
const props = withDefaults(defineProps<{ images: GalleryImage[]; emptyText?: string; label?: string; class?: HTMLAttributes["class"] }>(), {
  emptyText: "Фото нет",
  label: "Фото",
})
const open = ref(false)
const index = ref(0)
const failed = ref<Record<string, boolean>>({})
function show(i: number) {
  index.value = i
  open.value = true
}
</script>

<template>
  <p v-if="!props.images.length" data-slot="image-gallery" :class="cn('text-sm text-muted-foreground', props.class)">{{ props.emptyText }}</p>
  <div v-else data-slot="image-gallery" :class="cn('w-full min-w-0', props.class)">
    <ul :aria-label="props.label" class="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2">
      <li v-for="(image, i) in props.images" :key="`${image.src}/${i}`">
        <button
          type="button"
          :aria-label="`${failed[image.thumb ?? image.src] ? 'Не загрузилось. ' : ''}Открыть фото ${i + 1}: ${image.alt}`"
          class="flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border bg-muted outline-none hover:border-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50"
          @click="show(i)"
        >
          <BrokenImage v-if="failed[image.thumb ?? image.src]" />
          <img v-else :src="image.thumb ?? image.src" alt="" loading="lazy" class="size-full object-cover" @error="failed[image.thumb ?? image.src] = true" />
        </button>
      </li>
    </ul>
    <ImageViewer v-model:open="open" v-model:index="index" :images="props.images" />
  </div>
</template>
