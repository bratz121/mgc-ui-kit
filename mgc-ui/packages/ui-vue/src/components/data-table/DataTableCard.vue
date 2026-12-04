<script setup lang="ts" generic="TData">
import { FlexRender, type Row } from "@tanstack/vue-table"
import { computed } from "vue"

import { cn } from "@/lib/utils"

/* Карточка строки — когда не помещаются даже обязательные колонки. */
const props = defineProps<{ row: Row<TData>; selected: boolean; clickable: boolean; columnsKey: string }>()
const emit = defineEmits<{ open: [] }>()

const parts = computed(() => {
  void props.columnsKey // состав видимых колонок меняется вне Vue-реактивности строки
  const all = props.row.getVisibleCells()
  const cells = all.filter((c) => c.column.columnDef.meta?.mobile !== "hidden")
  const by = (role: string) => cells.find((c) => c.column.columnDef.meta?.mobile === role)
  return {
    title: by("title"),
    subtitle: by("subtitle"),
    badge: by("badge"),
    rest: cells.filter((c) => c.column.id !== "actions" && !["title", "subtitle", "badge"].includes(c.column.columnDef.meta?.mobile ?? "")),
    select: all.find((c) => c.column.id === "select"),
    actions: all.find((c) => c.column.id === "actions"),
  }
})
function onKey(e: KeyboardEvent) {
  if (!props.clickable || e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return
  e.preventDefault()
  emit("open")
}
</script>

<template>
  <div
    role="listitem"
    :data-state="props.selected ? 'selected' : undefined"
    :tabindex="props.clickable ? 0 : undefined"
    :class="
      cn(
        'flex flex-col gap-3 border-b px-4 py-3.5 last:border-b-0 data-[state=selected]:bg-selected',
        props.clickable &&
          'cursor-pointer outline-none focus-visible:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-muted/60'
      )
    "
    @click="props.clickable && emit('open')"
    @keydown="onKey"
  >
    <div class="flex items-start gap-3">
      <div v-if="parts.select" class="pt-0.5"><FlexRender :render="parts.select.column.columnDef.cell" :props="parts.select.getContext()" /></div>
      <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        <div v-if="parts.subtitle" class="text-xs text-muted-foreground">
          <FlexRender :render="parts.subtitle.column.columnDef.cell" :props="parts.subtitle.getContext()" />
        </div>
        <div v-if="parts.title" class="font-medium"><FlexRender :render="parts.title.column.columnDef.cell" :props="parts.title.getContext()" /></div>
      </div>
      <div class="flex shrink-0 items-center gap-1">
        <FlexRender v-if="parts.badge" :render="parts.badge.column.columnDef.cell" :props="parts.badge.getContext()" />
        <div v-if="parts.actions" class="-my-1 -mr-2">
          <FlexRender :render="parts.actions.column.columnDef.cell" :props="parts.actions.getContext()" />
        </div>
      </div>
    </div>
    <dl v-if="parts.rest.length > 0" class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
      <div v-for="c in parts.rest" :key="c.id" class="flex min-w-0 flex-col">
        <dt class="text-xs text-muted-foreground">{{ c.column.columnDef.meta?.label ?? c.column.id }}</dt>
        <dd class="truncate"><FlexRender :render="c.column.columnDef.cell" :props="c.getContext()" /></dd>
      </div>
    </dl>
  </div>
</template>
