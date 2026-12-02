<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { OTP_KEY } from "./context"

/*
 * Ввод кода по ячейкам. Как и в React-ките (input-otp), поле одно — настоящее и прозрачное поверх ячеек:
 * работают вставка, автозаполнение кода из СМС и скринридер.
 * v-model — строка, maxlength — число ячеек, pattern — разрешённые символы (например "^\\d+$"), @complete — введено всё.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    maxlength: number
    pattern?: string
    disabled?: boolean
    class?: HTMLAttributes["class"]
    containerClass?: HTMLAttributes["class"]
  }>(),
  { pattern: undefined }
)
const model = defineModel<string>({ default: "" })
const emit = defineEmits<{ complete: [value: string] }>()

const input = ref<HTMLInputElement>()
const selection = ref<[number, number] | null>(null)

const slots = computed(() =>
  Array.from({ length: props.maxlength }, (_, i) => {
    const char = model.value[i]
    const sel = selection.value
    const active = !!sel && (sel[0] === sel[1] ? i === Math.min(sel[0], props.maxlength - 1) : i >= sel[0] && i < sel[1])
    return { char, active, caret: active && char === undefined }
  })
)
provide(OTP_KEY, slots)

/** Курсор стоит на заполненной ячейке — выделяем её, чтобы новый символ заменил старый. */
function syncSelection() {
  const el = input.value
  if (!el || document.activeElement !== el) {
    selection.value = null
    return
  }
  const start = el.selectionStart ?? 0
  const end = el.selectionEnd ?? start
  const at = Math.min(start, props.maxlength - 1)
  if (start === end && at < el.value.length) el.setSelectionRange(at, at + 1)
  selection.value = [el.selectionStart ?? 0, el.selectionEnd ?? 0]
}

async function setValue(raw: string) {
  const next = raw.slice(0, props.maxlength)
  const el = input.value!
  if (next && props.pattern && !new RegExp(props.pattern).test(next)) {
    el.value = model.value
    syncSelection()
    return
  }
  const previous = model.value
  model.value = next
  await nextTick()
  if (el.value !== next) el.value = next
  syncSelection()
  if (next.length === props.maxlength && next !== previous) emit("complete", next)
}
function onPaste(e: ClipboardEvent) {
  const text = e.clipboardData?.getData("text/plain")
  if (text === undefined) return
  // «123 456» и «123-456» — частый вид кода в письмах
  e.preventDefault()
  const el = input.value!
  const start = el.selectionStart ?? model.value.length
  const end = el.selectionEnd ?? start
  const clean = text.replace(/[\s-]/g, "")
  void setValue(model.value.slice(0, start) + clean + model.value.slice(end)).then(() => {
    const at = Math.min(start + clean.length, model.value.length)
    el.setSelectionRange(at, at)
    syncSelection()
  })
}
function onFocus() {
  const el = input.value!
  const at = Math.min(el.value.length, props.maxlength - 1)
  el.setSelectionRange(at, el.value.length)
  syncSelection()
}

onMounted(() => document.addEventListener("selectionchange", syncSelection))
onBeforeUnmount(() => document.removeEventListener("selectionchange", syncSelection))
</script>

<template>
  <div
    data-slot="input-otp"
    :class="cn('relative flex w-fit items-center has-disabled:opacity-50', props.containerClass)"
  >
    <slot />
    <input
      ref="input"
      inputmode="numeric"
      autocomplete="one-time-code"
      v-bind="$attrs"
      :value="model"
      :maxlength="props.maxlength"
      :disabled="props.disabled"
      spellcheck="false"
      :class="
        cn(
          'absolute inset-0 size-full bg-transparent font-mono text-base tracking-[-0.5em] text-transparent caret-transparent outline-none selection:bg-transparent selection:text-transparent disabled:cursor-not-allowed',
          props.class
        )
      "
      @input="setValue(($event.target as HTMLInputElement).value)"
      @paste="onPaste"
      @focus="onFocus"
      @blur="selection = null"
    />
  </div>
</template>
