<script setup lang="ts">
import { ArrowDownIcon, FileIcon, XIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import type { AttachmentItem } from "./types"

/* Вложения — как AttachmentList в React-ките. Кнопки «Скачать» и «Убрать» — если переданы onDownload и onRemove. */
const props = defineProps<{ items: readonly AttachmentItem[]; onDownload?: (id: string) => void; onRemove?: (id: string) => void; class?: HTMLAttributes["class"] }>()
</script>

<template>
  <section aria-label="Вложения" data-slot="attachment-list" :class="cn('w-full min-w-0 rounded-xl border bg-card', props.class)">
    <ul v-if="props.items.length" class="divide-y divide-border">
      <li v-for="item in props.items" :key="item.id" class="flex min-w-0 items-center gap-2 p-2.5">
        <FileIcon aria-hidden="true" class="size-4 shrink-0 text-muted-foreground" />
        <span class="min-w-0 flex-1 break-words text-sm font-medium">{{ item.name }}<small v-if="item.detail" class="block text-muted-foreground">{{ item.detail }}</small></span>
        <Button v-if="props.onDownload" variant="outline" size="icon-sm" :aria-label="`Скачать ${item.name}`" @click="props.onDownload(item.id)"><ArrowDownIcon /></Button>
        <Button v-if="props.onRemove" variant="ghost" size="icon-sm" :aria-label="`Убрать ${item.name}`" @click="props.onRemove(item.id)"><XIcon /></Button>
      </li>
    </ul>
    <p v-else class="p-3 text-sm text-muted-foreground">Вложений нет</p>
  </section>
</template>
