<script setup lang="ts">
import { settleSwipe } from "@kit/components/mgc/logic"
import { swipeRow } from "@kit/recipes/mobile"
import { computed, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { SwipeAction } from "./types"

/*
 * Строка, которую сдвигают влево, чтобы открыть действия (@action с id). Касание открытой строки закрывает её.
 * С клавиатуры: фокус на действии открывает строку. Те же действия продублируйте в меню «⋯».
 */
const props = defineProps<{ actions: SwipeAction[]; class?: HTMLAttributes["class"] }>()
const emit = defineEmits<{ action: [id: string] }>()

const ACTION_WIDTH = 76
const width = computed(() => props.actions.length * ACTION_WIDTH)
const offset = ref(0)
const dragging = ref(false)
let start: { x: number; y: number; from: number; horizontal: boolean | null } | null = null

function down(e: PointerEvent) {
  start = { x: e.clientX, y: e.clientY, from: offset.value, horizontal: null }
}
function move(e: PointerEvent) {
  if (!start) return
  const dx = e.clientX - start.x
  if (start.horizontal === null) {
    if (Math.abs(dx) < 6 && Math.abs(e.clientY - start.y) < 6) return
    start.horizontal = Math.abs(dx) > Math.abs(e.clientY - start.y)
    if (start.horizontal) {
      dragging.value = true
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
  }
  if (start.horizontal) offset.value = Math.min(0, Math.max(-width.value, start.from + dx))
}
function up() {
  offset.value = start?.horizontal ? settleSwipe(offset.value, width.value) : 0
  start = null
  dragging.value = false
}
function run(id: string) {
  offset.value = 0
  emit("action", id)
}
const toneClass = (tone: SwipeAction["tone"]) =>
  tone === "destructive" ? swipeRow.actionDestructive : tone === "secondary" ? swipeRow.actionSecondary : swipeRow.actionDefault
</script>

<template>
  <div data-slot="swipe-row" :data-open="offset !== 0 || undefined" :class="cn(swipeRow.root, props.class)">
    <div :class="swipeRow.actions" :style="{ width: `${width}px` }">
      <button v-for="a in props.actions" :key="a.id" type="button" :class="cn(swipeRow.action, toneClass(a.tone))" @focus="offset = -width" @click="run(a.id)">
        <component :is="a.icon" v-if="a.icon" aria-hidden="true" />
        {{ a.label }}
      </button>
    </div>
    <div
      :class="cn(swipeRow.content, !dragging && swipeRow.settle)"
      :style="{ transform: `translateX(${offset}px)` }"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="up"
      @focusin="offset = 0"
    >
      <slot />
    </div>
  </div>
</template>
