<script setup lang="ts">
import type { CollisionDetector } from "@dnd-kit/abstract"
import { defaultCollisionDetection, pointerIntersection } from "@dnd-kit/collision"
import { useSortable } from "@dnd-kit/vue/sortable"
import { computed, provide, ref, toRef } from "vue"

import { cn } from "@/lib/utils"
import { DRAG_ITEM_KEY } from "./context"

/* Перетаскиваемый элемент: общая основа списка, доски виджетов и канбана. */
const props = defineProps<{
  id: string
  index: number
  label: string
  tag?: string
  group?: string
  type?: string
  disabled?: boolean
  draggingClass?: string
}>()
const element = ref<HTMLElement>()
const handle = ref<HTMLElement>()
// Без ручки dnd-kit делает кнопкой весь элемент (role="button", Tab) — поэтому подключаем его только вместе с ручкой
const activeElement = computed(() => (handle.value && !props.disabled ? element.value : undefined))

/**
 * Пока карточка хоть краем касается своего прежнего места, оно важнее колонки под курсором.
 * Поэтому своё место учитываем, только когда на нём сам курсор (с клавиатуры курсора нет — обычный расчёт).
 */
const collisionDetector: CollisionDetector = (input) => {
  const { source, activatorEvent } = input.dragOperation
  const own = source?.id === input.droppable.id && !(activatorEvent instanceof KeyboardEvent)
  return (own ? pointerIntersection : defaultCollisionDetection)(input)
}

const { isDragging } = useSortable({
  id: toRef(props, "id"),
  index: toRef(props, "index"),
  group: toRef(props, "group"),
  type: () => props.type ?? "item",
  accept: () => props.type ?? "item",
  disabled: () => !!props.disabled,
  collisionDetector: () => collisionDetector,
  element: activeElement,
  handle,
})
provide(DRAG_ITEM_KEY, { handle, label: toRef(props, "label"), enabled: computed(() => !props.disabled) })
</script>

<template>
  <component :is="props.tag ?? 'div'" ref="element" :class="cn(isDragging && props.draggingClass)" :data-dragging="isDragging || undefined"><slot /></component>
</template>
