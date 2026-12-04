<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { ref, useId } from "vue"

import Button from "@/components/button/Button.vue"
import { Kbd } from "@/components/form"

/* Запись сочетания клавиш — как KeyboardShortcutInput в React-ките. v-model — массив клавиш («Ctrl», «S»). Escape отменяет запись. */
const props = withDefaults(defineProps<{ label?: string }>(), { label: "Сочетание клавиш" })
const model = defineModel<string[]>({ default: () => [] })
const recording = ref(false)
const id = useId()

function onKeydown(event: KeyboardEvent) {
  if (!recording.value || event.key === "Tab") return
  if (event.key === "Escape") {
    event.preventDefault()
    event.stopPropagation()
    recording.value = false
    return
  }
  if (event.repeat || event.isComposing || ["Control", "Shift", "Alt", "Meta"].includes(event.key)) return
  if (!event.ctrlKey && !event.altKey && !event.metaKey && !/^F\d+$/.test(event.key)) return
  event.preventDefault()
  event.stopPropagation()
  const key = event.key === " " ? "Пробел" : event.key.length === 1 ? event.key.toLocaleUpperCase("ru-RU") : event.key
  model.value = [event.ctrlKey && "Ctrl", event.altKey && "Alt", event.shiftKey && "Shift", event.metaKey && "Meta", key].filter((item): item is string => Boolean(item))
  recording.value = false
}
</script>

<template>
  <section :aria-labelledby="id" data-slot="keyboard-shortcut-input" class="grid min-w-0 gap-2">
    <p :id="id" class="text-sm font-medium">{{ props.label }}</p>
    <div :class="layout.wrapRow">
      <div role="status" class="inline-flex min-h-8 flex-wrap items-center gap-1">
        <span v-if="recording" class="text-sm">Нажмите сочетание, Escape отменяет.</span>
        <template v-else-if="model.length"><Kbd v-for="key in model" :key="key">{{ key }}</Kbd></template>
        <span v-else class="text-sm text-muted-foreground">Не назначено</span>
      </div>
      <Button variant="outline" size="sm" :aria-pressed="recording" @click="recording = !recording" @blur="recording = false" @keydown="onKeydown">Записать</Button>
      <Button variant="ghost" size="sm" :disabled="!model.length" @click="model = []">Сбросить сочетание</Button>
    </div>
  </section>
</template>
