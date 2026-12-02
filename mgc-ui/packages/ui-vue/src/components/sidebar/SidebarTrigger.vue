<script setup lang="ts">
import { PanelLeftIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { useSidebar } from "./context"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { toggleSidebar } = useSidebar()
</script>

<template>
  <Button data-sidebar="trigger" data-slot="sidebar-trigger" variant="ghost" size="icon-sm" :class="props.class" @click="toggleSidebar">
    <PanelLeftIcon />
    <span class="sr-only">Свернуть меню</span>
  </Button>
</template>
