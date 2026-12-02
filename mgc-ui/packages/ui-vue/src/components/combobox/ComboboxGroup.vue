<script setup lang="ts">
import { ComboboxGroup } from "reka-ui"
import { computed, provide, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { COMBOBOX_GROUP_KEY } from "./context"
import type { ComboboxOption } from "./types"

/* Группа вариантов; если поиск не оставил в ней ни одного — скрыта вместе с заголовком. */
const props = defineProps<{ items?: ComboboxOption[]; class?: HTMLAttributes["class"] }>()
provide(
  COMBOBOX_GROUP_KEY,
  computed(() => props.items)
)
</script>

<template>
  <ComboboxGroup data-slot="combobox-group" :class="cn('[&:not(:has([data-slot=combobox-item]))]:hidden', props.class)"><slot /></ComboboxGroup>
</template>
