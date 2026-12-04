<script setup lang="ts">
import { inputGroup } from "@kit/recipes/input-group"
import type { HTMLAttributes } from "vue"

import Input from "@/components/input/Input.vue"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const model = defineModel<string | number>()
</script>

<template>
  <Input
    v-model="model"
    data-slot="input-group-control"
    :class="
      cn(
        inputGroup.input,
        props.class
      )
    "
  />
</template>
