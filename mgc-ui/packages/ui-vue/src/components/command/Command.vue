<script setup lang="ts">
import { ListboxRoot } from "reka-ui"
import { provide, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { COMMAND_KEY, createCommandCtx } from "./context"

/* Палитра команд / список с поиском. Классы — как у Command в React-ките (на cmdk); основа — Reka Listbox. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
provide(COMMAND_KEY, createCommandCtx())
</script>

<template>
  <ListboxRoot data-slot="command" highlight-on-hover :class="cn('flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground', props.class)">
    <slot />
  </ListboxRoot>
</template>
