<script setup lang="ts">
import { nativeSelect } from "@kit/recipes/native-select"
import { ChevronDownIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Системный <select> (v-model) — для длинных списков на телефоне и форм без JS-меню. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; size?: "sm" | "default" }>(), { size: "default" })
const model = defineModel<string>()
</script>

<template>
  <div data-slot="native-select-wrapper" :data-size="props.size" :class="cn(nativeSelect.wrapper, props.class)">
    <select
      v-bind="$attrs"
      v-model="model"
      data-slot="native-select"
      :data-size="props.size"
      :class="nativeSelect.root"
    >
      <slot />
    </select>
    <ChevronDownIcon
      :class="nativeSelect.icon"
      aria-hidden="true"
      data-slot="native-select-icon"
    />
  </div>
</template>
