<script setup lang="ts">
import { ChevronRightIcon } from "@lucide/vue"
import { computed, ref, useTemplateRef, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { treeKey, treeRows, type TreeNode } from "./logic"

/*
 * Дерево: площадка → участок → линия → оборудование — как TreeView в React-ките. v-model — id выбранного узла.
 * ↑ ↓ Home End — по строкам, → ← — раскрыть, свернуть, к родителю, Enter и пробел — выбрать.
 */
const props = withDefaults(
  defineProps<{
    nodes: TreeNode[]
    /** Узлы, раскрытые сначала. */
    defaultExpanded?: string[]
    query?: string
    /** Доступное имя: «Оборудование». */
    label: string
    emptyText?: string
    class?: HTMLAttributes["class"]
  }>(),
  { defaultExpanded: () => [], query: "", emptyText: "Ничего не найдено" }
)
const model = defineModel<string>()
const root = useTemplateRef<HTMLElement>("root")
const expanded = ref(new Set(props.defaultExpanded))
const active = ref<string>()
const rows = computed(() => treeRows(props.nodes, expanded.value, props.query))
const stop = computed(() => {
  const has = (id?: string) => rows.value.some((r) => r.node.id === id)
  return has(active.value) ? active.value : has(model.value) ? model.value : rows.value[0]?.node.id
})

function toggle(id: string) {
  const next = new Set(expanded.value)
  if (!next.delete(id)) next.add(id)
  expanded.value = next
}
function select(node: TreeNode) {
  if (!node.disabled) model.value = node.id
}
function onKeydown(e: KeyboardEvent) {
  const id = (e.target as HTMLElement).dataset.id
  if (!id || e.ctrlKey || e.metaKey || e.altKey) return
  const action = treeKey(rows.value, id, e.key)
  if (!action) return
  e.preventDefault()
  if (action.toggle) toggle(action.toggle)
  if (action.select) model.value = action.select
  if (action.focus) [...root.value!.querySelectorAll<HTMLElement>("[data-id]")].find((el) => el.dataset.id === action.focus)?.focus()
}
</script>

<template>
  <p v-if="!rows.length" data-slot="tree-view" :class="cn('px-2 py-3 text-sm text-muted-foreground', props.class)">{{ props.emptyText }}</p>
  <div v-else ref="root" data-slot="tree-view" role="tree" :aria-label="props.label" :class="cn('flex w-full min-w-0 flex-col gap-0.5', props.class)" @keydown="onKeydown">
    <div
      v-for="{ node, level, position, size, branch, open } in rows"
      :key="node.id"
      role="treeitem"
      :data-id="node.id"
      :tabindex="node.id === stop ? 0 : -1"
      :aria-level="level"
      :aria-posinset="position"
      :aria-setsize="size"
      :aria-expanded="branch ? open : undefined"
      :aria-selected="node.id === model"
      :aria-disabled="node.disabled || undefined"
      :style="{ paddingLeft: `${(level - 1) * 1.25}rem` }"
      class="flex min-h-8 min-w-0 cursor-default items-center gap-1 rounded-md pr-2 text-sm outline-none select-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-disabled:text-muted-foreground aria-selected:bg-selected aria-selected:font-medium pointer-coarse:min-h-11"
      @focus="active = node.id"
      @click="select(node)"
    >
      <span v-if="branch" aria-hidden="true" class="flex size-8 shrink-0 items-center justify-center text-muted-foreground pointer-coarse:size-11" @click.stop="toggle(node.id)">
        <ChevronRightIcon :class="cn('size-4 transition-transform motion-reduce:transition-none', open && 'rotate-90')" />
      </span>
      <span v-else aria-hidden="true" class="size-8 shrink-0 pointer-coarse:size-11" />
      <span class="min-w-0 flex-1 break-words">{{ node.label }}</span>
      <span v-if="node.meta" class="shrink-0 text-xs text-muted-foreground tabular-nums">{{ node.meta }}</span>
    </div>
  </div>
</template>
