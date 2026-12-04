<script setup lang="ts">
import { workflowRecords } from "@kit/recipes/workflow-records"
import { useAttrs, useId, type HTMLAttributes } from "vue"

import Textarea from "@/components/form/Textarea.vue"
import { cn } from "@/lib/utils"

/* Поле со счётчиком символов — как CharacterCountField в React-ките. v-model — строка, maxLength обязателен. */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ label: string; maxLength: number; class?: HTMLAttributes["class"] }>()
const model = defineModel<string>({ default: "" })
const attrs = useAttrs()
const counterId = useId()
</script>

<template>
  <div data-slot="character-count-field" :class="cn(workflowRecords.characterCountField, props.class)">
    <Textarea
      v-bind="attrs"
      v-model="model"
      :maxlength="props.maxLength"
      :aria-label="props.label"
      :aria-describedby="[attrs['aria-describedby'], counterId].filter(Boolean).join(' ')"
    />
    <p :id="counterId" :class="workflowRecords.counter"><span class="sr-only">Длина текста: </span>{{ model.length }} / {{ props.maxLength }}</p>
  </div>
</template>
