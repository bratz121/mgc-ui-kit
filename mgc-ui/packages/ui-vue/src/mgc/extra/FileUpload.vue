<script setup lang="ts">
import { fileUpload } from "@kit/recipes/file-upload"
import { layout } from "@kit/recipes/layout"
import { FileIcon, Trash2Icon, UploadIcon } from "@lucide/vue"
import { computed, ref, useId, useTemplateRef, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { buttonVariants } from "@/components/button/variants"
import { cn } from "@/lib/utils"
import FileThumb from "./FileThumb.vue"
import { addFiles, fileKey, formatBytes } from "./logic"

/*
 * Выбор файлов: кнопкой, перетаскиванием, камерой телефона (capture="environment") — как FileUpload в React-ките.
 * v-model: File[]. Проверяет тип, размер, число и повторы — и при перетаскивании тоже. Отправляет файлы приложение.
 */
defineOptions({ inheritAttrs: false })
const props = defineProps<{
  accept?: string
  multiple?: boolean
  /** Байт на файл. */
  maxSize?: number
  maxFiles?: number
  /** На телефоне сразу открыть камеру. */
  capture?: "environment" | "user"
  label?: string
  /** Что подходит: «Фото до 10 МБ, не больше 5». */
  hint?: string
  /** Для FieldLabel for. */
  id?: string
  disabled?: boolean
  class?: HTMLAttributes["class"]
}>()
const model = defineModel<File[]>({ default: () => [] })
const auto = useId()
const inputId = computed(() => props.id ?? auto)
const errors = ref<string[]>([])
const over = ref(false)
const input = useTemplateRef<HTMLInputElement>("input")

function add(list: FileList | null | undefined) {
  if (props.disabled || !list?.length) return
  const next = addFiles(model.value, [...list], props)
  errors.value = next.errors
  model.value = next.files
}
function onChange(e: Event) {
  const el = e.target as HTMLInputElement
  add(el.files)
  // тот же файл можно выбрать ещё раз
  el.value = ""
}
function onDragover() {
  if (!props.disabled) over.value = true
}
function onDragleave(e: DragEvent) {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) over.value = false
}
function onDrop(e: DragEvent) {
  over.value = false
  add(e.dataTransfer?.files)
}
function remove(i: number) {
  errors.value = []
  model.value = model.value.filter((_, j) => j !== i)
  input.value?.focus()
}
</script>

<template>
  <div data-slot="file-upload" :class="cn(layout.stack, props.class)">
    <div
      :data-over="over || undefined"
      :class="
        cn(
          fileUpload.dropzone,
          props.disabled && 'opacity-50'
        )
      "
      @dragover.prevent="onDragover"
      @dragleave="onDragleave"
      @drop.prevent="onDrop"
    >
      <UploadIcon aria-hidden="true" class="size-5 text-muted-foreground" />
      <input
        v-bind="$attrs"
        :id="inputId"
        ref="input"
        type="file"
        :accept="props.accept"
        :multiple="props.multiple"
        :capture="props.capture"
        :disabled="props.disabled"
        class="peer sr-only"
        @change="onChange"
      />
      <label
        :for="inputId"
        :class="
          cn(
            buttonVariants({ variant: 'outline' }),
            fileUpload.pickButton
          )
        "
        >{{ props.label ?? (props.multiple ? "Выбрать файлы" : "Выбрать файл") }}</label
      >
      <p class="text-xs text-muted-foreground">{{ props.hint ?? "Или перетащите сюда" }}</p>
    </div>

    <ul v-if="errors.length" role="alert" :class="fileUpload.errors">
      <li v-for="(e, i) in errors" :key="i">{{ e }}</li>
    </ul>

    <ul v-if="model.length" aria-label="Выбранные файлы" :class="fileUpload.list">
      <li v-for="(file, i) in model" :key="`${fileKey(file)}/${i}`" class="flex items-center gap-3 border-b p-2 last:border-b-0">
        <FileThumb v-if="file.type.startsWith('image/')" :file="file" />
        <span v-else aria-hidden="true" class="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
          <FileIcon class="size-5" />
        </span>
        <span class="flex min-w-0 flex-1 flex-col">
          <span class="truncate text-sm font-medium" :title="file.name">{{ file.name }}</span>
          <span class="text-xs text-muted-foreground tabular-nums">{{ formatBytes(file.size) }}</span>
        </span>
        <Button variant="ghost" size="icon-sm" :disabled="props.disabled" :aria-label="`Убрать ${file.name}`" @click="remove(i)"><Trash2Icon /></Button>
      </li>
    </ul>
  </div>
</template>
