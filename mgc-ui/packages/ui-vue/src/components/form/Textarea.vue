<script setup lang="ts">
import { textarea as textareaClasses } from "@kit/recipes/textarea"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Многострочное поле (v-model), высота по содержимому. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const model = defineModel<string>()
</script>

<template>
  <textarea
    v-model="model"
    data-slot="textarea"
    :class="
      cn(
        textareaClasses.root,
        props.class
      )
    "
  />
</template>
