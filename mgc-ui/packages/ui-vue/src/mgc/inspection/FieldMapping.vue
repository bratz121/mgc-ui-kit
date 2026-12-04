<script setup lang="ts">
import { inspectionExchange } from "@kit/recipes/inspection-exchange"
import { layout } from "@kit/recipes/layout"
import { computed } from "vue"

import { NativeSelect, NativeSelectOption } from "@/components/form"
import type { MappingTarget } from "./types"

/* Сопоставление колонок файла полям системы — как FieldMapping в React-ките. v-model — { полеСистемы: колонка }; одну колонку нельзя взять дважды. */
const props = defineProps<{ targets: readonly MappingTarget[]; columns: readonly string[] }>()
const model = defineModel<Record<string, string | undefined>>({ default: () => ({}) })
const required = computed(() => props.targets.filter((item) => item.required))
const mapped = computed(() => required.value.filter((item) => props.columns.includes(model.value[item.id] ?? "")).length)
const taken = (target: MappingTarget, column: string) => props.targets.some((item) => item.id !== target.id && model.value[item.id] === column)
</script>

<template>
  <fieldset data-slot="field-mapping" :class="layout.panel">
    <legend class="px-1 text-sm font-medium">Сопоставление полей</legend>
    <ul class="grid gap-2">
      <li v-for="target in props.targets" :key="target.id" :class="inspectionExchange.mappingRow">
        <span class="text-sm">{{ target.label }}<small v-if="target.required" class="ml-1 text-muted-foreground">обязательно</small></span>
        <NativeSelect
          class="w-full"
          :aria-label="`Колонка для поля «${target.label}»`"
          :model-value="model[target.id] ?? ''"
          @update:model-value="model = { ...model, [target.id]: $event || undefined }"
        >
          <NativeSelectOption value="">Не сопоставлено</NativeSelectOption>
          <NativeSelectOption v-for="column in props.columns" :key="column" :value="column" :disabled="taken(target, column)">{{ column }}</NativeSelectOption>
        </NativeSelect>
      </li>
    </ul>
    <p role="status" class="mt-2 text-sm text-muted-foreground">Сопоставлено обязательных: {{ mapped }} из {{ required.length }}</p>
  </fieldset>
</template>
