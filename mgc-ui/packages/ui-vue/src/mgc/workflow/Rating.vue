<script setup lang="ts">
import { StarIcon } from "@lucide/vue"
import { useId, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * Оценка от 1 до 5 — как Rating в React-ките. v-model — число. readonly — только показ (role="img"),
 * иначе — радиогруппа: стрелки, Tab, скринридер читает «3 из 5».
 */
const props = defineProps<{ label: string; name?: string; disabled?: boolean; readonly?: boolean; class?: HTMLAttributes["class"] }>()
const model = defineModel<number>({ default: 0 })
const id = useId()
</script>

<template>
  <div
    data-slot="rating"
    :role="props.readonly ? 'img' : 'radiogroup'"
    :aria-label="props.readonly ? `${props.label}: ${model} из 5` : props.label"
    :class="cn('inline-flex flex-wrap items-center gap-0.5', props.class)"
  >
    <template v-for="score in [1, 2, 3, 4, 5]" :key="score">
      <span v-if="props.readonly" class="p-1">
        <StarIcon aria-hidden="true" :class="cn('size-5', score <= model ? 'fill-current text-foreground' : 'text-muted-foreground')" />
      </span>
      <label v-else class="relative grid size-9 place-items-center rounded-md hover:bg-muted has-focus-visible:ring-2 has-focus-visible:ring-ring pointer-coarse:size-11 has-disabled:opacity-50">
        <input class="sr-only" type="radio" :name="props.name ?? id" :value="score" :checked="score === model" :disabled="props.disabled" :aria-label="`${score} из 5`" @change="model = score" />
        <StarIcon aria-hidden="true" :class="cn('size-5', score <= model ? 'fill-current text-foreground' : 'text-muted-foreground')" />
      </label>
    </template>
    <span aria-hidden="true" class="ml-2 text-sm tabular-nums text-muted-foreground">{{ model }} / 5</span>
  </div>
</template>
