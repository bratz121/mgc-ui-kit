<script setup lang="ts">
import { EyeIcon, EyeOffIcon } from "@lucide/vue"
import { ref, type HTMLAttributes } from "vue"

import InputGroup from "@/components/form/InputGroup.vue"
import InputGroupAddon from "@/components/form/InputGroupAddon.vue"
import InputGroupButton from "@/components/form/InputGroupButton.vue"
import InputGroupInput from "@/components/form/InputGroupInput.vue"

/*
 * Пароль с кнопкой «показать» — как PasswordInput в React-ките. v-model — строка.
 * label — доступное имя поля; name, placeholder, required и aria-* попадают на само поле.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ label: string; disabled?: boolean; autocomplete?: string; class?: HTMLAttributes["class"] }>(),
  { autocomplete: "current-password" }
)
const model = defineModel<string>({ default: "" })
const visible = ref(false)
</script>

<template>
  <InputGroup data-password-input="" :class="props.class">
    <InputGroupInput
      v-bind="$attrs"
      v-model="model"
      :type="visible ? 'text' : 'password'"
      :aria-label="props.label"
      :autocomplete="props.autocomplete"
      :disabled="props.disabled"
    />
    <InputGroupAddon align="inline-end">
      <InputGroupButton size="icon-xs" aria-label="Показать пароль" :aria-pressed="visible" :disabled="props.disabled" @click="visible = !visible">
        <EyeOffIcon v-if="visible" />
        <EyeIcon v-else />
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
