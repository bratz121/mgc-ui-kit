<script setup lang="ts">
import { disclosure } from "@kit/recipes/disclosure"
import { onBeforeUnmount, onMounted, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Длинный текст: первые строки и «Читать полностью». Кнопка появляется, только если текст не влез. */
const props = withDefaults(defineProps<{ lines?: number; class?: HTMLAttributes["class"] }>(), { lines: 3 })
const open = ref(false)
const overflow = ref(false)
const el = ref<HTMLParagraphElement>()
let ro: ResizeObserver | undefined
onMounted(() => {
  const p = el.value
  if (!p) return
  const check = () => (overflow.value = p.scrollHeight > p.clientHeight + 1)
  check()
  ro = new ResizeObserver(check)
  ro.observe(p)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <div :class="cn(disclosure.root, props.class)">
    <p
      ref="el"
      class="text-sm text-pretty"
      :style="open ? undefined : { display: '-webkit-box', WebkitLineClamp: props.lines, WebkitBoxOrient: 'vertical', overflow: 'hidden' }"
    >
      <slot />
    </p>
    <button
      v-if="overflow || open"
      type="button"
      :aria-expanded="open"
      :class="disclosure.toggle"
      @click="open = !open"
    >
      {{ open ? "Свернуть" : "Читать полностью" }}
    </button>
  </div>
</template>
