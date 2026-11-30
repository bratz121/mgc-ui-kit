<script setup lang="ts">
import { CalendarIcon, ChevronDownIcon } from "@lucide/vue"
import { PopoverRoot, PopoverTrigger } from "reka-ui"
import { computed, ref, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { Separator } from "@/components/misc"
import PopoverContent from "@/components/popover/PopoverContent.vue"
import { useIsMobile } from "@/lib/use-mobile"
import { cn } from "@/lib/utils"
import Calendar from "./Calendar.vue"
import { formatRange, rangePresets, startOfDay, type DateRange } from "./date"

/*
 * Выбор периода: быстрые пресеты («Эта неделя», «Прошлый месяц»…) + календарь на два месяца.
 * Изменение применяется кнопкой «Применить». v-model: { from, to } | undefined.
 */
const props = withDefaults(defineProps<{ placeholder?: string; today?: Date; class?: HTMLAttributes["class"] }>(), {
  placeholder: "Выберите период",
  today: undefined,
})
const model = defineModel<DateRange | undefined>()
const isMobile = useIsMobile()
const open = ref(false)
const draft = ref<DateRange | undefined>(model.value)
const month = ref(startOfDay(model.value?.from ?? props.today ?? new Date()))
const presets = computed(() => rangePresets(props.today))

function onOpen(o: boolean) {
  open.value = o
  if (o) {
    draft.value = model.value
    const f = model.value?.from ?? props.today ?? new Date()
    month.value = new Date(f.getFullYear(), f.getMonth(), 1)
  }
}
function preset(r: DateRange) {
  draft.value = r
  if (r.from) month.value = new Date(r.from.getFullYear(), r.from.getMonth(), 1)
}
function apply() {
  model.value = draft.value
  open.value = false
}
</script>

<template>
  <PopoverRoot :open="open" @update:open="onOpen">
    <PopoverTrigger as-child>
      <Button variant="outline" :class="cn('w-full justify-start font-normal sm:w-auto', props.class)">
        <CalendarIcon data-icon="inline-start" />
        <span :class="cn('tabular-nums', !model?.from && 'text-muted-foreground')">{{ formatRange(model) || props.placeholder }}</span>
        <ChevronDownIcon data-icon="inline-end" class="ml-auto text-muted-foreground" />
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto max-w-[calc(100vw-2rem)] gap-0 p-0" align="start">
      <div class="flex max-sm:flex-col">
        <div class="flex gap-1 overflow-x-auto border-b p-2 sm:w-40 sm:flex-col sm:border-r sm:border-b-0">
          <Button v-for="p in presets" :key="p.label" variant="ghost" size="sm" class="shrink-0 justify-start" @click="preset(p.range)">{{ p.label }}</Button>
        </div>
        <div class="flex flex-col">
          <Calendar v-model:range="draft" v-model:month="month" mode="range" :number-of-months="isMobile ? 1 : 2" />
          <Separator />
          <div class="flex items-center justify-between gap-2 p-2">
            <span class="px-1 text-sm text-muted-foreground tabular-nums">{{ formatRange(draft) || "Период не выбран" }}</span>
            <div class="flex gap-2">
              <Button variant="ghost" size="sm" @click="open = false">Отмена</Button>
              <Button size="sm" :disabled="!draft?.from" @click="apply">Применить</Button>
            </div>
          </div>
        </div>
      </div>
    </PopoverContent>
  </PopoverRoot>
</template>
