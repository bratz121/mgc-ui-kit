<script setup lang="ts">
import { ArrowLeftIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"

/*
 * Шапка экрана на телефоне. «Назад» — show-back и @back, кнопки справа — слот #actions.
 * Мобильные компоненты: цель касания ≥ 44px, главное действие внизу, учёт вырезов экрана.
 * Спецификация: docs/04-patterns.md → «Мобильная версия».
 */
const props = defineProps<{ title: string; subtitle?: string; showBack?: boolean; class?: HTMLAttributes["class"] }>()
const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <header
    data-slot="mobile-header"
    :class="
      cn(
        'sticky top-0 z-10 flex min-h-14 shrink-0 items-center gap-1 border-b bg-background/95 px-1 pt-[env(safe-area-inset-top)] backdrop-blur',
        !props.showBack && 'pl-4',
        props.class
      )
    "
  >
    <Button v-if="props.showBack" variant="ghost" size="icon-lg" class="size-11" @click="emit('back')">
      <ArrowLeftIcon />
      <span class="sr-only">Назад</span>
    </Button>
    <div class="flex min-w-0 flex-1 flex-col py-2">
      <h1 class="truncate text-base leading-tight font-semibold"><slot name="title">{{ props.title }}</slot></h1>
      <p v-if="props.subtitle || $slots.subtitle" class="truncate text-xs text-muted-foreground"><slot name="subtitle">{{ props.subtitle }}</slot></p>
    </div>
    <div v-if="$slots.actions" class="flex items-center"><slot name="actions" /></div>
  </header>
</template>
