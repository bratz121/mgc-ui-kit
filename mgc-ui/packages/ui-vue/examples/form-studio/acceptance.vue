<script setup lang="ts">
import { ref } from "vue"
import { BarcodeInput, Button, MaskedInput, SignaturePad, WizardShell, type SignatureValue } from "@mgc/ui-vue"

const steps = [{ id: "identify", label: "Идентификация" }, { id: "sign", label: "Подпись сотрудника" }, { id: "review", label: "Проверка данных" }]
const step = ref("identify")
const number = ref("")
const code = ref("")
const signature = ref<SignatureValue>({ strokes: [], typed: "" })
const saved = ref(false)
function acceptCode(next: string) { code.value = next }
function validate(id: string) {
  if (id === "identify" && number.value.length !== 6) return "Заполните все шесть цифр номера заявки."
  if (id === "identify" && !code.value) return "Примите код оборудования."
  if (id === "sign" && !(signature.value.strokes.length || signature.value.typed.trim())) return "Поставьте подпись или введите имя."
  return null
}
function restart() {
  step.value = "identify"
  number.value = ""
  code.value = ""
  signature.value = { strokes: [], typed: "" }
  saved.value = false
}
</script>

<template>
  <div class="grid w-full min-w-0 gap-3">
    <div v-if="saved" class="grid gap-2 rounded-xl border bg-success-soft p-3">
      <p role="status" class="text-sm font-medium text-success">Приёмка сохранена в демо.</p>
      <Button type="button" variant="outline" size="sm" class="justify-self-start" @click="restart">Начать заново</Button>
    </div>
    <WizardShell v-else v-model="step" :steps="steps" :validate="validate" label="Приёмка оборудования" @finish="saved = true">
      <template #default="{ step: current }">
        <div v-if="current.id === 'identify'" class="grid min-w-0 gap-3 xl:grid-cols-2">
          <MaskedInput v-model="number" label="Номер заявки" mask="##-####" />
          <div class="grid gap-2">
            <BarcodeInput label="Код оборудования" @scan="acceptCode" />
            <p role="status" class="text-sm text-muted-foreground">{{ code ? "Принят: " + code : "Для примера используйте ПР-114." }}</p>
          </div>
        </div>
        <SignaturePad v-else-if="current.id === 'sign'" v-model="signature" />
        <dl v-else class="grid gap-2 text-sm sm:grid-cols-3">
          <div><dt class="text-muted-foreground">Заявка</dt><dd>{{ number.slice(0, 2) }}-{{ number.slice(2) }}</dd></div>
          <div><dt class="text-muted-foreground">Оборудование</dt><dd>{{ code }}</dd></div>
          <div><dt class="text-muted-foreground">Подпись</dt><dd>{{ signature.typed.trim() || "Рукописная" }}</dd></div>
        </dl>
      </template>
    </WizardShell>
  </div>
</template>
