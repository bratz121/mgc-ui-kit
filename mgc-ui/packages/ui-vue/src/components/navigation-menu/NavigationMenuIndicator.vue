<script setup lang="ts">
import { navigationMenu } from "@kit/recipes/navigation-menu"
import { NavigationMenuIndicator } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <NavigationMenuIndicator
    data-slot="navigation-menu-indicator"
    :class="
      cn(
        navigationMenu.indicator,
        props.class
      )
    "
  >
    <div :class="navigationMenu.indicatorArrow" />
  </NavigationMenuIndicator>
</template>
