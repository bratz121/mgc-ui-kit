<script setup lang="ts">
import { computed, ref, watch } from "vue"
import { CheckIcon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"
import type { WizardStep } from "./flow"

const props = withDefaults(defineProps<{ steps: readonly WizardStep[]; validate?: (id: string) => string | null; busy?: boolean; label?: string }>(), { label: "Пошаговая форма" })
const model = defineModel<string>({ default: "" })
const emit = defineEmits<{ finish: [] }>()
defineSlots<{ default(props: { step: WizardStep; index: number }): unknown }>()
const index = computed(() => Math.max(0, props.steps.findIndex((step) => step.id === model.value)))
const active = computed(() => props.steps[index.value])
const last = computed(() => index.value === props.steps.length - 1)
const heading = ref<HTMLHeadingElement>()
const error = ref<{ step: string; message: string } | null>(null)
watch(() => active.value?.id, () => heading.value?.focus(), { flush: "post" })
function back() {
  error.value = null
  if (index.value > 0 && !props.busy) model.value = props.steps[index.value - 1].id
}
function next() {
  if (!active.value || props.busy) return
  const message = props.validate?.(active.value.id)
  if (message) { error.value = { step: active.value.id, message }; return }
  error.value = null
  if (last.value) emit("finish")
  else model.value = props.steps[index.value + 1].id
}
</script>

<template>
  <section v-if="active" :aria-label="props.label" :aria-busy="props.busy || undefined" class="grid min-w-0 gap-4 rounded-xl border bg-card p-3 md:p-4">
    <ol aria-label="Этапы формы" class="flex min-w-0 flex-wrap gap-2">
      <li v-for="(step, position) in props.steps" :key="step.id" :aria-current="position === index ? 'step' : undefined"
        class="flex min-w-0 items-center gap-1.5 rounded-md border px-2 py-1 text-xs"
        :class="position === index ? 'border-foreground/45 bg-selected font-semibold' : 'text-muted-foreground'">
        <CheckIcon v-if="position < index" aria-hidden="true" class="size-3.5" />
        <span v-else class="tabular-nums">{{ position + 1 }}.</span>{{ step.label }}
      </li>
    </ol>
    <div class="grid min-w-0 gap-2">
      <h3 ref="heading" tabindex="-1" class="text-base font-semibold outline-none">{{ active.label }}</h3>
      <slot :step="active" :index="index" />
    </div>
    <p v-if="error?.step === active.id" role="alert" class="rounded-lg bg-warning-soft p-2 text-sm text-warning">{{ error.message }}</p>
    <div class="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t pt-3">
      <Button type="button" variant="outline" :disabled="!index || props.busy" @click="back">Назад</Button>
      <Button type="button" :disabled="props.busy" @click="next">{{ props.busy ? "Подождите…" : last ? "Завершить" : "Далее" }}</Button>
    </div>
  </section>
  <p v-else class="text-sm text-muted-foreground">Нет шагов для заполнения.</p>
</template>
