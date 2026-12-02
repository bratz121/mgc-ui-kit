<script setup lang="ts">
import { computed, ref, useId } from "vue"

import Input from "@/components/input/Input.vue"
import { cn } from "@/lib/utils"
import type { MentionOption } from "./types"

/* Поле с упоминаниями через @ — как MentionInput в React-ките. v-model — текст; стрелки, Enter, Escape. */
const props = defineProps<{ items: readonly MentionOption[]; label: string; placeholder?: string }>()
const model = defineModel<string>({ default: "" })
const id = useId()
const focused = ref(false)
const dismissed = ref(false)
const index = ref(0)

const token = computed(() => /(?:^|\s)@([\p{L}\p{N}_-]*)$/u.exec(model.value))
const matches = computed(() => {
  if (!token.value) return []
  const query = token.value[1].toLocaleLowerCase("ru-RU")
  return props.items.filter((item) => `${item.label} ${item.handle}`.toLocaleLowerCase("ru-RU").includes(query)).slice(0, 8)
})
const open = computed(() => focused.value && !dismissed.value && matches.value.length > 0)
const active = computed(() => Math.min(index.value, matches.value.length - 1))

function select(item: MentionOption) {
  const start = model.value.length - (token.value?.[1].length ?? 0) - 1
  model.value = `${model.value.slice(0, start)}@${item.handle} `
  dismissed.value = true
  index.value = 0
}
function onInput(value: string | number | undefined) {
  model.value = String(value ?? "")
  index.value = 0
  dismissed.value = false
}
function onKeydown(event: KeyboardEvent) {
  if (!open.value || event.isComposing) return
  if (event.key === "Escape") {
    event.preventDefault()
    event.stopPropagation()
    dismissed.value = true
  }
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault()
    const step = event.key === "ArrowDown" ? 1 : -1
    index.value = (active.value + step + matches.value.length) % matches.value.length
  }
  if (event.key === "Enter") {
    event.preventDefault()
    select(matches.value[active.value])
  }
}
</script>

<template>
  <div data-slot="mention-input" class="relative grid min-w-0 gap-1">
    <Input
      role="combobox"
      :aria-label="props.label"
      aria-autocomplete="list"
      :aria-expanded="open"
      :aria-controls="open ? id : undefined"
      :aria-activedescendant="open ? `${id}-${active}` : undefined"
      :model-value="model"
      :placeholder="props.placeholder"
      @focus="focused = true"
      @blur="focused = false"
      @update:model-value="onInput"
      @keydown="onKeydown"
    />
    <ul v-if="open" :id="id" role="listbox" aria-label="Пользователи для упоминания" class="grid max-h-64 gap-0.5 overflow-auto rounded-lg border bg-popover p-1 text-popover-foreground shadow-sm">
      <li
        v-for="(item, i) in matches"
        :id="`${id}-${i}`"
        :key="item.handle"
        role="option"
        :aria-selected="i === active"
        :class="cn('flex min-w-0 flex-wrap gap-2 rounded-md p-2 text-sm pointer-coarse:min-h-11', i === active && 'bg-selected')"
        @pointerdown.prevent
        @pointermove="index = i"
        @click="select(item)"
      >
        <span class="font-medium">{{ item.label }}</span><span class="text-muted-foreground">@{{ item.handle }}</span>
      </li>
    </ul>
  </div>
</template>
