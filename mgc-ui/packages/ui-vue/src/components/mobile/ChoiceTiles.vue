<script setup lang="ts">
import { choiceTiles } from "@kit/recipes/mobile"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { ChoiceTile } from "./types"

/* Крупные плитки выбора одного варианта (причина простоя, тип работ). v-model — значение. Имя группы — aria-label. */
const props = withDefaults(defineProps<{ options: ChoiceTile[]; columns?: 2 | 3 | 4; class?: HTMLAttributes["class"] }>(), { columns: 3 })
const model = defineModel<string | null>({ required: true })
</script>

<template>
  <div
    data-slot="choice-tiles"
    role="radiogroup"
    :class="cn(choiceTiles.root, props.class)"
    :style="{ gridTemplateColumns: `repeat(${props.columns}, minmax(0, 1fr))` }"
  >
    <button
      v-for="o in props.options"
      :key="o.value"
      type="button"
      role="radio"
      :aria-checked="o.value === model"
      :class="cn(choiceTiles.tile, o.value === model ? choiceTiles.on : choiceTiles.off)"
      @click="model = o.value"
    >
      <component :is="o.icon" v-if="o.icon" aria-hidden="true" />
      {{ o.label }}
    </button>
  </div>
</template>
