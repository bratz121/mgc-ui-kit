<script setup lang="ts">
import { MonitorIcon, MoonIcon, SunIcon } from "@lucide/vue"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/utils"
import type { PlatformTheme } from "../types"

/* Переключатель темы внизу меню; в рельсе — одна кнопка по кругу. */
const props = defineProps<{ theme: PlatformTheme; collapsed: boolean }>()
const emit = defineEmits<{ change: [theme: PlatformTheme] }>()

const THEMES = [
  { value: "light", label: "Светлая", icon: SunIcon },
  { value: "dark", label: "Тёмная", icon: MoonIcon },
  { value: "system", label: "Авто", icon: MonitorIcon },
] as const
const current = computed(() => THEMES.find((t) => t.value === props.theme) ?? THEMES[2])
const next = computed(() => THEMES[(THEMES.indexOf(current.value) + 1) % THEMES.length]!)
</script>

<template>
  <Tooltip v-if="props.collapsed">
    <TooltipTrigger as-child>
      <Button
        variant="ghost"
        size="icon-lg"
        class="mx-auto rounded-full text-sidebar-foreground/70 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
        :aria-label="`Тема: ${current.label.toLowerCase()}. Переключить на «${next.label}»`"
        @click="emit('change', next.value)"
      >
        <component :is="current.icon" />
      </Button>
    </TooltipTrigger>
    <TooltipContent side="right">Тема: {{ current.label.toLowerCase() }}</TooltipContent>
  </Tooltip>
  <div v-else role="radiogroup" aria-label="Тема интерфейса" class="grid grid-cols-3 gap-0.5 rounded-xl bg-sidebar-foreground/[0.06] p-0.5">
    <button
      v-for="t in THEMES"
      :key="t.value"
      type="button"
      role="radio"
      :aria-checked="t.value === props.theme"
      :class="
        cn(
          'flex h-8 items-center justify-center gap-1.5 rounded-[10px] text-[13px] text-sidebar-foreground/60 transition-[background-color,color,box-shadow] duration-200 outline-none hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring [&_svg]:size-3.5',
          t.value === props.theme && 'bg-sidebar-accent text-sidebar-foreground shadow-xs ring-1 ring-sidebar-border'
        )
      "
      @click="emit('change', t.value)"
    >
      <component :is="t.icon" />
      {{ t.label }}
    </button>
  </div>
</template>
