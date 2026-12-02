<script setup lang="ts">
import { BellIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import type { InboxNotice } from "./types"

/*
 * Входящие уведомления — как NotificationInbox в React-ките. onReadChange(id, read) обязателен;
 * «Прочитать все» — если передан onReadAll, заголовок-кнопка — если передан onOpen.
 */
const props = defineProps<{
  items: readonly InboxNotice[]
  onReadChange: (id: string, read: boolean) => void
  onReadAll?: () => void
  onOpen?: (id: string) => void
  class?: HTMLAttributes["class"]
}>()
const unread = computed(() => props.items.filter((item) => item.unread).length)
</script>

<template>
  <section aria-label="Входящие уведомления" data-slot="notification-inbox" :class="cn('w-full min-w-0 rounded-xl border bg-card', props.class)">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
      <p class="flex items-center gap-2 text-sm font-medium"><BellIcon aria-hidden="true" class="size-4" /> Уведомления <span role="status" class="rounded-md bg-muted px-2 py-0.5 tabular-nums text-muted-foreground">Новых: {{ unread }}</span></p>
      <Button v-if="props.onReadAll" variant="ghost" size="sm" :disabled="!unread" @click="props.onReadAll()">Прочитать все</Button>
    </div>
    <ul v-if="props.items.length" class="divide-y divide-border">
      <li v-for="item in props.items" :key="item.id" :class="cn('flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-3', item.unread && 'bg-muted/40')">
        <div class="min-w-0 basis-48 grow">
          <button v-if="props.onOpen" type="button" class="max-w-full break-words text-left text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring" @click="props.onOpen(item.id)">{{ item.title }}</button>
          <span v-else class="break-words text-sm font-medium">{{ item.title }}</span>
          <p v-if="item.description" class="break-words text-sm text-muted-foreground">{{ item.description }}</p>
          <p v-if="item.timeLabel" class="mt-0.5 text-xs text-muted-foreground">{{ item.timeLabel }}</p>
        </div>
        <Button variant="outline" size="sm" :aria-label="`${item.unread ? 'Прочитать' : 'Вернуть в новые'}: ${item.title}`" @click="props.onReadChange(item.id, item.unread)">
          {{ item.unread ? "Прочитать" : "Вернуть в новые" }}
        </Button>
      </li>
    </ul>
    <p v-else class="p-3 text-sm text-muted-foreground">Уведомлений пока нет</p>
  </section>
</template>
