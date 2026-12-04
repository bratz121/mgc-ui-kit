<script setup lang="ts">
import { ref } from "vue"
import { Input, TreeView, type TreeNode } from "@mgc/ui-vue"

const nodes: TreeNode[] = [
  {
    id: "lipetsk",
    label: "Липецк",
    children: [
      {
        id: "assembly",
        label: "Участок сборки",
        meta: "3 заявки",
        children: [
          { id: "line-1", label: "Линия сборки №1", children: [{ id: "pr-114", label: "Пресс ПР-114", meta: "2" }, { id: "gm-41", label: "Гайковёрт ГМ-41", meta: "1" }] },
          { id: "line-2", label: "Линия сборки №2" },
        ],
      },
      { id: "paint", label: "Окраска", children: [{ id: "ko-03", label: "Камера КО-03" }] },
      { id: "archive", label: "Списанное оборудование", disabled: true },
    ],
  },
]
const selected = ref("pr-114")
const query = ref("")
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <Input v-model="query" aria-label="Поиск оборудования" placeholder="Поиск оборудования" />
    <TreeView v-model="selected" :nodes="nodes" :query="query" :default-expanded="['lipetsk', 'assembly', 'line-1']" label="Оборудование" />
    <p class="text-sm text-muted-foreground">Выбрано: {{ selected }}</p>
  </div>
</template>
