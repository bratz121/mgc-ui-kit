<script setup lang="ts">
import { CheckIcon, MinusIcon, XIcon } from "@lucide/vue"
import { computed, ref } from "vue"

import { cn } from "@/lib/utils"

/*
 * OkNok — результат проверки точки контроля: ОК (годен) / НОК (не годен) / Н/П (не применимо).
 * Цвет + иконка + слово — смысл не только в цвете. Клавиатура: стрелки внутри группы.
 * v-model: "ok" | "nok" | "na" | null. Повторный клик снимает выбор.
 */
const props = withDefaults(
  defineProps<{
    /** Название точки контроля — для экранного диктора. */
    label: string
    allowNa?: boolean
    /** lg — терминал в цехе: кнопки 56px. */
    size?: "default" | "lg"
    disabled?: boolean
  }>(),
  { allowNa: false, size: "default" }
)
const model = defineModel<"ok" | "nok" | "na" | null>({ default: null })

const OPTIONS = [
  { value: "ok" as const, label: "ОК", long: "Годен", icon: CheckIcon, on: "border-success bg-success text-success-foreground" },
  { value: "nok" as const, label: "НОК", long: "Не годен", icon: XIcon, on: "border-destructive bg-destructive text-destructive-foreground" },
  { value: "na" as const, label: "Н/П", long: "Не применимо", icon: MinusIcon, on: "border-foreground/40 bg-muted text-foreground" },
]
const opts = computed(() => (props.allowNa ? OPTIONS : OPTIONS.slice(0, 2)))
const group = ref<HTMLDivElement>()

function onKey(e: KeyboardEvent, i: number) {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
  e.preventDefault()
  const n = opts.value.length
  const j = (i + (e.key === "ArrowRight" ? 1 : n - 1)) % n
  model.value = opts.value[j].value
  ;(group.value?.children[j] as HTMLElement | undefined)?.focus()
}
</script>

<template>
  <div ref="group" role="radiogroup" :aria-label="props.label" class="inline-flex gap-1.5">
    <button
      v-for="(o, i) in opts"
      :key="o.value"
      type="button"
      role="radio"
      :aria-checked="model === o.value"
      :title="o.long"
      :disabled="props.disabled"
      :tabindex="model === o.value || (model === null && i === 0) ? 0 : -1"
      :class="
        cn(
          'inline-flex items-center justify-center gap-1.5 rounded-lg border bg-card font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50',
          props.size === 'lg' ? 'h-14 min-w-24 px-4 text-base' : 'h-8 min-w-16 px-2.5 text-xs pointer-coarse:h-11',
          model === o.value ? o.on : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )
      "
      @click="model = model === o.value ? null : o.value"
      @keydown="onKey($event, i)"
    >
      <component :is="o.icon" :class="props.size === 'lg' ? 'size-5' : 'size-3.5'" :stroke-width="2.5" />
      {{ o.label }}
    </button>
  </div>
</template>
