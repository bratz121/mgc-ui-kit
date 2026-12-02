<script setup lang="ts">
import { Primitive, type PrimitiveProps } from "reka-ui"
import { computed, type HTMLAttributes } from "vue"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/utils"
import { useSidebar } from "./context"
import { sidebarMenuButtonVariants, type SidebarMenuButtonVariants } from "./variants"

/*
 * Пункт меню. Ссылка: <SidebarMenuButton as="a" href="…">.
 * tooltip — подсказка в свёрнутом меню (рельсе).
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<
    PrimitiveProps & {
      isActive?: boolean
      tooltip?: string
      variant?: SidebarMenuButtonVariants["variant"]
      size?: SidebarMenuButtonVariants["size"]
      class?: HTMLAttributes["class"]
    }
  >(),
  { as: "button", variant: "default", size: "default" }
)
const { isMobile, state } = useSidebar()
const bind = computed(() => ({
  as: props.as,
  asChild: props.asChild,
  type: props.as === "button" && !props.asChild ? ("button" as const) : undefined,
  "data-slot": "sidebar-menu-button",
  "data-sidebar": "menu-button",
  "data-size": props.size,
  "data-active": props.isActive ? "" : undefined,
  class: cn(sidebarMenuButtonVariants({ variant: props.variant, size: props.size }), props.class),
}))
</script>

<template>
  <Tooltip v-if="props.tooltip" :disabled="state !== 'collapsed' || isMobile">
    <TooltipTrigger as-child>
      <Primitive v-bind="{ ...$attrs, ...bind }"><slot /></Primitive>
    </TooltipTrigger>
    <TooltipContent side="right" align="center">{{ props.tooltip }}</TooltipContent>
  </Tooltip>
  <Primitive v-else v-bind="{ ...$attrs, ...bind }"><slot /></Primitive>
</template>
