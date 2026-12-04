<script setup lang="ts">
import { computed, ref } from "vue"
import { CircleAlertIcon, CircleCheckIcon, MinusIcon } from "@lucide/vue"
import { rate } from "./labels"
import type { UptimeBucket } from "./types"

const props = defineProps<{ buckets: readonly UptimeBucket[] }>()
const selection = ref<string>()
const percent = new Intl.NumberFormat("ru-RU", { style: "percent", maximumFractionDigits: 2 })
const buckets = computed(() => props.buckets.map((bucket) => {
  const value = rate(bucket)
  return { ...bucket, value, useLabel: value === null ? "нет данных" : percent.format(value) }
}))
const availability = computed(() => {
  const sum = buckets.value.reduce((acc, row) => row.value === null ? acc : { ok: acc.ok + row.ok, total: acc.total + row.total }, { ok: 0, total: 0 })
  return sum.total ? percent.format(sum.ok / sum.total) : "—"
})
const current = computed(() => buckets.value.find((row) => row.id === selection.value) ?? buckets.value.at(-1))
</script>

<template>
  <div class="grid gap-2">
    <p class="text-sm"><strong class="font-semibold">{{ availability }}</strong> <span class="text-muted-foreground">успешных проверок за период</span></p>
    <div v-if="buckets.length" role="group" aria-label="Интервалы проверок" class="flex flex-wrap gap-1">
      <button v-for="bucket in buckets" :key="bucket.id" type="button" :aria-pressed="current?.id === bucket.id"
        :aria-label="bucket.label + ': ' + bucket.useLabel" :title="bucket.label + ': ' + bucket.useLabel"
        class="grid size-9 place-items-center rounded-md border aria-pressed:border-foreground focus-visible:outline-2 focus-visible:outline-ring"
        :class="bucket.value === null ? 'bg-muted text-muted-foreground' : bucket.value === 1 ? 'bg-success-soft text-success' : bucket.value >= .95 ? 'bg-warning-soft text-warning' : 'bg-destructive-soft text-destructive'"
        @click="selection = bucket.id">
        <MinusIcon v-if="bucket.value === null" aria-hidden="true" class="size-4" />
        <CircleCheckIcon v-else-if="bucket.value === 1" aria-hidden="true" class="size-4" />
        <CircleAlertIcon v-else aria-hidden="true" class="size-4" />
      </button>
    </div>
    <p role="status" class="text-xs text-muted-foreground">
      {{ current ? current.label + ": " + current.useLabel + (current.value !== null ? " · " + current.ok + " из " + current.total : "") : "Интервалы ещё не выгружены." }}
    </p>
  </div>
</template>
