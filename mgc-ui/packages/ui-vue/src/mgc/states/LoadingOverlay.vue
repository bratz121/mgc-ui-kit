<script setup lang="ts">
import { Loader2Icon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * Блокировка блока на время загрузки — как LoadingOverlay в React-ките.
 * Пока loading, содержимое недоступно (inert). Для экрана целиком — ModuleLoader.
 */
const props = withDefaults(defineProps<{ loading: boolean; label?: string; class?: HTMLAttributes["class"] }>(), { label: "Загрузка…" })
</script>

<template>
  <div data-slot="loading-overlay" :aria-busy="props.loading" :class="cn('relative', props.class)">
    <div :inert="props.loading || undefined" :class="cn('transition-opacity', props.loading && 'opacity-60')"><slot /></div>
    <div v-if="props.loading" role="status" class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 rounded-[inherit] bg-background/50 backdrop-blur-[1px]">
      <Loader2Icon aria-hidden="true" class="size-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
      <span class="text-sm font-medium">{{ props.label }}</span>
    </div>
  </div>
</template>
