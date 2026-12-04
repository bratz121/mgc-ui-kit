<script setup lang="ts">
import { actionButtons } from "@kit/recipes/action-buttons"
import { onBeforeUnmount, ref, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"
import { cn } from "@/lib/utils"

/*
 * HoldButton — подтверждение удержанием (критичные действия на терминалах:
 * «Остановить линию», «Списать партию»). Отпустили раньше — отмена. Как в React-ките.
 * Клавиатура: удерживайте Пробел или Enter. Событие @confirm.
 */
const props = withDefaults(
  defineProps<{ holdMs?: number; variant?: ButtonVariants["variant"]; size?: ButtonVariants["size"]; disabled?: boolean; class?: HTMLAttributes["class"] }>(),
  { holdMs: 1500, variant: "destructive" }
)
const emit = defineEmits<{ confirm: [] }>()
const progress = ref(0)
let raf = 0
let start = 0
let done = false

function stop() {
  cancelAnimationFrame(raf)
  if (!done) progress.value = 0
}
function begin() {
  done = false
  start = performance.now()
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / props.holdMs)
    progress.value = p
    if (p >= 1) {
      done = true
      emit("confirm")
      window.setTimeout(() => {
        done = false
        progress.value = 0
      }, 600)
      return
    }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}
function onPointerDown(e: PointerEvent) {
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  begin()
}
function onKeyDown(e: KeyboardEvent) {
  if ((e.key === " " || e.key === "Enter") && !e.repeat) {
    e.preventDefault()
    begin()
  }
}
function onKeyUp(e: KeyboardEvent) {
  if (e.key === " " || e.key === "Enter") stop()
}
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <Button
    :variant="props.variant"
    :size="props.size"
    :disabled="props.disabled"
    :class="cn(actionButtons.holdButton, props.class)"
    @pointerdown="onPointerDown"
    @pointerup="stop"
    @pointercancel="stop"
    @keydown="onKeyDown"
    @keyup="onKeyUp"
  >
    <span aria-hidden="true" :class="actionButtons.holdProgress" :style="{ width: `${progress * 100}%` }" />
    <span class="relative inline-flex items-center gap-1.5"><slot /></span>
    <span class="sr-only">Удерживайте для подтверждения</span>
  </Button>
</template>
