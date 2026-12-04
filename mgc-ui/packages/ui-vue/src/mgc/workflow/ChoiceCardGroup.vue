<script setup lang="ts">
import { workflowRecords } from "@kit/recipes/workflow-records"
import { useId, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { ChoiceCardOption } from "./types"

/* Выбор карточкой — как ChoiceCardGroup в React-ките. v-model — id выбранного варианта или null. */
const props = defineProps<{ options: readonly ChoiceCardOption[]; label: string; name?: string; disabled?: boolean; class?: HTMLAttributes["class"] }>()
const model = defineModel<string | null>({ default: null })
const id = useId()
</script>

<template>
  <div role="radiogroup" :aria-label="props.label" data-slot="choice-card-group" :class="cn(workflowRecords.choiceCardGroup, props.class)">
    <label v-for="(option, index) in props.options" :key="option.id" class="relative grid min-w-0 gap-1 rounded-xl border bg-card p-3 hover:bg-muted/50 has-focus-visible:ring-2 has-focus-visible:ring-ring has-checked:border-foreground/50 has-checked:bg-selected has-disabled:opacity-50">
      <input
        type="radio"
        class="sr-only"
        :name="props.name ?? id"
        :value="option.id"
        :checked="model === option.id"
        :disabled="props.disabled || option.disabled"
        :aria-labelledby="`${id}-label-${index}`"
        :aria-describedby="option.description ? `${id}-description-${index}` : undefined"
        @change="model = option.id"
      />
      <span class="flex min-w-0 items-start gap-2">
        <span aria-hidden="true" :class="cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border', model === option.id ? 'border-foreground' : 'border-input')">
          <span v-if="model === option.id" class="size-2 rounded-full bg-foreground" />
        </span>
        <span :id="`${id}-label-${index}`" class="min-w-0 break-words text-sm font-medium">{{ option.label }}</span>
      </span>
      <span v-if="option.description" :id="`${id}-description-${index}`" class="pl-6 text-sm break-words text-muted-foreground">{{ option.description }}</span>
    </label>
  </div>
</template>
