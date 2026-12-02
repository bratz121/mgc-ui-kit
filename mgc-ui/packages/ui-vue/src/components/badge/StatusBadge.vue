<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import Badge from "./Badge.vue"
import { STATUS, type Status } from "./status"

const props = defineProps<{ status: Status; label?: string; class?: HTMLAttributes["class"] }>()
</script>

<template>
  <Badge :variant="STATUS[props.status].variant" :class="cn(STATUS[props.status].class, props.class)">
    <component :is="STATUS[props.status].icon" aria-hidden="true" data-icon="inline-start" />
    {{ props.label ?? STATUS[props.status].label }}
  </Badge>
</template>
