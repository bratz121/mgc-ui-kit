<script setup lang="ts">
import Badge from "./Badge.vue"
import { STATUS, type Status } from "./status"

const props = defineProps<{ status: Status; label?: string }>()
</script>

<template>
  <Badge :variant="STATUS[props.status].variant">
    <span aria-hidden="true" class="size-1.5 rounded-full bg-current" />
    {{ props.label ?? STATUS[props.status].label }}
  </Badge>
</template>
