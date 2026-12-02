<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { TONES, type TimelineTone } from "./time-scale"

/*
 * Событие: заголовок, время, автор. Слоты: #icon (иконка в кружке, без неё — точка), #status (рядом с заголовком),
 * #title, #author; по умолчанию — комментарий, файлы, карточка этапа.
 */
const props = withDefaults(
  defineProps<{
    title?: string
    /** Готовая строка: «14:32», «30.11.2026, 14:32». */
    time?: string
    /** То же время для машин: ISO. */
    dateTime?: string
    author?: string
    tone?: TimelineTone
    /** Событие идёт сейчас: кружок залит, скринридер читает «текущее». */
    current?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  { tone: "neutral" }
)
</script>

<template>
  <li
    data-slot="timeline-item"
    :data-current="props.current || undefined"
    :aria-current="props.current ? 'step' : undefined"
    :class="cn('group/item relative flex min-w-0 gap-3 pb-6 last:pb-0', props.class)"
  >
    <span aria-hidden="true" class="absolute top-9 bottom-1 left-4 w-px -translate-x-1/2 bg-border group-last/item:hidden" />
    <span aria-hidden="true" :style="TONES[props.tone]" class="flex size-8 shrink-0 items-center justify-center">
      <span
        v-if="$slots.icon"
        :class="
          cn(
            'flex size-8 items-center justify-center rounded-full [&_svg]:size-4',
            props.current ? 'bg-(--tone) text-background' : 'bg-(--tone-soft) text-(--tone)'
          )
        "
      >
        <slot name="icon" />
      </span>
      <span v-else :class="cn('size-2.5 rounded-full bg-(--tone)', props.current && 'ring-4 ring-(--tone-soft)')" />
    </span>
    <div class="flex min-w-0 flex-1 flex-col gap-1 pt-1.5">
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
        <p class="min-w-0 text-sm leading-5 font-medium break-words"><slot name="title">{{ props.title }}</slot></p>
        <slot name="status" />
      </div>
      <p v-if="props.time || props.author || $slots.author" class="flex flex-wrap gap-x-2 text-xs text-muted-foreground">
        <time v-if="props.time" :datetime="props.dateTime" class="tabular-nums">{{ props.time }}</time>
        <span v-if="props.author || $slots.author" class="min-w-0 break-words"><slot name="author">{{ props.author }}</slot></span>
      </p>
      <div v-if="$slots.default" class="mt-1 min-w-0 text-sm text-pretty break-words"><slot /></div>
    </div>
  </li>
</template>
