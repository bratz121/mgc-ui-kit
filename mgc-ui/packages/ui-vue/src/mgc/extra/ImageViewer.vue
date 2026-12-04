<script setup lang="ts">
import { computed } from "vue"

import { Dialog, DialogContent } from "@/components/dialog"
import type { GalleryImage } from "./logic"
import ViewerBody from "./ViewerBody.vue"

/*
 * Просмотр фото на весь экран — как ImageViewer в React-ките: листание, масштаб 100–400%, двойной клик, ← → + − 0.
 * v-model:open и v-model:index. Окно тёмное в обеих темах: так лучше видно дефекты.
 */
const props = defineProps<{ images: GalleryImage[] }>()
const open = defineModel<boolean>("open", { default: false })
const index = defineModel<number>("index", { default: 0 })
// список мог сократиться, пока окно открыто
const safe = computed(() => Math.min(Math.max(0, index.value), props.images.length - 1))
const shown = computed({ get: () => open.value && props.images.length > 0, set: (v) => (open.value = v) })
</script>

<template>
  <Dialog v-model:open="shown">
    <DialogContent class="dark flex h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden bg-sidebar p-0 text-sidebar-foreground sm:max-w-5xl">
      <ViewerBody v-if="props.images.length" :images="props.images" :index="safe" @update:index="index = $event" />
    </DialogContent>
  </Dialog>
</template>
