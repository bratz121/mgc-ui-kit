<script setup lang="ts">
import { CheckIcon, ChevronDownIcon, XIcon } from "@lucide/vue"
import {
  ComboboxAnchor,
  ComboboxCancel,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxPortal,
  ComboboxRoot,
  ComboboxTrigger,
  ComboboxViewport,
} from "reka-ui"
import { computed, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { ComboboxOption } from "./types"

/*
 * Комбобокс — выбор из длинного списка с поиском. Классы — как у Combobox в React-ките (ui/combobox.tsx).
 * Одиночный выбор: v-model — строка; множественный (multiple): массив, выбранное — чипами в поле.
 * Доступное имя обязательно: aria-label или id + <FieldLabel for>.
 * MGC: подписи кнопок «Показать варианты», «Очистить», у чипа — «Удалить: …».
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    items: ComboboxOption[]
    multiple?: boolean
    placeholder?: string
    emptyText?: string
    clearable?: boolean
    disabled?: boolean
    id?: string
    class?: HTMLAttributes["class"]
  }>(),
  { placeholder: "Выберите", emptyText: "Ничего не найдено", clearable: false, id: undefined }
)
const model = defineModel<string | string[] | undefined>()
const open = ref(false)
const term = ref("")

const labelOf = (v: string) => props.items.find((i) => i.value === v)?.label ?? v
const selected = computed<string[]>(() => (Array.isArray(model.value) ? model.value : model.value ? [model.value] : []))
const filtered = computed(() => {
  const q = term.value.trim().toLowerCase()
  return q ? props.items.filter((i) => i.label.toLowerCase().includes(q)) : props.items
})
function remove(v: string) {
  model.value = selected.value.filter((x) => x !== v)
}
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
    <ComboboxAnchor
      :data-slot="props.multiple ? 'combobox-chips' : 'input-group'"
      :class="
        cn(
          props.multiple
            ? 'flex min-h-8 w-full flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent bg-clip-padding px-2.5 py-1 text-sm shadow-2xs transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1 dark:bg-input/30'
            : 'group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input shadow-2xs transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-disabled:opacity-50 dark:bg-input/30',
          props.class
        )
      "
    >
      <template v-if="props.multiple">
        <span
          v-for="v in selected"
          :key="v"
          data-slot="combobox-chip"
          class="flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 pr-0 text-xs font-medium whitespace-nowrap text-foreground"
        >
          {{ labelOf(v) }}
          <button
            type="button"
            data-slot="combobox-chip-remove"
            :aria-label="`Удалить: ${labelOf(v)}`"
            class="-ml-0.5 flex size-5 items-center justify-center rounded-sm opacity-50 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50"
            @click.stop="remove(v)"
          >
            <XIcon class="pointer-events-none size-3" />
          </button>
        </span>
      </template>
      <ComboboxInput
        :id="props.id"
        v-model="term"
        v-bind="$attrs"
        :data-slot="props.multiple ? 'combobox-chip-input' : 'input-group-control'"
        :placeholder="selected.length && props.multiple ? undefined : props.placeholder"
        :display-value="props.multiple ? undefined : (v: unknown) => (v ? labelOf(String(v)) : '')"
        :class="
          props.multiple
            ? 'min-w-16 flex-1 bg-transparent outline-none placeholder:text-muted-foreground'
            : 'h-full min-w-0 flex-1 bg-transparent px-2.5 text-base outline-none placeholder:text-muted-foreground md:text-sm'
        "
        @focus="open = true"
      />
      <ComboboxCancel
        v-if="props.clearable && !props.multiple && selected.length"
        data-slot="combobox-clear"
        aria-label="Очистить"
        class="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
        @click="model = undefined"
      >
        <XIcon class="pointer-events-none size-3.5" />
      </ComboboxCancel>
      <ComboboxTrigger
        data-slot="combobox-trigger"
        aria-label="Показать варианты"
        class="mr-1 flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <ChevronDownIcon class="pointer-events-none size-4" />
      </ComboboxTrigger>
    </ComboboxAnchor>

    <ComboboxPortal>
      <ComboboxContent
        data-slot="combobox-content"
        position="popper"
        :side-offset="6"
        align="start"
        class="group/combobox-content relative z-50 max-h-(--reka-combobox-content-available-height) w-(--reka-combobox-trigger-width) min-w-48 origin-(--reka-combobox-content-transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-lg border border-border duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
      >
        <ComboboxViewport data-slot="combobox-list" class="no-scrollbar max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1">
          <ComboboxEmpty data-slot="combobox-empty" class="flex w-full justify-center py-2 text-center text-sm text-muted-foreground">
            {{ props.emptyText }}
          </ComboboxEmpty>
          <ComboboxItem
            v-for="item in filtered"
            :key="item.value"
            :value="item.value"
            :text-value="item.label"
            :disabled="item.disabled"
            data-slot="combobox-item"
            class="relative flex w-full cursor-default items-center gap-2 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            {{ item.label }}
            <ComboboxItemIndicator class="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
              <CheckIcon class="pointer-events-none" />
            </ComboboxItemIndicator>
          </ComboboxItem>
        </ComboboxViewport>
      </ComboboxContent>
    </ComboboxPortal>
  </ComboboxRoot>
</template>
