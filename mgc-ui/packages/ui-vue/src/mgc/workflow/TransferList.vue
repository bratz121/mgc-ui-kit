<script setup lang="ts">
import { computed, ref, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import SearchField from "./SearchField.vue"
import type { TransferOption } from "./types"

/*
 * Перенос между списками — как TransferList в React-ките. v-model — массив id выбранных.
 * В каждом списке свой поиск; «Добавить видимые» / «Убрать видимые» переносят то, что сейчас показано.
 */
const props = defineProps<{ items: readonly TransferOption[]; label: string; disabled?: boolean; class?: HTMLAttributes["class"] }>()
const model = defineModel<string[]>({ default: () => [] })
const queries = ref(["", ""])
const selected = computed(() => new Set(model.value))
const norm = (text: string) => text.toLocaleLowerCase("ru-RU")

const sides = computed(() => ["Доступные", "Выбранные"].map((title, side) => {
  const query = norm(queries.value[side].trim())
  const section = props.items.filter((item) => selected.value.has(item.id) === (side === 1))
  const visible = section.filter((item) => norm(`${item.label} ${item.description ?? ""}`).includes(query))
  return { title, side, section, visible, movable: visible.filter((item) => !item.disabled).map((item) => item.id), verb: side === 0 ? "Добавить" : "Убрать" }
}))

function change(event: MouseEvent, ids: string[], add: boolean) {
  ;(event.currentTarget as HTMLElement).closest("fieldset")?.querySelector("input")?.focus()
  const next = new Set(model.value)
  for (const id of ids) if (add) next.add(id); else next.delete(id)
  model.value = [...next]
}
</script>

<template>
  <section :aria-label="props.label" data-slot="transfer-list" :class="cn('grid w-full min-w-0 gap-3 md:grid-cols-2', props.class)">
    <fieldset v-for="s in sides" :key="s.title" class="min-w-0 rounded-xl border bg-card p-3">
      <legend class="px-1 text-sm font-medium">{{ s.title }} <span class="text-muted-foreground">· {{ s.section.length }}</span></legend>
      <SearchField v-model="queries[s.side]" :label="`Поиск: ${s.title.toLowerCase()}`" placeholder="По названию" :disabled="props.disabled" />
      <ul class="mt-2 grid min-h-24 gap-1" :aria-label="s.title">
        <li v-for="item in s.visible" :key="item.id" class="flex min-w-0 items-center justify-between gap-2 rounded-md bg-muted/50 px-2 py-1">
          <span class="min-w-0 break-words text-sm">{{ item.label }}<small v-if="item.description" class="block text-muted-foreground">{{ item.description }}</small></span>
          <Button variant="outline" size="sm" :aria-label="`${s.verb}: ${item.label}`" :disabled="props.disabled || item.disabled" @click="change($event, [item.id], s.side === 0)">{{ s.verb }}</Button>
        </li>
        <li v-if="!s.visible.length" class="self-start p-2 text-sm text-muted-foreground">{{ queries[s.side].trim() ? "Ничего не найдено" : "Список пуст" }}</li>
      </ul>
      <Button class="mt-2" variant="secondary" size="sm" :disabled="props.disabled || !s.movable.length" @click="change($event, s.movable, s.side === 0)">{{ s.verb }} видимые ({{ s.movable.length }})</Button>
    </fieldset>
  </section>
</template>
