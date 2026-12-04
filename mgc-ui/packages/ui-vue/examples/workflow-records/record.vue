<script setup lang="ts">
import { ref } from "vue"
import { AttachmentList, ChangeList, NotificationInbox } from "@mgc/ui-vue"

const changes = [{ id: "status", label: "Статус", before: "На осмотре", after: "В работе" }, { id: "owner", label: "Исполнитель", before: null, after: "Мастер смены" }]
const notifications = ref([{ id: "n1", title: "Назначен исполнитель", unread: true, timeLabel: "09:20" }, { id: "n2", title: "Подготовлена карта осмотра", unread: true, timeLabel: "09:16" }])
const attachments = ref([{ id: "report", name: "Карта осмотра.pdf", detail: "1,2 МБ" }, { id: "meter", name: "Показания.csv", detail: "14 КБ" }])
function read(id: string, isRead: boolean) { notifications.value = notifications.value.map((item) => item.id === id ? { ...item, unread: !isRead } : item) }
function readAll() { notifications.value = notifications.value.map((item) => ({ ...item, unread: false })) }
function remove(id: string) { attachments.value = attachments.value.filter((item) => item.id !== id) }
</script>

<template>
  <div class="grid w-full min-w-0 items-start gap-4 lg:grid-cols-2">
    <NotificationInbox :items="notifications" :on-read-change="read" :on-read-all="readAll" />
    <div class="grid min-w-0 gap-3">
      <ChangeList :changes="changes" />
      <AttachmentList :items="attachments" :on-remove="remove" />
    </div>
  </div>
</template>
