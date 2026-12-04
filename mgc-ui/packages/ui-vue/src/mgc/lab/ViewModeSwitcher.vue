<script setup lang="ts">
import { labOperations } from "@kit/recipes/lab-operations"
import { CalendarDaysIcon, LayoutGridIcon, ListIcon } from "@lucide/vue"
import { useId } from "vue"

import { cn } from "@/lib/utils"
import type { ViewMode } from "./types"

/* Переключатель вида «Список / Карточки / Повестка» — как ViewModeSwitcher в React-ките. v-model — режим. */
const props = withDefaults(defineProps<{ label?: string }>(), { label: "Вид данных" })
const model = defineModel<ViewMode>({ default: "list" })
const name = useId()
const MODES = [
  { id: "list", label: "Список", icon: ListIcon },
  { id: "cards", label: "Карточки", icon: LayoutGridIcon },
  { id: "agenda", label: "Повестка", icon: CalendarDaysIcon },
] as const
</script>

<template>
  <div role="radiogroup" :aria-label="props.label" data-slot="view-mode-switcher" :class="labOperations.viewModes">
    <label
      v-for="mode in MODES"
      :key="mode.id"
      :class="cn(labOperations.viewMode, model === mode.id ? 'bg-background shadow-2xs' : 'text-muted-foreground')"
    >
      <input type="radio" :name="name" class="sr-only" :checked="model === mode.id" :aria-label="mode.label" @change="model = mode.id" />
      <component :is="mode.icon" aria-hidden="true" class="size-4" />{{ mode.label }}
    </label>
  </div>
</template>
