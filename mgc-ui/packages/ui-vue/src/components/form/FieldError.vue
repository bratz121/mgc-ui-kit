<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Ошибка поля: текст в слоте или список errors ({ message } или строки). Пусто — ничего не выводится. */
const props = defineProps<{ class?: HTMLAttributes["class"]; errors?: (string | { message?: string } | undefined)[] }>()
const messages = computed(() => {
  const list = (props.errors ?? []).map((e) => (typeof e === "string" ? e : e?.message)).filter((m): m is string => !!m)
  return [...new Set(list)]
})
</script>

<template>
  <div v-if="$slots.default || messages.length" role="alert" data-slot="field-error" :class="cn('text-sm font-normal text-destructive', props.class)">
    <slot>
      <template v-if="messages.length === 1">{{ messages[0] }}</template>
      <ul v-else class="ml-4 flex list-disc flex-col gap-1">
        <li v-for="m in messages" :key="m">{{ m }}</li>
      </ul>
    </slot>
  </div>
</template>
