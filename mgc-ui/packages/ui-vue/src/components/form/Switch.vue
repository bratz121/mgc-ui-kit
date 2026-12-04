<script setup lang="ts">
import { switchClasses } from "@kit/recipes/switch"
import { SwitchRoot, SwitchThumb } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Переключатель (v-model: boolean). Доступное имя — <FieldLabel for> + id или aria-label. */
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; size?: "sm" | "default" }>(), { size: "default" })
const model = defineModel<boolean>()
</script>

<template>
  <SwitchRoot
    v-model="model"
    data-slot="switch"
    :data-size="props.size"
    :class="
      cn(
        switchClasses.root,
        props.class
      )
    "
  >
    <SwitchThumb
      data-slot="switch-thumb"
      :class="switchClasses.thumb"
    />
  </SwitchRoot>
</template>
