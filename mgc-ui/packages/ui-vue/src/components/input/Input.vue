<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { input } from "@kit/recipes/input"

import { cn } from "@/lib/utils"

/* Поле ввода (v-model). Доступное имя обязательно: <label for> + id или aria-label. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const model = defineModel<string | number>()
</script>

<template>
  <input
    v-model="model"
    data-slot="input"
    :class="
      cn(input.root, props.class)
    "
  />
</template>
