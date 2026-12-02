<script setup lang="ts">
import { ref } from "vue"
import { DocumentPager, FileTransferQueue, type FileTransfer, type FileTransferAction, type FileTransferState } from "@mgc/ui-vue"

const sheets = [
  { id: "summary", label: "Титульный лист", text: "Паспорт привода ПР-114. Участок № 4." },
  { id: "checklist", label: "Карта контроля", text: "Проверьте уровень вибрации, затяжку крепежа и чистоту фильтра." },
  { id: "revision", label: "Ревизии", text: "Ревизия 02 — заменён приводной ремень." },
]
const sheet = ref("summary")
const files = ref<FileTransfer[]>([
  { id: "passport", label: "Паспорт привода.pdf", state: "done", progress: 100 },
  { id: "snapshot", label: "Показания прибора.csv", state: "uploading", progress: 45 },
  { id: "photo", label: "Фото зоны осмотра.jpg", state: "error", progress: 17, detail: "Передача прервалась" },
])
const states: Record<Exclude<FileTransferAction, "remove">, FileTransferState> = { pause: "paused", start: "uploading", resume: "uploading", retry: "uploading" }
function update(id: string, action: FileTransferAction) {
  if (action === "remove") files.value = files.value.filter((file) => file.id !== id)
  else files.value = files.value.map((file) => file.id === id ? { ...file, state: states[action], detail: undefined, progress: action === "retry" ? 0 : file.progress } : file)
}
</script>

<template>
  <div class="grid w-full min-w-0 items-start gap-3 lg:grid-cols-2">
    <DocumentPager v-model="sheet" :sheets="sheets">
      <template #default="{ index }">
        <h4 class="mb-2 font-semibold">{{ sheets[index].label }}</h4>
        <p class="text-sm">{{ sheets[index].text }}</p>
      </template>
    </DocumentPager>
    <FileTransferQueue :items="files" @action="update" />
  </div>
</template>
