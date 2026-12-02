<script setup lang="ts">
import { CheckIcon, PencilIcon, XIcon } from "@lucide/vue"
import { nextTick, ref, useId, useTemplateRef, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { Spinner } from "@/components/display"
import { cn } from "@/lib/utils"

/*
 * Правка одного значения на месте — как EditInPlace в React-ките. :save="(value) => api.save(value)".
 * Сохраняется только кнопкой или Enter (в многострочном поле — Ctrl + Enter): уход из поля ничего не сохраняет.
 * Ошибка сервера остаётся рядом с полем, введённый текст не пропадает. Новое значение задаёт приложение через value.
 */
const props = withDefaults(
  defineProps<{
    value: string
    /** Сохранить. Промис — ждём ответа; ошибка — поле остаётся открытым. */
    save: (value: string) => unknown
    /** Что правим — доступное имя: «Исполнитель». */
    label: string
    /** Текст ошибки или null. */
    validate?: (value: string) => string | null
    multiline?: boolean
    emptyText?: string
    errorText?: string
    disabled?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  { emptyText: "Не указано", errorText: "Не удалось сохранить. Повторите", validate: undefined }
)
const errorId = useId()
const editing = ref(false)
const draft = ref("")
const pending = ref(false)
const error = ref<string | null>(null)
const trigger = useTemplateRef<HTMLButtonElement>("trigger")
const field = useTemplateRef<HTMLInputElement | HTMLTextAreaElement>("field")

async function start() {
  draft.value = props.value
  error.value = null
  editing.value = true
  await nextTick()
  field.value?.select()
}
async function stop() {
  editing.value = false
  await nextTick()
  trigger.value?.focus()
}
async function commit() {
  if (pending.value) return
  if (draft.value === props.value) return stop()
  error.value = props.validate?.(draft.value) ?? null
  if (error.value) return
  pending.value = true
  try {
    await props.save(draft.value)
    await stop()
  } catch {
    error.value = props.errorText
    field.value?.focus()
  } finally {
    pending.value = false
  }
}
function onInput(e: Event) {
  draft.value = (e.target as HTMLInputElement).value
  error.value = null
}
function onKeydown(e: KeyboardEvent) {
  if (e.isComposing) return
  if (e.key === "Enter" && (!props.multiline || e.ctrlKey || e.metaKey)) {
    e.preventDefault()
    commit()
  } else if (e.key === "Escape") {
    // не закрываем вместе с правкой окно, в котором она стоит
    e.preventDefault()
    e.stopPropagation()
    if (!pending.value) stop()
  }
}
</script>

<template>
  <button
    v-if="!editing"
    ref="trigger"
    type="button"
    data-slot="edit-in-place"
    :disabled="props.disabled"
    :class="
      cn(
        'group/edit -mx-2 inline-flex min-h-8 max-w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none pointer-coarse:min-h-11',
        props.class
      )
    "
    @click="start"
  >
    <span class="sr-only">{{ props.label }}: </span>
    <span :class="cn('min-w-0 break-words whitespace-pre-line', !props.value && 'text-muted-foreground')">{{ props.value || props.emptyText }}</span>
    <PencilIcon v-if="!props.disabled" aria-hidden="true" class="size-3.5 shrink-0 text-muted-foreground" />
    <span v-if="!props.disabled" class="sr-only">, изменить</span>
  </button>
  <div v-else data-slot="edit-in-place" :aria-busy="pending || undefined" :class="cn('flex w-full min-w-0 flex-col gap-1.5', props.class)">
    <div class="flex items-start gap-1">
      <component
        :is="props.multiline ? 'textarea' : 'input'"
        ref="field"
        :type="props.multiline ? undefined : 'text'"
        :value="draft"
        :aria-label="props.label"
        :aria-invalid="!!error || undefined"
        :aria-describedby="error ? errorId : undefined"
        :readonly="pending"
        :class="
          cn(
            'w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base shadow-2xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-warning aria-invalid:ring-3 aria-invalid:ring-warning/20 md:text-sm dark:bg-input/30',
            props.multiline ? 'field-sizing-content min-h-16 py-2' : 'h-8'
          )
        "
        @input="onInput"
        @keydown="onKeydown"
      />
      <Button size="icon" aria-label="Сохранить" :disabled="pending" @click="commit"><Spinner v-if="pending" /><CheckIcon v-else /></Button>
      <Button variant="ghost" size="icon" aria-label="Отменить" :disabled="pending" @click="stop"><XIcon /></Button>
    </div>
    <p v-if="error" :id="errorId" role="alert" class="text-sm text-warning">{{ error }}</p>
  </div>
</template>
