<script setup lang="ts" generic="T extends { id: string }">
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, XIcon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"

const props = withDefaults(defineProps<{ label?: string; minimum?: number; maximum?: number }>(), { label: "Группы полей", minimum: 0, maximum: 10 })
const model = defineModel<readonly T[]>({ required: true })
const emit = defineEmits<{ add: [] }>()
defineSlots<{ default(props: { item: T; index: number }): unknown }>()
function move(index: number, change: number) {
  const target = index + change
  if (target < 0 || target >= model.value.length) return
  const next = [...model.value]
  ;[next[index], next[target]] = [next[target], next[index]]
  model.value = next
}
</script>

<template>
  <fieldset class="grid min-w-0 gap-2">
    <legend class="mb-2 text-sm font-medium">{{ props.label }}</legend>
    <ol class="grid gap-2">
      <li v-for="(item, index) in model" :key="item.id" class="min-w-0 rounded-xl border bg-card p-2.5">
        <div class="mb-2 flex min-w-0 flex-wrap items-center justify-between gap-2">
          <p class="text-sm font-medium">Позиция {{ index + 1 }}</p>
          <div class="flex items-center gap-1">
            <Button type="button" variant="ghost" size="icon-sm" :aria-label="'Поднять позицию ' + (index + 1)" :disabled="!index" @click="move(index, -1)"><ArrowUpIcon aria-hidden="true" /></Button>
            <Button type="button" variant="ghost" size="icon-sm" :aria-label="'Опустить позицию ' + (index + 1)" :disabled="index === model.length - 1" @click="move(index, 1)"><ArrowDownIcon aria-hidden="true" /></Button>
            <Button type="button" variant="ghost" size="icon-sm" :aria-label="'Удалить позицию ' + (index + 1)" :disabled="model.length <= props.minimum" @click="model = model.filter((entry) => entry.id !== item.id)"><XIcon aria-hidden="true" /></Button>
          </div>
        </div>
        <slot :item="item" :index="index" />
      </li>
    </ol>
    <p v-if="!model.length" class="text-sm text-muted-foreground">Добавьте первую позицию.</p>
    <Button type="button" variant="outline" size="sm" class="justify-self-start" :disabled="model.length >= props.maximum" @click="emit('add')">
      <PlusIcon data-icon="inline-start" aria-hidden="true" />Добавить позицию
    </Button>
    <p v-if="model.length >= props.maximum" class="text-xs text-muted-foreground">Достигнут лимит: {{ props.maximum }}.</p>
  </fieldset>
</template>
