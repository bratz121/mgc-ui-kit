<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue"
import { computed } from "vue"

import { cn } from "@/lib/utils"
import type { PlatformPage } from "../types"
import Branch from "./Branch.vue"
import PageLink from "./PageLink.vue"

/* Дерево разделов: разделы с одной группой подряд — сворачиваемая ветка. */
const props = defineProps<{ pages: PlatformPage[]; activePageId: string; openGroups: Set<string> }>()
const emit = defineEmits<{ navigate: [id: string]; toggleGroup: [title: string] }>()

type Node = { key: string; page?: PlatformPage; title: string; pages: PlatformPage[] }
const tree = computed(() => {
  const out: Node[] = []
  for (const page of props.pages) {
    const last = out[out.length - 1]
    if (!page.group) out.push({ key: page.id, page, title: page.title, pages: [] })
    else if (last && !last.page && last.title === page.group) last.pages.push(page)
    else out.push({ key: `g-${page.group}`, title: page.group, pages: [page] })
  }
  return out
})
const hasActive = (n: Node) => n.pages.some((p) => p.id === props.activePageId)
/** Сумма счётчиков ветки; счётчиков нет — число разделов. */
const total = (n: Node) => {
  const sum = n.pages.reduce((s, p) => s + (typeof p.badge === "number" ? p.badge : 0), 0)
  return sum > 0 ? sum.toLocaleString("ru-RU") : n.pages.length
}
</script>

<template>
  <ul class="relative flex flex-col">
    <li v-for="(node, i) in tree" :key="node.key" class="relative pl-3.5">
      <Branch :last="i === tree.length - 1" />
      <PageLink v-if="node.page" :page="node.page" :active="node.page.id === props.activePageId" @navigate="(id) => emit('navigate', id)" />
      <template v-else>
        <button
          type="button"
          :aria-expanded="props.openGroups.has(node.title)"
          :class="
            cn(
              'flex min-h-9 w-full items-center gap-2 rounded-lg py-1.5 pr-2 pl-3 text-left text-[14px] text-sidebar-foreground/65 transition-colors outline-none hover:bg-sidebar-foreground/[0.06] hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring pointer-coarse:min-h-11',
              hasActive(node) && !props.openGroups.has(node.title) && 'text-sidebar-foreground'
            )
          "
          @click="emit('toggleGroup', node.title)"
        >
          <span class="min-w-0 flex-1 truncate">{{ node.title }}</span>
          <span v-if="!props.openGroups.has(node.title)" class="text-xs text-sidebar-foreground/50 tabular-nums">{{ total(node) }}</span>
          <ChevronDownIcon
            :class="cn('size-3.5 shrink-0 text-sidebar-foreground/50 transition-transform duration-200', props.openGroups.has(node.title) && 'rotate-180')"
          />
        </button>
        <ul v-if="props.openGroups.has(node.title)" class="relative ml-4 flex animate-in flex-col duration-200 fade-in slide-in-from-top-1">
          <li v-for="(p, j) in node.pages" :key="p.id" class="relative pl-3.5">
            <Branch :last="j === node.pages.length - 1" />
            <PageLink :page="p" :active="p.id === props.activePageId" @navigate="(id) => emit('navigate', id)" />
          </li>
        </ul>
      </template>
    </li>
  </ul>
</template>
