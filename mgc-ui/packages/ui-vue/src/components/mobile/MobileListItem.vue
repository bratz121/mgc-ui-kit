<script setup lang="ts">
import { mobileListItem, mobileTone } from "@kit/recipes/mobile"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { MobileTone } from "./types"

/*
 * Строка мобильного списка: плитка с кодом, название, пояснение, метка состояния и значение справа.
 * interactive — строка-кнопка с @click. tone critical — только авария.
 */
const props = withDefaults(
  defineProps<{
    code?: string
    title: string
    description?: string
    label?: string
    tone?: MobileTone
    value?: string
    interactive?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  { tone: "neutral" }
)
const emit = defineEmits<{ click: [] }>()
</script>

<template>
  <component
    :is="props.interactive ? 'button' : 'div'"
    data-slot="mobile-list-item"
    :type="props.interactive ? 'button' : undefined"
    :class="cn(mobileListItem.root, props.interactive && mobileListItem.interactive, props.class)"
    @click="props.interactive && emit('click')"
  >
    <span v-if="props.code" :class="cn(mobileListItem.tile, props.tone === 'critical' ? mobileListItem.tileCritical : mobileTone[props.tone])">{{ props.code }}</span>
    <span :class="mobileListItem.body">
      <span :class="mobileListItem.title"><slot name="title">{{ props.title }}</slot></span>
      <span v-if="props.description" :class="mobileListItem.description">{{ props.description }}</span>
    </span>
    <span v-if="props.label || props.value" :class="mobileListItem.end">
      <span v-if="props.label" :class="cn(mobileListItem.label, mobileTone[props.tone])">{{ props.label }}</span>
      <span v-if="props.value" :class="mobileListItem.value">{{ props.value }}</span>
    </span>
  </component>
</template>
