<script setup lang="ts">
import { inputGroup } from "@kit/recipes/input-group"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import Textarea from "./Textarea.vue"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const model = defineModel<string | number>()
</script>

<template>
  <Textarea
    v-model="model as string"
    data-slot="input-group-control"
    :class="
      cn(
        inputGroup.textarea,
        props.class
      )
    "
  />
</template>
