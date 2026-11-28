<script setup lang="ts">
import { ToggleGroupRoot } from "reka-ui"
import { provide, toRef, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { TOGGLE_GROUP_KEY } from "./context"
import type { ToggleVariants } from "./variants"

/*
 * Группа переключателей (сегменты). v-model: строка (type="single") или массив (type="multiple").
 * spacing=0 — кнопки вплотную, как сегментированный контрол.
 */
const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    type?: "single" | "multiple"
    variant?: ToggleVariants["variant"]
    size?: ToggleVariants["size"]
    spacing?: number
    orientation?: "horizontal" | "vertical"
    disabled?: boolean
  }>(),
  { type: "single", variant: "default", size: "default", spacing: 2, orientation: "horizontal" }
)
const model = defineModel<string | string[]>()
provide(TOGGLE_GROUP_KEY, { variant: toRef(props, "variant"), size: toRef(props, "size"), spacing: toRef(props, "spacing") })
</script>

<template>
  <ToggleGroupRoot
    v-model="model"
    data-slot="toggle-group"
    :type="props.type"
    :disabled="props.disabled"
    :orientation="props.orientation"
    :data-variant="props.variant"
    :data-size="props.size"
    :data-spacing="props.spacing"
    :style="{ '--gap': props.spacing }"
    :class="
      cn(
        'group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-lg data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-vertical:flex-col data-vertical:items-stretch',
        props.class
      )
    "
  >
    <slot />
  </ToggleGroupRoot>
</template>
