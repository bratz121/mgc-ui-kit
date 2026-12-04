<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { inputGroupAddonVariants, type InputGroupAddonVariants } from "./variants"

const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; align?: InputGroupAddonVariants["align"] }>(), { align: "inline-start" })

// Клик по дополнению ставит фокус в поле (кроме кнопок)
function focusInput(e: MouseEvent) {
  if ((e.target as HTMLElement).closest("button")) return
  ;(e.currentTarget as HTMLElement).parentElement?.querySelector("input")?.focus()
}
</script>

<template>
  <div role="group" data-slot="input-group-addon" :data-align="props.align" :class="cn(inputGroupAddonVariants({ align: props.align }), props.class)" @click="focusInput">
    <slot />
  </div>
</template>
