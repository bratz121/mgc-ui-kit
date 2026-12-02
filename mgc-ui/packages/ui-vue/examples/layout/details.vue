<script setup lang="ts">
import { ref } from "vue"
import { CopyButton, DescriptionItem, DescriptionList, EditInPlace, StatusBadge } from "@mgc/ui-vue"

const owner = ref("Иванов И. И.")
const note = ref("")
const required = (value: string) => (value.trim() ? null : "Укажите исполнителя")
async function saveOwner(value: string) {
  await new Promise((done) => setTimeout(done, 600))
  if (value.includes("ошибка")) throw new Error("сервер недоступен")
  owner.value = value
}
function saveNote(value: string) {
  note.value = value
}
</script>

<template>
  <DescriptionList :columns="3">
    <DescriptionItem label="Номер">
      <span class="font-mono">ЗН-2026-00481</span>
      <CopyButton text="ЗН-2026-00481" label="Копировать номер заявки" />
    </DescriptionItem>
    <DescriptionItem label="Статус"><StatusBadge status="in_progress" /></DescriptionItem>
    <DescriptionItem label="Оборудование" value="Пресс ПР-114" />
    <DescriptionItem label="Исполнитель">
      <EditInPlace :value="owner" label="Исполнитель" :save="saveOwner" :validate="required" />
    </DescriptionItem>
    <DescriptionItem label="Простой, мин" :value="0" />
    <DescriptionItem label="Закрыта" />
    <DescriptionItem label="Комментарий" wide>
      <EditInPlace :value="note" label="Комментарий" multiline empty-text="Добавить комментарий" :save="saveNote" />
    </DescriptionItem>
  </DescriptionList>
</template>
