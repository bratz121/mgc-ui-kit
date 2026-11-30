<script setup lang="ts">
import { Primitive, type PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { buttonVariants, type ButtonVariants } from "./variants"

/*
 * Кнопка. Основная — графитовая (variant="default"); красный (destructive) — только критичное.
 * Как триггер: <DropdownMenuTrigger as-child><Button variant="outline">…</Button></DropdownMenuTrigger>.
 */
const props = withDefaults(
  defineProps<
    PrimitiveProps & {
      variant?: ButtonVariants["variant"]
      size?: ButtonVariants["size"]
      class?: HTMLAttributes["class"]
      type?: "button" | "submit" | "reset"
    }
  >(),
  { as: "button", type: "button" }
)
</script>

<template>
  <Primitive
    data-slot="button"
    :as="props.as"
    :as-child="props.asChild"
    :type="props.as === 'button' && !props.asChild ? props.type : undefined"
    :class="cn(buttonVariants({ variant: props.variant, size: props.size }), props.class)"
  >
    <slot />
  </Primitive>
</template>
