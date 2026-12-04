<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { timeline as timelineClasses } from "@kit/recipes/timeline"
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
    :class="cn(timelineClasses.item, props.class)"
  >
    <span aria-hidden="true" :class="timelineClasses.connector" />
    <span aria-hidden="true" :style="TONES[props.tone]" :class="layout.iconBox">
      <span
        v-if="$slots.icon"
        :class="
          cn(
            timelineClasses.dot,
            props.current ? 'bg-(--tone) text-background' : 'bg-(--tone-soft) text-(--tone)'
          )
        "
      >
        <slot name="icon" />
      </span>
      <span v-else :class="cn('size-2.5 rounded-full bg-(--tone)', props.current && 'ring-4 ring-(--tone-soft)')" />
    </span>
    <div :class="timelineClasses.body">
      <div :class="timelineClasses.heading">
        <p :class="timelineClasses.title"><slot name="title">{{ props.title }}</slot></p>
        <slot name="status" />
      </div>
      <p v-if="props.time || props.author || $slots.author" :class="timelineClasses.meta">
        <time v-if="props.time" :datetime="props.dateTime" class="tabular-nums">{{ props.time }}</time>
        <span v-if="props.author || $slots.author" class="min-w-0 break-words"><slot name="author">{{ props.author }}</slot></span>
      </p>
      <div v-if="$slots.default" :class="timelineClasses.content"><slot /></div>
    </div>
  </li>
</template>
