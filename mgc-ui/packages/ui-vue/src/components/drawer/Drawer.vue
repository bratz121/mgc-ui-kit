<script setup lang="ts">
import { DrawerRoot } from "reka-ui"
import { computed, provide } from "vue"

import { DRAWER_KEY, type SwipeDirection } from "./context"

/*
 * Панель, которую закрывают свайпом (телефон, планшет). v-model:open.
 * swipe-direction — край и направление свайпа, snap-points — высоты-остановки, show-swipe-handle — ручка.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    defaultOpen?: boolean
    modal?: boolean | "trap-focus"
    showSwipeHandle?: boolean
    snapPoints?: (number | string)[]
    swipeDirection?: SwipeDirection
  }>(),
  { modal: true, swipeDirection: "down", snapPoints: undefined }
)
const open = defineModel<boolean | undefined>("open", { default: undefined })

provide(
  DRAWER_KEY,
  computed(() => ({
    hasSnapPoints: !!props.snapPoints?.length,
    modal: props.modal,
    showSwipeHandle: props.showSwipeHandle,
    swipeDirection: props.swipeDirection,
  }))
)
</script>

<template>
  <DrawerRoot
    v-bind="$attrs"
    :open="open"
    :default-open="props.defaultOpen"
    :modal="props.modal"
    :snap-points="props.snapPoints"
    :swipe-direction="props.swipeDirection"
    @update:open="(v: boolean) => (open = v)"
  >
    <slot />
  </DrawerRoot>
</template>
