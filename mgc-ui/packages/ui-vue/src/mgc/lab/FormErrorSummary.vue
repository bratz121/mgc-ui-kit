<script setup lang="ts">
import { AlertCircleIcon } from "@lucide/vue"
import { useId } from "vue"

import type { FormIssue } from "./types"

/* Сводка ошибок формы — как FormErrorSummary в React-ките. Ссылка ведёт фокус в поле по его id. */
const props = withDefaults(defineProps<{ issues: readonly FormIssue[]; title?: string }>(), { title: "Проверьте поля" })
const id = useId()
function focus(event: MouseEvent, fieldId: string) {
  const target = document.getElementById(fieldId)
  if (!target) return
  event.preventDefault()
  target.focus()
}
</script>

<template>
  <section v-if="props.issues.length" :aria-labelledby="id" data-slot="form-error-summary" class="rounded-xl border border-warning/40 bg-warning-soft p-3">
    <p :id="id" class="flex items-center gap-2 text-sm font-semibold text-warning"><AlertCircleIcon aria-hidden="true" class="size-4" />{{ props.title }}</p>
    <ul class="mt-2 grid gap-1">
      <li v-for="(issue, index) in props.issues" :key="`${issue.fieldId}-${index}`">
        <a class="text-sm text-warning underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring" :href="`#${encodeURIComponent(issue.fieldId)}`" @click="focus($event, issue.fieldId)">{{ issue.message }}</a>
      </li>
    </ul>
  </section>
</template>
