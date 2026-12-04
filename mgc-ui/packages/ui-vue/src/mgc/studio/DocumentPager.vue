<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed, ref } from "vue"
import { ArrowLeftIcon, ArrowRightIcon, MinusIcon, PlusIcon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"
import NativeSelect from "@/components/form/NativeSelect.vue"
import type { DocumentSheet } from "./documents"

const props = withDefaults(defineProps<{ sheets: readonly DocumentSheet[]; label?: string }>(), { label: "Просмотр документа" })
const model = defineModel<string>({ default: "" })
defineSlots<{ default(props: { sheet: DocumentSheet; index: number }): unknown }>()
const zoom = ref(100)
const index = computed(() => Math.max(0, props.sheets.findIndex((sheet) => sheet.id === model.value)))
const sheet = computed(() => props.sheets[index.value])
function move(offset: number) {
  const target = props.sheets[index.value + offset]
  if (target) model.value = target.id
}
function navigate(event: KeyboardEvent) {
  if (event.currentTarget !== event.target || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const offset = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0
  if (!offset || !props.sheets[index.value + offset]) return
  event.preventDefault()
  move(offset)
}
</script>

<template>
  <section :aria-label="props.label" class="grid min-w-0 gap-2 rounded-xl border bg-card p-3">
    <template v-if="sheet">
      <div :class="layout.toolbar">
        <Button type="button" variant="ghost" size="icon-sm" aria-label="Предыдущая страница" :disabled="!index" @click="move(-1)"><ArrowLeftIcon aria-hidden="true" /></Button>
        <NativeSelect aria-label="Страница документа" class="max-w-full" :model-value="sheet.id" @update:model-value="model = $event ?? ''">
          <option v-for="(item, i) in props.sheets" :key="item.id" :value="item.id">{{ i + 1 }}. {{ item.label }}</option>
        </NativeSelect>
        <Button type="button" variant="ghost" size="icon-sm" aria-label="Следующая страница" :disabled="index === props.sheets.length - 1" @click="move(1)"><ArrowRightIcon aria-hidden="true" /></Button>
        <span role="status" class="ml-auto shrink-0 text-xs tabular-nums text-muted-foreground">{{ index + 1 }} из {{ props.sheets.length }}</span>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        <Button type="button" variant="outline" size="icon-sm" aria-label="Уменьшить масштаб" :disabled="zoom <= 75" @click="zoom -= 25"><MinusIcon aria-hidden="true" /></Button>
        <Button type="button" variant="ghost" size="sm" :aria-label="'Сбросить масштаб: ' + zoom + '%'" @click="zoom = 100">{{ zoom }}%</Button>
        <Button type="button" variant="outline" size="icon-sm" aria-label="Увеличить масштаб" :disabled="zoom >= 200" @click="zoom += 25"><PlusIcon aria-hidden="true" /></Button>
      </div>
      <div role="region" :aria-label="'Страница: ' + sheet.label" tabindex="0" class="min-w-0 overflow-auto rounded-lg border bg-muted/40 p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring" @keydown="navigate">
        <div data-slot="document-page" class="mx-auto w-full min-w-0 rounded-md border bg-card p-3" :style="{ zoom: zoom / 100 }"><slot :sheet="sheet" :index="index" /></div>
      </div>
    </template>
    <p v-else class="text-sm text-muted-foreground">В документе пока нет страниц.</p>
  </section>
</template>
