<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCommand } from "./context"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { visible } = useCommand()
</script>

<template>
  <div v-if="visible.size === 0" data-slot="command-empty" role="status" :class="cn('py-6 text-center text-sm', props.class)">
    <slot>Ничего не найдено</slot>
  </div>
</template>
