<script setup lang="ts">
import { CircleCheckIcon, InboxIcon, LockIcon, SearchXIcon, ServerCrashIcon, UnplugIcon } from "@lucide/vue"
import { computed, useId, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * Экран результата — как ResultState в React-ките: 404, нет доступа, ошибка сервера, нет связи с оборудованием, успех, пусто.
 * Ошибки — янтарные (warning). Слоты: actions — кнопки, illustration — своя картинка вместо значка, details — код для поддержки.
 */
export type ResultStatus = "404" | "403" | "500" | "offline" | "success" | "empty"

const props = defineProps<{ status: ResultStatus; title?: string; description?: string; class?: HTMLAttributes["class"] }>()

const PRESET = {
  "404": { icon: SearchXIcon, title: "Страница не найдена", description: "Возможно, ссылка устарела или страницу перенесли.", tone: "bg-muted text-muted-foreground" },
  "403": { icon: LockIcon, title: "Нет доступа", description: "У вашей роли нет прав на этот раздел. Обратитесь к администратору модуля.", tone: "bg-muted text-muted-foreground" },
  "500": { icon: ServerCrashIcon, title: "Ошибка сервера", description: "Мы уже знаем о проблеме. Попробуйте обновить страницу через минуту.", tone: "bg-warning-soft text-warning" },
  offline: { icon: UnplugIcon, title: "Нет связи с оборудованием", description: "Данные не обновляются. Проверьте подключение терминала к сети цеха.", tone: "bg-warning-soft text-warning" },
  success: { icon: CircleCheckIcon, title: "Готово", description: "Изменения сохранены.", tone: "bg-success-soft text-success" },
  empty: { icon: InboxIcon, title: "Здесь пока пусто", description: "Когда появятся записи, они будут здесь.", tone: "bg-muted text-muted-foreground" },
} as const

const id = useId()
const preset = computed(() => PRESET[props.status])
const problem = computed(() => props.status === "500" || props.status === "offline")
</script>

<template>
  <section
    data-slot="result-state"
    :data-status="props.status"
    :aria-labelledby="`${id}-title`"
    :role="problem ? 'alert' : undefined"
    :class="cn('mx-auto flex w-full max-w-lg flex-col items-center gap-4 px-4 py-10 text-center', props.class)"
  >
    <slot name="illustration">
      <span aria-hidden="true" :class="cn('flex size-20 items-center justify-center rounded-full', preset.tone)">
        <component :is="preset.icon" class="size-9" :stroke-width="1.75" />
      </span>
    </slot>
    <div class="flex flex-col gap-1.5">
      <p v-if="/^\d+$/.test(props.status)" aria-hidden="true" class="font-mono text-sm font-medium text-muted-foreground tabular-nums">{{ props.status }}</p>
      <h2 :id="`${id}-title`" class="text-xl font-semibold tracking-tight text-balance">{{ props.title ?? preset.title }}</h2>
      <p class="text-sm text-pretty text-muted-foreground">{{ props.description ?? preset.description }}</p>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap justify-center gap-2"><slot name="actions" /></div>
    <p v-if="$slots.details" class="font-mono text-xs break-all text-muted-foreground"><slot name="details" /></p>
  </section>
</template>
