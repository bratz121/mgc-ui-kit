<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"
import { cn } from "@/lib/utils"
import { inputGroupButtonVariants, type InputGroupButtonVariants } from "./variants"

const props = withDefaults(
  defineProps<{ class?: HTMLAttributes["class"]; variant?: ButtonVariants["variant"]; size?: InputGroupButtonVariants["size"] }>(),
  { variant: "ghost", size: "xs" }
)
</script>

<template>
  <Button :data-size="props.size" :variant="props.variant" :class="cn(inputGroupButtonVariants({ size: props.size }), props.class)">
    <slot />
  </Button>
</template>
