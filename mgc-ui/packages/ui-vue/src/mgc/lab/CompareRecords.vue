<script setup lang="ts">
import { ArrowRightIcon } from "@lucide/vue"
import { computed } from "vue"

import { cn } from "@/lib/utils"
import type { ColumnChoice, ComparisonRecord } from "./types"

/* Сравнение записей по полям — как CompareRecords в React-ките. differencesOnly — только отличающиеся поля; текст пустого результата — prop empty или слот #empty. */
const props = withDefaults(defineProps<{ fields: readonly ColumnChoice[]; records: readonly ComparisonRecord[]; differencesOnly?: boolean; empty?: string }>(), {
  differencesOnly: false,
  empty: "Все значения совпадают",
})
const differs = (fieldId: string) => new Set(props.records.map((record) => record.values[fieldId] || null)).size > 1
const currentFields = computed(() => (props.differencesOnly ? props.fields.filter((field) => differs(field.id)) : props.fields))
</script>

<template>
  <div role="region" aria-label="Сравнение записей" tabindex="0" data-slot="compare-records" class="w-full min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <table class="w-full min-w-80 text-left text-sm">
      <caption class="sr-only">Сравнение записей по полям</caption>
      <thead class="border-b bg-muted">
        <tr>
          <th scope="col" class="p-2.5">Поле</th>
          <th v-for="record in props.records" :key="record.id" scope="col" class="p-2.5">{{ record.title }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="field in currentFields" :key="field.id" :class="cn(differs(field.id) && 'bg-selected/50')">
          <th scope="row" class="p-2.5 font-medium">{{ field.label }}<ArrowRightIcon v-if="differs(field.id)" aria-label="Есть отличия" class="ml-2 inline size-4" /></th>
          <td v-for="record in props.records" :key="record.id" class="break-words p-2.5">{{ record.values[field.id] || "Не задано" }}</td>
        </tr>
      </tbody>
    </table>
    <p v-if="!props.records.length" class="p-3 text-sm text-muted-foreground">Записей для сравнения нет.</p>
    <p v-else-if="!currentFields.length" class="p-3 text-sm text-muted-foreground"><slot name="empty">{{ props.empty }}</slot></p>
  </div>
</template>
