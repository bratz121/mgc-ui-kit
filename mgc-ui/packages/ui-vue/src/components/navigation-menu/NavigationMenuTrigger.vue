<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue"
import { NavigationMenuTrigger } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { navigationMenuTriggerStyle } from "./variants"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <NavigationMenuTrigger data-slot="navigation-menu-trigger" :class="cn(navigationMenuTriggerStyle(), 'group', props.class)">
    <slot />
    <ChevronDownIcon
      class="relative top-px ml-1 size-3 transition duration-300 group-data-open/navigation-menu-trigger:rotate-180"
      aria-hidden="true"
    />
  </NavigationMenuTrigger>
</template>
