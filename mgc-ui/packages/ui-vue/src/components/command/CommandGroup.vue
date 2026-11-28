<script setup lang="ts">
import { ListboxGroup, ListboxGroupLabel } from "reka-ui"
import { provide, reactive, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { COMMAND_GROUP_KEY } from "./context"

/* Группа пунктов с заголовком. Скрывается, если поиск не оставил в ней пунктов. */
const props = defineProps<{ heading?: string; class?: HTMLAttributes["class"] }>()
const items = reactive(new Set<string>())
provide(COMMAND_GROUP_KEY, items)
</script>

<template>
  <ListboxGroup v-show="items.size > 0" data-slot="command-group" :class="cn('overflow-hidden p-1 text-foreground', props.class)">
    <ListboxGroupLabel v-if="props.heading" class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{{ props.heading }}</ListboxGroupLabel>
    <slot />
  </ListboxGroup>
</template>
