<script setup lang="ts">
import { navigationMenu } from "@kit/recipes/navigation-menu"
import { NavigationMenuRoot } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import NavigationMenuPositioner from "./NavigationMenuPositioner.vue"

/* Горизонтальная навигация с раскрывающимися панелями. align — куда прижата панель. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; align?: "start" | "center" | "end" }>(), { align: "start" })
</script>

<template>
  <NavigationMenuRoot
    v-bind="$attrs"
    data-slot="navigation-menu"
    :class="cn(navigationMenu.root, props.class)"
  >
    <slot />
    <NavigationMenuPositioner :align="props.align" />
  </NavigationMenuRoot>
</template>
