<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import { computed, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * TagInput — множественный ввод значений: ввели → Enter → чип → вводите следующее. Как в React-ките.
 * Разделители: Enter, «,», «;», Tab (если в поле есть текст). Вставка списка (из Excel,
 * через запятую или с новой строки) разбивается на отдельные значения.
 * Backspace в пустом поле удаляет последний чип. Дубли не добавляются.
 * v-model: string[]. Ошибка ввода — событие @error (текст или null).
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    placeholder?: string
    /** Вернуть текст ошибки, если значение недопустимо. */
    validate?: (v: string) => string | null
    /** Нормализация перед добавлением (например, toUpperCase для кодов). */
    transform?: (v: string) => string
    max?: number
    /** Моноширинные чипы — для кодов, серийных номеров. */
    mono?: boolean
    disabled?: boolean
    id?: string
    class?: HTMLAttributes["class"]
  }>(),
  { placeholder: "Введите и нажмите Enter", transform: (v: string) => v.trim(), validate: undefined, max: undefined, id: undefined }
)
const model = defineModel<string[]>({ default: () => [] })
const emit = defineEmits<{ error: [message: string | null] }>()

const SPLIT = /[,;\n\t]+/
const draft = ref("")
const input = ref<HTMLInputElement>()
const full = computed(() => props.max !== undefined && model.value.length >= props.max)

function add(raw: string[]) {
  const next = [...model.value]
  let error: string | null = null
  for (const r of raw) {
    const v = props.transform(r)
    if (!v) continue
    if (props.max !== undefined && next.length >= props.max) {
      error = `Не больше ${props.max}`
      break
    }
    if (next.some((x) => x.toLowerCase() === v.toLowerCase())) {
      error = `«${v}» уже добавлено`
      continue
    }
    const e = props.validate?.(v) ?? null
    if (e) {
      error = e
      continue
    }
    next.push(v)
  }
  if (next.length !== model.value.length) model.value = next
  emit("error", error)
  return error === null
}
function commit() {
  if (!draft.value.trim()) return false
  if (add([draft.value])) draft.value = ""
  return true
}
function remove(i: number) {
  model.value = model.value.filter((_, j) => j !== i)
  emit("error", null)
  input.value?.focus()
}
function onInput(e: Event) {
  const v = (e.target as HTMLInputElement).value
  if (SPLIT.test(v)) {
    const parts = v.split(SPLIT)
    const tail = parts.pop() ?? ""
    add(parts)
    draft.value = tail
  } else {
    draft.value = v
    emit("error", null)
  }
}
function onKey(e: KeyboardEvent) {
  if (e.isComposing) return
  if (e.key === "Enter" || (e.key === "Tab" && draft.value.trim())) {
    e.preventDefault()
    commit()
  } else if (e.key === "Backspace" && draft.value === "" && model.value.length) {
    e.preventDefault()
    remove(model.value.length - 1)
  } else if (e.key === "Escape") draft.value = ""
}
function onPaste(e: ClipboardEvent) {
  const text = e.clipboardData?.getData("text") ?? ""
  if (SPLIT.test(text)) {
    e.preventDefault()
    add(text.split(SPLIT))
  }
}
</script>

<template>
  <div
    data-slot="tag-input"
    :aria-invalid="$attrs['aria-invalid'] as boolean | undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :class="
      cn(
        'flex min-h-8 w-full cursor-text flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent px-1.5 py-1 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 dark:bg-input/30',
        props.class
      )
    "
    @click="input?.focus()"
  >
    <span
      v-for="(v, i) in model"
      :key="v"
      :class="cn('inline-flex h-6 max-w-full items-center gap-0.5 rounded-md bg-secondary pr-0.5 pl-2 text-secondary-foreground', props.mono && 'font-mono text-xs')"
    >
      <span class="truncate">{{ v }}</span>
      <button
        type="button"
        :disabled="props.disabled"
        class="inline-flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        @click.stop="remove(i)"
      >
        <XIcon class="size-3" />
        <span class="sr-only">Удалить {{ v }}</span>
      </button>
    </span>
    <input
      :id="props.id"
      ref="input"
      :value="draft"
      :disabled="props.disabled || full"
      :aria-describedby="$attrs['aria-describedby'] as string | undefined"
      :aria-label="$attrs['aria-label'] as string | undefined"
      :aria-invalid="$attrs['aria-invalid'] as boolean | undefined"
      :placeholder="full ? `Максимум ${props.max}` : model.length ? '' : props.placeholder"
      :class="cn('h-6 min-w-24 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed', props.mono && 'font-mono text-xs')"
      @input="onInput"
      @keydown="onKey"
      @paste="onPaste"
      @blur="commit"
    />
  </div>
</template>
