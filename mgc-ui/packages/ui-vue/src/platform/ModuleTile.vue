<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

/** Плитка модуля: иконка из pc_ui_kit или (если её нет) серый квадрат с цветным «слешем» логотипа. */
const props = defineProps<{ moduleKey: PlatformModuleKey; class?: HTMLAttributes["class"] }>()
const m = computed(() => PLATFORM_MODULES[props.moduleKey])
</script>

<template>
  <span
    v-if="!m.icon"
    aria-hidden="true"
    :class="cn('flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#dee2e6] dark:bg-[#495057]', props.class)"
  >
    <svg viewBox="0 0 16 16" class="size-4"><path d="M10 2h4L6 14H2z" :fill="m.accent" /></svg>
  </span>
  <span v-else :class="cn('flex size-8 shrink-0 items-center justify-center', props.class)">
    <img :src="m.icon" alt="" class="size-8 dark:hidden" />
    <img :src="m.iconDark" alt="" class="hidden size-8 dark:block" />
  </span>
</template>
