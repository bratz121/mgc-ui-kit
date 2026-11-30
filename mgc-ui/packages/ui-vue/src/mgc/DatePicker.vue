<script setup lang="ts">
import { CalendarIcon } from "@lucide/vue"
import { PopoverAnchor, PopoverRoot, PopoverTrigger } from "reka-ui"
import { ref, watch, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { Separator } from "@/components/misc"
import PopoverContent from "@/components/popover/PopoverContent.vue"
import { cn } from "@/lib/utils"
import Calendar from "./Calendar.vue"
import { formatDate, maskDate, parseDate, startOfDay } from "./date"

/*
 * Выбор даты — поле с маской ДД.ММ.ГГГГ и календарь кита (не системный input type="date").
 * v-model: Date | undefined. Ввод с клавиатуры: «28112026», «28.11.26». Alt+↓ — открыть календарь.
 * Доступное имя: id + <FieldLabel for> или aria-label.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ id?: string; placeholder?: string; disabledDate?: (d: Date) => boolean; class?: HTMLAttributes["class"] }>(),
  { placeholder: "ДД.ММ.ГГГГ", id: undefined, disabledDate: undefined }
)
const model = defineModel<Date | undefined>()
const open = ref(false)
const text = ref(formatDate(model.value))
const month = ref(startOfDay(model.value ?? new Date()))
const invalid = ref(false)

watch(model, (v) => {
  text.value = formatDate(v)
  if (v) month.value = new Date(v.getFullYear(), v.getMonth(), 1)
})

function commitText() {
  if (!text.value.trim()) {
    invalid.value = false
    model.value = undefined
    return
  }
  const d = parseDate(text.value)
  invalid.value = !d
  if (d) model.value = d
}
function pick(d: Date | undefined) {
  model.value = d
  invalid.value = false
  open.value = false
}
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverAnchor as-child>
      <div
        data-slot="input-group"
        role="group"
        :class="
          cn(
            'group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input shadow-2xs transition-colors has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-3 has-[[aria-invalid=true]]:ring-destructive/20 sm:w-48 dark:bg-input/30',
            props.class
          )
        "
      >
        <input
          :id="props.id"
          v-bind="$attrs"
          :value="text"
          inputmode="numeric"
          data-slot="input-group-control"
          :placeholder="props.placeholder"
          :aria-invalid="($attrs['aria-invalid'] as boolean | undefined) || invalid || undefined"
          class="h-full min-w-0 flex-1 bg-transparent px-2.5 text-base tabular-nums outline-none placeholder:text-muted-foreground md:text-sm"
          @input="text = maskDate(($event.target as HTMLInputElement).value)"
          @blur="commitText"
          @keydown.enter.prevent="commitText"
          @keydown.alt.down.prevent="open = true"
        />
        <PopoverTrigger as-child>
          <Button variant="ghost" size="icon-xs" class="mr-1">
            <CalendarIcon />
            <span class="sr-only">Открыть календарь</span>
          </Button>
        </PopoverTrigger>
      </div>
    </PopoverAnchor>
    <PopoverContent class="w-auto gap-0 p-0" align="end" :side-offset="8">
      <Calendar :date="model" v-model:month="month" :disabled-date="props.disabledDate" @update:date="pick" />
      <Separator />
      <div class="flex justify-between gap-2 p-2">
        <Button variant="ghost" size="sm" @click="pick(undefined)">Очистить</Button>
        <Button variant="outline" size="sm" @click="pick(startOfDay(new Date()))">Сегодня</Button>
      </div>
    </PopoverContent>
  </PopoverRoot>
</template>
