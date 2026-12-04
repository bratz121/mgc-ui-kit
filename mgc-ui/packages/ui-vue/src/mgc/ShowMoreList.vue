<script setup lang="ts" generic="T">
import { ChevronDownIcon } from "@lucide/vue"
import { computed, ref, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"

/* Список «под кат»: первые initial, остальное — по кнопке «Показать ещё K». Элемент — слот #item="{ item, index }". */
const props = withDefaults(defineProps<{ items: T[]; initial?: number; step?: number; class?: HTMLAttributes["class"] }>(), {
  initial: 5,
  step: undefined,
})
defineSlots<{ item(p: { item: T; index: number }): unknown }>()
const count = ref(props.initial)
const rest = computed(() => props.items.length - count.value)
const expanded = computed(() => count.value > props.initial)
</script>

<template>
  <div :class="cn('flex flex-col gap-2', props.class)">
    <ul class="flex flex-col">
      <li v-for="(it, i) in props.items.slice(0, count)" :key="i"><slot name="item" :item="it" :index="i" /></li>
    </ul>
    <div v-if="rest > 0 || expanded" class="flex gap-2">
      <Button v-if="rest > 0" variant="ghost" size="sm" @click="count = props.step ? count + props.step : props.items.length">
        <ChevronDownIcon data-icon="inline-start" />
        Показать ещё {{ props.step ? Math.min(props.step, rest) : rest }}
        <span class="text-muted-foreground tabular-nums">из {{ props.items.length }}</span>
      </Button>
      <Button v-if="expanded" variant="ghost" size="sm" @click="count = props.initial">Свернуть</Button>
    </div>
  </div>
</template>
