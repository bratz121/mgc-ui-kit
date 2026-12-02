<script setup lang="ts">
import { SplitterGroup } from "reka-ui"
import { provide, toRef, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { RESIZABLE_KEY } from "./context"

/* Панели с изменяемой шириной (orientation="horizontal") или высотой (vertical). Размеры панелей — в процентах. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ orientation?: "horizontal" | "vertical"; class?: HTMLAttributes["class"] }>(), { orientation: "horizontal" })
provide(RESIZABLE_KEY, toRef(props, "orientation"))
</script>

<template>
  <SplitterGroup v-bind="$attrs" data-slot="resizable-panel-group" :direction="props.orientation" :class="cn('flex h-full w-full', props.class)">
    <slot />
  </SplitterGroup>
</template>
