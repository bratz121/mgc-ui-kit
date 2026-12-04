<script setup lang="ts">
import { platformHeader } from "@kit/recipes/platform-header"
import { ArrowLeftIcon, PanelLeftIcon } from "@lucide/vue"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import { Separator } from "@/components/misc"
import { useSidebar } from "@/components/sidebar/context"

/*
 * Шапка рабочей области — 64px, как AppBar.vue в текущих проектах.
 * На внутренних страницах (show-back) — «На главную» + разделитель + заголовок.
 * title — заголовок страницы (h1); слот #title (хлебные крошки) — не заголовок: h1 тогда у самой страницы.
 * Справа — слот #actions. Версии здесь нет: её место — последняя строка бокового меню.
 */
const props = defineProps<{ title?: string; showBack?: boolean }>()
const emit = defineEmits<{ back: [] }>()

const { open, isMobile, toggleSidebar } = useSidebar()
const showMenuButton = computed(() => !open.value || isMobile.value)
</script>

<template>
  <header
    :class="platformHeader.root"
  >
    <!-- На десктопе рельс разворачивает знак «ПК»: кнопка нужна, только когда меню спрятано целиком, и на телефоне -->
    <Button
      v-if="showMenuButton"
      variant="outline"
      size="icon-lg"
      class="lg:group-has-[[data-collapsible=icon]]/sidebar-wrapper:hidden"
      @click="toggleSidebar"
    >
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
    <div v-if="$slots.title" :class="platformHeader.title"><slot name="title" /></div>
    <h1 v-else-if="props.title" :class="platformHeader.title">{{ props.title }}</h1>
    <div :class="platformHeader.actions">
      <slot name="actions" />
    </div>
  </header>
</template>
