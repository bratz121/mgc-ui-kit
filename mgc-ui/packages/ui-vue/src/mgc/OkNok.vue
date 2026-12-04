<script setup lang="ts">
import { okNok } from "@kit/recipes/ok-nok"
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
  { value: "nok" as const, label: "НОК", long: "Не годен", icon: XIcon, on: "border-warning bg-warning text-warning-foreground" },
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
          okNok.root,
          props.size === 'lg' ? okNok.sizeLg : okNok.sizeSm,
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
