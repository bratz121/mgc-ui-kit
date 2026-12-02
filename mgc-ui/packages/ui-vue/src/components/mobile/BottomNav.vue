<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { BottomNavItem } from "./types"

/* Нижняя навигация: 3–5 разделов. v-model — id открытого раздела. */
const props = defineProps<{ items: BottomNavItem[]; class?: HTMLAttributes["class"] }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <nav
    data-slot="bottom-nav"
    aria-label="Основная навигация"
    :class="cn('sticky bottom-0 z-10 grid shrink-0 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur', props.class)"
    :style="{ gridTemplateColumns: `repeat(${props.items.length}, minmax(0, 1fr))` }"
  >
    <button
      v-for="item in props.items"
      :key="item.id"
      type="button"
      :aria-current="item.id === model ? 'page' : undefined"
      :class="
        cn(
          'relative flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground transition-colors outline-none focus-visible:bg-muted active:bg-muted',
          item.id === model && 'font-medium text-foreground'
        )
      "
      @click="model = item.id"
    >
      <span v-if="item.id === model" aria-hidden="true" class="absolute inset-x-5 top-0 h-0.5 rounded-b-full bg-module-accent" />
      <span class="relative">
        <component :is="item.icon" class="size-[22px]" :stroke-width="item.id === model ? 2.2 : 1.8" />
        <span
          v-if="item.badge"
          :class="cn('absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums', item.badgeTone === 'overdue' ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground')"
          >{{ item.badge > 99 ? "99+" : item.badge }}<span v-if="item.badgeTone === 'overdue'" class="sr-only"> просрочено</span></span
        >
      </span>
      <span class="truncate">{{ item.label }}</span>
    </button>
  </nav>
</template>
