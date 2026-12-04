<script setup lang="ts">
import { SearchIcon, XIcon } from "@lucide/vue"
import { ref, type HTMLAttributes } from "vue"

import InputGroup from "@/components/form/InputGroup.vue"
import InputGroupAddon from "@/components/form/InputGroupAddon.vue"
import InputGroupButton from "@/components/form/InputGroupButton.vue"
import InputGroupInput from "@/components/form/InputGroupInput.vue"

/*
 * Поиск — как SearchField в React-ките. v-model — строка. Escape очищает поле и не закрывает внешний диалог,
 * если запрос непустой. label — доступное имя; placeholder и прочие атрибуты попадают на само поле.
 */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ label: string; disabled?: boolean; readonly?: boolean; class?: HTMLAttributes["class"] }>()
const model = defineModel<string>({ default: "" })
const root = ref<HTMLElement | null>(null)

function onKeydown(event: KeyboardEvent) {
  if (event.key !== "Escape" || !model.value || props.disabled || props.readonly || event.defaultPrevented || event.isComposing) return
  event.preventDefault()
  event.stopPropagation()
  model.value = ""
}
function clear() {
  root.value?.querySelector("input")?.focus()
  model.value = ""
}
</script>

<template>
  <div ref="root" class="contents">
    <InputGroup data-search-field="" :class="props.class">
      <InputGroupAddon><SearchIcon /></InputGroupAddon>
      <InputGroupInput
        v-bind="$attrs"
        v-model="model"
        type="text"
        inputmode="search"
        :aria-label="props.label"
        :disabled="props.disabled"
        :readonly="props.readonly"
        @keydown="onKeydown"
      />
      <InputGroupAddon v-if="model && !props.disabled && !props.readonly" align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Очистить поиск" @click="clear"><XIcon /></InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  </div>
</template>
