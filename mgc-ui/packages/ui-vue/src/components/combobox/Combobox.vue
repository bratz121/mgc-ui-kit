<script setup lang="ts">
import { ComboboxRoot } from "reka-ui"
import { computed, provide, ref, type HTMLAttributes } from "vue"

import ComboboxChip from "./ComboboxChip.vue"
import ComboboxChips from "./ComboboxChips.vue"
import ComboboxChipsInput from "./ComboboxChipsInput.vue"
import ComboboxContent from "./ComboboxContent.vue"
import ComboboxEmpty from "./ComboboxEmpty.vue"
import ComboboxGroup from "./ComboboxGroup.vue"
import ComboboxInput from "./ComboboxInput.vue"
import ComboboxItem from "./ComboboxItem.vue"
import ComboboxLabel from "./ComboboxLabel.vue"
import ComboboxList from "./ComboboxList.vue"
import ComboboxTrigger from "./ComboboxTrigger.vue"
import { COMBOBOX_KEY } from "./context"
import type { ComboboxItems, ComboboxOption } from "./types"

/*
 * Комбобокс — выбор из длинного списка с поиском.
 *   Готовый:    <Combobox v-model="v" :items="items" aria-label="Цех" /> — всё внутри уже собрано.
 *   Из частей:  <Combobox v-model="v" :items="items"><ComboboxInput … /><ComboboxContent>…</ComboboxContent></Combobox>.
 * Одиночный выбор: v-model — строка; множественный (multiple): массив, выбранное — чипами в поле.
 * Доступное имя обязательно: aria-label или id + <FieldLabel for>.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    items?: ComboboxItems
    multiple?: boolean
    placeholder?: string
    emptyText?: string
    clearable?: boolean
    disabled?: boolean
    id?: string
    class?: HTMLAttributes["class"]
  }>(),
  { items: () => [], placeholder: "Выберите", emptyText: "Ничего не найдено", clearable: false, id: undefined }
)
const model = defineModel<string | string[] | undefined>()
const open = defineModel<boolean>("open", { default: false })
const term = ref("")

const options = computed<ComboboxOption[]>(() => props.items.flatMap((i) => ("items" in i ? i.items : [i])))
const labelOf = (v: string) => options.value.find((i) => i.value === v)?.label ?? v
const selected = computed<string[]>(() => (Array.isArray(model.value) ? model.value : model.value ? [model.value] : []))

provide(COMBOBOX_KEY, {
  items: computed(() => props.items),
  multiple: computed(() => props.multiple),
  disabled: computed(() => props.disabled),
  selected,
  term,
  open,
  labelOf,
  matches: (text) => {
    const q = term.value.trim().toLowerCase()
    return !q || text.toLowerCase().includes(q)
  },
  remove: (v) => (model.value = selected.value.filter((x) => x !== v)),
  clear: () => (model.value = props.multiple ? [] : undefined),
})
</script>

<template>
  <ComboboxRoot
    v-model="model as never"
    v-model:open="open"
    :multiple="props.multiple"
    :disabled="props.disabled"
    ignore-filter
    :reset-search-term-on-select="props.multiple"
    data-slot="combobox"
  >
    <slot v-if="$slots.default" />
    <template v-else>
      <ComboboxChips v-if="props.multiple" :class="props.class">
        <ComboboxChip v-for="v in selected" :key="v" :value="v">{{ labelOf(v) }}</ComboboxChip>
        <ComboboxChipsInput v-bind="$attrs" :id="props.id" :placeholder="selected.length ? undefined : props.placeholder" />
        <ComboboxTrigger class="mr-1" />
      </ComboboxChips>
      <ComboboxInput v-else v-bind="$attrs" :id="props.id" :placeholder="props.placeholder" :show-clear="props.clearable" :class="props.class" />

      <ComboboxContent>
        <ComboboxEmpty>{{ props.emptyText }}</ComboboxEmpty>
        <ComboboxList>
          <template v-for="(item, i) in props.items" :key="i">
            <ComboboxGroup v-if="'items' in item" :items="item.items">
              <ComboboxLabel>{{ item.label }}</ComboboxLabel>
              <ComboboxItem v-for="o in item.items" :key="o.value" :value="o.value" :disabled="o.disabled">{{ o.label }}</ComboboxItem>
            </ComboboxGroup>
            <ComboboxItem v-else :value="item.value" :disabled="item.disabled">{{ item.label }}</ComboboxItem>
          </template>
        </ComboboxList>
      </ComboboxContent>
    </template>
  </ComboboxRoot>
</template>
