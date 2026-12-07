<script setup lang="ts">
import { formatElapsed } from "@kit/components/mgc/logic"
import { elapsedTimer } from "@kit/recipes/mobile"
import { computed, onBeforeUnmount, ref, watchEffect, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * Сколько идёт событие: «ЧЧ:ММ:СС». now — текущее время из приложения; без него таймер тикает сам раз в секунду.
 * tone critical — авария и остановка, neutral — всё остальное. Подпись снизу — caption, по умолчанию «с ЧЧ:ММ».
 */
const props = withDefaults(
  defineProps<{ since: Date | number; now?: Date | number; label?: string; caption?: string; tone?: "critical" | "neutral"; class?: HTMLAttributes["class"] }>(),
  { label: "Простой идёт", tone: "critical" }
)
const tick = ref(Date.now())
let timer: number | undefined
watchEffect(() => {
  window.clearInterval(timer)
  timer = props.now === undefined ? window.setInterval(() => (tick.value = Date.now()), 1000) : undefined
})
onBeforeUnmount(() => window.clearInterval(timer))
const time = computed(() => formatElapsed((props.now !== undefined ? +props.now : tick.value) - +props.since))
const start = computed(() => new Date(+props.since).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }))
</script>

<template>
  <div data-slot="elapsed-timer" role="timer" :class="cn(elapsedTimer.root, elapsedTimer[props.tone], props.class)">
    <span :class="elapsedTimer.label">{{ props.label }}</span>
    <span :class="elapsedTimer.time">{{ time }}</span>
    <span :class="elapsedTimer.caption">{{ props.caption ?? `с ${start}` }}</span>
  </div>
</template>
