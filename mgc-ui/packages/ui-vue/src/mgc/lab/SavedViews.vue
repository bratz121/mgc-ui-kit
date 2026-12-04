<script setup lang="ts">
import { labData } from "@kit/recipes/lab-data"
import { PlusIcon, XIcon } from "@lucide/vue"
import { computed, ref, useId } from "vue"

import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import type { SavedView } from "./types"

/*
 * Сохранённые виды реестра — как SavedViews в React-ките. v-model — id текущего вида.
 * onSave(label) — сохранить новый; onRemove(id) — удалить (кроме protected).
 */
const props = defineProps<{ views: readonly SavedView[]; onSave: (label: string) => void; onRemove?: (id: string) => void }>()
const model = defineModel<string>({ default: "" })
const draft = ref("")
const message = useId()
const label = computed(() => draft.value.trim())
const duplicate = computed(() => props.views.some((view) => view.label.trim().toLocaleLowerCase("ru-RU") === label.value.toLocaleLowerCase("ru-RU")))

function submit() {
  if (!label.value || duplicate.value) return
  props.onSave(label.value)
  draft.value = ""
}
</script>

<template>
  <section aria-label="Сохранённые виды" data-slot="saved-views" class="grid min-w-0 gap-3">
    <ul class="flex flex-wrap gap-2" aria-label="Виды реестра">
      <li v-for="view in props.views" :key="view.id" :class="labData.savedView">
        <Button size="sm" :variant="model === view.id ? 'secondary' : 'outline'" class="max-w-56 min-w-0" :aria-pressed="model === view.id" @click="model = view.id"><span class="truncate">{{ view.label }}</span></Button>
        <Button v-if="props.onRemove && !view.protected" size="icon-sm" variant="ghost" :aria-label="`Удалить вид «${view.label}»`" @click="props.onRemove(view.id)"><XIcon /></Button>
      </li>
    </ul>
    <form class="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]" @submit.prevent="submit">
      <Input
        v-model="draft"
        aria-label="Название нового вида"
        :aria-invalid="duplicate || undefined"
        :aria-describedby="duplicate ? message : undefined"
        :maxlength="48"
        placeholder="Название нового вида"
      />
      <Button type="submit" :disabled="!label || duplicate"><PlusIcon data-icon="inline-start" />Сохранить вид</Button>
      <p v-if="duplicate" :id="message" class="text-sm text-warning sm:col-span-2">Вид с таким названием уже есть.</p>
    </form>
  </section>
</template>
