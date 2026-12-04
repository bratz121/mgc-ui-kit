<script setup lang="ts" generic="T extends Record<string, unknown>">
import { ChartColumnIcon, TableIcon } from "@lucide/vue"
import { ref, type HTMLAttributes } from "vue"

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/toggle"
import { cn } from "@/lib/utils"
import { chartCard } from "@kit/recipes/chart-card"
import type { ChartTableColumn } from "./types"

/*
 * Карточка графика с переключателем «График / Таблица»: те же данные доступны не только цветом и формой.
 * Слоты: график (по умолчанию), #action — справа в шапке, #footer — под карточкой.
 * description — период и единицы: «Текущая неделя, шт».
 */
const props = defineProps<{ title: string; description?: string; data: T[]; columns: ChartTableColumn<T>[]; class?: HTMLAttributes["class"] }>()
const view = ref<"chart" | "table">("chart")
const setView = (v: unknown) => {
  // повторное нажатие на включённую кнопку ничего не снимает
  if (v === "chart" || v === "table") view.value = v
}
const text = (c: ChartTableColumn<T>, row: T) => (c.format ? c.format(row[c.key] as T[keyof T], row) : String(row[c.key] ?? ""))
</script>

<template>
  <Card :class="cn(props.class)">
    <CardHeader>
      <CardTitle>{{ props.title }}</CardTitle>
      <CardDescription v-if="props.description">{{ props.description }}</CardDescription>
      <CardAction class="flex items-center gap-2">
        <slot name="action" />
        <ToggleGroup type="single" :model-value="view" variant="outline" size="sm" aria-label="Вид данных" @update:model-value="setView">
          <ToggleGroupItem value="chart" aria-label="График"><ChartColumnIcon /></ToggleGroupItem>
          <ToggleGroupItem value="table" aria-label="Таблица"><TableIcon /></ToggleGroupItem>
        </ToggleGroup>
      </CardAction>
    </CardHeader>
    <CardContent class="min-w-0">
      <slot v-if="view === 'chart'" />
      <div v-else tabindex="0" role="region" :aria-label="`${props.title}: таблица`" :class="chartCard.root">
        <Table data-density="compact">
          <TableHeader class="sticky top-0">
            <TableRow class="hover:bg-transparent">
              <TableHead v-for="c in props.columns" :key="c.key" :class="c.align === 'right' ? 'text-right' : ''">{{ c.label }}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="(row, i) in props.data" :key="i">
              <TableCell v-for="c in props.columns" :key="c.key" :class="c.align === 'right' ? 'text-right tabular-nums' : ''">{{ text(c, row) }}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </CardContent>
    <slot name="footer" />
  </Card>
</template>
