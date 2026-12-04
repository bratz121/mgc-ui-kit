<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { platformSidebar } from "@kit/recipes/platform-sidebar"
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
    :class="cn(platformSidebar.moduleTile, props.class)"
  >
    <svg viewBox="0 0 16 16" class="size-4"><path d="M10 2h4L6 14H2z" :fill="m.accent" /></svg>
  </span>
  <span v-else :class="cn(layout.iconBox, props.class)">
    <img :src="m.icon" alt="" class="size-8 dark:hidden" />
    <img :src="m.iconDark" alt="" class="hidden size-8 dark:block" />
  </span>
</template>
