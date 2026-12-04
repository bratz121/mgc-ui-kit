<script setup lang="ts">
import { ClockIcon } from "@lucide/vue"
import { computed, onBeforeUnmount, ref, watchEffect } from "vue"

import { cn } from "@/lib/utils"

/* Таймер срока реакции — как SlaTimer в React-ките. deadlineMs — срок; nowMs — «сейчас» снаружи (иначе тикает сам раз в секунду). */
const props = withDefaults(defineProps<{ deadlineMs: number; nowMs?: number; label?: string }>(), { label: "Срок реакции", nowMs: undefined })
const clock = ref(Date.now())
let handle: number | undefined
watchEffect(() => {
  window.clearInterval(handle)
  handle = props.nowMs === undefined ? window.setInterval(() => (clock.value = Date.now()), 1_000) : undefined
})
onBeforeUnmount(() => window.clearInterval(handle))

const remaining = computed(() => props.deadlineMs - (props.nowMs ?? clock.value))
const expired = computed(() => remaining.value <= 0)
const duration = computed(() => {
  const seconds = Math.ceil(Math.abs(remaining.value) / 1_000)
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, "0")).join(":")
})
</script>

<template>
  <span v-if="!Number.isFinite(remaining)" class="text-sm text-muted-foreground">Срок не задан</span>
  <div
    v-else
    role="timer"
    :aria-label="props.label"
    data-slot="sla-timer"
    :class="cn('inline-flex min-w-0 flex-wrap items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm', expired ? 'border-warning/35 bg-warning-soft text-warning' : 'bg-muted')"
  >
    <ClockIcon aria-hidden="true" class="size-4" /><span>{{ expired ? "Просрочено на" : "Осталось" }}</span><span class="font-mono tabular-nums">{{ duration }}</span>
  </div>
</template>
