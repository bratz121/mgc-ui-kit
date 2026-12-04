<script setup lang="ts">
import { ref } from "vue"
import { Field, FieldDescription, FieldLabel, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@mgc/ui-vue"

const code = ref("")
const done = ref("")
</script>

<template>
  <Field class="max-w-xs">
    <FieldLabel for="pin">Код подтверждения</FieldLabel>
    <InputOTP id="pin" v-model="code" :maxlength="6" pattern="^\d+$" @complete="done = $event">
      <InputOTPGroup>
        <InputOTPSlot :index="0" />
        <InputOTPSlot :index="1" />
        <InputOTPSlot :index="2" />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot :index="3" />
        <InputOTPSlot :index="4" />
        <InputOTPSlot :index="5" />
      </InputOTPGroup>
    </InputOTP>
    <FieldDescription>{{ done ? `Введён код ${done}` : "Шесть цифр из сообщения, можно вставить целиком" }}</FieldDescription>
  </Field>
</template>
