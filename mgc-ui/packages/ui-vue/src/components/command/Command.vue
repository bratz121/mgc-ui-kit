<script setup lang="ts">
import { command as commandClasses } from "@kit/recipes/command"
import { ListboxRoot } from "reka-ui"
import { provide, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { COMMAND_KEY, createCommandCtx } from "./context"

/* Палитра команд / список с поиском. Классы — как у Command в React-ките (на cmdk); основа — Reka Listbox. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
provide(COMMAND_KEY, createCommandCtx())
</script>

<template>
  <ListboxRoot data-slot="command" highlight-on-hover :class="cn(commandClasses.root, props.class)">
    <slot />
  </ListboxRoot>
</template>
