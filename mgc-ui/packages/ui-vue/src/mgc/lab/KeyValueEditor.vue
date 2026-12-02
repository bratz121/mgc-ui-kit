<script setup lang="ts">
import { PlusIcon, XIcon } from "@lucide/vue"
import { computed, useId } from "vue"

import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import type { KeyValueEntry } from "./types"

/* Пары «параметр — значение» — как KeyValueEditor в React-ките. v-model — список; повтор названия — предупреждение. Событие add — «Добавить параметр». */
const props = withDefaults(defineProps<{ label?: string }>(), { label: "Дополнительные параметры" })
const model = defineModel<KeyValueEntry[]>({ default: () => [] })
const emit = defineEmits<{ add: [] }>()
const id = useId()
const keys = computed(() => model.value.map((item) => item.key.trim().toLocaleLowerCase("ru-RU")))
const duplicate = (index: number) => Boolean(keys.value[index] && keys.value.filter((key) => key === keys.value[index]).length > 1)
function set(itemId: string, patch: Partial<KeyValueEntry>) {
  model.value = model.value.map((entry) => (entry.id === itemId ? { ...entry, ...patch } : entry))
}
</script>

<template>
  <fieldset data-slot="key-value-editor" class="grid min-w-0 gap-2">
    <legend class="mb-2 text-sm font-medium">{{ props.label }}</legend>
    <div v-for="(item, index) in model" :key="item.id" class="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg bg-muted/40 p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
      <Input
        class="col-span-2 sm:col-span-1"
        :aria-label="`Параметр ${index + 1}`"
        :aria-invalid="duplicate(index) || undefined"
        :aria-describedby="duplicate(index) ? `${id}-${index}` : undefined"
        :model-value="item.key"
        placeholder="Название"
        @update:model-value="set(item.id, { key: String($event ?? '') })"
      />
      <Input :aria-label="`Значение параметра ${index + 1}`" :model-value="item.value" placeholder="Значение" @update:model-value="set(item.id, { value: String($event ?? '') })" />
      <Button size="icon-sm" variant="ghost" :aria-label="`Убрать параметр ${index + 1}`" @click="model = model.filter((entry) => entry.id !== item.id)"><XIcon /></Button>
      <p v-if="duplicate(index)" :id="`${id}-${index}`" class="col-span-full text-sm text-warning">Название параметра уже используется.</p>
    </div>
    <Button class="justify-self-start" variant="outline" size="sm" @click="emit('add')"><PlusIcon data-icon="inline-start" />Добавить параметр</Button>
  </fieldset>
</template>
