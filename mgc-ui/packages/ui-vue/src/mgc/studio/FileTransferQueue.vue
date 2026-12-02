<script setup lang="ts">
import { computed } from "vue"
import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import Progress from "@/components/display/Progress.vue"
import { ACTION, TRANSFER_LABEL, percent, type FileTransfer, type FileTransferAction } from "./documents"

const props = withDefaults(defineProps<{ items: readonly FileTransfer[]; label?: string; readonly?: boolean }>(), { label: "Очередь файлов" })
const emit = defineEmits<{ action: [id: string, action: FileTransferAction] }>()
const done = computed(() => props.items.filter((item) => item.state === "done").length)
const rows = computed(() => props.items.map((item) => ({ ...item, action: ACTION[item.state] })))
</script>

<template>
  <section :aria-label="props.label" class="rounded-xl border bg-card">
    <p role="status" class="border-b p-3 text-sm font-medium">Готово файлов: {{ done }} из {{ props.items.length }}</p>
    <ul v-if="rows.length" class="divide-y divide-border">
      <li v-for="item in rows" :key="item.id" class="grid min-w-0 gap-2 p-3">
        <div class="flex min-w-0 flex-wrap items-center justify-between gap-2">
          <p class="min-w-0 break-words text-sm font-medium">{{ item.label }}</p>
          <Badge :variant="item.state === 'error' ? 'warning' : item.state === 'done' ? 'success' : 'secondary'">{{ TRANSFER_LABEL[item.state] }}</Badge>
        </div>
        <p v-if="item.detail" class="break-words text-xs text-muted-foreground">{{ item.detail }}</p>
        <Progress v-if="item.state !== 'queued'" :aria-label="'Загрузка: ' + item.label" :value="item.state === 'done' ? 100 : percent(item.progress)" />
        <div v-if="!props.readonly" class="flex flex-wrap gap-2">
          <Button v-if="item.action" type="button" variant="outline" size="sm" :aria-label="item.action.text + ': ' + item.label"
            @click="emit('action', item.id, item.action.id)">{{ item.action.text }}</Button>
          <Button v-if="item.state !== 'uploading'" type="button" variant="ghost" size="sm" :aria-label="'Убрать: ' + item.label" @click="emit('action', item.id, 'remove')">Убрать</Button>
        </div>
      </li>
    </ul>
    <p v-else class="p-3 text-sm text-muted-foreground">Файлов в очереди нет.</p>
  </section>
</template>
