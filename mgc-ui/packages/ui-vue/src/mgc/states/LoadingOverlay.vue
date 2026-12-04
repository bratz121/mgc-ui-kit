<script setup lang="ts">
import { loadingOverlay } from "@kit/recipes/loading-overlay"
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
    <div v-if="props.loading" role="status" :class="loadingOverlay.root">
      <Loader2Icon aria-hidden="true" :class="loadingOverlay.spinner" />
      <span class="text-sm font-medium">{{ props.label }}</span>
    </div>
  </div>
</template>
