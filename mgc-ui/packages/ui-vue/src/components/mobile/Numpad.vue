<script setup lang="ts">
import { DeleteIcon } from "@lucide/vue"

import { cn } from "@/lib/utils"

/* Крупная цифровая клавиатура для терминалов: @digit, @backspace, @submit. */
const props = withDefaults(defineProps<{ submitLabel?: string }>(), { submitLabel: "Войти" })
const emit = defineEmits<{ digit: [digit: string]; backspace: []; submit: [] }>()
const KEY =
  "flex h-16 items-center justify-center rounded-2xl bg-muted text-2xl font-medium tabular-nums outline-none transition-colors active:bg-foreground/15 focus-visible:ring-3 focus-visible:ring-ring/50"
</script>

<template>
  <div data-slot="numpad" class="grid grid-cols-3 gap-2">
    <button v-for="k in 9" :key="k" type="button" :class="KEY" @click="emit('digit', String(k))">{{ k }}</button>
    <button type="button" :class="KEY" @click="emit('backspace')"><DeleteIcon class="size-6" /><span class="sr-only">Стереть</span></button>
    <button type="button" :class="KEY" @click="emit('digit', '0')">0</button>
    <button type="button" :class="cn(KEY, 'bg-primary text-base text-primary-foreground active:bg-primary/80')" @click="emit('submit')">
      {{ props.submitLabel }}
    </button>
  </div>
</template>
