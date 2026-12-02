<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { encodeQr, type QrErrorLevel } from "./qr-encode"

/*
 * QR-код — как QrCode в React-ките. Кодировщик общий (src/components/mgc/qr-encode.ts): UTF-8, коррекция L/M/Q/H, версии 1–40.
 * Всегда чёрный на белом с полем 4 модуля — так его читает любой сканер, и в тёмной теме тоже.
 */
const props = withDefaults(
  defineProps<{ value: string; size?: number; errorLevel?: QrErrorLevel; caption?: string; ariaLabel?: string; class?: HTMLAttributes["class"] }>(),
  { size: 160, errorLevel: "M", caption: undefined, ariaLabel: undefined }
)

const quiet = 4
const matrix = computed(() => encodeQr(props.value, props.errorLevel))
const n = computed(() => matrix.value.length + quiet * 2)
const path = computed(() => {
  let d = ""
  matrix.value.forEach((row, y) => row.forEach((dark, x) => { if (dark) d += `M${x + quiet} ${y + quiet}h1v1h-1z` }))
  return d
})
</script>

<template>
  <p v-if="!matrix.length" role="alert" class="text-sm text-warning">Текст слишком длинный для QR-кода: сократите его или передайте ссылку.</p>
  <figure v-else data-slot="qr-code" :class="cn('inline-flex flex-col items-center gap-2', props.class)">
    <svg
      role="img"
      :aria-label="props.ariaLabel ?? `QR-код: ${props.value}`"
      :width="props.size"
      :height="props.size"
      :viewBox="`0 0 ${n} ${n}`"
      shape-rendering="crispEdges"
      class="rounded-md bg-white"
    >
      <path :d="path" class="fill-black" />
    </svg>
    <figcaption v-if="props.caption" class="text-center font-mono text-sm tabular-nums">{{ props.caption }}</figcaption>
  </figure>
</template>
