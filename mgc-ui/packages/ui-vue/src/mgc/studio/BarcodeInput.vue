<script setup lang="ts">
import { ref, useId } from "vue"
import { ScanBarcodeIcon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"
import InputGroup from "@/components/form/InputGroup.vue"
import InputGroupAddon from "@/components/form/InputGroupAddon.vue"
import InputGroupInput from "@/components/form/InputGroupInput.vue"

const props = withDefaults(defineProps<{ label?: string; disabled?: boolean }>(), { label: "Штрихкод" })
const emit = defineEmits<{ scan: [code: string] }>()
const value = ref("")
const error = ref("")
const id = useId()
const message = id + "-hint"
const box = ref<HTMLElement>()
function submit(event?: KeyboardEvent) {
  const code = value.value.trim()
  if (props.disabled || !code || event?.isComposing) return
  event?.preventDefault()
  event?.stopPropagation()
  if (!/^[\p{L}\p{N}._/-]{4,48}$/u.test(code)) {
    error.value = "Введите от 4 до 48 букв или цифр без пробелов. Допустимы знаки . _ / -"
  } else {
    emit("scan", code)
    value.value = ""
    error.value = ""
  }
  box.value?.querySelector("input")?.focus()
}
</script>

<template>
  <div ref="box" data-slot="barcode-input" class="grid min-w-0 gap-1.5">
    <label :for="id" class="text-sm font-medium">{{ props.label }}</label>
    <div class="flex min-w-0 flex-wrap items-center gap-2 sm:flex-nowrap">
      <InputGroup class="min-w-36">
        <InputGroupAddon><ScanBarcodeIcon aria-hidden="true" /></InputGroupAddon>
        <InputGroupInput :id="id" v-model="value" :disabled="props.disabled" autocomplete="off" :spellcheck="false"
          :aria-describedby="message" :aria-invalid="!!error || undefined" @update:model-value="error = ''" @keydown.enter="submit" />
      </InputGroup>
      <Button type="button" variant="outline" :disabled="props.disabled || !value.trim()" @click="submit()">Принять код</Button>
    </div>
    <p :id="message" :role="error ? 'status' : undefined" class="text-xs" :class="error ? 'text-warning' : 'text-muted-foreground'">
      {{ error || "Введите код вручную или направьте сюда сканер с вводом клавиатурой. Для приёма нажмите Enter." }}
    </p>
  </div>
</template>
