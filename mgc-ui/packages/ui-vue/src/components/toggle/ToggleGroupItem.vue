<script setup lang="ts">
import { ToggleGroupItem } from "reka-ui"
import { computed, inject, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { TOGGLE_GROUP_KEY } from "./context"
import { TOGGLE_GROUP_ITEM, toggleVariants, type ToggleVariants } from "./variants"

const props = defineProps<{
  value: string
  disabled?: boolean
  class?: HTMLAttributes["class"]
  variant?: ToggleVariants["variant"]
  size?: ToggleVariants["size"]
}>()
const ctx = inject(TOGGLE_GROUP_KEY, undefined)
const variant = computed(() => ctx?.variant.value || props.variant || "default")
const size = computed(() => ctx?.size.value || props.size || "default")
</script>

<template>
  <ToggleGroupItem
    data-slot="toggle-group-item"
    :value="props.value"
    :disabled="props.disabled"
    :data-variant="variant"
    :data-size="size"
    :data-spacing="ctx?.spacing.value"
    :class="cn(TOGGLE_GROUP_ITEM, toggleVariants({ variant, size }), props.class)"
  >
    <slot />
  </ToggleGroupItem>
</template>
