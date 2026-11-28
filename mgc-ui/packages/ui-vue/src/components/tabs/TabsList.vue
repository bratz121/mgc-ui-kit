<script setup lang="ts">
import { TabsList } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { tabsListVariants, type TabsListVariants } from "./variants"

/* Список вкладок. variant="line" — подчёркивание цветом модуля. */
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; variant?: TabsListVariants["variant"] }>(), { variant: "default" })
</script>

<template>
  <TabsList data-slot="tabs-list" :data-variant="props.variant" :class="cn(tabsListVariants({ variant: props.variant }), props.class)">
    <slot />
  </TabsList>
</template>
