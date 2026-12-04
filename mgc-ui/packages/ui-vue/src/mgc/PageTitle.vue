<script setup lang="ts">
import { ArrowLeftIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"

import BrandSlash from "@/components/brand/BrandSlash.vue"
import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"

/*
 * Заголовок страницы (h1) — как PageTitle в React-ките: графитовая плашка в обеих темах.
 * «Вернуться» — show-back и @back. Слоты: #title, #status (в плашке), #actions (справа), #description (под плашкой).
 * Спецификация: docs/03-components.md → PageTitle / SectionTitle.
 */
const props = withDefaults(
  defineProps<{
    title?: string
    /** Контекст под заголовком: площадка, смена, «обновлено 10:42». */
    description?: string
    showBack?: boolean
    backLabel?: string
    /** solid — графитовая плашка, plain — без плашки. */
    variant?: "solid" | "plain"
    /** Заглавные буквы; по умолчанию — только у плашки. */
    uppercase?: boolean
    /** На странице один h1. Другой уровень — для панели или карточки внутри страницы. */
    level?: 1 | 2 | 3
    class?: HTMLAttributes["class"]
  }>(),
  { backLabel: "Вернуться", variant: "solid", uppercase: undefined, level: 1 }
)
const emit = defineEmits<{ back: [] }>()
const caps = computed(() => props.uppercase ?? props.variant === "solid")
</script>

<template>
  <div data-slot="page-title" :class="cn('flex w-full min-w-0 flex-col gap-2', props.class)">
    <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
      <Button v-if="props.showBack" variant="ghost" @click="emit('back')">
        <ArrowLeftIcon data-icon="inline-start" />
        {{ props.backLabel }}
      </Button>
      <!-- на телефоне плашка занимает всю строку: «Вернуться» — над ней, действия — под ней -->
      <div
        data-slot="page-title-plate"
        :data-variant="props.variant"
        :class="
          cn(
            'flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5 max-md:basis-full',
            props.variant === 'solid' && 'dark rounded-xl bg-sidebar px-4 py-3 text-sidebar-foreground shadow-xs'
          )
        "
      >
        <component
          :is="`h${props.level}`"
          :class="
            cn(
              'flex min-w-0 items-baseline gap-2.5 leading-snug font-semibold tracking-tight text-balance break-words',
              props.variant === 'solid' ? 'text-lg' : 'text-2xl',
              caps && 'tracking-wide uppercase'
            )
          "
        >
          <BrandSlash />
          <span class="min-w-0"><slot name="title">{{ props.title }}</slot></span>
        </component>
        <div v-if="$slots.status" class="ml-auto flex shrink-0 items-center gap-2"><slot name="status" /></div>
      </div>
      <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2 max-md:w-full max-md:justify-end"><slot name="actions" /></div>
    </div>
    <p v-if="props.description || $slots.description" class="text-sm text-pretty text-muted-foreground">
      <slot name="description">{{ props.description }}</slot>
    </p>
  </div>
</template>
