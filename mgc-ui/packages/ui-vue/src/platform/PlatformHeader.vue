<script setup lang="ts">
import { ArrowLeftIcon, PanelLeftIcon } from "@lucide/vue"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import { useSidebar } from "@/components/sidebar/context"
import { Separator } from "@/components/misc"

/*
 * Шапка рабочей области — 64px, как AppBar.vue в текущих проектах.
 * Меню свёрнуто → слева кнопка его раскрытия. На внутренних страницах (есть обработчик @back) —
 * «На главную» + разделитель + заголовок. Справа — слот actions (версия, тема, помощь).
 */
const props = defineProps<{ title?: string; showBack?: boolean }>()
const emit = defineEmits<{ back: [] }>()

const { open, isMobile, toggleSidebar } = useSidebar()
const showMenuButton = computed(() => !open.value || isMobile.value)
</script>

<template>
  <header
    class="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b bg-background/90 pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] backdrop-blur md:px-6"
  >
    <Button v-if="showMenuButton" variant="outline" size="icon-lg" @click="toggleSidebar">
      <PanelLeftIcon />
      <span class="sr-only">Развернуть меню</span>
    </Button>
    <template v-if="props.showBack">
      <Button variant="ghost" @click="emit('back')">
        <ArrowLeftIcon data-icon="inline-start" />
        <span class="max-sm:sr-only">На главную</span>
      </Button>
      <Separator orientation="vertical" class="h-6 self-center!" />
    </template>
    <h1 class="min-w-0 truncate text-lg font-medium">
      <slot name="title">{{ props.title }}</slot>
    </h1>
    <div class="ml-auto flex items-center gap-2">
      <slot name="actions" />
    </div>
  </header>
</template>
